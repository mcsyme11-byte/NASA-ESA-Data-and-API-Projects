<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# NEDAP Ground Station (NGS)

The **NEDAP Ground Station (NGS)** is the project's own receiving station: an antenna mast on the house's back gable
wall, a small Linux computer (a mini PC) and its software-defined radios indoors, and a data repository that carries what the station receives to the NEDAP
site. Where every other part of the site shows data published by NASA, ESA and others, NGS shows data received
first-hand: full-Earth pictures straight from a GOES weather satellite, Meteor weather pictures of passes overhead,
pictures sent down from the International Space Station during ARISS events, and observations of small satellites
for the SatNOGS network. It adds to the site's sources and replaces none of them: the agencies' data covers the whole
planet, while the station sees only its own sky.

**Status: planned** (decided Dec 4, 2026). The parts are chosen and priced (`ground-station/BUDGET.md`); nothing is
ordered yet. The station's page on the site (`ground-station/`) was built on Dec 11, 2026 from the mock-up the
developer approved on Dec 4, and is kept off the site until the station has data (below, "The page on the site"). Its data
repository, [`NEDAP-NGS-Data`](https://github.com/mcsyme11-byte/NEDAP-NGS-Data), was set up on Dec 4, 2026. The
work is looked after by the NGS chats, in their own Claude Project since Dec 7, 2026 (NGS General, Build & Install,
Station Software, Data & Publishing, Repo/Files Maintenance, Finance); its to-dos are section 7 of `docs/ROADMAP.md`.

The name is written in full, "NEDAP Ground Station (NGS)", the first time on each page: NGS also stands for NOAA's
National Geodetic Survey.

## What the station receives

| Signal | Satellite | Frequency | Antenna | Amplifier at the antenna | Published on the site |
|---|---|---|---|---|---|
| HRIT full-Earth pictures and EMWIN bulletins | GOES-18 (West, 137.0° W) or GOES-19 (East, 75.2° W), chosen by the sky check | 1694.1 MHz (L-band) | Discovery Dish with its L-band feed | Built into the feed (two LNAs and filters, about 38 dB) | The latest full-Earth pictures, all day and night |
| LRPT weather pictures | Meteor-M N2-3 and N2-4 | About 137.1 and 137.9 MHz (they change; checked before use) | Diamond DP-KE137 QFH (127–139 MHz) | Nooelec SAWbird NOAA (20 dB, about 80 mA) | The pictures of each pass, a few a day |
| ISS SSTV pictures | The International Space Station, during announced ARISS events | 145.800 MHz | EggNOGS, 145.9 MHz board | RTL-SDR Blog Wideband LNA V2 behind a GPIO Labs 144–148 MHz bandpass filter (decided Dec 11, 2026; the SAWbird+ 2m is no longer sold) | The pictures received during each event |
| ISS packet radio (APRS) | The International Space Station | 145.825 MHz | Same as SSTV | Same | **Counts only** ("packets heard this week"), never the messages |
| Amateur and CubeSat telemetry | Many, scheduled by the SatNOGS network | About 435–438 MHz | EggNOGS, 436.5 MHz board | Uputronics 435 MHz filtered preamp | The station's observations, shared with SatNOGS under CC BY-SA 4.0 |
| Later (planned Dec 7, 2026): aircraft (ADS-B) | Aircraft, not satellites | 1090 MHz | A 1090 MHz vertical antenna at the end of the crossarm | A filtered 1090 MHz LNA, bias-tee powered | **Statistics only** (aircraft heard per hour and day, busiest hours, records), never callsigns, registrations, tracks or positions, until the legal check allows more |
| Later (planned Dec 7, 2026): meteor radar | Echoes of a distant FM broadcast station off meteor trails | An FM channel (88–108 MHz) chosen by listening | A small FM-band Yagi pointed at the transmitter | None at first | Meteors per hour, shower nights against normal nights, echo spectrograms; never the station's program, and never which transmitter is used |
| Later (planned Dec 7, 2026): the sky camera | The sky itself (aurora, meteors, clouds, stars) | Visible light | A Raspberry Pi HQ camera with a 1.55 mm fisheye lens under a dome, at the top of the mast, with a TSL2591 light sensor for sky brightness (added Dec 11, 2026) | None | The latest frame, tonight's timelapse, last night's keogram, star trails and meteor count |
| Later: the hydrogen line | The Milky Way (radio astronomy) | 1420 MHz | The same dish with a hydrogen-line feed | In the feed | A small radio-astronomy section (not in the first order) |

Not received or not published: NOAA's APT broadcasts (ended in 2025), Inmarsat messages (private), Metop and other
polar HRPT (needs a tracking rotator), and anything addressed to specific people.

## How a picture gets from space to the site

| Step | Where | What happens |
|---|---|---|
| 1. The antenna | The mast | Collects the satellite's signal. A geostationary GOES satellite stays at one point in the sky, so the dish is aimed once; the polar satellites and the ISS cross the sky in a few minutes, so their antennas are omnidirectional and never move. |
| 2. The amplifier (LNA) | The mast, at the antenna | Boosts the weak signal before the long cable can weaken it, and filters out strong nearby signals such as FM radio. |
| 3. The coax | The mast, the wall, the wall entry | About 25–35 m of RG6 carries the signal down to the station box, and carries power up to the LNA on the same wire (a bias tee). A ground block at the wall entry protects the house. |
| 4. The radio (SDR) | Station box | An RTL-SDR dongle turns the signal into numbers the computer can read. Each antenna has its own radio, so all four can receive at the same time. |
| 5. The station computer (mini PC) | Station box | Decodes the numbers into pictures and data (proven decoders first, then the project's own, chain by chain; the SatNOGS client), resizes the pictures for the web and removes their metadata, checks every file (`dev/check_data.py`) and uploads them. |
| 6. NEDAP-NGS-Data | GitHub | Holds the published pictures and `index.json` on its `data` branch. |
| 7. The NGS page | The NEDAP site | Reads `index.json` and shows the newest results beside the agencies' data. |

## The station's layout

- **The mast (decided Dec 7, 2026):** one grounded, galvanized steel mast on the house's back gable wall, near the
  peak, held off the wall by two stand-off brackets lag-bolted into the wall framing; nothing is fixed to the roof.
  The dish sits lower on the mast, aimed south at the GOES satellite; the three omnidirectional antennas sit higher,
  on the mast and a crossarm, spaced apart so they do not affect one another. The LNAs that are not built into an
  antenna sit in bought weatherproof (IP65) boxes right at their antennas. The planned additions (Dec 7, 2026) put
  the sky camera at the very top, the 1090 MHz antenna at the end of the crossarm and the meteor-radar Yagi lower on
  the mast.
- **Cables (decided Dec 7, 2026):** one RG6 coax run per antenna, about 25–35 m each, cut from one spool: under the
  gable's roof-edge trim to the back corner, down the corner in PVC conduit, along the side wall at about head
  height, each with a drip loop, and each through a ground block where it enters the house. Never along the soffit, in
  the gutter or over the roof. One ground wire runs from the mast.
- **Wall entry:** a new hole made for these cables only, beside the electricity meter, sealed after the cables are
  through. Never a furnace air intake, a vent or a gas line opening, and not the existing opening that carries other
  services.
- **Station box (indoors):** the station computer (a mini PC), the four radios, the two external bias tees with
  their 5 V supply, and the coax ends. It sits off the floor and clear of the furnace and its flue,
  with a wall outlet for power, through a surge protector, and a short Ethernet cable to a powerline
  adapter, which carries the network through the house wiring to the router (decided Dec 6, 2026).
- **No cable to any other computer:** the station runs on its own, day and night. It is checked from any computer on
  the home network through its status page or a remote login.

## The antennas

All four are bought; 3D printing is used only for what no bought part does (decided Dec 4, 2026).

| Antenna | Type | How it is obtained |
|---|---|---|
| Discovery Dish with the L-band weather feed | A 3-petal aluminium dish with a filtered, amplified feed | Bought (KrakenRF, through Mouser Canada); the feed comes with 6 m of LMR-240-equivalent coax |
| Diamond DP-KE137 | Quadrifilar helix (QFH), right-hand circular, 127–139 MHz, about 1 m long | Bought ready-made |
| EggNOGS, 145.9 MHz | Two loops fed 90° apart (an "eggbeater"), on a 2-inch PVC mast | Bought kit (phasing board, balun, stainless hardware, PVC cap); the loops, the ground plane and the PVC pipe are supplied and assembled by the developer |
| EggNOGS, 436.5 MHz | The same design for the 70 cm band | As above |

Each EggNOGS kit carries one band's phasing board, so the two bands are two kits. Both are ordered with the Type-F
connector, which takes the RG6 coax directly.

## Cables and power

**The coax is RG6 with a solid bare copper centre conductor** (not copper-clad steel), one 1,000 ft (305 m) box for
the four runs (168 m), with compression F connectors. RG6 loses less signal than LMR-240 at 1.7 GHz (Belden 7916A,
nominal: 7.8 dB per 100 ft at 1450 MHz; Times Microwave LMR-240: 9.9 dB per 100 ft at 1500 MHz) and costs a fraction
as much. Its 75 Ω against the radios' 50 Ω costs about 0.2 dB at each end, negligible here.

Signal lost in one 42 m run (the first estimate; the measured route of Dec 7, 2026 is 25–35 m, so these figures are
the worst case), against the gain of the amplifier at the antenna:

| Run | Lost in 42 m of RG6 | Amplifier gain at the antenna | Margin |
|---|---|---|---|
| GOES, 1694 MHz | About 11.5 dB, plus 2.1 dB in the feed's own 6 m cable | About 38 dB (in the feed) | Ample |
| Meteor, 137 MHz | About 2.8 dB | 20 dB (SAWbird NOAA) | Ample |
| ISS, 145.9 MHz | About 2.9 dB, plus about 2.8 dB in the filter before the LNA | The Wideband LNA V2's gain (not stated by its maker at 145 MHz; measured on delivery) | Good |
| SatNOGS, 436.5 MHz | About 5.2 dB | The Uputronics preamp's gain (checked on delivery) | Good |

Loss per 100 ft interpolated from Belden 7916A's nominal figures (2.6 dB at 211 MHz, 4.1 dB at 500 MHz, 7.8 dB at
1450 MHz, 8.6 dB at 1800 MHz).

**Power for the amplifiers comes up the coax (bias tees), sized to each amplifier** (decided Dec 4, 2026). The
RTL-SDR Blog V4L's own bias tee gives 4.5 V and at most 180 mA, and 42 m of cable is a loop of about 1.8 Ω (18 AWG
copper and an estimated shield resistance):

