"""Keyboard-operated bench guide for macOS and Raspberry Pi OS."""
import argparse
import asyncio
import getpass
import logging
import os
from pathlib import Path
import sys
import tempfile
import time

import numpy as np
import sounddevice as sd

from . import live, local, realtime
from .audio import Audio, microphone_permission, resample
from .catalog import ITEMS, label

CLOUD_MODES = {"realtime": realtime.converse, "live": live.converse}
KEYFILE = Path.home() / ".config" / "retro-ai" / "secrets.env"


class State:
    def __init__(self):
        self.started = self.activity = time.monotonic()
        self.status = None

    def touch(self):
        self.activity = time.monotonic()

    def set(self, status):
        if self.status != status:
            self.status = status
            print(f"[{status}]", flush=True)


def api_key():
    key = os.environ.get("OPENAI_API_KEY", "").strip()
    if not key and KEYFILE.is_file():
        for line in KEYFILE.read_text().splitlines():
            name, _, value = line.partition("=")
            if name.strip() == "OPENAI_API_KEY":
                key = value.strip().strip("\"'")
    return key


def save_key():
    value = getpass.getpass("OpenAI project API key (hidden; blank cancels): ").strip()
    if not value:
        return
    if KEYFILE.exists():
        lines = KEYFILE.read_text().splitlines()
    else:
        lines = []
    lines = [line for line in lines if line.partition("=")[0].strip() != "OPENAI_API_KEY"]
    lines.append("OPENAI_API_KEY=" + value)
    KEYFILE.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", dir=KEYFILE.parent, delete=False) as f:
        f.write("\n".join(lines) + "\n")
    os.replace(f.name, KEYFILE)
    print(f"Key saved privately in {KEYFILE}.")


def device_id(value):
    return int(value) if value and value.isdecimal() else value


def device_report(args):
    print("Audio input  ·", sd.query_devices(args.input, "input")["name"])
    print("Audio output ·", sd.query_devices(args.output, "output")["name"])
    for rate in (16000, 24000):
        sd.check_input_settings(device=args.input, channels=1, dtype="int16", samplerate=rate)
    sd.check_output_settings(device=args.output, channels=1, dtype="int16", samplerate=24000)


async def check_audio(args):
    await microphone_permission()
    print("Local audio check. Say a few words now. You'll hear them back in three seconds.", flush=True)
    with Audio(16000, args.input, args.output) as audio:
        recording = b"".join([await audio.next_frame() for _ in range(150)])
        audio.muted = True
        samples = np.frombuffer(recording, dtype="<i2")
        peak = max(abs(int(samples.min())), abs(int(samples.max())))
        if peak < 30:
            print("No clear microphone signal. Check the input level or microphone permission.")
            return
        audio.play(resample(recording, 16000, 24000))
        print("Playing back the local sample.", flush=True)
        while audio.speaking:
            audio.check_devices()
            await asyncio.sleep(.03)


