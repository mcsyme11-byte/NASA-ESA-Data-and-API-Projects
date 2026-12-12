# NASA and ESA Data Projects · 2026-12-12 - NGS sky and radar mock-up - pictures.py · © 2026 Malcolm Syme · mcsyme11@gmail.com
# Makes the mock-up's pictures (run with numpy, opencv-python, pillow, ephem and ffmpeg). The star catalogue is the Yale
# Bright Star Catalogue, 5th ed., from https://raw.githubusercontent.com/brettonw/YaleBrightStarCatalog/master/bsc5-short.json
# saved as /tmp/mk/bsc5.json; then the page is built by '2026-12-12 - NGS sky and radar mock-up - page.py'.
# Mock-up pictures for the NGS page's sky camera, sky brightness and meteor radar sections.
# Real stars (Yale Bright Star Catalogue, 5th ed.), real sky geometry (PyEphem) for an illustrative place (40 N, 100 W,
# NOT the station) on the night of Dec 13-14, 2026 (the Geminids). Everything else (noise, clouds, the meteor, the
# radar echoes) is simulated to look like the real instruments' output.
import json, math, re, subprocess, os
import numpy as np, cv2, ephem
from PIL import Image, ImageDraw, ImageFont

OUT = '/tmp/mk/out'; os.makedirs(OUT, exist_ok=True)
LAT, LON = 40.0, -100.0
rng = np.random.default_rng(20261214)
MONO = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 13)
MONO_S = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 11)

def dms(s):
    m = re.match(r'([+-])(\d+)° (\d+)′ (\d+)″', s); sg = -1 if m.group(1) == '-' else 1
    return sg * (int(m.group(2)) + int(m.group(3)) / 60 + int(m.group(4)) / 3600)
def hms(s):
    m = re.match(r'(\d+)h (\d+)m ([\d.]+)s', s); return (int(m.group(1)) + int(m.group(2)) / 60 + float(m.group(3)) / 3600) * 15

stars = []
for e in json.load(open('/tmp/mk/bsc5.json')):
    try: stars.append((hms(e['RA']), dms(e['Dec']), float(e['V']), float(e.get('K') or 6000)))
    except Exception: pass
S = np.array(stars); RA, DEC, V, K = np.radians(S[:, 0]), np.radians(S[:, 1]), S[:, 2], S[:, 3]
print('stars', len(S))

def kelvin_rgb(k):
    t = k / 100.0
    r = np.where(t <= 66, 255, 329.7 * (t - 60) ** -0.1332)
    g = np.where(t <= 66, 99.47 * np.log(t) - 161.1, 288.1 * (t - 60) ** -0.0755)
    b = np.where(t >= 66, 255, np.where(t <= 19, 0, 138.5 * np.log(np.maximum(t - 10, 1e-3)) - 305.0))
    c = np.clip(np.stack([r, g, b], 1), 0, 255) / 255.0
    return 0.55 * c + 0.45            # cameras desaturate star colours

COL = kelvin_rgb(K)

def observer(utc):
    o = ephem.Observer(); o.lat, o.lon = str(LAT), str(LON); o.date = utc; o.pressure = 0; return o

def altaz(o, ra=RA, dec=DEC):
    lst = float(o.sidereal_time()); ha = lst - ra; phi = math.radians(LAT)
    alt = np.arcsin(np.sin(dec) * math.sin(phi) + np.cos(dec) * math.cos(phi) * np.cos(ha))
    az = np.arctan2(-np.sin(ha) * np.cos(dec), np.sin(dec) * math.cos(phi) - np.cos(dec) * math.sin(phi) * np.cos(ha))
    return alt, az % (2 * math.pi)

N = 960; C = N / 2; R = N / 2 - 6                      # fisheye: equidistant, zenith in the middle
def proj(alt, az):
    r = R * (math.pi / 2 - alt) / (math.pi / 2)
    return C - r * np.sin(az), C - r * np.cos(az)      # north up, east left (looking up)

yy, xx = np.mgrid[0:N, 0:N]; rr = np.hypot(xx - C, yy - C)
ALT_PIX = 90 - rr / R * 90                              # altitude of each pixel, degrees
MASK = ALT_PIX >= 20                                    # the 20 degree horizon mask

