"""GPT-Live primary WebSocket transport; the API key stays on this device."""
import asyncio
import base64
import json
import os
import re
import ssl

import certifi
from websockets.asyncio.client import connect

from .catalog import CATALOG_TOOL, live_instructions, lookup_call

URL = "wss://api.openai.com/v1/live/sessions"


def start_event(selected):
    return {"type": "session.start", "session": {
        "model": "gpt-live-1", "store": False,
        "instructions": live_instructions(selected),
        "audio": {"format": {"type": "audio/pcm", "rate": 24000}, "output": {"voice": "marin"}},
        "delegation": {"type": "responses", "responses": {
            "model": os.environ.get("RETRO_BACKEND_MODEL", "gpt-6-luna"),
            "instructions": "Use read_exhibits for all facts. The numbers match the cabinet markers. "
                            "Return concise facts, distinguish specimen status from model history, and identify unknowns.",
            "parallel_tool_calls": False, "max_output_tokens": 512,
            "tools": [{**CATALOG_TOOL, "strict": True}],
        }},
    }}


async def exchange(ws, audio, state, selected):
    async def send(event):
        await ws.send(json.dumps(event, ensure_ascii=False))

    await send(start_event(selected))
    event = json.loads(await asyncio.wait_for(ws.recv(), 12))
    if event["type"] != "session.started":
        error = event.get("error", {})
        reason = error.get("message") or error.get("code") or event["type"]
        reason = re.sub(r"\bsk-[\w.*-]+", "[redacted key]", reason)
        detail = f"GPT-Live did not start. {reason}"
        request_id = ws.response.headers.get("x-request-id")
        if request_id:
            detail += f" (OpenAI request ID {request_id})"
        raise RuntimeError(detail)
    audio.frames.clear()  # discard everything captured during connection setup
    state.set("Listening")
    state.touch()
    closed = asyncio.Event()
    closing = False
    answered_calls = set()

    async def microphone():
        while True:
            pcm = await audio.next_frame()
            await send({"type": "session.input_audio.append", "audio": base64.b64encode(pcm).decode("ascii")})
            if audio.speaking:
                state.touch()
                state.set("Speaking")
            else:
                state.set("Listening")

    async def receive():
        async for message in ws:
            event = json.loads(message)
            kind = event["type"]
            if kind == "session.closed":
                closed.set()
                return
            if kind == "error":
                raise RuntimeError("GPT-Live reported " + str(event["error"].get("code", "session error")) + ".")
            if closing:
                continue
            if kind == "session.output_audio.delta":
                audio.play(base64.b64decode(event["delta"], validate=True))
                state.touch()
            elif kind == "session.input_transcript.delta" and event.get("delta", "").strip():
                state.touch()
            elif kind == "response.event":
                nested = event["event"]
                item = nested.get("item", {})
                if nested["type"] == "response.output_item.done" and item.get("type") == "function_call":
                    call_id = item["call_id"]
                    if call_id in answered_calls:
                        continue
                    answered_calls.add(call_id)
                    result = json.dumps(lookup_call(item), ensure_ascii=False)
                    await send({"type": "response.item.create", "item": {
                        "type": "function_call_output", "call_id": call_id, "output": result}})
                    # Parallel calls are disabled; this one result completes the pending batch.
                    await send({"type": "response.create"})
        if not closed.is_set():
            raise RuntimeError("Cloud connection ended before session finalization.")

    reader = asyncio.create_task(receive())
    sender = asyncio.create_task(microphone())
    try:
        done, _ = await asyncio.wait((sender, reader), return_when=asyncio.FIRST_COMPLETED)
        for task in done:
            task.result()
    finally:
        closing = True
        audio.muted = True
        sender.cancel()
        await asyncio.gather(sender, return_exceptions=True)
        try:
            if not closed.is_set():
                await send({"type": "session.close"})
                if not reader.done():
                    await asyncio.wait_for(asyncio.shield(reader), 5)
                if not closed.is_set():
                    print("Cloud session finalization was not confirmed.", flush=True)
        except Exception:
            print("Cloud session finalization was not confirmed.", flush=True)
        finally:
            reader.cancel()
            await asyncio.gather(reader, return_exceptions=True)


async def converse(audio, state, key, selected):
    state.set("Connecting")
    async with connect(URL, additional_headers={"Authorization": "Bearer " + key},
                       ssl=ssl.create_default_context(cafile=certifi.where()),
                       open_timeout=10, close_timeout=3, max_size=4 * 1024 * 1024) as ws:
        await exchange(ws, audio, state, selected)
