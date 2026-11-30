"""GPT-Realtime voice sessions with local exhibit lookups."""
import asyncio
import base64
import json
import re
import ssl

import certifi
from websockets.asyncio.client import connect

from .catalog import CATALOG_TOOL, live_instructions, lookup_call

URL = "wss://api.openai.com/v1/realtime?model=gpt-realtime"


def session_update(selected):
    pcm = {"type": "audio/pcm", "rate": 24000}
    return {"type": "session.update", "session": {
        "type": "realtime", "output_modalities": ["audio"],
        "instructions": live_instructions(selected, direct_lookup=True),
        "audio": {
            "input": {"format": pcm, "noise_reduction": {"type": "far_field"}, "turn_detection": {
                "type": "server_vad", "create_response": True, "interrupt_response": True,
                "threshold": 0.65, "prefix_padding_ms": 300, "silence_duration_ms": 600}},
            "output": {"format": pcm, "voice": "marin"},
        },
        "tools": [CATALOG_TOOL], "tool_choice": "auto",
    }}


async def exchange(ws, audio, state, selected):
    async def send(event):
        await ws.send(json.dumps(event, ensure_ascii=False))

    def api_error(error):
        reason = error.get("message") or error.get("code") or "unspecified API error"
        reason = re.sub(r"\bsk-[\w.*-]+", "[redacted key]", reason)
        request_id = ws.response.headers.get("x-request-id")
        if request_id:
            reason += f" (OpenAI request ID {request_id})"
        return RuntimeError(f"GPT-Realtime: {reason}")

    async def expect(kind):
        event = json.loads(await asyncio.wait_for(ws.recv(), 12))
        if event["type"] == "error":
            raise api_error(event["error"])
        if event["type"] != kind:
            raise RuntimeError(f"GPT-Realtime expected {kind}, received {event['type']}.")

    await expect("session.created")
    await send(session_update(selected))
    await expect("session.updated")
    audio.frames.clear()
    state.touch()
    state.set("Listening")
    visitor_speaking = False
    thinking = False
    active_response = None
    interrupted = set()
    truncated = set()

    async def truncate(part, end_ms):
        _, item_id, content_index = part
        if part not in truncated:
            await send({"type": "conversation.item.truncate", "item_id": item_id,
                        "content_index": content_index, "audio_end_ms": end_ms})
            truncated.add(part)

    async def microphone():
        while True:
            pcm = await audio.next_frame()
            await send({"type": "input_audio_buffer.append", "audio": base64.b64encode(pcm).decode("ascii")})
            if audio.speaking:
                state.touch()
                state.set("Speaking")
            elif thinking and not visitor_speaking:
                state.set("Thinking")
            else:
                if visitor_speaking:
                    state.touch()
                state.set("Listening")

    async def receive():
        nonlocal visitor_speaking, thinking, active_response
        async for message in ws:
            event = json.loads(message)
            kind = event["type"]
            if kind == "error":
                raise api_error(event["error"])
            if kind == "input_audio_buffer.speech_started":
                visitor_speaking = True
                thinking = False
                state.touch()
                cutoffs = audio.interrupt(active_response)
                if active_response:
                    interrupted.add(active_response)
                for part, end_ms in cutoffs.items():
                    interrupted.add(part[0])
                    await truncate(part, end_ms)
            elif kind == "input_audio_buffer.speech_stopped":
                visitor_speaking = False
                state.touch()
                thinking = True
            elif kind == "response.created":
                active_response = event["response"]["id"]
                thinking = True
            elif kind == "response.output_audio.delta":
                part = (event["response_id"], event["item_id"], event["content_index"])
                if part[0] in interrupted:
                    await truncate(part, 0)
                else:
                    audio.play(base64.b64decode(event["delta"], validate=True), part)
            elif kind == "response.done":
                response = event["response"]
                response_id = response["id"]
                if active_response == response_id:
                    active_response = None
                if response["status"] == "failed":
                    raise api_error((response.get("status_details") or {}).get("error", {}))
                calls = [item for item in response.get("output", [])
                         if item["type"] == "function_call" and response["status"] == "completed"]
                for call in calls:
                    await send({"type": "conversation.item.create", "item": {
                        "type": "function_call_output", "call_id": call["call_id"],
                        "output": json.dumps(lookup_call(call), ensure_ascii=False)}})
                if calls and response_id not in interrupted and not visitor_speaking:
                    await send({"type": "response.create"})
                else:
                    thinking = False
                state.touch()
        raise RuntimeError("GPT-Realtime disconnected.")

    sender = asyncio.create_task(microphone())
    receiver = asyncio.create_task(receive())
    try:
        done, _ = await asyncio.wait((sender, receiver), return_when=asyncio.FIRST_COMPLETED)
        for task in done:
            task.result()
    finally:
        audio.muted = True
        sender.cancel()
        receiver.cancel()
        await asyncio.gather(sender, receiver, return_exceptions=True)


async def converse(audio, state, key, selected):
    state.set("Connecting")
    async with connect(URL, additional_headers={"Authorization": "Bearer " + key},
                       ssl=ssl.create_default_context(cafile=certifi.where()),
                       open_timeout=10, close_timeout=3, max_size=4 * 1024 * 1024) as ws:
        await exchange(ws, audio, state, selected)
