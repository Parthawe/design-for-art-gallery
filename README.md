# Design.for.art — A study in scale

A spatial exhibition and searchable archive of 156 mythological image studies.

## Run

```sh
npm install
npm run build
npm run dev
```

Open http://localhost:4173. The committed `dist/art` directory contains optimized, uncropped WebP derivatives. No source PNGs, third-party reference screenshots, private account data or experimental video frames are included.

`src/` holds the interface. `catalog.json` holds IDs, titles, archival collections, scene notes where recovered, original-file hashes and archive-relative provenance. `PLAN.md` records the creative directions and references. `INVENTORY-NOTES.md` records exclusions and review limits.

The build uses the committed public catalog and derivatives on a fresh clone. When a private local `inventory.json` is available, it can regenerate derivatives from the original archive. This private inventory is intentionally ignored because it contains machine-specific absolute paths.

## Navigation

- Exhibition: four curated paths, each with five works placed in depth. Use the slider, arrow buttons or left/right keys on the stage.
- Index: all 156 works, with text search and archival collection filtering.
- Full-frame viewer: uncropped image, scene note, process/provenance panel, previous/next controls and shareable `#work/<id>` links.
- Mobile and reduced motion: flat exhibition by default; a visitor can toggle spatial view. The full index is always present.
- Keyboard: focus-visible controls, native dialog focus containment, Escape to close and arrow-key artwork navigation.

## Content and review

All 156 main works decode as 1080 × 1350 and are distinct by file-byte and decoded-pixel SHA-256. Visual inventory review was at contact-sheet scale, not a full-resolution anatomy or religious-iconography approval. 88 works have recovered caption-sheet notes; 68 earlier works use descriptive catalog titles. Folder labels are not verified creation timestamps.

Four supplemental Hanuman images remain excluded pending provenance verification. Profile experiments, detail variants, contact sheets and video-development frames are excluded. No finished Hanuman video is represented here.

The four exhibition paths are new curatorial arrangements, not original archival collection names.

## Attribution and reuse

Art by Design.for.art, made with AI image tools. Creative interpretations of mythology, shared with respect for Hindu traditions; not authoritative religious depictions. © 2026 @design.for.art. All rights in copyrightable contributions reserved, subject to applicable law. Ask before reposting, modification or commercial use. No open-source license is granted to the artworks by publishing this repository.

## Further experiments

1. A scale ruler comparing human silhouettes beside selected compositions without altering the originals.
2. An atmosphere atlas arranged by light temperature and haze density rather than character name.
3. An opt-in listening study with cleared field recordings and restrained instrumentation.
