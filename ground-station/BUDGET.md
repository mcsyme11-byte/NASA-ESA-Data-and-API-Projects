<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# NEDAP Ground Station (NGS): parts and budget

Every part of the first order, with its retailer, part number, price, currency and the date the price was checked
(Dec 4, 2026, unless noted). US-dollar prices are converted at 1.424 CAD per USD (OFX, Dec 3, 2026), before card
fees. **Confirmed** means the price was read from the retailer; **estimate** means a typical price, to be confirmed
before ordering. The developer orders and pays for every part. Decided Dec 4, 2026: quality first; the budget does
not decide choices.

## Confirmed prices

| Part | Retailer | Part number | Price | CAD | Notes |
|---|---|---|---|---|---|
| Discovery Dish (dish and mount) | Mouser Canada | 392-DISCOVERY-DISH01 | CA$185.76 | 185.76 | 101 in stock |
| L-band weather feed (with 6 m of LMR-240-equivalent coax) | Mouser Canada | 392-DISCOVERY-LBAND1 | CA$166.32 | 166.32 | Out of stock; 143 expected Dec 11, 2026 |
| Diamond DP-KE137 QFH antenna (127–139 MHz) | Ham Radio Outlet (US) | DPKE137 | US$310.95 | 442.79 | A Canadian seller to be checked, to save shipping and duty |
| EggNOGS kit, 145.9 MHz phasing board, Type-F connector (ISS) | Halibut Electronics | EggNOGS | US$79.00 + US$10.00, less 10% | 114.06 | 10% off with a coupon from Halibut (Dec 27, 2026; was CA$126.74). Confirmed by Halibut on Dec 11, 2026: prices in USD; ships to Canada (about one to two weeks; cost shown at checkout; import taxes paid by the buyer); a refund if a kit fails from the cold |
| EggNOGS kit, 436.5 MHz phasing board, Type-F connector (SatNOGS) | Halibut Electronics | EggNOGS | US$79.00 + US$10.00, less 10% | 114.06 | As above |
| RTL-SDR Blog V4L, dongle only, ×4 | rtl-sdr.com | V4L | 4 × US$37.95 | 216.16 | Ships from China; 2–4 weeks or more; the buyer pays any duties |
| Nooelec SAWbird NOAA (137 MHz LNA, 20 dB, about 80 mA) | Nooelec | 100852 | US$49.95 | 71.13 | Ships to Canada; price checked Dec 11, 2026 (was US$39.95) |
| RTL-SDR Blog Wideband LNA V2 (100 MHz–6 GHz, noise figure under 1 dB, 3–5 V bias-tee powered) | rtl-sdr.com | Wideband-LNA-V2 | US$19.95 | 28.41 | The ISS amplifier (decided Dec 11, 2026), in place of the Nooelec SAWbird+ 2m, no longer sold; ordered with the radios; in its own case, inside an IP65 box. Checked Dec 11, 2026 |
| GPIO Labs 144–148 MHz bandpass filter (SMA, about 2.8 dB loss; 45 dB down at 88 MHz, 28 dB at 108 MHz) | GPIO Labs (Toronto, via Tindie) | 144–148 MHz BPF | US$48.00 | 68.35 | Between the antenna and the LNA, so FM broadcast, airband and pager signals cannot overload it; covers all of 144–148 MHz (SSTV and APRS); ships from Canada. Checked Dec 11, 2026 |
| RG6 quad-shield coax, 1,000 ft, 18 AWG solid bare copper, outdoor, PE jacket, black | Amazon.ca (trueCABLE) | ASIN B094STH648 | To be read on the day | 326.08 | Four runs of about 42 m (168 m). Chosen over TygerWire (CA$149.99, Staples.ca), whose listing does not state a PE jacket, which winter needs. trueCABLE ships within the US only (Dec 10, 2026). Decided Dec 11, 2026: bought on Amazon.ca if the delivered price is about CA$330 or less; otherwise from trueCABLE (US$228.99 less a 5% code) and collected in the US. The CAD shown is trueCABLE's price until Amazon.ca's is read |
| **Confirmed subtotal** | | | | **1,733.12** | |

