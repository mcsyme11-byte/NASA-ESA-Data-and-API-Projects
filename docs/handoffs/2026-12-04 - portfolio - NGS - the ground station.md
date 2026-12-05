<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Hand-off, Dec 4, 2026: MS Projects Summary / Portfolio to the Ground Station (NGS) chat

## The NEDAP Ground Station (NGS)

Save as `docs/handoffs/2026-12-04 - portfolio - NGS - the ground station.md`, then run `python3 dev/brand_files.py`.
Nothing is built until the developer approves a mock-up (standing rule). The developer pays for every part; never
place an order or enter payment details.

### Answers of Dec 4, 2026 (night; these override the sections below where they differ)

- **Buy first:** bought parts wherever one exists; 3D printing only for what no bought part does, or what is specific
  to NGS. This replaces "printed antennas" and the printed weatherproof case.
- **Station computer in the furnace room:** the coax enters through the existing cable hole into the furnace room,
  where the station box (Raspberry Pi 5, the radios and a powered USB hub) sits, with a wall outlet for power and one
  Ethernet cable to the home network. No cable runs to the developer's own computer; the station is checked over the
  home network. The hole carries cables only (never a furnace air intake, vent or gas line opening) and is sealed;
  the box stays off the floor and clear of the furnace and its flue.
- **Four antennas, four radios, four coax runs (decided Dec 4, 2026):**
  1. GOES: the Discovery Dish with its L-band feed (LNA in the feed).
  2. Meteor: Diamond DP-KE137 QFH (bought; built for 127–139 MHz) with the SAWbird NOAA LNA.
  3. ISS (SSTV 145.800 MHz, packet 145.825 MHz): EggNOGS kit, 145.9 MHz phasing board, Type-F connector, with a
     2 m LNA (to choose).
  4. SatNOGS (UHF): EggNOGS kit, 436.5 MHz phasing board, Type-F connector, with a UHF LNA (to choose).
  One SDR per antenna (four RTL-SDR Blog V4L), so no radio is shared. EggNOGS price, currency and shipping to Canada
  are confirmed before ordering.
- **Still printed (specific to NGS):** mounting plates inside the station box and inside the bought weatherproof boxes
  of the LNAs, and any adapter no bought part provides. The MS3D handoff lists these once the bought parts are chosen.

### Answers of Dec 4, 2026 (late evening; these override the sections below where they differ)

