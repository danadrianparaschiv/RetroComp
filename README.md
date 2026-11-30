# RetroComp

[Explore the cabinet](https://danadrianparaschiv.github.io/RetroComp/)

An interactive concept for a black TROFAST display. Select a pictured object or open the object index to read the exhibit notes in English or Romanian. The cabinet is an illustration of the proposed arrangement. The catalog includes all ten systems, six accessories and three game cartridges. Each peripheral and cartridge links to its system.

## Working on the display

- Edit `catalog.js` to update model histories, references, inventory notes and illustrations. Each pair of translations is ordered English, then Romanian.
- Each system has a clickable cabinet compartment. Records with a parent `system` appear in the full catalog and link to their system. Each record’s `artCell` selects one square of `assets/cabinet-shelves.jpg`, numbered from zero across each row of the 4 × 4 image.
- Every record opens on its own page, for example [the ZX81 record](https://danadrianparaschiv.github.io/RetroComp/item.html?id=zx81). Existing `#object/<id>` bookmarks redirect to the corresponding page.
- `item.html` and `item.js` provide the shared page layout. Use the stable catalog ID (`item.id` in the renderer) when adding features for a particular exhibit.

## ZX81 emulator

Start the emulator from the Sinclair ZX81 item page. It runs the improved production 8 KB ROM with the collection’s 16 KB RAM expansion. Select the screen to use a physical keyboard or tap the on-screen keys. **Load .p file** opens a local ZX81 program snapshot.

The CPU, firmware credits, corresponding source and licenses are in [zx81/credits.html](zx81/credits.html). Run the ROM-level regression tests with Node 22.7 or later using `node --test tests/zx81.mjs`.

## Preview and publish

Serve this directory with `python3 -m http.server 8000` and open [the local preview](http://localhost:8000/). The website uses plain HTML, CSS and JavaScript. GitHub Pages publishes the root of the `main` branch after each push.

## Cabinet artwork

ImageGen produced the illustrated compartments. The two PlayStation controllers share a model illustration and the three unidentified Famicom cartridges use the same unlabelled cartridge illustration. Each physical item has its own label and destination.