async def console(args):
    import fcntl
    # macOS and Linux both provide flock. The kernel releases it even after a crash.
    lockdir = Path.home() / ".cache" / "retro-museum"
    lockdir.mkdir(parents=True, exist_ok=True)
    with (lockdir / "console.lock").open("a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            raise RuntimeError("Another guide console is running. Use its Talk control or quit it first.") from None
        await interactive(args)


async def interactive(args):
    key = api_key()
    mode = args.mode if args.mode != "auto" else ("realtime" if key else "local")
    selected = ITEMS[args.exhibit - 1] if args.exhibit else None
    recognizer = None
    reader = asyncio.StreamReader()
    transport, _ = await asyncio.get_running_loop().connect_read_pipe(lambda: asyncio.StreamReaderProtocol(reader), sys.stdin)
    try:
        print("\nRETROCOMP  /  AUDIO GUIDE\n")
        device_report(args)
        print("Local = on-device catalog. Realtime and Live = microphone audio sent to OpenAI.\n"
              "Enter = TALK / stop · 1–7 = select · list · check = local mic playback · local / realtime / live · q = quit", flush=True)
        while True:
            name = label(selected) if selected else "no exhibit selected"
            print(f"\n[Idle · {mode} · {name}] Press Enter to talk.", flush=True)
            line = await reader.readline()
            command = line.decode(errors="replace").strip().lower()
            if not line or command in ("q", "quit", "exit"):
                return
            if command == "list":
                for item in ITEMS:
                    print(f" {item['number']}  {label(item)}")
                continue
            if command == "local" or command in CLOUD_MODES:
                mode = command
                continue
            if command.isdecimal() and 1 <= int(command) <= len(ITEMS):
                selected = ITEMS[int(command) - 1]
                continue
            if command not in ("", "check"):
                print("Use Enter, 1–7, list, check, local, realtime, live or q.")
                continue
            try:
                if command == "check":
                    await check_audio(args)
                    continue
                if mode in CLOUD_MODES:
                    key = api_key()
                    if not key:
                        print(f"{mode.title()} mode needs a project key. Run the launcher with --setup-key, or type local for the on-device guide.")
                        continue
                await microphone_permission()
                if mode == "local" and recognizer is None:
                    print("Loading the local speech recognizer…", flush=True)
                    recognizer = await asyncio.to_thread(local.Recognizer)
                state = State()
                stop = asyncio.create_task(reader.readline())
                try:
                    with Audio(16000 if mode == "local" else 24000, args.input, args.output,
                               barge_in=mode == "realtime") as audio:
                        if mode == "local":
                            run = local.converse(audio, state, recognizer, selected, args.language)
                        else:
                            run = CLOUD_MODES[mode](audio, state, key, selected)
                        worker = asyncio.create_task(run)
                        try:
                            while True:
                                done, _ = await asyncio.wait((worker, stop), timeout=.15, return_when=asyncio.FIRST_COMPLETED)
                                if stop in done:
                                    if not stop.result() or stop.result().strip().lower() in (b"q", b"quit"):
                                        return
                                    break
                                if worker in done:
                                    worker.result()
                                    break
                                now = time.monotonic()
                                if now - state.started >= args.limit:
                                    print("Session time limit reached.")
                                    break
                                if now - state.activity >= args.idle and state.status == "Listening" and not audio.speaking:
                                    print("Idle timeout.")
                                    break
                        finally:
                            audio.muted = True
                            audio.interrupt()
                            worker.cancel()
                            await asyncio.gather(worker, return_exceptions=True)
                finally:
                    stop.cancel()
                    await asyncio.gather(stop, return_exceptions=True)
                    selected = None
            except Exception as exc:
                print(f"Session stopped. {exc}", flush=True)
    finally:
        transport.close()


def seconds(value):
    n = int(value)
    if n < 1:
        raise argparse.ArgumentTypeError("expected a positive number of seconds")
    return n


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", nargs="?", choices=("run", "devices", "check", "prepare"), default="run")
    parser.add_argument("--mode", choices=("auto", "local", *CLOUD_MODES), default="auto")
    parser.add_argument("--language", choices=("auto", "ro", "en"), default="auto", help="local speech recognition language")
    parser.add_argument("--exhibit", type=int, choices=range(1, len(ITEMS)+1))
    parser.add_argument("--input", type=device_id, help="PortAudio input number or unique name")
    parser.add_argument("--output", type=device_id, help="PortAudio output number or unique name")
    parser.add_argument("--idle", type=seconds, default=45)
    parser.add_argument("--limit", type=seconds, default=300)
    parser.add_argument("--setup-key", action="store_true", help="save a project API key using a hidden prompt")
    args = parser.parse_args()
    logging.getLogger("pywhispercpp").setLevel(logging.WARNING)
    try:
        if args.setup_key:
            save_key()
        elif args.command == "devices":
            print(sd.query_devices())
            device_report(args)
        elif args.command == "prepare":
            print("Verified speech model:", local.prepare_model())
        elif args.command == "check":
            asyncio.run(check_audio(args))
        else:
            asyncio.run(console(args))
    except KeyboardInterrupt:
        print("\nGuide stopped.")
    except (RuntimeError, ValueError, OSError, sd.PortAudioError) as exc:
        print(exc, file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