## Estimates (to be priced before ordering)

| Part | CAD (estimate) | Notes |
|---|---|---|
| Uputronics 435 MHz Cubesat filtered preamp (430–440 MHz) | 126 | Uputronics (UK), Dec 11, 2026: 434 MHz HABAmp/CubeSAT £67, 440 MHz CubeSAT £82, with UK VAT (an export order may cost less); at about 1.88 CAD per GBP. Bias-tee input 5 V at most, so the radio's 4.5 V suits it. The variant for 435–438 MHz to confirm with Uputronics |
| EggNOGS loops and ground plane material, ×2 | 40 | Copper or aluminium rod and sheet, cut to the kit's measurements |
| 2-inch Schedule 40 PVC pipe, ×2 | 25 | The EggNOGS masts |
| Bias tees (DC injectors), ×2, and one regulated 5 V supply | 60 | Broadband (to 2 GHz or more), SMA; for the dish feed and the 2 m LNA only (the other two amplifiers run from their radios). Kept for the 2 m LNA (decided Dec 11, 2026): its maker gives no current, a reseller gives 150 mA, too close to the radio's 180 mA |
| Compression F connectors, compression tool, coax stripper | 60 | Spare connectors included |
| F-to-SMA adapters and short SMA jumpers | 40 | From each coax end to its bias tee and radio |
| IP65 weatherproof boxes ×3 | 45 | For the three LNAs not built into an antenna |
| Winter protection: self-amalgamating tape, electrical tape, cable glands ×6, drain vents, desiccant packs | 50 | "Winter and weather" in `ground-station/README.md` |
| **Mounting** (decided Dec 7, 2026: a mast on the back gable wall) | | |
| Galvanized steel mast pipe, about 1-7/8 in. outside diameter, 14 gauge, 10 ft | 90 | Hot-dip galvanized; heavier than a 1-1/4 in. TV mast, because of the dish; shipping included |
| Y-style wall brackets with an 18 in. standoff, pair | 45 | Galvanized; the standoff clears the roof overhang |
| Crossarm (5 ft of the same pipe) and two crossover clamps | 50 | Carries the two EggNOGS about 1 m apart |
| Stainless lag bolts 3/8 in. × 4 in. with washers (×8), and two siding mounting blocks | 50 | Into the wall framing; the blocks keep the vinyl siding free to move |
| Backer board (pressure-treated 2 × 8) and through-bolts with a plate | 30 | Where a bracket falls between studs, fitted from the attic |
| U-bolts and clamps for the QFH, the dish arm and the amplifier boxes | 30 | Stainless or galvanized |
| **Cable run** (down the back corner, along the side wall to the entry) | | |
| 1-1/2 in. rigid PVC electrical conduit, 10 ft, ×5 | 85 | Bought at this size now (decided Dec 7, 2026), so the run is not redone for the additions: six coax runs and the camera's Cat6 fill about 20 %; a small drain hole at each low point |
| Conduit straps, couplings, two LB fittings or sweeps, PVC cement | 40 | |
| UV-rated split loom tubing, 1-1/4 in., about 5 m | 25 | From the mast down to the conduit, and at the drip loops |
| UV-rated black cable ties and coax clips | 20 | |
| Weatherproof wall entry: 1-1/2 in. PVC sleeve and 90° elbow, a siding mounting block, exterior polyurethane sealant, low-expansion foam, duct seal, sheathing tape; a 2-1/8 in. hole saw if not on hand | 50 | Through the rim joist beside the meter (decided Dec 7, 2026) |
| **Grounding and electrical** (sizes checked against the Canadian Electrical Code before installation) | | |
| Coax ground blocks ×4 (or one four-port block) | 40 | One per run at the wall entry |
| Copper ground wire for the mast and the ground blocks, about 20 m | 50 | #10 AWG or larger, as the Code requires |
| Mast ground clamp, ground-wire clamps and an intersystem bonding bridge at the service | 35 | Bonds the station's grounds to the house's electrical ground |
| A ground rod, only if the Code check requires one (bonded to the service ground) | 40 | Contingent |
| Surge protector (CSA-listed) for the station's outlet | 40 | |
| **Network** (decided Dec 6, 2026) | | |
| Powerline adapter pair (gigabit) and two network cables | 90 | Bought from a store with easy returns; tested once all the equipment is in hand |
| **Station computer** (decided Dec 7, 2026; replaces the Raspberry Pi 5 kit, CA$312.41, and its SSD kit, CA$63.56) | | |
| Mini PC with an Intel N150 processor, 16 GB memory and a 500 GB SSD (for example the Beelink Mini S13 or EQ14) | 420 | CA$418.93 on Amazon.ca for a Beelink N150 16 GB / 500 GB (price checked Oct 30, 2026, cloudzat.com); the cheapest suitable model is chosen on the day of ordering: at least four USB-A ports (or three and a USB-C to USB-A adapter), wired Ethernet, its own power supply, a seller with returns. Comes with Windows, which is replaced by Debian Linux at setup; no Microsoft account is used. A USB stick, a screen and a keyboard for the one-time setup are on hand |
| Short USB 3 extension cables ×4 (0.3–0.5 m) and one USB-C to USB-A adapter | 25 | The radios are too wide to plug in side by side, and the computer has three USB-A ports and one USB-C |
| **Furnace room** (added Dec 7, 2026) | | |
| Wall shelf with brackets and wall anchors, about 24 in. wide and 12 in. deep (steel or wood) | 50 | Holds the station computer, the radios, the bias tees and their supply, the switch, the powerline adapter and the camera's PoE injector; bought by the developer at a local hardware store, not online; placed by the shelf rules (clear of the electrical panel and the water heater's flue, off the floor) |
| **Estimates subtotal** | **1,751** | Mounting, cable run, grounding and network added on Dec 7, 2026 (they replace three earlier lines totalling 190); the furnace-room shelf, the station computer, its USB cables and the larger conduit added the same day. Not bought (decided Dec 7, 2026): ladders, scaffolding, safety gear, general tools and the electrician, which the developer already has |
| Shipping and duties | 120–200 | Several retailers, three of them outside Canada |