| Amplifier | Current | Voltage lost in 42 m | Powered by |
|---|---|---|---|
| SAWbird NOAA (Meteor) | About 80 mA (Nooelec's product page) | 0.14 V | Its radio's own bias tee (about 4.35 V at the amplifier) |
| Uputronics 435 MHz preamp (SatNOGS) | About 50 mA (to confirm on delivery) | 0.09 V | Its radio's own bias tee (4.4 V at the amplifier) |
| Wideband LNA V2 (ISS) | Not stated by its maker (a reseller gives 150 mA) | Up to 0.27 V | An external bias tee on a regulated 5 V supply (about 4.7 V at the amplifier) |
| Dish feed (GOES) | About 200–240 mA | Up to 0.43 V | An external bias tee on the same 5 V supply (about 4.6 V at the feed) |

The dish feed draws more than a radio can give, and the 2 m LNA's current is not stated by its maker (a reseller gives 150 mA, close to the radio's limit), so they get external bias tees (DC injectors) from one 5 V
supply in the station box, and their radios' own bias tees stay off. Every amplifier runs on 3.3–5 V or less (3.3–5 V for the
SAWbird series, 3–5 V for the Wideband LNA V2), so all four get enough. The voltage at each antenna end is measured during the first tests.

## The station computer and software