def splat(img, x, y, flux, col, sigma):
    for xi, yi, f, c, s in zip(x, y, flux, col, sigma):
        h = int(3 * s + 2); x0, y0 = int(xi) - h, int(yi) - h
        if x0 < 0 or y0 < 0 or x0 + 2 * h + 1 >= N or y0 + 2 * h + 1 >= N: continue
        gy, gx = np.mgrid[0:2 * h + 1, 0:2 * h + 1]
        g = np.exp(-(((gx + x0 - xi) ** 2 + (gy + y0 - yi) ** 2) / (2 * s * s))) * f
        img[y0:y0 + 2 * h + 1, x0:x0 + 2 * h + 1] += g[..., None] * c

def pixel_radec(o):
    alt = np.radians(np.clip(ALT_PIX, -5, 90)); az = np.arctan2(-(xx - C), -(yy - C))
    phi = math.radians(LAT)
    dec = np.arcsin(np.sin(alt) * math.sin(phi) + np.cos(alt) * math.cos(phi) * np.cos(az))
    ha = np.arctan2(-np.sin(az) * np.cos(alt), np.sin(alt) * math.cos(phi) - np.cos(alt) * math.sin(phi) * np.cos(az))
    return float(o.sidereal_time()) - ha, dec

MW_NOISE = cv2.GaussianBlur(rng.random((N, N)).astype(np.float32), (0, 0), 9)
MW_NOISE = (MW_NOISE - MW_NOISE.min()) / (MW_NOISE.max() - MW_NOISE.min())

def milky_way(o):
    ra, dec = pixel_radec(o)
    a0, d0 = math.radians(192.859508), math.radians(27.128336)      # north galactic pole (J2000)
    sb = np.sin(dec) * math.sin(d0) + np.cos(dec) * math.cos(d0) * np.cos(ra - a0)
    b = np.degrees(np.arcsin(np.clip(sb, -1, 1)))
    l_dir = np.arctan2(np.cos(dec) * np.sin(ra - a0), np.sin(dec) * math.cos(d0) - np.cos(dec) * math.sin(d0) * np.cos(ra - a0))
    l = (math.radians(122.93192) - l_dir) % (2 * math.pi)
    bright = 0.020 * np.exp(-(b / 9.0) ** 2) * (0.55 + 0.45 * np.cos(l / 2) ** 2) * (0.6 + 0.8 * MW_NOISE)
    return bright

def sky_background(o, moon_boost=0.0):
    sun = ephem.Sun(o); moon = ephem.Moon(o)
    base = 0.012 + 0.25 * max(0.0, (math.degrees(float(sun.alt)) + 18) / 18) ** 2
    if float(moon.alt) > 0: base += 0.04 * moon.phase / 100 + moon_boost
    glow = base * (1 + 1.6 * (1 - ALT_PIX.clip(20, 90) / 90) ** 2)          # brighter toward the horizon
    # a little town glow toward the south-west, as real suburban skies have
    az = np.degrees(np.arctan2(-(xx - C), -(yy - C))) % 360
    town = 0.03 * np.exp(-((az - 215) / 40) ** 2) * (1 - ALT_PIX.clip(20, 90) / 90) ** 3
    img = np.zeros((N, N, 3), np.float32)
    glow = glow + milky_way(o)
    img[..., 0] = glow * 0.80 + town * 1.0; img[..., 1] = glow * 0.85 + town * 0.75; img[..., 2] = glow * 1.0 + town * 0.45
    return img

def star_layer(o, gain=1.0, vmax=6.5):
    alt, az = altaz(o); keep = (alt > math.radians(19)) & (V < vmax)
    x, y = proj(alt[keep], az[keep]); flux = gain * 10 ** (-0.4 * (V[keep] - 6.2)) * 0.10
    # extinction near the horizon
    flux *= np.exp(-0.25 / np.maximum(np.sin(alt[keep]), 0.2) + 0.25)
    img = np.zeros((N, N, 3), np.float32)
    splat(img, x, y, flux, COL[keep], 0.9 + 0.35 * np.clip(2.5 - V[keep], 0, 4))
    return img

