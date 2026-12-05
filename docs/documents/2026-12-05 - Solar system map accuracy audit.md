<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Solar system map accuracy audit

Dec 5, 2026. Every kind of object on the solar system map (`map/`) compared with NASA/JPL Horizons and with the kind of
place it can be, after the path of the Roman telescope was drawn as a huge arc round the Earth on Dec 4, 2026. The
check that came out of it, `dev/check_accuracy.mjs`, now runs before every push and on GitHub (`docs/CHECKS.md`, "The
accuracy check").

## Method

- **Reference values:** positions copied from NASA/JPL Horizons for Dec 5, 2026, 00:00 TDB (ecliptic and mean equinox of
  J2000): the eight planets relative to the Sun, the Moon relative to the Earth, Juno, Voyager 1 and New Horizons
  relative to the Sun, the James Webb Space Telescope relative to the Earth, and the Lunar Reconnaissance Orbiter
  relative to the Moon (`dev/accuracy_reference.json`).
- **The map's own code** (`spacecraft/spacemap.js`) computes the same positions at the same moment from the data files
  the site serves, and every path line the map can draw.
- **Limits by kind:** every one of the 106 spacecraft at today's date, and every point of its path, against where its
  kind of craft can be.

## Results

| Object | The map against Horizons | Within | Note |
|---|---|---|---|
| Mercury | 17″ (5,000 km) | yes | JPL Table 1, nominal 15″ |
| Venus | 1″ (2,000 km) | yes | nominal 20″ |
| Earth | 0.4″ (6,000 km) | yes | the map's Earth is the Earth–Moon barycentre, up to 4,700 km from the Earth's centre |
| Mars | 10″ (16,000 km) | yes | nominal 40″ |
| Jupiter | 91″ (479,000 km) | yes | nominal 400″ |
| Saturn | 265″ (1.8 million km) | yes | nominal 600″ |
| Uranus | 0.7″ (768,000 km, along its distance) | yes | nominal 50″ |
| Neptune | 31″ (676,000 km) | yes, by the check's margin | above JPL's nominal 10″ |
| The Moon | 26 km | yes | 70 km before the time-scale fix below |
| James Webb (from the Earth) | 1.9 km | yes | |
| LRO (from the Moon) | 0.3 km | yes | 115 km before the time-scale fix |
| Voyager 1 (from the Sun) | 27 km | yes | samples every 30 days |
| New Horizons (from the Sun) | 44 km | yes | samples every 10 days |
| Juno (from the Sun) | 5,739 km | yes, by the check's margin | samples every 4 days; see open item 1 |

Every spacecraft at today's date is inside the limits of its kind (L1 and L2 craft, satellites between perigee and
apogee, lunar and Mars orbiters, the rover on Mars's surface, the Voyagers and New Horizons at their distances), and
every path line passes through its craft and stays in its region.

## Fixed on Dec 5, 2026

1. **The paths of craft near L1 and L2** (Roman, James Webb, Euclid, SOHO, ACE, Wind, Aditya-L1, IMAP, DSCOVR,
   SOLAR-1, Carruthers) are drawn turning with the Earth–Sun line, so they show the loop around the point instead of
   an arc of the Sun's direction.
2. **The time scale of Horizons' samples:** Horizons gives sample times in TDB, 69.184 s ahead of the map's UTC clock.
   Read as UTC, every craft from Horizons was shown where it was 69 s earlier: 115 km for a lunar orbiter, about
   235 km for a Mars orbiter and up to 13,000 km for Parker Solar Probe near the Sun. The samples are now moved to
   UTC when they are read, and the Moon's theory is given dynamical time.
3. **Lunar and Mars orbiters on other dates:** their samples cover two days around today; on a date outside them the
   map keeps the craft at its planet and no longer draws a path line from another day's samples.

## Open items, and what was done with them (later on Dec 5, 2026)

1. **Juno:** asked for relative to Jupiter every 30 minutes (`spacecraft/fetch_spacecraft.py`), and drawn around the
   map's Jupiter, which now comes from Horizons too. Juno is still working: NASA lists it as an active mission, and
   reports from 2026 describe its second extended mission, begun in October 2025, and a pass of the moon Thebe on
   May 1, 2026; the map keeps it among the working spacecraft.
2. **The planets** and the Earth's centre come from Horizons, daily, 60 days back and a year ahead (`positions.json`
   "planets", read through `planetPosition` in `asteroid-tracker/orbit.js`); JPL's approximate elements are used only
   outside those days. The map's Earth is now the Earth's centre, not the Earth–Moon barycentre.
3. **The four craft missing:** TESS now comes from Horizons (−95), every hour. Tianwen-1, Tianwen-2 and Chang'e-7 are
   not in Horizons and China's space agency publishes no trajectory; the map's "How to read this" says so.
4. **Lunar and Mars orbiters away from today:** their card says that their position is known only around today and
   that they are shown at their world's centre.
5. **Satellites far from today:** unchanged; "How to read this" explains how far from today each kind of position
   holds.
6. **A lasting comparison with Horizons:** done in the spacecraft job itself: each craft's `check` position, half-way
   between two samples, compared by `dev/check_accuracy.mjs` on every run.

These take effect with the first run of the spacecraft job after the change (it runs after every change to its script
or the catalogue), which is checked by the accuracy check before anything else is built on it.

## Where Roman's first images will appear

NASA releases Roman's first images on Dec 7, 2026, at 3:30 p.m. Eastern, and posts them on its Roman website at the
same time. The site's picture library reads NASA's Image and Video Library (images.nasa.gov), which holds Roman's
launch and hardware pictures (358 under the keyword "Nancy Grace Roman Space Telescope" on Dec 5, 2026) but not its
September test image: science pictures reach that library later than NASA's mission pages, or not at all. Roman was
added to the library's Spacecraft filter (`image-explorer/craft-pictures.json`), so the first images show there and on
Roman's card as soon as NASA adds them to the library; whether and when NASA does so is checked on Dec 8, 2026.