- **A mini PC with an Intel N150 processor, 16 GB of memory and a 500 GB SSD** (decided Dec 7, 2026, in place of the
  Raspberry Pi 5 planned on Dec 4). It is roughly 1.5 to 2 times as fast as a Pi 5, which leaves room for the
  project's own decoders, arrives assembled with its SSD and power supply, and costs about CA$45 more than the Pi 5
  kit with its SSD kit. It runs Debian Linux in place of the Windows it ships with, and is reached over the home
  network from the developer's computer; no screen, keyboard or Microsoft account is needed after setup.
- **Four RTL-SDR Blog V4L radios**, one per antenna, one per USB 3 port. Each radio draws 250–270 mA, and two of
  them also power a small amplifier (about 130 mA together), well within the 900 mA each USB 3 port supplies. The
  planned ADS-B and meteor-radar radios (Dec 7, 2026) need more ports than the computer has, so a powered USB hub is
  part of that later order. The sky camera has a Raspberry Pi of its own at the top of the mast, powered over its network cable
  (PoE).
- **Software (decided Dec 7, 2026: as much as possible written for the project):** the station starts on proven
  decoders (SatDump for GOES HRIT, Meteor LRPT and SSTV), so it publishes from the first day; each chain is then
  replaced by the project's own decoder, run beside the proven one until their outputs match. Kept as they are: the
  radio driver (librtlsdr) and the SatNOGS client, which the SatNOGS network requires. Written for the project: the
  decoders, the scheduling, the sky camera, the meteor radar and the NGS upload
  in `NEDAP-NGS-Data/station/` (collect, prepare, prune, check, push, queue when offline), with a status page on the home
  network.
