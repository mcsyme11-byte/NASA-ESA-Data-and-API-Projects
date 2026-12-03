#!/usr/bin/env python3
# NASA and ESA Data Projects · dev/compare_pages.py · © 2026 Malcolm Syme · mcsyme11@gmail.com
"""Before and after: each page as it is on the site (origin/main) beside the same page with the changes not yet pushed
(decided Dec 3, 2026; docs/CHECKS.md, step 3).

The page check finds what can be measured (overlaps, clipped text, nested links); this shows what changed, so a change
is looked at by eye next to the version already live before it is pushed. For every page and width it saves one
picture with the two side by side (before on the left) and gives how much of the page changed. A page that changed
when nothing in it was meant to change is the warning sign: a shared file (shared/theme.css, shared/footer.js)
reaches every page.

    python3 dev/compare_pages.py                      the pages changed since origin/main, at 375 and 1280 px
    python3 dev/compare_pages.py --all                every page (after a change to a shared file)
    python3 dev/compare_pages.py --only home,learn    pages whose address holds one of the texts (home: the home page)
    python3 dev/compare_pages.py --widths 375,1024,1440 --theme light --out /tmp/compare

Needs Playwright and Pillow (sh dev/setup.sh installs Playwright; pip install pillow).
"""
import asyncio
import functools
import http.server
import os
import shutil
import subprocess
import sys
import tempfile
import threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'dev'))
import check_pages  # noqa: E402  (the list of pages, and which of them changed)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve(folder):
    h = functools.partial(Quiet, directory=folder)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


async def shoot(base, pages, widths, theme, outdir):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w in widths:
            ctx = await b.new_context(viewport={'width': w, 'height': 900}, reduced_motion='reduce')
            await ctx.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => true});"
                                      + (f"localStorage.setItem('nedap-theme', '{theme}');" if theme != 'dark' else ''))
            # outside servers are left out on both sides, so live data and pictures do not count as a change
            await ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
            pg = await ctx.new_page()
            for u in pages:
                try:
                    await pg.goto(base + u, wait_until='load', timeout=30000)
                except Exception:
                    pass
                await pg.wait_for_timeout(1800)
                await pg.screenshot(path=os.path.join(outdir, f'{name(u)}__{w}.png'), full_page=True)
            await ctx.close()
        await b.close()


def name(u):
    import re
    return re.sub(r'[^a-z0-9]+', '_', (u or 'home').lower()).strip('_')


def side_by_side(a, b, out):
    from PIL import Image, ImageChops
    A, B = Image.open(a).convert('RGB'), Image.open(b).convert('RGB')
    w, h = max(A.width, B.width), max(A.height, B.height)
    pad = lambda im: (lambda c: (c.paste(im, (0, 0)), c)[1])(Image.new('RGB', (w, h), (255, 0, 255)))
    A2, B2 = pad(A), pad(B)
    diff = ImageChops.difference(A2, B2).convert('L').point(lambda v: 255 if v > 24 else 0)
    changed = diff.histogram()[255] / (w * h)
    sheet = Image.new('RGB', (w * 2 + 24, h), (128, 128, 128))
    sheet.paste(A2, (0, 0))
    sheet.paste(B2, (w + 24, 0))
    sheet.save(out)
    return changed, A.height, B.height


def main():
    a = sys.argv[1:]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    widths = [int(x) for x in opt('--widths', '375,1280').split(',')]
    theme = opt('--theme', 'dark')
    outdir = opt('--out', '/tmp/nedap-compare')
    allp = check_pages.pages()
    pages = allp if '--all' in a else check_pages.changed_pages(allp)
    if opt('--only'):
        keys = opt('--only').split(',')
        pages = [u for u in allp if any(k in u or (k == 'home' and u == '') for k in keys)]
    if not pages:
        print('No pages changed since origin/main.')
        return 0
    subprocess.run(['git', 'fetch', '-q', 'origin', 'main'], cwd=ROOT)
    tmp = tempfile.mkdtemp(prefix='nedap-before-')
    subprocess.run(['git', 'worktree', 'add', '-q', '--detach', tmp, 'origin/main'], cwd=ROOT, check=True)
    try:
        for d in ('before', 'after', 'sheets'):
            os.makedirs(os.path.join(outdir, d), exist_ok=True)
        s1, s2 = serve(tmp), serve(ROOT)
        asyncio.run(shoot(f'http://127.0.0.1:{s1.server_port}/', pages, widths, theme, os.path.join(outdir, 'before')))
        asyncio.run(shoot(f'http://127.0.0.1:{s2.server_port}/', pages, widths, theme, os.path.join(outdir, 'after')))
        rows = []
        for u in pages:
            for w in widths:
                f = f'{name(u)}__{w}.png'
                ch, h1, h2 = side_by_side(os.path.join(outdir, 'before', f), os.path.join(outdir, 'after', f),
                                          os.path.join(outdir, 'sheets', f))
                rows.append((ch, u or '/', w, h1, h2))
        print(f'{"changed":>8}  {"width":>5}  {"height before → after":>22}  page')
        for ch, u, w, h1, h2 in sorted(rows, reverse=True):
            print(f'{ch:8.1%}  {w:5}  {h1:>10} → {h2:<9}  {u}')
        print(f'\nBefore (left) and after (right), one picture per page and width: {outdir}/sheets. '
              'Look at every page that changed, and at any that changed when it was not meant to.')
    finally:
        subprocess.run(['git', 'worktree', 'remove', '--force', tmp], cwd=ROOT)
        shutil.rmtree(tmp, ignore_errors=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
