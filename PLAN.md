# Design.for.art — exhibition plan

## Directions considered
1. Spatial exhibition: move through related images at different depths. Strongest fit for work built around scale; needs a direct, accessible alternative.
2. Reading room: collection chapters with long process notes. Good for context, weaker as a first encounter.
3. Photographic archive: fast full index. Essential for retrieval, less distinctive as an exhibition.

## Selected direction
A spatial exhibition with four curated paths, a complete searchable index, and uncropped full-frame views. Dark umber ground, warm paper labels, large serif chapter names. No simulated temple, decorative floating UI, or artwork crops. Scroll advances through planes in depth; numbered waypoints and keyboard navigation make the path explicit. Mobile and reduced-motion visitors receive a flat exhibition by default.

## Content
156 unique local project-generated main works. Preserve 4:5 aspect ratio. Ship optimized WebP derivatives, retain hashes and archive-relative provenance in catalog. Caption-derived titles and notes where known; descriptive filename labels otherwise. Third-party screenshots, profile tests, video frames and four uncertain supplemental files stay excluded. The inventory was visually checked at contact-sheet scale; individual anatomy approval is not claimed.

## References
- New Art City: https://newart.city/ — navigable exhibitions.
- ART+COM, floating.numbers: https://artcom.de/en/?project=floating-numbers — interaction unfolds information.
- Warburg / Cornell: https://warburg.library.cornell.edu/about/ — image relationships across an atlas.

## Delivery
Build a static site. Test index, search, deep links, keyboard dialog, spatial controls, phone layout, reduced-motion fallback and image loading. Publish a separate Sites entry point. Keep existing sites and domain untouched. Put source and public catalog on GitHub in a new standalone repository. Repository creation is available through the signed-in browser and Git SSH authentication works.

## Next experiments
- A scale ruler: place tiny human silhouettes beside selected works to compare perceived scale without altering originals.
- An atmosphere atlas: arrange work by warm/cool light and haze density rather than character name.
- A paired listening study: an opt-in sound room comparing silence, wind and restrained instrument recordings with cleared rights.