- **Bring-up order:** GOES first (it never moves, so it is the easiest to test), then Meteor and the ISS, then
  SatNOGS. All the parts are bought together; they are brought into service one at a time.

## From the station to the site

The station publishes to its own public repository, `NEDAP-NGS-Data`, and the site reads it the way it reads any
other source. Its rules are in that repository's `docs/`:

- **Two branches.** `main` holds the documents, the checks and the station's software, with its history kept. `data`
  holds only the published data (`index.json` and the files it lists) and is rebuilt as a single commit on every
  upload, so old pictures leave the repository completely and its size stays bounded.
- **Each upload** happens after a pass or a batch (at most every 15 minutes for GOES), with pictures resized for the
  web and their metadata removed, the old ones pruned to a 7-day window (300 MB at most), and every file checked by
  `dev/check_data.py` before the push. When the internet is down, uploads wait in a queue and are retried; nothing is
  lost or doubled.
- **The format** is schema 1 of `index.json` (`docs/FORMAT.md` in `NEDAP-NGS-Data`); the site reads it from
  `https://raw.githubusercontent.com/mcsyme11-byte/NEDAP-NGS-Data/data/index.json`, which GitHub caches for about
  5 minutes.
- **The station's key** writes only to `NEDAP-NGS-Data` and is kept only on the station.
- The Data Updates chat adds an "NGS" entry to the site's daily health check once the station uploads, so the control
  room shows whether it is online, its last picture and any failed passes.

## Privacy and the law

- **The station's location is never published**, in any form: not in pages, data files, file metadata, photos, commit
  messages or documents. Pictures are published without metadata; SatDump's product files, which can hold the
  position, are never uploaded; Meteor and ISS times are published to the hour only, because exact pass times and a
  satellite's orbit give away where a station is; no pass predictions are shown for the station. SatNOGS shows each
  station's position on its own public page, rounded by its owner; NGS enters it rounded to one decimal (about 11 km)
  or coarser, and whether the site names its SatNOGS page is the developer's decision.
