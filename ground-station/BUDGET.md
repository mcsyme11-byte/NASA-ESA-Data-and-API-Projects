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
| EggNOGS kit, 145.9 MHz phasing board, Type-F connector (ISS) | Halibut Electronics | EggNOGS | $79.00 + $10.00 | 126.74 | Currency (taken as USD) and shipping to Canada to be confirmed with the seller |
| EggNOGS kit, 436.5 MHz phasing board, Type-F connector (SatNOGS) | Halibut Electronics | EggNOGS | $79.00 + $10.00 | 126.74 | As above |
| RTL-SDR Blog V4L, dongle only, ×4 | rtl-sdr.com | V4L | 4 × US$37.95 | 216.16 | Ships from China; 2–4 weeks or more; the buyer pays any duties |
| Nooelec SAWbird NOAA (137 MHz LNA, 20 dB, 30 mA) | Nooelec | 100852 | US$39.95 | 56.89 | Ships to Canada |
| Nooelec SAWbird+ 2m (145 MHz LNA, 40 dB, about 200 mA) | Nooelec | 100836 | US$59.95 | 85.37 | Barebones (no case; it goes in an IP65 box) |
| Raspberry Pi 5 8 GB starter kit (CanaKit, aluminium case, 128 GB microSD, power supply) | RobotShop Canada | RB-Can-51 | CA$312.41 | 312.41 | Made to order |
| RG6 coax, 1,000 ft, solid bare copper conductor, outdoor, black | Staples.ca | TygerWire RG6521000BO | CA$149.99 | 149.99 | Four runs of about 42 m (168 m) |
| **Confirmed subtotal** | | | | **1,869.17** | |

## Estimates (to be priced before ordering)

| Part | CAD (estimate) | Notes |
|---|---|---|
| Uputronics 435 MHz Cubesat filtered preamp (430–440 MHz) | 80 | Listed at €48 by one reseller (last items); stock and the current bias-tee voltage to confirm |
| EggNOGS loops and ground plane material, ×2 | 40 | Copper or aluminium rod and sheet, cut to the kit's measurements |
| 2-inch Schedule 40 PVC pipe, ×2 | 25 | The EggNOGS masts |
| Bias tees (DC injectors), ×4, and one regulated 5 V supply | 100 | Broadband (to 2 GHz or more), SMA |
| Powered USB 3 hub | 40 | For the four radios |
| Compression F connectors, compression tool, coax stripper | 60 | Spare connectors included |
| F-to-SMA adapters and short SMA jumpers | 40 | From each coax end to its bias tee and radio |
| Coax ground blocks ×4, and ground wire | 40 | One per run at the wall entry |
| IP65 weatherproof boxes ×3 | 45 | For the three LNAs not built into an antenna |
| Mast, roof or wall mount, clamps | 120 | Chosen with the developer's helper for the roof |
| Cable clips, sealant, wall-entry plate | 30 | |
| **Estimates subtotal** | **620** | |
| Shipping and duties | 120–200 | Several retailers, three of them outside Canada |

## Total

**About CA$2,610–2,690** (the confirmed subtotal, the estimates and shipping). Each estimate is replaced by a confirmed
price, with its date, before the order is placed.

## Later, not in the first order

| Part | Retailer | Part number | Price | Notes |
|---|---|---|---|---|
| Hydrogen-line feed (1420 MHz) | Mouser Canada | 392-DISCOVERY-HLINE1 | CA$166.32 | 43 in stock on Dec 4, 2026 |

## Buying notes

- Mouser's Canadian-dollar prices include duty on select shipping methods; shipping is free on most orders over
  CA$100.
- Fake or overpriced "RTL-SDR Blog V4" listings exist on marketplaces; the radios are bought from rtl-sdr.com.
- The Raspberry Pi's price rose in 2026; the 8 GB kit's price is checked again on the day of ordering.
