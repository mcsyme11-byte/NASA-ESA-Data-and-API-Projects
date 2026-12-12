# NASA and ESA Data Projects · 2026-12-12 - NGS sky and radar mock-up - page.py · © 2026 Malcolm Syme · mcsyme11@gmail.com
import base64, json
rows = json.load(open('/tmp/mk/rows.json'))
b64 = lambda p, t: f'data:{t};base64,' + base64.b64encode(open(p, 'rb').read()).decode()
LATEST, TRAILS, KEO = b64('/tmp/mk/out/latest.jpg', 'image/jpeg'), b64('/tmp/mk/out/startrails.jpg', 'image/jpeg'), b64('/tmp/mk/out/keogram.jpg', 'image/jpeg')
ECHO, VIDEO = b64('/tmp/mk/out/echo.png', 'image/png'), b64('/tmp/mk/out/timelapse.mp4', 'video/mp4')
POSTER = b64('/tmp/mk/frames/000120.jpg', 'image/jpeg')

# ---------------------------------------------------------------- the radar: meteors each hour, 24 h
W, H, L, B, T = 1000, 300, 44, 258, 22
mx = 60
bars = []
bw = (W - L - 10) / 24
for r in rows:
    x = L + r['hour'] * bw; h = (B - T) * r['radar'] / mx
    bars.append(f'<rect x="{x + bw * .14:.1f}" y="{B - h:.1f}" width="{bw * .72:.1f}" height="{h:.1f}" fill="var(--brass)"><title>{r["hour"]:02d} h UTC: {r["radar"]} meteors, {r["long"]} long echoes</title></rect>')
grid = ''.join(f'<line x1="{L}" x2="{W - 10}" y1="{B - (B - T) * v / mx:.1f}" y2="{B - (B - T) * v / mx:.1f}" stroke="var(--line)" stroke-width="1"/>'
               f'<text x="{L - 6}" y="{B - (B - T) * v / mx + 4:.1f}" text-anchor="end">{v}</text>' for v in (0, 20, 40, 60))
xt = ''.join(f'<text x="{L + h * bw + bw / 2:.1f}" y="{B + 16}" text-anchor="middle">{h:02d}</text>' for h in range(0, 24, 3))
radar_svg = (f'<svg class="mk-chart" viewBox="0 0 {W} {H}" role="img" aria-label="Meteors heard by the radar each hour on Dec 14, 2026, UTC: '
             f'from 0 to 60 an hour, highest between 06 and 11 h UTC">{grid}{"".join(bars)}{xt}'
             f'<text x="{W - 10}" y="{H - 4}" text-anchor="end">hour, UTC</text><text x="4" y="10">meteors an hour</text></svg>')

# ---------------------------------------------------------------- the sky brightness: the night, hourly
night = [r for r in rows if r['hour'] <= 13]
W2, H2, L2, B2, T2 = 1000, 310, 50, 266, 30
lo, hi = 17.0, 20.5
yv = lambda v: B2 - (B2 - T2) * (v - lo) / (hi - lo)
xh = lambda h: L2 + (h + 0.5) * (W2 - L2 - 12) / 14
shade = (f'<rect x="{L2}" y="{T2}" width="{xh(2.5) - L2:.1f}" height="{B2 - T2}" fill="var(--brass)" opacity=".07"/>'
         f'<text x="{L2 + 4}" y="{T2 + 12}" class="mk-dim">Moon up (23 % lit)</text>'
         f'<rect x="{xh(5.5):.1f}" y="{T2}" width="{xh(7.5) - xh(5.5):.1f}" height="{B2 - T2}" fill="var(--ink2)" opacity=".06"/>'
         f'<text x="{xh(6.5):.1f}" y="{T2 + 12}" text-anchor="middle" class="mk-dim">cloud</text>')
g2 = ''.join(f'<line x1="{L2}" x2="{W2 - 12}" y1="{yv(v):.1f}" y2="{yv(v):.1f}" stroke="var(--line)" stroke-width="1"{" stroke-dasharray=\"4 4\"" if v == 20 else ""}/>'
             f'<text x="{L2 - 6}" y="{yv(v) + 4:.1f}" text-anchor="end">{v:g}</text>' for v in (17, 18, 19, 20))