## Total

**About CA$3,600–3,680** (the confirmed subtotal, the estimates and shipping), after the savings already applied below. Each estimate is replaced by a confirmed
price, with its date, before the order is placed.

## Additions (planned Dec 7, 2026; priced separately)

The three additions of the handoff of Dec 7, 2026 (ADS-B, the meteor radar and the sky camera), priced on Dec 7, 2026,
apart from the first order and approved separately after it. US-dollar prices at 1.424 CAD per USD.

| Part | Source or status | CAD | Notes |
|---|---|---|---|
| **ADS-B (aircraft)** | | | |
| 1090 MHz outdoor vertical antenna, about 66 cm, N-type, with mast bracket | Estimate | 100 | FlightAware or AirNav class; an N-to-F adapter for the RG6 |
| RTL-SDR Blog ADS-B triple-filtered LNA, bias-tee powered | rtl-sdr.com, US$39.95 | 56.89 | Out of stock on Dec 7, 2026; fallback GPIO Labs' pre-filtered 1090 MHz LNA (made in Canada). Goes at the antenna, before the coax |
| RTL-SDR Blog V4L radio | rtl-sdr.com, US$37.95 | 54.04 | Its own bias tee powers the LNA |
| IP65 box, cable gland, adapters | Estimate | 30 |  |
| **Meteor radar** | | | |
| RTL-SDR Blog V4L radio | rtl-sdr.com, US$37.95 | 54.04 |  |
| FM-band Yagi elements (aluminium tube and rod), balun and hardware | Estimate | 40 | The frame printed by MS3D |
| **Sky camera** | | | |
| Raspberry Pi 5, 4 GB (board) | RobotShop Canada | 110.29 | Its own computer, in the camera housing, so the radio work is not slowed |
| Raspberry Pi HQ camera (IMX477), CS mount | PiShop.ca | 72.45 | No lens included |
| Fisheye lens, 1.55 mm, f/1.5–2.0, CS mount, 180–185°, all-sky class | eBay listing (Arecont 1.55 mm), US$129.99 | 185.10 | Estimate until a Canadian or direct seller is found; the cheaper M12 fisheye with an adapter is the fallback |
| Clear acrylic dome, about 100 mm | Estimate | 30 |  |
| Dew and frost heater for the dome | Estimate | 20 | Needed in an Alberta winter |
| Sky-quality sensor: Adafruit TSL2591 light sensor (product 1980), under the dome, read by the camera's Pi over I2C | Adafruit, US$6.95 (PiShop.ca in Canada); estimate with wires | 20 | Added Dec 11, 2026. The project's own software turns its readings into sky brightness (magnitudes per square arcsecond): an estimate, not a calibrated reading. Chosen over the Unihedron SQM-LU, about CA$390 with its weatherproof housing |
| PoE HAT for the Pi 5 (802.3af/at, 5 V and 12 V outputs) | Waveshare, PoE HAT (F) | 28.42 | Power and network over one cable |
| PoE+ injector (802.3at), indoors | Estimate | 40 |  |
| Outdoor-rated Cat6 cable, about 40 m, with plugs | Estimate | 60 | Runs with the coax in the conduit |
| Ethernet surge protector, grounded, at the wall entry | Estimate | 35 |  |
| High-endurance microSD card, 128 GB | Estimate | 25 |  |
| ASA filament for the housing (printed by MS3D) | Estimate | 40 | PETG from the first order may do instead |
| **Shared by the additions** | | | |
| Powered USB 3 hub, for six radios on the station computer | Estimate | 55 | Six radios need more ports than the computer has |
| Two more coax ground blocks | Estimate | 20 |  |
| Camera mount at the top of the mast, crossarm extension, U-bolts | Estimate | 40 |  |
| Small network switch (5 ports), for the station computer and the camera on one powerline adapter | Estimate | 25 | |
| Extra F connectors and SMA adapters | Estimate | 20 | The coax for the two extra runs comes from the same 1,000 ft spool (six runs of about 35 m use about 210 m of its 305 m) |
| **Parts subtotal** | | **1,161** | ADS-B 241, meteor radar 94, sky camera 666, shared 160 (the larger conduit moved to the first order on Dec 7, 2026) |
| Shipping and duties | | 100–150 | |