- **Only signals broadcast for the public are published.** In Canada, listening is not prohibited, but divulging or
  using non-broadcast radiocommunications without the senders' permission is an offence under the Radiocommunication
  Act; broadcasting is exempt (ISED). Weather-satellite broadcasts, amateur-satellite telemetry and ARISS SSTV events
  are published; ISS packet radio carries other people's call signs and positions, so only counts are published.
- **ADS-B (planned Dec 7, 2026)** is not broadcasting: under subsection 9(2) of the Radiocommunication Act, no one may
  intercept and use or divulge a radiocommunication other than broadcasting, except as prescribed or with the
  originator's permission (Justice Laws, the Act as current to 2026-05-26). No ISED guidance specific to aircraft data was found
  (Dec 7, 2026), so the question was put to ISED; nothing from ADS-B is published before its answer, and then
  aggregate statistics at most (no callsigns, registrations, tracks, positions, coverage map or range ring) unless the
  answer allows more.
- **The meteor radar** records only the timing, strength and length of echoes, never the program it reflects; which
  transmitter it uses is kept private, because its direction narrows down the station's area.
- **The sky camera** pushes its pictures outward only; its own web page is never opened to the internet. The
  pictures carry no location overlay and no metadata (decided Dec 7, 2026: the sky itself is not a location concern).
- **Photos of the station** show the hardware only: no house, street, skyline or landmark.
- **Receive only.** The station never transmits, so it needs no radio licence.

## Safety

- Work at height is never done alone: from a scaffold or a stabilised ladder with a helper, the mast and antennas
  raised by rope, always well clear of the electrical service wire, on a dry, calm day.
- The mast and every coax run are grounded (a ground block on each run at the wall entry), following the Canadian
  Electrical Code.
- The cables use a new hole made for them only, sealed after; never a furnace intake, vent or gas line opening.
- The brackets' lag bolts go into the wall framing (found from the attic), never the siding or sheathing alone; siding
  mounting blocks and sealant keep water out of the wall.
- The station box sits off the floor, clear of the furnace and its flue, and never blocks the furnace's air supply.

## Winter and weather

The station is built for Alberta winters: heavy snow at times, long spells far below freezing, freeze-thaw cycles and
strong winds. Everything that minds the cold most (the station computer, the radios and the bias tees) stays indoors in a
heated room; only the antennas, three amplifiers in their boxes, the coax and the mast face the weather. In order of
risk:

1. **Water that gets in and freezes.** Melted snow that reaches a connector or a box freezes, expands and opens the
   seal further; the signal then fades a little more each week. This causes more failures than the cold itself.
2. **Wind, snow and ice loads,** above all strong winter gusts on the dish and the mast.
3. **Plastic and cable jackets made brittle by deep cold,** which crack when bent or struck.
4. **Snow on the dish,** which weakens the GOES signal but damages nothing.

| Part | Protection |
|---|---|
| Dish and L-band feed | Waterproof as made (KrakenRF). Mounted rigidly so wind cannot shift its aim. Light snow barely affects the 1.7 GHz signal; heavy wet snow weakens it, which the station's status shows as fewer GOES pictures. Snow is cleared only when it is safe to do so, never from an icy roof or ladder |
| Diamond DP-KE137 | A finished outdoor antenna; no extra care |
| EggNOGS antennas | No weather rating is stated: the PVC cap holding the phasing board is sealed, with a small drain hole at its lowest point for condensation. PVC grows brittle below freezing; it carries the antenna's weight well but can crack if struck, so it is mounted clear of anything that could hit it |
| Amplifier boxes (IP65) | Cables enter from below through cable glands, so water runs away from the seals; a small drain hole and a desiccant pack in each. Each amplifier's rated operating temperature is checked before ordering (to −40 °C wanted) |
| Outdoor connectors | Compression F connectors (sealed by their O-rings), wrapped in self-amalgamating tape, then electrical tape against the sun; every connector faces down or sideways, never up |
| Coax | Outdoor-rated, UV-resistant, with a PE (polyethylene) jacket, which stays flexible in deep cold where PVC stiffens and cracks; clipped every metre or so, with no tight bends; a drip loop before the wall entry so water drips off instead of following the cable inside |
| Mast and mounts | Galvanized steel with stainless hardware, sized for wind and ice; a gable-wall mount, with no holes in the roof, where ice dams cause leaks; bolts checked and tightened after the first winter, since freeze-thaw loosens them |
| Wall entry | Sealed with outdoor-rated sealant, so it lets in neither water nor cold air |
| 3D-printed parts | Indoors or inside the sealed boxes only, never carrying a load outdoors |
| Grounding | Ground blocks at the entry and a grounded mast, as in Safety above |

