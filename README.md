# RetroComp

RetroComp is a bilingual retro-computing exhibit. The physical display has two modules, the cabinet and its voice guide. The public website lets visitors explore the collection in English and Romanian.

| Start here | What you'll find |
| --- | --- |
| [Build the cabinet](display/cabinet/) | Proposed TROFAST layout, parts list, audio hardware, wiring, and assembly checks |
| [Run the voice guide](display/guide/) | Python application, Mac bench setup, tests, and the proposed Raspberry Pi installation |
| [Explore the collection](https://danadrianparaschiv.github.io/RetroComp/) | 21 item pages with specifications, launch prices, manuals, and a ZX81 emulator |
| [Work on the website](website/) | Static site source, catalog editing instructions, local preview, and Pages deployment |

## Licensing

RetroComp’s original code is available under the [MIT License](website/LICENSE-MIT.txt). The original cabinet instructions, diagrams, and drawings are available under [CC BY 4.0](LICENSES/CC-BY-4.0.txt). Photographs by Dan Adrian Paraschiv are © Dan Adrian Paraschiv, all rights reserved, including when embedded in a plan. See the [license map](LICENSE) for scope and third-party notices.

## Contributing files

Use the stable website item ID when adding a guide entry or an item photograph. The guide currently covers seven exhibits. Keep cabinet assembly photos with the build guide and reviewed item photos with the website assets.

Install Gitleaks 8.30 or later and run `git config --local core.hooksPath .githooks` once per checkout to enable the staged secret scan. Keep the voice guide key in the environment or in the guide's per-user configuration outside the repository. Keep recordings, transcripts, and camera originals local. Before adding photos, remove location and camera-owner metadata and check the image for addresses, private labels, and faces.