**Additions total: about CA$1,260–1,310.** Ladders, tools and the electrician are on hand, as for the first order.

## Savings (reviewed Dec 4, 2026)

Applied, with no loss of quality:

| Change | Saving (CAD) | Why it costs nothing |
|---|---|---|
| Two external bias tees, not four | About 40 | The SAWbird NOAA (about 80 mA) and the Uputronics preamp (about 50 mA) are within the radio's own 180 mA bias tee, losing under 0.15 V in 42 m |
| No powered USB hub at first | About 40 | Four radios and the two small amplifiers draw about 1.2 A, about 300 mA per port, within the 900 mA each USB 3 port supplies; the hub comes with the additions (six radios) |
| Winter protection added | −50 | Not a saving: the parts in "Winter and weather" |

For the developer's choice (each trades something):

| Option | Saving (CAD) | What changes |
|---|---|---|
| A. An EggNOGS kit with the 137.5 MHz board (Type-F) for Meteor, in place of the Diamond DP-KE137 | About 286, plus the shipping and duty of a separate US order | The same design as the other two antennas, also circularly polarized and omnidirectional, made for weather satellites; assembled by the developer and sealed for winter, where the Diamond comes finished and weather-rated |
| With option A | | Total about CA$3,320–3,400. (Option B, a smaller Raspberry Pi, was withdrawn on Dec 7, 2026, when the station computer became a mini PC.) |