**Installation timing.** Work at height is never done on snow or ice. In winter the parts are ordered and everything is
built and tested indoors first: the station computer, the radios and the software, with the antennas on a stand in the
yard or at a window. The mast goes up on a dry, calm day, most likely in spring.
Coax is also easier to handle, and less likely to crack, above freezing.

**After each winter:** check every connector's wrap, the drain holes, the desiccant packs (replaced when spent), the
mast bolts and the dish's aim.

## Choosing the GOES satellite: the sky check

Both GOES satellites sit low in the southern sky. Before the dish is ordered, the developer checks from the dish's
spot, in daylight, which satellite's direction is clear, with a phone compass set to true north and a
level app:

1. Face the satellite's compass direction (worked out for the station's area; kept out of this repository, because
   together with the elevation it would place the station).
2. Measure the angle to the top of the highest obstacle in that direction (ridge, tree, chimney), and again 10° to
   either side, because the dish sees a wide area, not a line.
3. A direction is clear when the highest of the three readings is at least 5° below the satellite's height in the sky;
   within 5° it is borderline; above it, blocked. Never sight toward the Sun.
4. If both are clear, the higher satellite is chosen; if one, that one; if neither, another spot is tried.

## The page on the site

Built on Dec 11, 2026 (approved by the developer that day) from the mock-up approved on Dec 4, 2026, with the shared
components and a small project style sheet:

| File | What it holds |
|---|---|
| `index.html` | The page: the NGS patch beside the title, the status tiles, the Earth now (GOES), Meteor passes, the ISS (ARISS pictures and packet counts), SatNOGS, how the station works, its four antennas, where the station is not shown, and the sources |
| `station.js` | Reads the station's list, `index.json` on the `data` branch of NEDAP-NGS-Data (schema 1, its `docs/FORMAT.md`), then only the pictures named in it; fills every part, with an empty state for each until the station uploads, and a failure state |
| `station.css` | Only the inside of the page: the patch beside the title (96 px, 72 px above it on phones), the frame of the station's pictures, the bars of the packet chart |
| `ngs-patch.svg` | A copy of the NGS patch; the master is in NEDAP-NGS-Data `brand/` |

The full-Earth picture is shown one kind of light at a time (the eight GOES products published: false colour, the
default, and ABI bands 2, 7, 8, 9, 13, 14 and 15), with the last day as a row of pictures about three hours apart.
Meteor passes and ARISS pictures carry the date and hour, or the date, only (NEDAP-NGS-Data `docs/PRIVACY.md`).

**Realistic and official in look (decided Dec 11, 2026 by the developer):** the page, and every map, chart, diagram
and picture added to it, is made as realistic and official-looking as possible: real data and the station's own
pictures rather than drawings, true scales, projections and colours, units and times stated exactly, the operators'
credits, and the look of a real ground station's status page. A map or sky chart shows the real Earth or sky (real
coastlines, real star positions) and never a stylised stand-in; nothing on it places the station
(NEDAP-NGS-Data `docs/PRIVACY.md`).

