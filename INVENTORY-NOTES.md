# Design.for.art archive inventory

Prepared 28 November 2026 from local files. The inventory does not include `.codex-attachments`, private account data, third-party reference screenshots, or video-development frames.

## Verified files

`inventory.json` contains 156 distinct main artworks from `Mythology Series`: 68 First studies, 20 Volume 02, 20 Volume 03, and 48 Daily studies. Every candidate decodes successfully and measures 1080 × 1350 pixels (4:5). Original files total about 373.5 MB. Preserve originals privately; ship resized/optimized gallery assets without cropping.

Deduplication uses SHA-256 of file bytes and decoded RGB pixels. No duplicate main images were found by either exact method. Four root `-detail` variants are excluded from the main exhibition count, regardless of whether their bytes differ. They can become optional detail views if their relationship is reviewed later.

All 156 candidates were viewed at contact-sheet scale during this pass. These views confirm the broad compositions and consistent hazy, grainy visual direction. They do not establish that every hand, instrument, face, or religious attribute is correct at full resolution. Do not describe this as an individual full-resolution quality approval.

## Titles, captions, process notes

88 files have matched caption-sheet entries: all 40 Volume 02/03 posters and all 48 daily posters. Their titles, scene descriptions, complete captions, and caption-source paths are retained in the JSON. Where a daily caption sheet has batch-level source/art-direction notes, those notes are retained under `batch_notes`; they are not falsely assigned to one specific scene.

The 68 root posters have filename-derived titles. No root caption or prompt sheet was found. These names should be treated as descriptive catalog labels, not verified canonical titles or recovered original prompts. Volume prompt-sheet paths are recorded under `process_source`; exact individual prompt blocks have not been parsed.

Older Volume 02/03 caption sheets credit `@townfor.artist`, the previous handle in the chat. Newer daily sheets credit `@design.for.art`. Preserve these archived captions as source material. The gallery can use the current Design.for.art identity in its own attribution line without claiming the archived captions already used that identity.

Daily batch folders cover 16–27 November inclusive. The 18 and 23 November slots were backfilled on 28 November; their own production notes explain this. Folder dates are batch labels, not independently verified creation timestamps. Do not publish them as exact creation dates. No 28 November nightly batch is present in this inventory.

## Exclusions and gaps

The JSON lists 13 excluded raster files: six profile identity experiments, four detail variants, two volume preview contact sheets, and one video sky plate. The whole `Video previews` directory remains out of scope, including media types beyond these raster files. No final approved Hanuman video was found or included.

Four additional paintings exist in `Hanuman Posters`: Above the Monsoon, The Snow Pass, The Stepwell, Under the Banyan. They are recorded separately in `supplemental-candidates.json`, outside the 156 count. The Snow Pass composition matches the Hanuman image shown in the project chat. All four look consistent with the project at contact-sheet scale, but this pass did not recover original caption sheets or generation provenance for that directory. Primary agent should decide inclusion using the broader chat context; do not silently label these fully verified.

No local CNAME or obvious Design.for.art-named repository/domain configuration was found in a bounded filename and top-level git-config scan. Existing top-level repositories have unrelated names. This does not prove no remote repository or DNS setup exists; connected GitHub/hosting checks are still required.

## Suggested exhibition groupings

The chronological volume labels are reliable archival collections. For spatial discovery, add curated paths across those collections rather than replacing provenance:

- **The vast**: Krishna Under Govardhan, Ganpati The Mountain Gate, Varaha The Waterline, Bhima & Hanuman The Revealed Form, Agastya & Vindhya The Bowed Pass. Extreme changes in scale make depth navigation relevant.
- **The threshold**: Sita The Ashoka Grove, Vibhishana The Seaward Gate, Meenakshi The Emerald Hall, Revati The Missing Age, Karaikkal Ammaiyar The Last Stair. Doorways, stairs, courts and passages provide a spatial thread.
- **The offering**: Shabari & Rama A Handful of Fruit, Sudama A Handful of Rice, Shibi The Unbalanced Scale, Kannappa The Water Offering, Rukmini The Folded Letter. Small actions and material details reward a quiet close view.
- **The elements**: Agni Fire in the Rain, Ganga & Bhagiratha The River in the Sky, Vayu The Dust Line, Indra & Airavata The Storm Front, Maruts The Thunder in the Hills. Water, fire, clouds and terrain carry the figures.

These four are curatorial proposals grounded in the inspected images, not original source collection names. Keep a complete flat index with all works and use a small number of anchors in the 3D entrance so the exhibition does not become 156 competing floating cards.