def finish(img, label_lines, meteor=None):
    img = img + rng.normal(0, 0.012, img.shape).astype(np.float32)          # sensor noise
    img = img * (1 - 0.35 * (rr / R) ** 2)[..., None]                       # lens vignetting
    hot = rng.integers(0, N, (40, 2)); img[hot[:, 1], hot[:, 0]] += 0.5      # hot pixels
    img = np.clip(img - 0.006, 0, None); img = img / (1 + img)              # black point, soft highlight roll-off
    img = np.power(img, 1 / 1.6) * 1.1
    img[~MASK] = 0
    out = Image.fromarray(np.clip(img[..., ::1] * 255, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(out)
    edge = R * 70 / 90 + 12
    for t, ang in (('N', 0), ('E', 90), ('S', 180), ('W', 270)):
        a = math.radians(ang); d.text((C - edge * math.sin(a) - 4, C - edge * math.cos(a) - 7), t, fill=(150, 150, 150), font=MONO)
    for i, line in enumerate(label_lines):
        d.text((10, 10 + 16 * i), line, fill=(170, 170, 170), font=MONO)
    d.text((10, N - 22), '20° horizon mask', fill=(110, 110, 110), font=MONO_S)
    return out

def meteor_streak(img, o, frac=1.0):
    # a Geminid: radiant near Castor (RA 7h28m, Dec +32.5)
    ra, dec = math.radians(112.0), math.radians(32.5)
    alt, az = altaz(o, np.array([ra]), np.array([dec]))
    rx, ry = proj(alt, az); rx, ry = float(rx[0]), float(ry[0])
    sx, sy = rx + 150, ry - 40                      # start, then moving away from the radiant
    vx, vy = sx - rx, sy - ry; L = math.hypot(vx, vy); vx, vy = vx / L, vy / L
    n = int(170 * frac)
    for i in range(n):
        f = math.sin(math.pi * i / 170) ** 0.8 * 0.9
        cv2.circle(img, (int(sx + vx * i), int(sy + vy * i)), 1, (f * 0.85, f * 1.0, f * 0.9), -1, lineType=cv2.LINE_AA)

# ---------------------------------------------------------------- 1. the latest frame, Dec 14, 08 h UTC
o = observer('2026/12/14 08:00:00')
frame = sky_background(o) + star_layer(o)
meteor_streak(frame, o)
moon = ephem.Moon(o)
print('moon at frame', math.degrees(float(moon.alt)), moon.phase)
finish(frame, ['NGS sky camera', '2026-12-14  08 h UTC', 'exp 15 s  gain 8']).save(f'{OUT}/latest.jpg', quality=88)

# ---------------------------------------------------------------- 2. star trails, 04 h to 12 h UTC
acc = np.zeros((N, N, 3), np.uint8)
bright = V < 5.4
pts = []
for k in range(0, 8 * 60 + 1, 2):
    o = observer(ephem.Date(ephem.Date('2026/12/14 04:00:00') + k * ephem.minute))
    alt, az = altaz(o); x, y = proj(alt, az); pts.append((x, y, alt))
X = np.stack([p[0] for p in pts], 1); Y = np.stack([p[1] for p in pts], 1); A = np.stack([p[2] for p in pts], 1)
for i in np.where(bright)[0]:
    f = float(np.clip(10 ** (-0.4 * (V[i] - 1.8)), 0.10, 1.0))
    v = tuple(int(a) for a in (np.array(COL[i]) * f * 255)[::-1])
    seg = []
    for j in range(X.shape[1]):
        if A[i, j] > math.radians(19.5): seg.append((X[i, j] * 16, Y[i, j] * 16))
        elif seg:
            if len(seg) > 1: cv2.polylines(acc, [np.int32(seg)], False, v, 1, cv2.LINE_AA, shift=4)
            seg = []
    if len(seg) > 1: cv2.polylines(acc, [np.int32(seg)], False, v, 1, cv2.LINE_AA, shift=4)
acc = acc[..., ::-1]
acc = cv2.GaussianBlur(acc, (0, 0), 0.5)
base = sky_background(observer('2026/12/14 08:00:00')) * 1.1
img = np.clip(base - 0.006, 0, None); img = img / (1 + img); img = np.power(img, 1 / 1.6) * 1.1
img = np.clip(img * 255, 0, 255).astype(np.uint8)
trails = np.maximum(img, acc)
trails = trails.astype(np.float32) / 255 * (1 - 0.3 * (rr / R) ** 2)[..., None]
trails[~MASK] = 0
t = Image.fromarray(np.clip(trails * 255, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(t)
edge = R * 70 / 90 + 12
for tt, ang in (('N', 0), ('E', 90), ('S', 180), ('W', 270)):
    a = math.radians(ang); d.text((C - edge * math.sin(a) - 4, C - edge * math.cos(a) - 7), tt, fill=(150, 150, 150), font=MONO)
for i, line in enumerate(['NGS sky camera · star trails', 'night of 2026-12-13', '04 h to 12 h UTC, 240 frames']):
    d.text((10, 10 + 16 * i), line, fill=(170, 170, 170), font=MONO)
t.save(f'{OUT}/startrails.jpg', quality=88)

# ---------------------------------------------------------------- 3. keogram, 00 h to 14 h UTC, one column every 2 min
H = 70 * 2 * 3 + 1; cols = 14 * 30
keo = np.zeros((H, cols, 3), np.float32)
yz = H // 2                                    # the zenith; north at the top
cloud = cv2.GaussianBlur(rng.random((H // 6, cols // 3)).astype(np.float32), (0, 0), 3)
cloud = cv2.resize(cloud, (cols, H)); cloud = np.clip((cloud - 0.52) * 6, 0, 1)
cloud[:, :int(cols * 0.42)] *= 0; cloud[:, int(cols * 0.62):] *= 0          # a passing cloud bank around 07 h
phi = LAT
yrow = np.arange(H); zen = (yrow - yz) / 3.0                                 # +: south of the zenith, degrees
alt_row = 90 - np.abs(zen)
for c in range(cols):
    o = observer(ephem.Date(ephem.Date('2026/12/14 00:00:00') + c * 2 * ephem.minute))
    sun = math.degrees(float(ephem.Sun(o).alt)); moon = ephem.Moon(o); malt = math.degrees(float(moon.alt))
    base = 0.012 + 0.5 * max(0.0, (sun + 18) / 18) ** 2.2
    if malt > 0: base += 0.03 * moon.phase / 100 * math.sin(math.radians(malt)) * 3
    col = base * (1 + 1.5 * (1 - alt_row / 90) ** 2)
    keo[:, c, 0] = col * 0.8; keo[:, c, 1] = col * 0.86; keo[:, c, 2] = col
    lst = float(o.sidereal_time())
    ha = (lst - RA + math.pi) % (2 * math.pi) - math.pi
    up = np.abs(ha) < math.radians(0.5) / 2 * 1.0 + 1e-9
    zz = phi - np.degrees(DEC[up])
    for z, v, cc in zip(zz, V[up], COL[up]):
        if abs(z) <= 70 and v < 5.8:
            y = int(round(yz + z * 3)); keo[max(0, y - 1):y + 2, c] += np.array(cc) * 10 ** (-0.4 * (v - 5.5)) * 0.25
    lo = np.abs(np.abs(ha) - math.pi) < math.radians(0.25)
    zz = 180 - phi - np.degrees(DEC[lo])
    for z, v, cc in zip(zz, V[lo], COL[lo]):
        if 0 <= z <= 70 and v < 5.8:
            y = int(round(yz - z * 3)); keo[max(0, y - 1):y + 2, c] += np.array(cc) * 10 ** (-0.4 * (v - 5.5)) * 0.25
cl = cloud[..., None] * np.array([0.10, 0.09, 0.085]) * 1.6
keo = keo * (1 - 0.8 * cloud[..., None]) + cl
keo += rng.normal(0, 0.01, keo.shape)
keo = np.clip(keo - 0.006, 0, None); keo = keo / (1 + keo); keo = np.power(keo, 1 / 1.6) * 1.15
k8 = (np.clip(keo, 0, 1) * 255).astype(np.uint8)
k8 = cv2.resize(k8, (cols * 2, H), interpolation=cv2.INTER_NEAREST)
pad = Image.new('RGB', (cols * 2 + 100, H + 40), (0, 0, 0)); pad.paste(Image.fromarray(k8), (50, 8))
d = ImageDraw.Draw(pad)
for h in range(0, 15, 2):
    x = 50 + h * 60; d.line((x, H + 8, x, H + 14), fill=(140, 140, 140)); d.text((x - 8, H + 17), f'{h:02d}', fill=(150, 150, 150), font=MONO_S)
for lab, y in (('N 20°', 8), ('zenith', 8 + yz), ('S 20°', 8 + H - 1)):
    d.text((4, y - 6), lab, fill=(150, 150, 150), font=MONO_S)
d.text((cols * 2 + 62, H + 17), 'h UTC', fill=(150, 150, 150), font=MONO_S)
pad.save(f'{OUT}/keogram.jpg', quality=88)

# ---------------------------------------------------------------- 4. a short timelapse, 04 h to 12 h UTC, 240 frames at 480 px
os.makedirs('/tmp/mk/frames', exist_ok=True)
for k in range(240):
    o = observer(ephem.Date(ephem.Date('2026/12/14 04:00:00') + k * 2 * ephem.minute))
    fr = sky_background(o) + star_layer(o, vmax=5.8)
    if k in (61, 62, 133, 134, 190):
        meteor_streak(fr, o, 1.0 if k % 2 else 0.5)
    hh = 4 + (k * 2) // 60
    im = finish(fr, ['NGS sky camera', f'2026-12-14  {hh:02d} h UTC'])
    im.resize((480, 480), Image.LANCZOS).save(f'/tmp/mk/frames/{k:06d}.jpg', quality=90)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'image2', '-framerate', '25', '-i', '/tmp/mk/frames/%06d.jpg',
                '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p',
                '-bsf:v', 'filter_units=remove_types=6', '-map_metadata', '-1', '-fflags', '+bitexact',
                '-flags:v', '+bitexact', '-movflags', '+faststart', f'{OUT}/timelapse.mp4'], check=True)

# ---------------------------------------------------------------- 5. a radar echo, 30 s of the channel, +-1 kHz
SPP = 0.049; W = int(30 / SPP); HZ = 400                   # 612 x 400 px; 5 Hz per pixel, -1000..+1000 Hz
spec = rng.gumbel(1.2, 1.1, (HZ, W)).astype(np.float32)    # noise floor, dB
spec += 1.5 * np.exp(-((np.arange(HZ)[:, None] - HZ / 2 - 12) / 1.2) ** 2)        # a faint residual carrier line
t0 = int(12.4 / SPP)
n_head = int(0.35 / SPP)                                   # head echo: a Doppler swoop from +700 Hz to 0
for j in range(n_head * 6):
    i = j / 6; f = 700 * (1 - i / n_head) ** 1.4; y = int(HZ / 2 - f / 5)
    spec[max(0, y - 1):y + 2, t0 + int(i)] = np.maximum(spec[max(0, y - 1):y + 2, t0 + int(i)], 17 - 5 * i / n_head)
for i in range(int(3.2 / SPP)):                            # trail echo: steady near 0 Hz, decaying, a little wind drift
    a = 28 * math.exp(-i * SPP / 0.7); y = int(HZ / 2 - 3 - 4 * i * SPP)
    spec[y - 6:y + 7, t0 + n_head + i] += a * np.exp(-((np.arange(13) - 6) / 2.6) ** 2)
for i in range(int(9 / SPP), W):                           # an aircraft far away: a faint slow Doppler slope
    y = int(HZ / 2 - (380 - 14 * i * SPP) / 5)
    if 0 < y < HZ: spec[y:y + 1, i] += 3.5
s8 = (np.clip(spec / 30, 0, 1) * 255).astype(np.uint8)
cv2.imwrite(f'{OUT}/echo.png', cv2.applyColorMap(s8, cv2.COLORMAP_VIRIDIS))
print('done')
import ephem, math, json, numpy as np
rng = np.random.default_rng(14)
def obs(h):
    o = ephem.Observer(); o.lat, o.lon = '40', '-100'; o.pressure = 0
    o.date = ephem.Date('2026/12/14 00:00:00') + (h + 0.5) * ephem.hour; return o
gem = ephem.FixedBody(); gem._ra, gem._dec, gem._epoch = str(112.0 / 15), '32.5', ephem.J2000
rows = []
for h in range(24):
    o = obs(h); gem.compute(o); sun = ephem.Sun(o); moon = ephem.Moon(o)
    ga = max(0.0, math.sin(float(gem.alt))); salt = math.degrees(float(sun.alt)); malt = math.degrees(float(moon.alt))
    lt = (h - 100 / 15) % 24                                     # local solar time
    sporadic = 9 + 7 * math.cos(math.radians((lt - 6) * 15))       # forward-scatter radars peak near dawn
    radar = int(rng.poisson(sporadic + 38 * ga))
    long_e = int(rng.poisson(0.6 + 1.2 * ga))
    dark = salt < -18
    if dark:
        cloud = h in (6, 7)
        cam = 0 if cloud else int(rng.poisson(1 + 9 * ga))
        sqm = 19.1 if cloud else 19.78 + 0.25 * ga + rng.normal(0, 0.05)
        if malt > 0: sqm -= 0.25 * moon.phase / 100 * math.sin(math.radians(malt)) * 3
    else:
        cam = None; sqm = 17.2 + 2.6 * max(0, (-salt - 6) / 12) if salt < -6 else None
    rows.append(dict(hour=h, sun=round(salt, 1), moon=round(malt, 1), gem=round(math.degrees(float(gem.alt)), 1), radar=radar,
                     long=long_e, cam=cam, sqm=None if sqm is None else round(sqm, 2)))
for r in rows: print(r)
json.dump(rows, open('rows.json', 'w'))
