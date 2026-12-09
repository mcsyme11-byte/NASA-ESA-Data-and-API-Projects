<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Handoff, Dec 8, 2026: Data & Publishing to Station Software

Received 2026-12-08 (Station Software).

Done 2026-12-08 (Station Software): items 1 and 2 (NEDAP-NGS-Data commit 8fb6963): the decoder writes the eight
published products by default and refuses others; the upload keeps a daily picture per product, with a test. Item 3
waits for the first week of uploads.

Received 2026-12-08 (Station Software).

Done 2026-12-08 (Station Software): items 1 and 2 (`NEDAP-NGS-Data`, commit 8fb6963). The GOES decoder writes the
eight published products by default and refuses any other name for the upload inbox, with a test that keeps its list
the same as `dev/check_data.py`'s; the upload's window keeps the latest picture of each day for each GOES product, with
a test that fails on the old rule. Item 3, the measured size of the `data` branch, follows after the first week of
uploads (kept in `station/README.md` of `NEDAP-NGS-Data`).

## The GOES products published (reply to "GOES product names and which to publish", Dec 8, 2026)

The handoff of Dec 8, 2026 from Station Software was received and is done on the Data & Publishing side.

### Confirmed answers (Dec 8, 2026)

- **Published** (the developer asked for as many as the limits allow): the full-disk pictures of all seven bands HRIT
  carries, `full-disk-ch02`, `-ch07`, `-ch08`, `-ch09`, `-ch13`, `-ch14` and `-ch15`, and `full-disk-fc` once the
  station makes it. `full-disk-fc` is the site's main picture.
- **Not published:** the mesoscale pictures (`meso-1-chNN`, `meso-2-chNN`), for space; they may stay on the station.
- **Names:** the decoder's names are kept as they are. NEDAP-NGS-Data `docs/FORMAT.md` now lists them and uses
  `full-disk-ch13` in its example; `docs/RETENTION.md` ("GOES products published") holds the list and the space
  estimate (about 20 MB per product, about 160 MB for all eight). `dev/check_data.py` refuses any other GOES product,
  so a mesoscale picture in the inbox would stop the upload.

### What Station Software is to do

Update, Dec 8, 2026: `full-disk-fc` now exists (commit e6a6e4a), so item 1 is the whole list at once. The station
runs the decoder with
`--products full-disk-fc,full-disk-ch02,full-disk-ch07,full-disk-ch08,full-disk-ch09,full-disk-ch13,full-disk-ch14,full-disk-ch15`.

1. Write the seven full-disk bands to `<inbox>/goes/` (not only `full-disk-ch13`), and no mesoscale pictures; then
   `full-disk-fc` when it is written.
2. **The upload's window, per product:** `prune()` in `station/upload/ngs_upload/catalog.py` keeps one picture per
   UTC day for days 2 to 7 across all GOES products together, so with eight products seven of them lose their daily
   pictures. It should keep the latest picture of each day for each product (`docs/RETENTION.md`, "The window"), with
   a test.
3. After the first week of uploads, report the measured size of the `data` branch, so the estimate in
   `docs/RETENTION.md` can be replaced.
4. Mark this handoff Received and Done.