**The sky camera, sky brightness and meteor radar sections** (mock-up approved by the developer on Dec 12, 2026,
`docs/documents/source/2026-12-12 - NGS sky and radar mock-up.html`): the night sky (latest frame, the night as a
film, keogram, star trails, meteors each hour), how dark the sky is, and meteors heard by radar, placed after SatNOGS.
Built on Dec 12, 2026 in their own module, `sky.js`, with the helpers both scripts share in `lib.js`. They were made
before the station had real data, so every scale, limit and count that real data may change (the nights offered, the
brightness chart's range and the sensor's limit, the number of echoes, the echo pictures' colour scale, which copies
the station's own in `station/radar/ngs_radar/store.py`) is set in `SETTINGS` at the top of `sky.js`, and each section
is one function. Each part says when there is nothing yet, and when its file cannot be read. The echo pictures are
drawn as the station writes them: time downwards, frequency across, as an offset from the channel's middle only.

**Kept off the site until there is real data** (decided Dec 11, 2026): listed in `SECTIONS` with `soon: true` (so it is
in no menu, footer or search), with `noindex` in its head, and no ADS-B before ISED answers. At go-live: `soon` and
`noindex` are removed, General adds the top-menu item Station (handoff of Dec 4, 2026), visitors' browsers reading
raw.githubusercontent.com is added to the Privacy page first, and the station's sources to `CREDITS.md` and the Credits
page. Other parts of the site link to it once it is live: the Image Explorer ("From the NEDAP Ground Station"), Orbit
Watch ("Last heard by NGS" on GOES, Meteor and the ISS) and a Learn lesson on how a satellite picture reaches the site.
On this site the NGS patch appears only on the NGS pages; the top bar and footer keep the NEDAP marks (decided Dec 4,
2026; `docs/DESIGN.md`, "Logo and icons"). The link to the station's SatNOGS page is added once its position there is
checked as rounded (decided Dec 7, 2026).

## The NGS patch

The station's logo is the NGS patch, a companion to the NEDAP mission patch: the same brass rim, colours and
star-and-year bottom, "NEDAP · GROUND STATION" on the ring, and a receiving dish taking in radio waves at the centre. Its master
copy and rules are in `NEDAP-NGS-Data/brand/` (adopted Dec 4, 2026).

## Decisions

- **Dec 4, 2026:** NEDAP gets its own receiving station, the NEDAP Ground Station (NGS), owned by the Ground Station
  (NGS) chat (`ground-station/`, `NEDAP-NGS-Data`). It adds to the site's sources and replaces none.
- **Dec 4, 2026:** NOAA (GOES), Roshydromet/Roscosmos (Meteor), SatNOGS and ARISS approved as sources. Facts about
  them come from the operators and credible references, each recorded with its date.
- **Dec 4, 2026:** quality first; the budget is flexible and does not decide choices (about CA$1,300 expected at first;
  the priced plan came to about CA$2,755–2,835, `ground-station/BUDGET.md`, with two savings options for the
  developer).
- **Dec 7, 2026:** the mast on the back gable wall; mounting, cable-run, grounding, network, safety and tool items
  added to `ground-station/BUDGET.md`, which now comes to about CA$3,340–3,420
  (ladders, scaffolding, safety gear, general tools and the electrician are already on hand).
- **Dec 7, 2026:** the station computer runs from an SSD (Raspberry Pi SSD Kit, CA$63.56), chosen over
  high-endurance microSD cards for the longest life; the first order now comes to about CA$3,405–3,485.
- **Dec 7, 2026:** a wall shelf for the furnace room (about CA$50), bought by the developer at a local hardware
  store; the first order now comes to about CA$3,455–3,535.
- **Dec 7, 2026:** the station computer is a mini PC (Intel N150, 16 GB, 500 GB SSD, about CA$420), in place of the
  Raspberry Pi 5 and its SSD kit, for headroom for the project's own decoders; the cheapest suitable model is bought.
  The station's software is written for the project as far as possible, starting on proven decoders. The first order
  now comes to about CA$3,500–3,580.
- **Dec 7, 2026:** the detailed drawings for the build: the entry goes through the rim joist beside the meter (it
  opens into the furnace room's ceiling); the conduit is 1-1/2 in. from the start, so it is not redone for the
  additions; four short USB extension cables for the radios. The first order now comes to about CA$3,560–3,640, the
  additions to about CA$1,240–1,290.
- **Dec 4, 2026:** Raspberry Pi 5, 8 GB; the separate data repository `NEDAP-NGS-Data`, with the transfer handled as
  above; SatNOGS joined with the coarsest position that works.
- **Dec 4, 2026:** antennas on the roof, the station box indoors at the cable entry, connected by Ethernet; no cable
  to another computer. (The antennas' place became the gable-wall mast on Dec 7, and the connection powerline on
  Dec 6.)
- **Dec 4, 2026:** buy first; 3D printing (PETG) only for what no bought part does or what is specific to NGS.
- **Dec 4, 2026:** four antennas, four radios, four coax runs; the ISS on its own antenna, since the Diamond QFH is
  built for 127–139 MHz.
- **Dec 4, 2026:** the cable route is estimated at 40 m; RG6 with a solid copper conductor and a PE jacket; the two
  small amplifiers run from their radios' bias tees, the dish feed and the 2 m amplifier from external bias tees on a
  5 V supply.
- **Dec 4, 2026:** the station is protected for winter as in "Winter and weather"; nothing is installed on a snowy or
  icy roof.
- **Dec 4, 2026:** the NGS patch is the station's logo, used on the NGS pages and in `NEDAP-NGS-Data` only.
- **Dec 4, 2026:** the page mock-up approved, with the NGS patch beside the page title; the page gets its own item in
  the top menu, **Station**, after Map, added when the page goes live ("Ground Station" was tested and makes the page
  scroll sideways between 901 and 928 px wide; "Station" fits at every width).
- **Dec 6, 2026:** the network link from the station to the router is a pair of powerline adapters through the house
  wiring (the router brings the internet in over the house coax, so networking over coax (MoCA) could slow it);
  tested as soon as the equipment arrives, with Wi-Fi as the fallback.
- **Dec 7, 2026:** the mast on the back gable wall, with no holes in the roof (a roof mount needs holes, and weighted
  mounts slide with the snow); the cable route down the wall in conduit to a new entry beside the meter (over the
  roof was rejected: no fixing without holes, sliding snow, ice dams); the budget sent for approval without the
  savings options.
- **Dec 7, 2026:** three additions planned after the first stages (handoff of Dec 7, 2026): an ADS-B receiver,
  a meteor radar and an all-sky camera with a live feed on the site. The meteor radar goes up with the rest in spring,
  not for the Quadrantids; the camera is the Raspberry Pi HQ camera with a fisheye lens, at the top of the mast; its
  software is written for NGS (capture, mask, timelapses, keograms, star trails, meteor detection, the push to the site),
  in place of Allsky or indi-allsky; ADS-B is shown on the site first, and shared with a public network (FlightAware or
  others) only later, after the legal check. The sky images themselves are not a location concern (the developer, Dec 7,
  2026); the station's position, the radar's transmitter and any coverage map stay private.

## Still to do

Every open item is in `docs/ROADMAP.md`, section 7: the sky check and the choice of GOES satellite; confirming
EggNOGS's currency and shipping to Canada, a Canadian seller of the Diamond antenna, and the Uputronics preamp's stock;
the order (the developer orders and pays); the MS3D handoff for the few printed parts; the station's software; the page
mock-up; the Data Updates handoff; the three additions of Dec 7, 2026 (ADS-B, the meteor radar and the sky camera,
priced separately in `ground-station/BUDGET.md`); and later the hydrogen-line feed.
