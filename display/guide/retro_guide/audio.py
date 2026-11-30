"""Bounded PCM buffers shared by the local and streaming guides."""
import asyncio
import contextlib
import sys
import threading
import time
from collections import Counter, deque

import numpy as np
import sounddevice as sd

OUTPUT_RATE = 24000
FRAME_MS = 20


def resample(pcm, source_rate, target_rate):
    if source_rate == target_rate or not pcm:
        return pcm
    samples = np.frombuffer(pcm, dtype="<i2")
    positions = np.arange(0, len(samples), source_rate / target_rate)
    return np.interp(positions, np.arange(len(samples)), samples).astype("<i2").tobytes()


async def microphone_permission():
    if sys.platform != "darwin":
        return
    from AVFoundation import AVCaptureDevice, AVMediaTypeAudio
    status = AVCaptureDevice.authorizationStatusForMediaType_(AVMediaTypeAudio)
    if status == 0:
        loop = asyncio.get_running_loop()
        ready = asyncio.Event()
        AVCaptureDevice.requestAccessForMediaType_completionHandler_(
            AVMediaTypeAudio, lambda _: loop.call_soon_threadsafe(ready.set))
        await ready.wait()
        status = AVCaptureDevice.authorizationStatusForMediaType_(AVMediaTypeAudio)
    if status != 3:
        raise RuntimeError("Microphone access is off. In System Settings → Privacy & Security → Microphone, enable the app running the guide (usually Terminal), then reopen it.")


class EchoCanceller:
    """Feed WebRTC the rendered reference and captured mic in matching 10 ms blocks."""

    def __init__(self):
        from livekit import rtc
        self.processor = rtc.AudioProcessingModule(echo_cancellation=True, noise_suppression=True,
                                                   high_pass_filter=True)
        self.reference = rtc.AudioFrame.create(OUTPUT_RATE, 1, OUTPUT_RATE // 100)
        self.capture = rtc.AudioFrame.create(OUTPUT_RATE, 1, OUTPUT_RATE // 100)
        self.delay_ms = None

    def process(self, mic, speaker, timing):
        delay_ms = max(0, round(1000 * (timing.outputBufferDacTime - timing.inputBufferAdcTime)))
        if delay_ms != self.delay_ms:
            self.processor.set_stream_delay_ms(delay_ms)
            self.delay_ms = delay_ms
        cleaned = bytearray(len(mic))
        capture = self.capture.data.cast("B")
        reference = self.reference.data.cast("B")
        for offset in range(0, len(mic), len(capture)):
            block = slice(offset, offset + len(capture))
            reference[:] = speaker[block]
            capture[:] = mic[block]
            self.processor.process_reverse_stream(self.reference)
            self.processor.process_stream(self.capture)
            cleaned[block] = capture
        return bytes(cleaned)


class Audio:
    def __init__(self, rate, input_device, output_device, *, barge_in=False):
        self.rate = rate
        self.input_device = input_device
        self.output_device = output_device
        self.frames = deque(maxlen=50)
        self.pending = deque()
        self.pending_bytes = 0
        self.rendered_samples = Counter()
        self.barge_in = barge_in
        self.lock = threading.Lock()
        self.quiet_after = 0.0
        self.muted = False
        self.last_input = time.monotonic()
        self.last_output = self.last_input
        self.resources = contextlib.ExitStack()

    @property
    def speaking(self):
        with self.lock:
            return bool(self.pending) or time.monotonic() < self.quiet_after

    def _input(self, data, frames, timing, status):
        self.last_input = time.monotonic()
        self.frames.append(bytes(len(data)) if self.muted or self.speaking else bytes(data))

    def _output(self, data, frames, timing, status):
        now = time.monotonic()
        self.last_output = now
        data[:] = bytes(len(data))
        with self.lock:
            offset = 0
            while self.pending and offset < len(data):
                part, chunk = self.pending[0]
                count = min(len(data) - offset, len(chunk))
                data[offset:offset + count] = chunk[:count]
                offset += count
                self.pending_bytes -= count
                if part is not None:
                    self.rendered_samples[part] += count // 2
                if count == len(chunk):
                    self.pending.popleft()
                else:
                    self.pending[0] = (part, chunk[count:])
            if offset:
                latency = max(0.0, timing.outputBufferDacTime - timing.currentTime)
                tail = 0 if self.barge_in else 0.25
                self.quiet_after = now + latency + offset / (2 * OUTPUT_RATE) + tail

    def play(self, pcm, part=None):
        if len(pcm) % 2:
            raise ValueError("Invalid 16-bit playback frame.")
        with self.lock:
            if self.pending_bytes + len(pcm) > OUTPUT_RATE * 2 * 60:
                raise RuntimeError("Speaker playback fell behind. Check the output device and restart the session.")
            if pcm:
                self.pending.append((part, memoryview(pcm)))
                self.pending_bytes += len(pcm)

    def interrupt(self, active_response=None):
        """Drop queued speech and return each interrupted part's speaker cutoff in ms."""
        with self.lock:
            parts = {part for part, _ in self.pending if part is not None}
            parts.update(part for part in self.rendered_samples if part[0] == active_response)
            # Frames handed to the DAC still reach the speaker after we clear our queue.
            cutoffs = {part: self.rendered_samples[part] * 1000 // OUTPUT_RATE for part in parts}
            self.pending.clear()
            self.pending_bytes = 0
            self.rendered_samples.clear()
            return cutoffs

    def _duplex(self, mic, speaker, frames, timing, status):
        self._output(speaker, frames, timing, status)
        self.last_input = time.monotonic()
        # Both blocks use the same device clock. The adaptive filter accounts for
        # the delay from rendering this reference to hearing it at the microphone.
        cleaned = self.echo.process(mic, speaker, timing)
        self.frames.append(bytes(len(mic)) if self.muted else cleaned)

    def __enter__(self):
        try:
            if self.barge_in:
                frame_size = OUTPUT_RATE * FRAME_MS // 1000
                self.echo = EchoCanceller()
                self.input = self.output = self.resources.enter_context(sd.RawStream(
                    device=(self.input_device, self.output_device), samplerate=OUTPUT_RATE,
                    channels=1, dtype="int16", latency="low", blocksize=frame_size, callback=self._duplex))
            else:
                self.output = self.resources.enter_context(sd.RawOutputStream(
                    device=self.output_device, samplerate=OUTPUT_RATE, channels=1, dtype="int16",
                    blocksize=OUTPUT_RATE * FRAME_MS // 1000, callback=self._output))
                self.input = self.resources.enter_context(sd.RawInputStream(
                    device=self.input_device, samplerate=self.rate, channels=1, dtype="int16",
                    blocksize=self.rate * FRAME_MS // 1000, callback=self._input))
        except BaseException:
            self.resources.close()
            raise
        self.last_input = self.last_output = time.monotonic()
        return self

    def __exit__(self, *exc):
        self.muted = True
        self.interrupt()
        self.resources.close()
        self.frames.clear()

    def check_devices(self):
        now = time.monotonic()
        if not self.input.active or not self.output.active or now - min(self.last_input, self.last_output) > 3:
            raise RuntimeError("Audio device stopped. Reconnect it or choose another device, then start again.")

    async def next_frame(self):
        while not self.frames:
            self.check_devices()
            await asyncio.sleep(0.01)
        self.check_devices()
        return self.frames.popleft()