pts, marks = [], []
for r in night:
    if r['sqm'] is None: continue
    x = xh(r['hour'])
    if r['sqm'] >= 20.0:
        marks.append(f'<path d="M{x - 6:.1f} {yv(20) - 2:.1f} L{x + 6:.1f} {yv(20) - 2:.1f} L{x:.1f} {yv(20) - 12:.1f} Z" fill="var(--brass-bright)"><title>{r["hour"]:02d} h UTC: darker than 20</title></path>')
        pts.append((x, yv(20)))
    else:
        marks.append(f'<circle cx="{x:.1f}" cy="{yv(r["sqm"]):.1f}" r="4" fill="var(--brass)"><title>{r["hour"]:02d} h UTC: {r["sqm"]:.1f} mag/arcsec²</title></circle>')
        pts.append((x, yv(r['sqm'])))
line = '<polyline fill="none" stroke="var(--brass)" stroke-width="1.5" opacity=".6" points="' + ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts) + '"/>'
xt2 = ''.join(f'<text x="{xh(h):.1f}" y="{B2 + 16}" text-anchor="middle">{h:02d}</text>' for h in range(0, 14, 2))
sqm_svg = (f'<svg class="mk-chart" viewBox="0 0 {W2} {H2}" role="img" aria-label="Sky brightness each hour on the night of Dec 13, 2026, in magnitudes per square arcsecond; '
           f'larger is darker; darker than 20 from 09 to 11 h UTC">{shade}{g2}<text x="{W2 - 12}" y="{yv(20) - 16:.1f}" text-anchor="end" class="mk-dim">the sensor\'s limit, about 20</text>'
           f'{line}{"".join(marks)}{xt2}<text x="{W2 - 12}" y="{H2 - 4}" text-anchor="end">hour, UTC</text>'
           f'<text x="4" y="12">mag/arcsec², darker ↑</text></svg>')

# ---------------------------------------------------------------- the echo, with its axes and colour scale
echo_svg = (f'<svg class="mk-chart echo" viewBox="0 0 720 470" role="img" aria-label="The strongest radar echo of Dec 14, 2026: 30 seconds of the channel, '
            f'1 kHz each side of its middle; a meteor\'s head echo sweeps down to the middle, then its trail echo lasts about 2.6 seconds">'
            f'<image href="{ECHO}" x="62" y="10" width="612" height="400" preserveAspectRatio="none"/>'
            f'<rect x="62" y="10" width="612" height="400" fill="none" stroke="var(--line)"/>'
            + ''.join(f'<text x="56" y="{10 + 400 * (1000 - v) / 2000 + 4:.1f}" text-anchor="end">{v:+d}</text>' if v else f'<text x="56" y="214" text-anchor="end">0</text>' for v in (1000, 500, 0, -500, -1000))
            + ''.join(f'<line x1="{62 + 612 * s / 30:.1f}" x2="{62 + 612 * s / 30:.1f}" y1="410" y2="415" stroke="var(--muted)"/><text x="{62 + 612 * s / 30:.1f}" y="430" text-anchor="middle">{s}</text>' for s in range(0, 31, 5))
            + '<text x="668" y="452" text-anchor="end">seconds</text><text transform="translate(12 210) rotate(-90)" text-anchor="middle">offset from the channel\'s middle, Hz</text>'
            + '<defs><linearGradient id="vir" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#440154"/><stop offset=".25" stop-color="#3b528b"/>'
              '<stop offset=".5" stop-color="#21918c"/><stop offset=".75" stop-color="#5ec962"/><stop offset="1" stop-color="#fde725"/></linearGradient></defs>'
            + '<rect x="684" y="10" width="12" height="400" fill="url(#vir)"/>'
            + ''.join(f'<text x="700" y="{410 - 400 * v / 30 + 4:.1f}">{v}</text>' for v in (0, 10, 20, 30))
            + '<text x="684" y="452">dB</text></svg>')

# the five strongest echoes (made up, consistent with the hourly counts)
echoes = [('2026-12-14', '10', 2.6, 27.9), ('2026-12-14', '07', 1.9, 24.3), ('2026-12-14', '09', 4.8, 23.8),
          ('2026-12-14', '06', 1.2, 21.5), ('2026-12-14', '04', 0.9, 19.2)]
echo_rows = ''.join(f'<tr><td data-l="Echo">{n}</td><td data-l="Hour (UTC)">{h} h</td><td class="r" data-l="Lasted">{d:.1f} s</td><td class="r" data-l="Peak">{p:.1f} dB</td></tr>'
                    for n, (_, h, d, p) in enumerate(echoes, 1))
