<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 7, 2026: MS Projects Summary / Portfolio to the Ground Station (NGS) chat

## Three additions to NGS: aircraft (ADS-B), meteor radar and the sky camera

Save as `docs/handoffs/2026-12-07 - portfolio - NGS - ADS-B, meteor radar and sky camera.md`, then run
`python3 dev/brand_files.py`. Nothing is built until the developer approves a mock-up (standing rule). The developer
pays for every part; never place an order or enter payment details.

### Confirmed answers (Dec 7, 2026)

- Decided Dec 7, 2026: three additions join the NEDAP Ground Station (NGS), planned in this chat:
  1. an **ADS-B receiver** (aircraft at 1090 MHz),
  2. a **meteor radar** (radio echoes off meteor trails),
  3. an **all-sky camera** (aurora, meteors, clouds and stars), with a **live feed** on the NEDAP site.
- A new program is needed for the camera's live feed (see "The sky feed" below).
- They come after the first NGS stages (GOES, Meteor, ISS, SatNOGS) unless the developer says otherwise. The budget
  and parts are planned separately from the first stages.
- All NGS rules still apply:
  - The station's location is never public.
  - Only signals broadcast for the public are published.
  - Nothing is published that could locate the station.

### 1. ADS-B receiver (aircraft)

- **What:** aircraft broadcast their position, altitude and speed on 1090 MHz (ADS-B). A small antenna and an SDR pick
  them up out to a couple of hundred kilometres.
- **Gear:** its own SDR (a 1090 MHz dongle with a built-in filter and amplifier, or an RTL-SDR plus a 1090 MHz filter)
  and a 1090 MHz antenna, mounted as high as safely possible. The other NGS radios stay on their own jobs.
- **Software:** readsb (the decoder) and tar1090 (a local map, for the developer only, never public).
- **Legal check first:** the Radiocommunication Act defines broadcasting as transmissions intended for direct
  reception by the general public. ADS-B is meant for air traffic control and other aircraft, so it is **not**
  broadcasting, and divulging it is restricted. Until ISED's position has been checked against its source and
  recorded in `docs/SAFETY-AND-RULES.md` (or the NGS equivalent), the site shows **statistics only**: aircraft heard
  per hour and day, busiest hours, the highest and farthest aircraft heard, without callsigns, registrations, tracks
  or positions.
- **Privacy:** no coverage map or range ring. Its centre is the station.
- **Later decision:** feeding a public network (FlightAware, ADS-B Exchange or OpenSky). Each asks for the station's
  position; check what each shows publicly before the developer decides.

### 2. Meteor radar (forward scatter)

- **What:** meteors leave a trail of ionised air that briefly reflects a distant transmitter's signal. Tuned to a
  frequency used by a far-away station but not a local one, the SDR hears a short "ping" for each meteor. Echoes work
  over about 300–1500 km between transmitter and receiver.
- **Gear:** its own SDR and an antenna for the chosen band (a small FM-band Yagi pointed toward the transmitter, frame
  printed by MS3D).
- **Choosing the transmitter:** a strong station 300–1500 km away, on a frequency that is clear locally. Candidates:
  - a distant FM broadcast station (88–108 MHz),
  - an Environment Canada Weatheradio or US NOAA Weather Radio station (about 162 MHz).

  Test several by listening at night. Record the choice privately, never on the site: the transmitter and direction
  narrow down where the station is.
- **Software:** a small Python program (part of NGS) that watches the chosen frequency and logs each echo (time,
  strength, duration), ignoring aircraft reflections (they last much longer and drift in frequency). It saves a
  spectrogram picture of the best echoes.
- **On the site:** meteors per hour (a live chart), shower nights compared with normal nights, and a few echo
  spectrograms. Content of the transmission is never recorded or published, only the echoes.
- **Timing:** the Geminids peak on the night of Dec 13–14, 2026, too soon for parts to arrive. Aim for the
  **Quadrantids (peak before dawn on Jan 4, 2027)**; the Ursids (peak Dec 21–22) are small and moonlit.

### 3. All-sky camera

- **What:** a camera pointed straight up, with a fisheye lens, taking long exposures all night and short ones by day.
- **Gear (to price):**
  - a Raspberry Pi of its own, a Pi 4 or 5, so the radio work isn't slowed;
  - a Raspberry Pi HQ camera (IMX477) with a fisheye lens, or Camera Module 3 (wide);
  - a clear acrylic dome;
  - a small dew/frost heater (needed in an Alberta winter);
  - a weatherproof printed housing from MS3D.