- **Sources:** NOAA (GOES HRIT and EMWIN), Roshydromet/Roscosmos (Meteor LRPT), SatNOGS (CC BY-SA) and ARISS (ISS
  SSTV) are approved. Facts about them (frequencies, status, terms) are taken from the operators and other credible,
  widely used references (for example WMO OSCAR, the SatNOGS database, the manufacturers' datasheets), each recorded
  with its date.
- **Budget:** the developer expects about CA$1,300 for the whole first order. The figure is flexible and does not
  decide choices: quality comes first, and each part is chosen on merit (Raspberry Pi 5 8 GB kit). The confirmed
  parts and estimates came to about CA$1,100–1,200 on Dec 4, 2026.
- **Cable route:** not measured yet; estimated at 20–30 m, possibly 40 m, from the roof to the station computer. RG6
  coax with a solid copper conductor, one run per antenna, with a ground block at the entry; the bias-tee voltage at
  the far end is checked once the length is known.
- **NGS logo:** made by the portfolio chat; shown only on the NGS pages of the site and in `NEDAP-NGS-Data`
  (handoffs to the portfolio chat and to General of Dec 4, 2026).
- **`NEDAP-NGS-Data`:** created by the developer on Dec 4, 2026 and set up the same day (rules, format, privacy and
  retention, sources, the data check, and an empty `data` branch).
- **Radios:** three SDRs, one per job (GOES full time; Meteor and the ISS; SatNOGS).
- **Layout:** the antennas on the roof; the coax runs from the roof into the house to the station computer indoors, where
  it is connected to the network. The cable types and lengths follow the measured route.
- **Printed parts:** 3D-printed in PETG wherever a printed part does the job; bought parts where it does not.
- **Scope:** a full project, built, tested and troubleshot over time, not a minimal receiver.
- **Page mock-up:** after the parts, numbers and answers are settled.

### Answers of Dec 4, 2026 (evening; these override the sections below)

- **Station computer:** a Raspberry Pi 5, the best-suited model rather than the cheapest. The 8 GB model is preferred,
  for headroom running SatDump (GOES and Meteor) and the SatNOGS client on one computer; the developer accepts going
  over the CA$500 budget for it. The 8 GB price and stock are checked at ordering (Pi prices rose in 2026; CanaKit's
  8 GB starter kit was CA$312.41 at RobotShop Canada on Dec 4, 2026, made to order).
- **Data to the site:** the separate public repository `NEDAP-NGS-Data`, provided the transfer is handled well:
  - the station uploads only new or changed files, after each pass, in one commit, never once per file;
  - pictures are compressed for the web before upload (full-size originals stay on the station);
  - the repository keeps a fixed window (for example the last 7 days of pictures) and prunes older ones on a
    schedule, with the history kept shallow so it does not grow;
  - when the internet is down, uploads wait in a queue on the station and are retried, never lost or duplicated;
  - every file is checked for position data (SatDump product metadata, EXIF) before upload;
  - the station's key can write only to `NEDAP-NGS-Data` and is kept only on the station.
- **GOES satellite:** not decided. The sky check decides: GOES-18 (West) sits higher above the horizon from the
  station's area than GOES-19 (East), so it is the likely choice where mountains or trees limit the low sky; the
  developer checks both directions before the dish is ordered.
- **SatNOGS:** joined with the coarsest position that still gives working observations: one decimal (about 11 km)
  tried first, coarser if it works; more precise only if SatNOGS refuses it, and never more than needed.

### Confirmed answers (Dec 4, 2026; these override older notes)

- Decided Dec 4, 2026: NEDAP gets its own ground station, a receiver the developer builds, so the site can show data
  received first-hand next to the agencies' data.
- Decided Dec 4, 2026: its name is the **NEDAP Ground Station**, short name **NGS**.
  - Use "NEDAP Ground Station (NGS)" in full the first time on each page; NGS also stands for NOAA's National
    Geodetic Survey.
  - The new chat is **Ground Station (NGS)**. It owns the site folder `ground-station/`, the data repository
    `NEDAP-NGS-Data` and everything about the station.
  - Commit messages start with "NGS:".
- **First change:** add the Ground Station (NGS) chat to the chat list in `docs/CLAUDE-PROJECT-SETUP.md` and
  `CLAUDE.md`, and add NGS to `docs/ROADMAP.md`. If those files belong to General/Files/Repo alone, send it a
  handoff instead.
- All stages are bought and built together. Bring them up one at a time for testing (GOES, then Meteor and the ISS,
  then SatNOGS), but all are part of one plan.
- Budget: about CA$500, cheaper welcome (see "Budget" below; the first list is over it).
- NGS **adds** to the current sources; it replaces none of them. NASA GIBS, CelesTrak, NOAA SWPC and the rest stay,
  because they cover the whole planet and the station sees only its own sky.
- **The station's location is never public:** not in pages, data files, file metadata, photos, commit messages or
  documents.
- **Only signals broadcast for the public are published.** In Canada, listening is not prohibited, but divulging or
  using non-broadcast radiocommunications without the senders' permission is an offence under the
  Radiocommunication Act; broadcasting is exempt (ISED). Weather-satellite broadcasts, amateur satellites and ARISS
  SSTV events are fine to publish; anything addressed to specific people is never published.
- The 3D-printed parts are made in the MS3D project. The NGS chat writes MS3D's handoff when the parts are settled
  (list at the end).

### What NGS receives

| Signal | Satellite(s) | Band | Gear | Shown on the site |
|---|---|---|---|---|
| LRPT weather pictures | Meteor-M N2-3 and N2-4 | 137 MHz | 137 MHz antenna (QFH or V-dipole) + 137 MHz LNA + SDR #2 | Our own pictures of the region, a few passes a day |
| HRIT full-Earth pictures and EMWIN bulletins | GOES-19 (East, 75.2° W) or GOES-18 (West, 137.0° W), whichever the site sees best | 1694.1 MHz (L-band) | Discovery Dish + L-band feed + SDR #1, running all the time | Live full-Earth pictures; EMWIN text where useful |
| Amateur and CubeSat telemetry | Many, through SatNOGS | about 435–438 MHz (UHF) | UHF antenna (printed frame) + an SDR | Our station's observations; data is public under CC BY-SA |
| ISS packet radio (APRS) | ISS | 145.825 MHz | 137 MHz antenna works acceptably | **Counts only** ("packets heard this week"), never the messages, which carry other people's call signs and positions |
| ISS SSTV pictures | ISS, during announced ARISS events | 145.800 MHz | Same | Pictures from the ISS during events |
| Later: hydrogen line | Our galaxy (radio astronomy) | 1420 MHz | Discovery Dish + H-line feed (not in the first budget) | A small radio-astronomy section |

Notes:
- NOAA APT (NOAA-15, -18, -19) ended in 2025; do not plan for it.
- Check every frequency against its operator or SatDump's current list before it is written on the site
  (the site's rule for data sources).
- The GOES satellites sit low in the southern sky. Before the dish is ordered, the developer checks that hills,
  trees and buildings do not block the satellite's direction (a phone compass and inclinometer app is enough).
- Skip: Inmarsat messages (private), Metop and other polar HRPT (needs a tracking rotator).

### Parts list (checked Dec 4, 2026; CAD unless noted)

| Part | Retailer | Part number | Price | Stock on Dec 4, 2026 |
|---|---|---|---|---|
| Discovery Dish (dish and mount) | Mouser Canada | 392-DISCOVERY-DISH01 (DISCOVERY-DISH-01) | CA$185.76 | 101 in stock |
| L-band weather feed (includes 6 m of LMR240-equivalent coax) | Mouser Canada | 392-DISCOVERY-LBAND1 (DISCOVERY-L-BAND-FEED-01) | CA$166.32 | 0 in stock; 143 expected Dec 11, 2026 |
| SDR radio ×2 (#1 GOES full-time; #2 137 MHz/ISS) | rtl-sdr.com (no Canadian reseller) | RTL-SDR Blog V4L, dongle only | US$37.95 each | In stock, ships from China; the V4 is discontinued |
| Raspberry Pi 5 4 GB | CanaKit / RobotShop Canada / PiShop.ca | PI5-4GB / RB-Can-38 / PI5-4GB | CA$154.95 / CA$110.29 / CA$156.85 | In stock / made to order / sold out |
| Pi power supply 27 W | PiShop.ca | SC1158 | CA$16.95 | In stock |
| 137 MHz LNA and filter | Nooelec (US store) | SAWbird NOAA, SKU 100852 | US$39.95 | In stock, ships to Canada |
| Coax connectors for LMR-240 | FleetNetwork.ca (stock in Canada) | FN-CN-10-240 (SMA male), FN-CN-01-240 (N female) | CA$6.00, CA$9.00 | In stock |
| Not yet priced | | microSD card, coax for the 137 MHz and UHF antennas, crimp tool, mast or tripod, ground block, cable glands, antenna wire or copper | | To price before ordering |
| Later, not in budget | Mouser Canada | 392-DISCOVERY-HLINE1 (hydrogen-line feed) | CA$166.32 | 43 in stock |

Buying notes:
- Mouser's Canadian-dollar prices include duty on select shipping methods; free shipping on most orders over CA$100.
- rtl-sdr.com: buyer pays any duties; economy post takes 2–4 weeks or more, longer near December.
- Watch for overpriced or fake "V4" listings on eBay and Newegg.
- A third SDR may be needed if SatNOGS and the Meteor passes cannot share SDR #2 (SatNOGS normally takes over its radio).

### Budget (run the numbers again before ordering)

- CAD parts: 185.76 + 166.32 + 154.95 + 16.95 = **CA$523.98**.
- USD parts: 2 × 37.95 + 39.95 = **US$115.85**.
- Plus shipping and the parts not yet priced.
- The first list is over the CA$500 budget. Options for the developer to choose from:
  - the RobotShop Pi (the CAD parts become CA$479.32);
  - an old laptop as the station computer at first;
  - printed antennas instead of bought ones.
- Track it all in `ground-station/BUDGET.md` with the retailer, part number, price, date checked and currency.

### How the data reaches the site (recommended; the developer decides)

- A separate public repository, **`NEDAP-NGS-Data`**, that the station pushes to. The site reads its `index.json`,
  the same way the portfolio reads the Research-Papers feed.
- The station's key can write only to that repository and lives only on the station, never in any file or repo
  (the "no secrets" rule).
- Its size stays bounded: keep only recent pictures and prune old ones on a schedule, so it never grows like a log.
  The main repo is 64 MB today and must not take station pictures.
- Every file is checked before upload: no station position in SatDump's product metadata or in picture EXIF data.
- Send the Data Updates chat a handoff to add an "NGS" entry to `dev/data_jobs.json`, so the daily health check and
  the Control Room watch it: station online, last picture, failed passes.

### Site plan (each part starts as a mock-up)

| Part of the site | Change | Chat |
|---|---|---|
| **New NGS page** (`ground-station/`) | Latest pictures, what was heard, SatNOGS observations, ISS counts, SSTV during events, how the station works | Ground Station (NGS) |
| Image Explorer | A "From the NEDAP Ground Station" layer or strip next to NASA GIBS | Image Explorer (handoff from NGS) |
| Orbit Watch | "Last heard by NGS" on GOES-19, Meteor and the ISS | Orbit Watch (handoff from NGS) |
| Control Room and Data collection | The NGS job and its health | Data Updates (handoff from NGS) |
| Learn | A lesson: how a satellite picture gets from space to this site | General (handoff from NGS) |
| Site-wide | `SECTIONS`, `PAGES`, What's new, the Credits page and `CREDITS.md` (Roshydromet/Roscosmos for Meteor, NOAA for GOES, SatNOGS under CC BY-SA, ARISS), the Privacy page (the station's location is never published), README, Project Record | Ground Station (NGS), following `docs/CHECKS.md` for a new page |

Pass predictions are not shown for the exact station: pass times give away a location. Show "last received" times,
or predictions for a point rounded to whole degrees.

### Privacy and safety

- SatNOGS shows each station's coordinates on its public network page; owners round them. Two decimals is about 1 km,
  which is too precise. Enter a position rounded to one decimal (about 11 km) or coarser, and test that observations
  still work; if SatNOGS needs more precision, the developer decides before joining.
- Photos of the station show the hardware only: no house, street, skyline or landmark.
- Mast and roof work is never done alone, and always away from power lines. The mast and the coax are grounded (a ground block
  on each coax run) following the Canadian Electrical Code.

### For MS3D (the NGS chat writes that handoff when the parts are settled)

- 137 MHz QFH frame (or V-dipole holder)
- UHF antenna frame for SatNOGS
- Weatherproof case for the Pi, SDRs and LNA (instead of the CA$237.34 bought enclosure)
- Mast clamps, cable clips, strain relief
- Outdoor material: ASA or PETG, not PLA. Every part has its dimensions checked against the bought parts first.

### To add to docs/ROADMAP.md (an NGS section)

- NGS: confirm the sky view to GOES, price the remaining parts, update the budget, order when the L-band feed is back
  (developer pays).
- NGS: the `NEDAP-NGS-Data` repository, upload and pruning, and the Data Updates handoff.
- NGS: page mock-up; Image Explorer, Orbit Watch and Learn handoffs.
- NGS: MS3D handoff for the printed parts.
- NGS later: hydrogen-line feed.

### Open questions for the developer

1. Pi 5 (CanaKit or RobotShop) or an old laptop to start?
2. The separate `NEDAP-NGS-Data` repository (recommended), or another way?
3. GOES-19 or GOES-18, whichever the site sees clearly?
4. Join SatNOGS if it needs a more precise location than one decimal?