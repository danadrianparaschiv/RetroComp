# RetroComp collection website

[Explore the cabinet](https://danadrianparaschiv.github.io/RetroComp/)

An interactive concept for a black TROFAST display. Select a pictured object or open the object index to read the exhibit notes in English or Romanian. The cabinet is an illustration of the proposed arrangement. The catalog includes all thirteen systems, six accessories and three game cartridges. Each peripheral and cartridge links to its system.

## Working on the display

- Put sales figures in each record’s `sales` field in `item-references.js`. Include the source and state which models, markets and dates the figure covers in both languages. Flag estimates and distinguish shipments from sales. Mark unknown totals explicitly.
- Edit `catalog.js` to update model histories, references, inventory notes and illustrations. Each pair of translations is ordered English, then Romanian.
- Edit `item-references.js` for specifications, launch prices, manuals and sources. For each computer or console, use its catalog ID in `doomBySystem`, `webBySystem` and `linuxBySystem` to answer “Can it play Doom?”, “Can you browse the web?” and “Can it run Linux?” in both languages. Cite sources, mention any extra hardware or software, and link relevant demos in `videos`. Identify demonstrations that use emulation or a separate computer.
- Edit `commercials` in `gallery.js` to set the opening video for each gallery. Use the YouTube ID, English and Romanian captions and an optional `start` in seconds. Describe the actual footage when an original launch spot is unavailable.
- Add verified print ads to `printAds` in `gallery.js` with bilingual captions and a source link. Save the complete page as `assets/print-ads/<id>.webp` and a small preview under `assets/print-ads/thumbs/`. Preserve the original artwork and identify flyers, reprints and retail catalogue pages. These third-party materials retain their original rights. Accessories and cartridges inherit their system’s video and print ad unless they have their own entries. Photos or cabinet artwork follow the ads.
- Run `node --test tests/*.mjs` from this directory to check the galleries, bilingual system questions and ZX81 emulator.
- Each system has a clickable cabinet compartment. Records with a parent `system` appear in the full catalog and link to their system. For individual illustrations, set `artwork` to the square image filename in `assets/`. For the shared illustration, `artCell` selects one square of `assets/cabinet-print.webp`, numbered from zero across each row of the 4 × 4 image.
- Every record opens on its own page, for example [the ZX81 record](https://danadrianparaschiv.github.io/RetroComp/item.html?id=zx81). Existing `#object/<id>` bookmarks redirect to the corresponding page.
- `item.html` and `item.js` provide the shared page layout. Use the stable catalog ID (`item.id` in the renderer) when adding features for a particular exhibit.

## ZX81 emulator

Start the emulator from the Sinclair ZX81 item page. It runs the improved production 8 KB ROM with the collection’s 16 KB RAM expansion. Select the screen to use a physical keyboard or tap the on-screen keys. **Load .p file** opens a local ZX81 program snapshot.

The CPU, firmware credits, corresponding source and licenses are in [zx81/credits.html](zx81/credits.html). Run the ROM-level regression tests with Node 22.7 or later using `node --test tests/zx81.mjs`.

## Preview and publish

From the repository root, run `cd website`. Serve this directory with `python3 -m http.server 8000` and open [the local preview](http://localhost:8000/). The website uses plain HTML, CSS and JavaScript. The [Pages workflow](../.github/workflows/pages.yml) publishes this directory when website changes reach `main`. Existing item URLs keep the same path and query string.

For the first deployment from this layout, select **Settings → Pages → Build and deployment → Source → GitHub Actions** before merging the migration. The push to `main` then publishes the site. The workflow can also be run manually from `main`.

## Cabinet artwork

Each system uses a square ImageGen illustration in `assets/pixel-art/<id>.webp`. The backgrounds draw on the hardware and its games, from the Spectrum +2 cassette to the Wii Sports tennis court. Keep the top left clear for the number badge.

Accessories use cells from `assets/cabinet-print.webp`. The two PlayStation controllers share a model illustration and the three unidentified Famicom cartridges use the same unlabelled cartridge illustration. Each physical item has its own label and destination.

## Bilingual text guide

Open **Guide / Ghid** on the cabinet or any item page. The selected item comes from the rendered catalog record. Starter questions read the website catalog directly. Free-text questions go to a small Node service which reads the same `website/catalog.js` and `website/item-references.js`, including specifications, prices and specimen notes. The visitor can switch between Romanian and English in the conversation. Replies link to the relevant catalog pages.

### Local preview

From the repository root, serve the website with `python3 -m http.server 8000 --directory website`. In another terminal, with `OPENAI_API_KEY` set in the server environment, run `node guide-api/server.mjs` (Node 22.7+). Open the site at `http://localhost:8000`. The client uses port 8787 for the local API. Starter answers also work with the static server alone.

### GitHub Pages

Run `node guide-api/server.mjs` as a single Node service on an HTTPS host, deploying the repository so the service can read the website catalogs. Set these server environment variables:

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Server-side secret for the OpenAI Responses API. |
| `GUIDE_ORIGINS` | Allowed browser origins, comma-separated. Use `https://danadrianparaschiv.github.io` for the current site. |
| `PORT` | HTTP port supplied by the host. Defaults to 8787. |
| `GUIDE_MODEL` | Defaults to `gpt-5.4-mini`. Overrides must support Responses structured outputs and low reasoning effort. |
| `GUIDE_DAILY_LIMIT` | Maximum provider calls per UTC day per running process. Defaults to 200. This counter resets on restart. |

Set the GitHub Actions **repository variable** `GUIDE_API_URL` to the public endpoint, including `/api/guide`, and run the Collection website workflow. Deploy the API from the same revision whenever catalog data changes. With the variable empty, Pages offers the catalog starter questions and indicates that live chat is offline.

Free-text submissions send the question, selected item, site language and up to four previous exchanges to OpenAI alongside the public catalog. The guide keeps conversation history in page memory, sets `store: false` on provider requests, and does not log questions or replies. Run the backend regression tests with `node --test guide-api/guide.test.mjs`.