cam_rows = ''.join(f'<tr><td data-l="Hour (UTC)">{r["hour"]:02d} h</td><td class="r" data-l="Meteors">{"cloud" if r["hour"] in (6, 7) else r["cam"]}</td>'
                   f'<td class="r" data-l="Radar">{r["radar"]}</td></tr>' for r in rows if r['cam'] is not None)
tot_cam = sum(r['cam'] for r in rows if r['cam']); tot_radar = sum(r['radar'] for r in rows)

html = f'''<!DOCTYPE html>
<!-- NASA and ESA Data Projects · docs/documents/source/2026-12-12 - NGS sky and radar mock-up.html · © 2026 Malcolm Syme · mcsyme11@gmail.com -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEDAP Ground Station (NGS) · sky camera, sky brightness and meteor radar · mock-up</title>
<link rel="stylesheet" href="../../../shared/theme.css">
<style>
/* VOICE: the station page's own (navy, brass, cream); an observatory's night log, exact and plain.
   IDEA: what the station saw and heard overnight, as the instruments record it, with their real scales and units.
   LAYOUT: a mock-up strip; three new sections placed after SatNOGS on the station page: the night sky (all-sky
   camera), sky brightness (sky-quality sensor), the meteor radar; a privacy note; the credit lines. */
.mk-strip {{ position: sticky; top: 0; z-index: 80; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px;
  padding: 10px max(4vw, 16px); background: var(--brass); color: #141b26; font: 500 14px/1.4 var(--ui); }}
.mk-strip b {{ font-weight: 650; }}
.mk-strip .sp {{ flex: 1; }}
.mk-strip button {{ min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(20, 27, 38, .45);
  background: transparent; color: inherit; font: 500 13.5px/1.0 var(--ui); cursor: pointer; }}
.mk-note {{ font: 400 12.5px/1.45 var(--ui); color: var(--muted); margin-top: 6px; }}
/* proposed, inside the page's own style sheet (ground-station/station.css) */
.ngs-pic {{ position: relative; display: block; border-radius: 10px; overflow: hidden; background: #000; }}
.ngs-pic img, .ngs-pic video {{ display: block; width: 100%; height: auto; }}
.ngs-pic.sky img, .ngs-pic.sky video {{ max-width: 720px; margin-inline: auto; aspect-ratio: 1; }}
.mk-chart {{ display: block; width: 100%; height: auto; font: 500 13px/1 var(--ui); fill: var(--muted); }}
.mk-chart .mk-dim {{ fill: var(--muted); opacity: .8; }}
.mk-chart.echo {{ max-width: 760px; margin-inline: auto; }}
.mk-legend {{ display: flex; flex-wrap: wrap; gap: 6px 18px; font: 400 12.5px/1.4 var(--ui); color: var(--muted); margin-top: 8px; }}
.mk-legend i {{ display: inline-block; width: 10px; height: 10px; margin-right: 6px; border-radius: 2px; background: var(--brass); vertical-align: -1px; }}
.mk-legend i.tri {{ width: 0; height: 0; border-radius: 0; background: none; border-left: 6px solid transparent; border-right: 6px solid transparent;
  border-bottom: 10px solid var(--brass-bright); }}
</style>
</head>
<body>
<div class="mk-strip"><b>Mock-up</b> · the NGS page: sky camera, sky brightness and meteor radar · Dec 12, 2026 <span class="sp"></span>
  <button type="button" onclick="var d=document.documentElement;d.dataset.theme=d.dataset.theme==='light'?'':'light'">Light / dark</button></div>

<main class="wrap">
  <p class="mk-note">Placed after "Small satellites for SatNOGS" on the station page. Illustrative data: the stars are the real ones
    (Yale Bright Star Catalogue) for the night of the Geminid meteor shower, Dec 13–14, 2026, seen from a made-up place
    (40° N, 100° W), not the station; the noise, the cloud, the meteors and the radar echo are simulated to look like the
    instruments' real output. The real page reads the station's own files (NEDAP-NGS-Data <code>docs/FORMAT.md</code>).</p>

  <section class="section" id="sky" aria-labelledby="hSky">
    <div class="section-head">
      <div><div class="kicker">All-sky camera</div><h2 id="hSky">The night sky</h2></div>
      <p class="aside">A fisheye camera looks straight up and takes a picture every 15 seconds through the night. North is at
        the top and east on the left, as when you lie on your back with your head to the north. Everything below 20° is
        masked.</p>
    </div>
    <div class="panels">
      <figure class="panel">
        <div class="ph"><h3>Latest frame, 08 h UTC</h3><span class="aside">Dec 14, 2026 · 15 s · gain 8 · Moon set</span></div>
        <div class="pb"><div class="ngs-pic sky"><img src="{LATEST}" alt="The whole sky above 20 degrees at 08 h UTC on Dec 14, 2026: Orion and Sirius in the south-west, Gemini high, a Geminid meteor near the zenith" width="960" height="960"></div></div>
        <figcaption class="pf caption">The streak just west of the zenith is a Geminid meteor: traced backwards, its line
          points to the radiant in Gemini. Received by the NEDAP Ground Station's sky camera.</figcaption>
      </figure>
      <figure class="panel">
        <div class="ph"><h3>The night as a film</h3><span class="aside">04 h to 12 h UTC · 240 frames</span></div>
        <div class="pb"><div class="ngs-pic sky"><video controls muted loop playsinline preload="metadata" poster="{POSTER}" width="480" height="480" aria-label="Timelapse of the night of Dec 13, 2026, 04 h to 12 h UTC">
          <source src="{VIDEO}" type="video/mp4"></video></div></div>
        <figcaption class="pf caption">Eight hours in under ten seconds: the sky turns around the north celestial pole, at the
          top. Tonight's film grows each hour; the whole night's replaces it in the morning.</figcaption>
      </figure>
      <figure class="panel wide">
        <div class="ph"><h3>Keogram, night of Dec 13, 2026</h3><span class="aside">one north–south strip of the sky every 2 minutes</span></div>
        <div class="pb"><div class="ngs-pic"><img src="{KEO}" alt="Keogram of the night of Dec 13, 2026, 00 h to 14 h UTC: dusk on the left, dawn on the right, stars as dots crossing the meridian, a cloud bank around 06 to 07 h UTC" width="940" height="461"></div></div>
        <figcaption class="pf caption">The whole night in one picture: each column is the line of sky from the north to the
          south, through the zenith, at one moment. Dusk is on the left, dawn on the right; the grey patches around 06 to
          07 h UTC are cloud.</figcaption>
      </figure>
      <figure class="panel">
        <div class="ph"><h3>Star trails</h3><span class="aside">04 h to 12 h UTC</span></div>
        <div class="pb"><div class="ngs-pic sky"><img src="{TRAILS}" alt="Star trails over eight hours, circling the north celestial pole near Polaris" width="960" height="960"></div></div>
        <figcaption class="pf caption">The night's frames stacked: each star draws the arc it travelled as the Earth turned.
          The short bright arc at the centre of the circles is Polaris.</figcaption>
      </figure>
      <div class="panel">
        <div class="ph"><h3>Meteors seen each hour</h3><span class="aside">camera, with the radar beside it</span><span class="dlbar" role="group" aria-label="Download"><button class="dl" type="button">CSV</button></span></div>
        <div class="pb flush">
          <table class="table stack">
            <thead><tr><th>Hour (UTC)</th><th class="r">Camera</th><th class="r">Radar</th></tr></thead>
            <tbody>{cam_rows}</tbody>
          </table>
        </div>
        <p class="pf caption">The camera sees only bright meteors, and only in a clear dark sky; the radar hears faint ones
          through cloud and daylight. Night of Dec 13: {tot_cam} on camera; {tot_radar} on the radar in the day.</p>
      </div>
    </div>
  </section>

  <section class="section" id="dark" aria-labelledby="hDark">
    <div class="section-head">
      <div><div class="kicker">Sky-quality sensor</div><h2 id="hDark">How dark the sky is</h2></div>
      <p class="aside">A light sensor beside the camera measures the sky's brightness in magnitudes per square arcsecond, the
        astronomers' scale: the larger the number, the darker the sky. A town sky reads about 18, a dark country sky 21.5.</p>
    </div>
    <div class="panels">
      <figure class="panel wide">
        <div class="ph"><h3>The night of Dec 13, 2026, hour by hour</h3><span class="aside">an estimate</span><span class="dlbar" role="group" aria-label="Download"><button class="dl" type="button">Image</button><button class="dl" type="button">CSV</button></span></div>
        <div class="pb">{sqm_svg}
          <div class="mk-legend"><span><i></i>hourly reading</span><span><i class="tri"></i>darker than 20, past what the sensor can read</span></div></div>
        <figcaption class="pf caption">Twilight at both ends; the Moon, 23 % lit, until it set at 03 h UTC; cloud around 06 to
          07 h UTC, lit from below by the town. An estimate: the sensor is not calibrated against a reference meter.</figcaption>
      </figure>
    </div>
  </section>

  <section class="section" id="radar" aria-labelledby="hRadar">
    <div class="section-head">
      <div><div class="kicker">Forward-scatter radar</div><h2 id="hRadar">Meteors heard by radar</h2></div>
      <p class="aside">A distant FM radio station is too far away to hear directly. When a meteor burns up between it and the
        station, its trail of ionised gas reflects the signal for an instant: a ping. The radar counts them day and night,
        through cloud. The transmitter is not named.</p>
    </div>
    <div class="panels">
      <figure class="panel wide">
        <div class="ph"><h3>Meteors each hour, Dec 14, 2026</h3><span class="aside">{tot_radar} in the day</span><span class="dlbar" role="group" aria-label="Download"><button class="dl" type="button">Image</button><button class="dl" type="button">CSV</button></span></div>
        <div class="pb">{radar_svg}</div>
        <figcaption class="pf caption">The Geminids were at their peak: the counts climb as their radiant, in Gemini, rises
          through the night, and every day the rate is highest around dawn, when the station's side of the Earth faces the
          way the Earth is moving. Echoes longer than 10 seconds (aircraft, mostly) are counted apart.</figcaption>
      </figure>
      <figure class="panel wide">
        <div class="ph"><h3>The day's strongest echo</h3><span class="aside">10 h UTC · 2.6 s · 27.9 dB</span></div>
        <div class="pb">{echo_svg}</div>
        <figcaption class="pf caption">Time runs left to right, the radio frequency up and down. The meteor's head echo
          sweeps down as it slows (its Doppler shift), then its trail echoes for about 2.6 s, drifting a little with the
          wind 90 km up. The faint slanting line is an aircraft far away.</figcaption>
      </figure>
      <div class="panel">
        <div class="ph"><h3>The five strongest echoes</h3><span class="aside">Dec 14, 2026</span></div>
        <div class="pb flush">
          <table class="table stack">
            <thead><tr><th>Echo</th><th>Hour (UTC)</th><th class="r">Lasted</th><th class="r">Peak</th></tr></thead>
            <tbody>{echo_rows}</tbody>
          </table>
        </div>
        <p class="pf caption">Peak strength above the background noise. Each opens as a picture like the one above.</p>
      </div>
      <div class="panel">
        <div class="ph"><h3>How the radar hears a meteor</h3></div>
        <div class="pb">
          <table class="table stack">
            <tbody>
              <tr><td data-l="Step">1 · Transmitter</td><td data-l="What happens">An FM station beyond the horizon broadcasts day and night.</td></tr>
              <tr><td data-l="Step">2 · Meteor</td><td data-l="What happens">A grain of dust burns up 80 to 110 km high and leaves a trail of ionised gas.</td></tr>
              <tr><td data-l="Step">3 · Echo</td><td data-l="What happens">The trail reflects the broadcast down to the station for a fraction of a second.</td></tr>
              <tr><td data-l="Step">4 · Count</td><td data-l="What happens">The station's radio and software pick out each ping and count it.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <div class="notice"><div><b>What the sky camera shows.</b> Only the sky, above 20°: the horizon, the house and the
    neighbours are masked. The stars give away roughly how far north the station is; the developer decided to publish the
    pictures anyway (Dec 11, 2026). Nothing else about the place is shown, the pictures carry no hidden details, and times
    are to the hour.</div></div>

  <p class="srcline">Received by the NEDAP Ground Station (NGS): sky camera, sky-quality sensor and meteor radar, the station's own
    instruments. The station's data: NEDAP-NGS-Data on GitHub (raw.githubusercontent.com).</p>
</main>
</body>
</html>
'''
open('/tmp/mk/mockup.html', 'w').write(html)
print(len(html) // 1024, 'KB')