- **Software:** Allsky (AllskyTeam, MIT licence). It runs on a Pi 5 with the HQ camera or Camera Module 3 and makes
  timelapses, keograms and star trails. It can upload images to a remote server rather than run its own website,
  which suits the NEDAP site. indi-allsky is the alternative to compare: it has automatic meteor, plane and satellite
  detection with masks for obstructions.
- **Privacy (strict):**
  - A circular **horizon mask** cuts everything below about 20° of elevation: no trees, rooftops, mountains, skyline
    or light domes from nearby towns.
  - Remove every overlay variable that shows latitude, longitude, elevation or a place name. Allsky's overlays can show
    these.
  - Strip EXIF data.
  - Before anything goes live, the developer checks a day image and a night image.
  - Never open the Pi's own web page (WebUI or public page) to the internet. The camera only pushes outward.
- **Bonus:** "seen vs heard". The camera's meteor detections and the radar's echoes go on one chart for the same nights.

### The sky feed (new program)

A new program, for example `ngs-skyfeed` in NEDAP-NGS-Data, that makes the camera "live" on a static website:
- **Latest frame:** every 2–5 minutes, check the newest image (mask applied, no overlay location, no EXIF), make a
  web-sized copy and push it with a small `latest.json` (time taken, exposure, day or night, moon phase) to the data
  branch.
  - The NEDAP page reloads it on a timer and shows "Last updated N minutes ago".
  - It says "Camera offline" when the image is older than about 15 minutes.
- **Tonight so far:** a short timelapse of the last hour, rebuilt every hour.
- **Each morning:** last night's keogram, star trail and full timelapse, plus a meteor count.
- **Bounded size:** the data branch keeps only the latest frame and the last few nights. Older files are pruned on a
  schedule, and the history is squashed so the repository never grows like a log (the same retention rule as the
  rest of NGS-Data). Check GitHub's limits on how often a branch can be pushed and how GitHub Pages and raw links
  cache files, and choose the interval to stay well within them.
- **Video streaming (optional, later):** a YouTube Live stream from the Pi, embedded on NEDAP. It needs a channel that
  can stream and more upload bandwidth. Night frames are long exposures, so a stream mostly repeats the same frame;
  the latest-frame feed is the better first step.
- **Health:** the Data Updates chat adds the sky feed, the radar and ADS-B to `dev/data_jobs.json`, so the Control
  Room shows each one: online or offline, the time of its last data, and any errors.

### For MS3D (written by the NGS chat when the parts are settled)

- Sky camera housing with the dome seat, heater mount and cable gland
- FM-band (or 162 MHz) Yagi frame for the meteor radar
- Mount for the 1090 MHz antenna
- Outdoor material: ASA or PETG, not PLA. Every part has its dimensions checked against the bought parts first.

### Site plan (each part starts as a mock-up)

| Part | On the NGS page | Elsewhere |
|---|---|---|
| Sky camera | "Live sky" (latest frame, tonight so far, last night's keogram and timelapse) | Space Weather: the camera's view on aurora nights |
| Meteor radar | Meteors per hour, shower comparisons, echo spectrograms | Learn: a lesson on how radio "hears" meteors |
| ADS-B | Aircraft heard per hour and day, busiest hours, records (no positions or callsigns) | Flight-related pages only if the legal check allows more |
| All three | Status in the Control Room | Credits page and `CREDITS.md` (Allsky or indi-allsky, readsb, tar1090), Privacy page |

### To add to docs/ROADMAP.md (NGS section)

- NGS: legal check of ADS-B publication with ISED, recorded with source and date.
- NGS: meteor radar: find and test a transmitter (kept private), echo logger, aim for the Quadrantids.
- NGS: sky camera: choose camera and lens, horizon mask, Allsky or indi-allsky, the `ngs-skyfeed` program.
- NGS: price the three additions (retailer, part number, price, date checked, currency) and update the budget.
- NGS: MS3D handoff for the housing, Yagi frame and 1090 MHz mount.

### Open questions for the developer

1. Pi HQ camera with a fisheye lens (better at night, costs more) or Camera Module 3 wide (cheaper)?
2. Allsky or indi-allsky?
3. Start with the sky feed as latest frame plus timelapses (recommended), or also a YouTube Live stream later?
4. Feed ADS-B to a public network if the legal check and privacy allow it?