"""Bench regressions that do not require hardware or a cloud account."""
import asyncio
import base64
from collections import deque
from contextlib import suppress
import json
from types import SimpleNamespace
import unittest

import numpy as np

from retro_guide.audio import Audio, EchoCanceller
from retro_guide.catalog import CatalogGuide, ITEMS, lookup_call
from retro_guide.live import exchange
from retro_guide import realtime


class Socket:
    response = SimpleNamespace(headers={"x-request-id": "req_test"})

    def __init__(self):
        self.incoming = asyncio.Queue()
        self.sent = asyncio.Queue()

    async def send(self, msg):
        event = json.loads(msg)
        await self.sent.put(event)
        if event["type"] == "session.close":
            await self.incoming.put({"type": "session.closed"})

    async def recv(self):
        return json.dumps(await self.incoming.get())

    def __aiter__(self):
        return self

    async def __anext__(self):
        return await self.recv()


class AudioTests(unittest.TestCase):
    def test_duplex_removes_delayed_echo_and_preserves_an_overlapping_voice(self):
        rate = 24000
        rng = np.random.default_rng(42)
        t = np.arange(3 * rate) / rate
        speaker = np.convolve(rng.normal(0, 8000, len(t)), np.ones(4) / 4, mode="same").astype("<i2")
        phase = 2 * np.pi * t
        visitor = 4000 * (np.sin(200 * phase) + .5 * np.sin(610 * phase))
        mic = np.zeros_like(speaker)
        mic[1440:] = speaker[:-1440] // 3  # Simulate a 60 ms acoustic echo.
        mic[2 * rate:] += visitor[2 * rate:].astype("<i2")
        audio = Audio(rate, None, None, barge_in=True)
        audio.echo = EchoCanceller()
        audio.play(speaker.tobytes())
        timing = SimpleNamespace(inputBufferAdcTime=0, currentTime=.04, outputBufferDacTime=.06)
        cleaned = []
        for i in range(0, len(t), 480):
            audio._duplex(mic[i:i + 480].tobytes(), bytearray(960), 480, timing, None)
            cleaned.append(audio.frames.popleft())
        output = np.frombuffer(b"".join(cleaned), dtype="<i2").astype(float)
        echo_only = slice(rate, 2 * rate)
        overlap = slice(2 * rate + rate // 3, 3 * rate)
        self.assertLess(np.linalg.norm(output[echo_only]), .15 * np.linalg.norm(mic[echo_only]))
        self.assertGreater(np.linalg.norm(output[overlap]), .2 * np.linalg.norm(mic[overlap]))


class CatalogTests(unittest.TestCase):
    def test_switch_language_and_keep_reference(self):
        guide = CatalogGuide()
        self.assertIn("ZX81", guide.answer("Ce este ZX81?", "ro"))
        self.assertIn("one kilobyte", guide.answer("And how much RAM?", "en"))
        self.assertIn("ordered", guide.answer("Where is Famicom?", "en"))
        self.assertIn("Recreare modernă", guide.answer("Este PlayStation original?", "ro"))
        self.assertIn("Which exhibit", CatalogGuide().answer("this one", "en"))

    def test_audio_gate(self):
        audio = Audio(24000, None, None)
        mic_frame = b"\x10\x01" * 480
        audio.play(mic_frame)
        audio._input(mic_frame, 480, None, None)
        self.assertFalse(any(audio.frames.pop()))
        speaker_frame = bytearray(len(mic_frame))
        audio._output(speaker_frame, 480, SimpleNamespace(outputBufferDacTime=10.04, currentTime=10), None)
        self.assertEqual(speaker_frame, mic_frame)
        self.assertTrue(audio.speaking)
        audio._input(mic_frame, 480, None, None)
        self.assertFalse(any(audio.frames.pop()))
        audio.quiet_after = 0
        audio._input(mic_frame, 480, None, None)
        self.assertEqual(audio.frames.pop(), mic_frame)

    def test_unknown_tool_arguments(self):
        for args in ('{"numbers": [-1]}', '{"numbers": [true]}', 'bad JSON'):
            self.assertIn("error", lookup_call({"name": "read_exhibits", "arguments": args}))


class ProtocolTest(unittest.IsolatedAsyncioTestCase):
    async def test_start_denial_reports_reason_and_request_id_before_audio(self):
        class DeniedSocket:
            response = SimpleNamespace(headers={"x-request-id": "req_bench"})

            async def send(self, message):
                assert json.loads(message)["type"] == "session.start"

            async def recv(self):
                return json.dumps({"type": "error", "error": {
                    "code": "model_not_found", "message": "Project has no access to gpt-live-1."}})

        with self.assertRaisesRegex(RuntimeError, r"no access to gpt-live-1.*req_bench"):
            await exchange(DeniedSocket(), None, None, None)

    async def test_handshake_audio_tool_and_stop(self):
        ws = Socket()
        source = asyncio.Queue()
        speaker = []
        audio = SimpleNamespace(next_frame=source.get, play=speaker.append, frames=deque(), speaking=False)
        state = SimpleNamespace(set=lambda _: None, touch=lambda: None)
        task = asyncio.create_task(exchange(ws, audio, state, ITEMS[0]))
        first = await asyncio.wait_for(ws.sent.get(), 1)
        self.assertEqual(first["type"], "session.start")
        self.assertFalse(first["session"]["store"])
        self.assertEqual(first["session"]["delegation"]["type"], "responses")
        await source.put(b"\x01\x00" * 480)
        self.assertTrue(ws.sent.empty())
        await ws.incoming.put({"type": "session.started"})
        mic = await asyncio.wait_for(ws.sent.get(), 1)
        self.assertEqual(mic["type"], "session.input_audio.append")
        pcm = base64.b64decode(mic["audio"])
        self.assertEqual(len(pcm), 960)
        await ws.incoming.put({"type": "session.output_audio.delta", "delta": mic["audio"]})
        await ws.incoming.put({"type": "response.event", "event": {
            "type": "response.output_item.done", "item": {"type": "function_call", "name": "read_exhibits",
            "arguments": '{"numbers":[4]}', "call_id": "one"}}})
        result = await asyncio.wait_for(ws.sent.get(), 1)
        self.assertEqual(result["item"]["call_id"], "one")
        record = json.loads(result["item"]["output"])["exhibits"][0]
        self.assertEqual(record["id"], "famicom")
        self.assertIn("ordered", record["specimen"][0])
        self.assertEqual((await ws.sent.get())["type"], "response.create")
        self.assertEqual(speaker, [pcm])
        task.cancel()
        with suppress(asyncio.CancelledError):
            await asyncio.wait_for(task, 1)
        self.assertEqual((await ws.sent.get())["type"], "session.close")


    async def test_realtime_audio_catalog_batch_and_failure(self):
        ws = Socket()
        source = asyncio.Queue()
        played = []
        audio = SimpleNamespace(next_frame=source.get, play=lambda pcm, part: played.append(pcm),
                                frames=deque(), speaking=False, muted=False)
        state = SimpleNamespace(set=lambda _: None, touch=lambda: None)
        task = asyncio.create_task(realtime.exchange(ws, audio, state, ITEMS[0]))
        await ws.incoming.put({"type": "session.created"})
        update = await asyncio.wait_for(ws.sent.get(), 1)
        self.assertEqual(update["type"], "session.update")
        self.assertTrue(update["session"]["audio"]["input"]["turn_detection"]["interrupt_response"])
        self.assertIn("Sinclair ZX81", update["session"]["instructions"])
        self.assertEqual(update["session"]["tools"][0]["name"], "read_exhibits")
        pcm = b"\x01\x00" * 480
        await source.put(pcm)
        self.assertTrue(ws.sent.empty())
        await ws.incoming.put({"type": "session.updated"})
        mic = await asyncio.wait_for(ws.sent.get(), 1)
        self.assertEqual(mic["type"], "input_audio_buffer.append")
        self.assertEqual(base64.b64decode(mic["audio"]), pcm)
        await ws.incoming.put({"type": "response.output_audio.delta", "delta": mic["audio"],
                               "item_id": "item1", "response_id": "r1", "content_index": 0})
        calls = [{"type": "function_call", "call_id": str(n), "name": "read_exhibits",
                  "arguments": json.dumps({"numbers": [n]})} for n in (1, 4)]
        await ws.incoming.put({"type": "response.done", "response": {"id": "r1", "status": "completed", "output": calls}})
        for n in (1, 4):
            result = await asyncio.wait_for(ws.sent.get(), 1)
            self.assertEqual(result["type"], "conversation.item.create")
            self.assertEqual(result["item"]["call_id"], str(n))
            self.assertEqual(json.loads(result["item"]["output"])["exhibits"][0]["number"], n)
        self.assertEqual(await asyncio.wait_for(ws.sent.get(), 1), {"type": "response.create"})
        self.assertEqual(played, [pcm])
        await ws.incoming.put({"type": "response.done", "response": {
            "id": "r2", "status": "failed", "status_details": {"error": {"message": "Test quota exceeded"}}}})
        with self.assertRaisesRegex(RuntimeError, "Test quota exceeded.*req_test"):
            await asyncio.wait_for(task, 1)
        self.assertTrue(audio.muted)

    async def test_realtime_interrupts_generating_and_buffered_replies(self):
        ws = Socket()
        audio = Audio(24000, None, None, barge_in=True)
        source = asyncio.Queue()
        audio.next_frame = source.get
        state = SimpleNamespace(set=lambda _: None, touch=lambda: None)
        task = asyncio.create_task(realtime.exchange(ws, audio, state, None))
        pcm = b"\x10\x01" * 480
        timing = SimpleNamespace(outputBufferDacTime=10, currentTime=10)

        async def emit(kind, **fields):
            await ws.incoming.put({"type": kind, **fields})
            await asyncio.sleep(0)

        try:
            await emit("session.created")
            await asyncio.wait_for(ws.sent.get(), 1)
            await emit("session.updated")
            # A response can finish generating while seconds are still queued locally.
            for response_id, completed in (("r1", False), ("r2", True)):
                await emit("response.created", response={"id": response_id})
                fields = dict(response_id=response_id, item_id="item" + response_id, content_index=0,
                              delta=base64.b64encode(pcm * 8).decode())
                await emit("response.output_audio.delta", **fields)
                frame = bytearray(len(pcm))
                audio._output(frame, 480, timing, None)
                self.assertEqual(frame, pcm)
                if completed:
                    await emit("response.done", response={"id": response_id, "status": "completed"})
                await emit("input_audio_buffer.speech_started")
                self.assertEqual(await asyncio.wait_for(ws.sent.get(), 1), {
                    "type": "conversation.item.truncate", "item_id": fields["item_id"],
                    "content_index": 0, "audio_end_ms": 20})
                await emit("response.output_audio.delta", **fields)
                audio._output(frame, 480, timing, None)
                self.assertFalse(any(frame))
                self.assertFalse(audio.muted)
                self.assertTrue(ws.sent.empty())
                if not completed:
                    await emit("response.done", response={"id": response_id, "status": "cancelled"})
                await emit("input_audio_buffer.speech_stopped")
        finally:
            task.cancel()
            with suppress(asyncio.CancelledError):
                await task
