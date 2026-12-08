<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 8, 2026: General to Image Explorer

## Roman's first images in the picture library, until NASA's library carries them

### Confirmed answers (Dec 8, 2026)

- NASA released the first science images of the Nancy Grace Roman Space Telescope on Dec 7, 2026, on the mission's
  website: <https://science.nasa.gov/mission/roman-space-telescope/first-images/> (news release:
  <https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/>).
- Checked Dec 8, 2026: NASA's Image and Video Library (`images-api.nasa.gov`, search "Roman", from 2026) holds no
  science image from Roman. Its Dec 7, 2026 items (`ACD26-0161-…`, "NASA Reveals First Roman Space Telescope Images at
  AGU 2026") are photos of the press event. The picture library with the Spacecraft filter set to Roman
  (`explore.html?craft=roman#library`) therefore shows none of the first images.
- Decided Dec 8, 2026 (the developer): until NASA's library carries them, the picture library shows Roman's first
  images from a short list checked by hand, first when the Spacecraft filter is Roman, each with NASA's credit line
  as given on its page (for example "NASA, STScI, Caltech/IPAC" for the Large Magellanic Cloud image) and a link to
  its NASA page; the list stops showing an image once the library has it (or the list is removed then).
- Done by General in the same change: Roman's card on the solar system map links to the first-images page ("NASA:
  Roman's first images") and its timeline lists the release, which also shows in the map page's "Spacecraft news".
- A weekly scheduled check (Mondays) reports when NASA's library adds Roman's science images.

### For Image Explorer

1. Check each image's page, file address, size and credit on NASA's site before listing it (`docs/DATA-SOURCES.md`);
   NASA's images are free to use with credit, and no new source or service reached by visitors' browsers is added
   unless the Privacy page lists it first (the pictures may be copied into the repository instead).
2. Build the list and its display in `image-explorer/`, with the empty, loading and error states.
3. Mark this handoff `Received` and `Done` at the top.
