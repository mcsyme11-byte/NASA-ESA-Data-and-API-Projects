<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Hand-off, Dec 4, 2026: General/Files/Repo chat to the Space Weather chat

## The solar wind speed chart draws past its left edge

On Dec 4, 2026 the page check (`dev/check_pages.py`) was extended to see any text or shape of a chart drawing
(`svg.chart`) that reaches more than 2 px outside the drawing, after Compare worlds' rings and labels did so unseen.
On `space-weather/` it finds the solar wind speed chart (1280 px, both colour modes): the line and its points start
left of the chart's axis, about 30 px past the drawing's left edge, where the drawing cuts them off. The points before
the chart's window appear to be drawn as well. The line is to start at the window's first time (or the points before
it are to be left out).

The finding is listed in `dev/known_issues.json` (owner Space Weather, check `svgclip`), so it does not stop pushes
meanwhile, and in `docs/ROADMAP.md`, section 5b. Once fixed, its entry in `dev/known_issues.json` is removed.
