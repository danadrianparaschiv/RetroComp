"""Local bilingual speech recognition, catalog lookup and speech synthesis."""
import asyncio
import hashlib
import os
from pathlib import Path
import sys
import tempfile
import threading
import wave
from collections import deque

import numpy as np
import requests
import webrtcvad

from .audio import OUTPUT_RATE, resample
from .catalog import CatalogGuide

MODEL = "ggml-small-q5_1.bin"
MODEL_SHA256 = "ae85e4a935d7a567bd102fe55afc16bb595bdb618e11b2fc7591bc08120411bb"


def model_path():
    base = Path.home() / ("Library/Caches" if sys.platform == "darwin" else ".cache")
    return Path(os.environ.get("XDG_CACHE_HOME", base)) / "retro-museum" / MODEL


def prepare_model():
    path = model_path()
    if path.exists():
        with path.open("rb") as f:
            if hashlib.file_digest(f, "sha256").hexdigest() == MODEL_SHA256:
                return path
    print("Downloading multilingual Whisper (181 MiB, once).", flush=True)
    path.parent.mkdir(parents=True, exist_ok=True)
    digest = hashlib.sha256()
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as f:
        temp = Path(f.name)
    try:
        url = f"https://huggingface.co/ggerganov/whisper.cpp/resolve/main/{MODEL}"
        with requests.get(url, stream=True, timeout=(10, 45)) as response, temp.open("wb") as f:
            response.raise_for_status()
            for block in response.iter_content(1024 * 1024):
                f.write(block)
                digest.update(block)
        if digest.hexdigest() != MODEL_SHA256:
            raise RuntimeError("Speech model download failed its checksum. Run prepare again.")
        os.replace(temp, path)
    finally:
        temp.unlink(missing_ok=True)
    return path


class Recognizer:
    def __init__(self):
        from pywhispercpp.model import Model
        self.model = Model(str(prepare_model()), n_threads=4, no_context=True, translate=False,
                           print_progress=False, print_realtime=False, print_timestamps=False,
                           redirect_whispercpp_logs_to=None)

    def recognize(self, pcm, cancelled, language="auto"):
        audio = np.frombuffer(pcm, dtype="<i2").astype(np.float32) / 32768
        if language == "auto":
            _, probs = self.model.auto_detect_language(audio)
            language = max(("ro", "en"), key=probs.get)
        if cancelled.is_set():
            return "", language
        segments = self.model.transcribe(audio, language=language, abort_callback=cancelled.is_set)
        return " ".join(s.text.strip() for s in segments).strip(), language


async def synthesize(text, language):
    # Only generated guide speech enters this temporary directory.
    with tempfile.TemporaryDirectory() as folder:
        wav = Path(folder) / "reply.wav"
        if sys.platform == "darwin":
            args = ["say", "-v", "Ioana" if language == "ro" else "Samantha",
                    "-o", str(wav), "--file-format=WAVE", "--data-format=LEI16@24000", "--", text]
        else:
            args = ["espeak-ng", "-v", language, "-s", "155", "-w", str(wav), "--", text]
        proc = await asyncio.create_subprocess_exec(*args, stderr=asyncio.subprocess.DEVNULL)
        try:
            if await proc.wait():
                raise RuntimeError(f"Speech synthesis failed. Check the installed {language} voice.")
        finally:
            if proc.returncode is None:
                proc.kill()
                await proc.wait()
        with wave.open(str(wav), "rb") as f:
            rate = f.getframerate()
            if f.getsampwidth() != 2 or f.getnchannels() != 1:
                raise RuntimeError("Speech synthesizer produced an unsupported WAV format.")
            pcm = f.readframes(f.getnframes())
    return resample(pcm, rate, OUTPUT_RATE)


class Utterances:
    """20 ms frames at 16 kHz. Keep a little lead-in and wait for a natural pause."""
    def __init__(self):
        self.vad = webrtcvad.Vad(2)
        self.lead = deque(maxlen=12)
        self.voice = deque(maxlen=5)
        self.frames = []
        self.quiet = 0

    def feed(self, frame):
        speech = self.vad.is_speech(frame, 16000)
        if not self.frames:
            self.lead.append(frame)
            self.voice.append(speech)
            if sum(self.voice) >= 3:
                self.frames = list(self.lead)
                self.quiet = 0
            return None
        self.frames.append(frame)
        self.quiet = 0 if speech else self.quiet + 1
        if self.quiet < 35 and len(self.frames) < 1000:
            return None
        pcm = b"".join(self.frames)
        self.frames.clear()
        self.lead.clear()
        self.voice.clear()
        return pcm


async def converse(audio, state, recognizer, selected, language):
    guide = CatalogGuide(selected)
    turns = Utterances()
    state.set("Listening")
    while True:
        frame = await audio.next_frame()
        pcm = turns.feed(frame)
        if turns.frames and not turns.quiet:
            state.touch()
        if pcm is None:
            continue
        state.set("Recognizing")
        audio.muted = True
        cancel = threading.Event()
        job = asyncio.create_task(asyncio.to_thread(recognizer.recognize, pcm, cancel, language))
        try:
            text, detected = await asyncio.shield(job)
        finally:
            cancel.set()
            await job
        if text:
            reply = guide.answer(text, detected)
            audio.play(await synthesize(reply, detected))
            state.set("Speaking")
            while audio.speaking:
                audio.check_devices()
                await asyncio.sleep(.03)
        audio.frames.clear()
        audio.muted = False
        state.set("Listening")
        state.touch()