## Checked on Dec 4, 2026 (evening), with a fallback for each

| Question | Finding | Plan, then fallback |
|---|---|---|
| Uputronics 435 MHz preamp (SatNOGS) | The US distributor (Wegmatt) shows the 434 MHz "HABAmp/CubeSAT" and 440 MHz "CubeSAT" variants sold out; Uputronics (UK) sells them directly; the passband of each variant is in Uputronics' datasheet, which could not be read online | 1. Ask Uputronics which variant covers 435–438 MHz, its stock, shipping to Canada and its temperature range, and buy direct. 2. Fallback: GPIO Labs' 433 MHz filtered LNA, 20 dB (made in Toronto, ships from Canada), which covers 430–436 MHz, so most but not all of the SatNOGS band. 3. Second fallback: a wideband LNA followed by a 70 cm bandpass filter (for example Nooelec's LaNA and Ham Filter Bank), to be checked before choosing |
| EggNOGS: currency and shipping to Canada | Answered by Halibut Electronics on Dec 11, 2026: prices in USD; ships to Canada, cost shown at checkout; expected to work in the cold, not tested by the maker, with a refund offered if a kit fails from the cold; a 10% student discount by coupon (Dec 27, 2026) | Settled: bought directly, shipped to Canada |
| A Canadian seller of the Diamond DP-KE137 | None found (Ham Radio Outlet in the US, WiMo in Germany, UK dealers) | Option A (EggNOGS 137.5 MHz) removes the need; otherwise Ham Radio Outlet, with duty and shipping |
| SAWbird operating temperature | Answered by Nooelec on Dec 7, 2026: rated 0 to 70 °C; expected to work from −40 to 85 °C, but not warrantied outside the rated range | 1. Settled: the plan stands. 2. Each amplifier sits in a sealed IP65 box where its own heat (under 1 W) keeps it a little above the outside air, and the first winter is watched through the station's status (a failing amplifier shows as missing passes) |
| SAWbird NOAA current | Nooelec's product page gives about 80 mA (its support table says 30 mA) | Still within the radio's 180 mA bias tee; about 0.14 V lost in 42 m |
| RG6 with a PE jacket | trueCABLE RG6 quad-shield outdoor (PE jacket, solid copper), above; trueCABLE ships within the US only and offers no student discount (Dec 10, 2026); Amazon.ca lists the same cable in black (Dec 11, 2026) | 1. Amazon.ca, if about CA$330 or less delivered. 2. Fallback: trueCABLE direct, collected in the US |
| ISS amplifier | Nooelec's SAWbird+ 2m (100836) is no longer listed (Dec 11, 2026) | 1. Settled: the RTL-SDR Blog Wideband LNA V2 behind the GPIO Labs 144–148 MHz filter, above. 2. Fallback: GPIO Labs' Ultra LNA with the same filter |

## Later, not in the first order

| Part | Retailer | Part number | Price | Notes |
|---|---|---|---|---|
| Hydrogen-line feed (1420 MHz) | Mouser Canada | 392-DISCOVERY-HLINE1 | CA$166.32 | 43 in stock on Dec 4, 2026 |

## Buying notes

- Mouser's Canadian-dollar prices include duty on select shipping methods; shipping is free on most orders over
  CA$100.
- Fake or overpriced "RTL-SDR Blog V4" listings exist on marketplaces; the radios are bought from rtl-sdr.com.
- Computer prices rose in 2026 with the price of memory; the mini PC's price is checked again on the day of ordering,
  and the cheapest model that meets the notes above is bought.
