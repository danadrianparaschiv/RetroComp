# RetroComp voice guide

A keyboard-operated bench prototype for the MacBook’s microphone and speakers. Enter starts a visitor session. In Realtime mode, speak whenever you have a follow-up, even while the guide is answering. Enter ends the session and clears the selected exhibit. The next visitor starts fresh.

The seven exhibits in [the guide catalog](retro_guide/catalog.json) use the IDs in [the website catalog](../../website/catalog.js). The prototype keeps an offline snapshot. The [software design](design.md) describes the proposed cabinet installation.

## Try it on a Mac

Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and PortAudio (with Homebrew, `brew install portaudio`). In `display/guide/`, run `uv sync --locked` to install the Python dependencies.

Double-click **Start Guide.command**. Press **Return** and allow Terminal to use the microphone when macOS asks. The guide displays **Listening** when ready. To check the audio route first, type `check` at the idle prompt. Say a few words during the three-second recording and listen to the immediate playback.

Try “Tell me about the PlayStation Classic,” then “Este o consolă originală?” You can also type a cabinet number from 1 to 7 before pressing Return. For example, select **1** and say “Câtă memorie are?” Use `list` for the exhibit names. Type `q` to quit.

To try a voice interruption, select **1** and start a Realtime session. Ask “Give me a detailed tour of the Sinclair ZX81.” While it answers, say “Wait, what year was it released?” The guide should stop and answer the new question. Press Return only when you want to end the session.

- **Local** uses multilingual Whisper on the computer, matches questions to the seven catalog entries, and speaks with the installed English or Romanian voice. Try model introductions, dates, memory, inventory status, or naming two exhibits for comparison. This mode supports a limited set of questions. Short proper names can be hard to recognize; selecting an exhibit number gives the next session that context.
- **Realtime** is the default cloud mode. GPT-Realtime listens and responds in English or Romanian, calls the local exhibit catalog, and keeps follow-up context for the visitor session. Starting the session sends microphone audio to OpenAI and can incur Realtime API charges.
- **Live** uses GPT-Live for open-ended conversation and a Responses backend for read-only catalog lookup. During an active session, microphone audio goes to OpenAI. Voice time and delegated model use can incur API charges. The guide opens the cloud connection when a visitor starts a Live session.

### Enable cloud voice

From this directory run the following command and enter an OpenAI project API key at the hidden prompt.

```sh
./Start\ Guide.command --setup-key
```

The command writes the key to `~/.config/retro-ai/secrets.env` with owner-only permissions. You can also set `OPENAI_API_KEY` in the launching terminal. With a saved key, the launcher selects `realtime`. Without a key, it selects `local`. At the idle prompt, type `realtime`, `local`, or `live` and press Return to select a mode. Press Return again to talk.

Realtime uses `gpt-realtime` with a direct, read-only catalog tool. Live uses `gpt-live-1` and requires access to that model and its Responses backend. The Live backend defaults to `gpt-6-luna`; set `RETRO_BACKEND_MODEL` to select another compatible Responses model for your project. Model history and specimen notes come from a snapshot of the cabinet catalog in `retro_guide/catalog.json`. It includes provenance links and proposed exhibit numbers. Update the snapshot when inventory is verified. [OpenAI Realtime conversation guide](https://developers.openai.com/api/docs/guides/realtime-conversations) · [OpenAI voice WebSocket guide](https://developers.openai.com/api/docs/guides/voice-websockets) · [OpenAI Responses delegation](https://developers.openai.com/api/docs/guides/live-delegation)

## Devices and session controls

```sh
./Start\ Guide.command devices
./Start\ Guide.command check
./Start\ Guide.command --mode local --exhibit 1
./Start\ Guide.command --mode realtime --input 'MacBook Pro Microphone' --output 'MacBook Pro Speakers'
```

The normal launch uses the current OS defaults. You can select devices by name or the number printed by `devices`. If macOS previously denied access, enable the launching app in **System Settings → Privacy & Security → Microphone** and reopen it.

By default a session ends after 45 idle seconds or five minutes total. Use `--idle` and `--limit` to set those bounds in seconds. Use `--language ro` or `--language en` to fix the local recognizer’s language for a noisy bench test. The default detects the language on each turn.

Realtime uses a full-duplex stream. A local WebRTC echo canceller uses the guide’s speaker signal to remove echo from the microphone. When OpenAI detects new speech, the guide drops queued audio and sends the playback cutoff so unheard words are removed from the conversation. Local and Live mute the mic during replies and briefly afterward to let room echo fade.

Visitor audio and transcripts stay in memory on this device during the session. Local synthesis briefly writes generated replies to an automatically removed temporary WAV. Live requests set `store: false`; the provider’s applicable data policy still applies. A device or network failure ends the session and returns control to the visitor.

## Move to Raspberry Pi

On **64-bit Raspberry Pi OS**, start in a checkout of this repository. The lockfile specifies the Python dependencies for both platforms. The Python audio path uses PortAudio on macOS and Linux. The Pi uses eSpeak NG for local spoken replies.

Install `uv` on the Pi, then run:

```sh
sudo apt install libportaudio2 espeak-ng libgomp1
cd display/guide
uv sync --locked --python 3.12
uv run --locked python -m retro_guide devices
uv run --locked python -m retro_guide check
uv run --locked python -m retro_guide
```

Set the USB microphone as the system input and the paired Bluetooth speaker as the output in the same user audio session. Use the PipeWire/ALSA default or plug device for rate conversion if a raw hardware device rejects 16 or 24 kHz. Use `--input` and `--output` to override the defaults. For Realtime or Live, configure a key on the Pi. For Local, the first run downloads the 181 MiB multilingual Whisper model and verifies its SHA-256. You can fetch it in advance with `uv run --locked python -m retro_guide prepare`. [Whisper model source](https://huggingface.co/ggerganov/whisper.cpp)

The keyboard is the Talk control for this bench build. GPIO controls and the physical display are later integration steps. Repeat the voice interruption test with the Pi’s actual microphone and speaker. Bluetooth buffering and the cabinet acoustics can change both echo cancellation and the time it takes to hear the guide stop.

## Bench verification

```sh
uv run --locked python -m unittest discover -s tests -v
```

These tests exercise bilingual catalog follow-ups, speaker-to-mic gating, cloud session negotiation, catalog lookup, and interruption during both generation and buffered playback. A real visitor session checks microphone level, room echo and intelligibility. A session with an API key checks account access and live cloud audio.
