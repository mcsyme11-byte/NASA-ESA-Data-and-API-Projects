#!/usr/bin/env python3
# NASA and ESA Data Projects · dev/check_html.py · © 2026 Malcolm Syme · mcsyme11@gmail.com
"""The structure of every page's HTML (decided Dec 3, 2026).

On Dec 2, 2026 a glossary link (<a class="term">) was put inside five card links (<a class="card">). A link inside a
link is not allowed in HTML: the browser closes the card at the inner link, and the rest of the card spilled across the
page. No check looked at the structure of the HTML, so it reached the site. This check reads every page with a parser
(never by matching lines) and refuses:

  - an interactive element inside another (a link or a button inside a link or a button, and the like);
  - an end tag that closes something other than the element that is open (a misnested or a stray end tag);
  - an element left open at the end of the page (div, section, a, button, ul, table and the other container tags);
  - an id used twice on one page;
  - a picture (<img>) without alt text.

The same rules are checked in the browser by dev/check_pages.py, for the HTML that scripts build.

    python3 dev/check_html.py            every page
    python3 dev/check_html.py a.html     the pages named
    python3 dev/check_html.py --hook     for Claude Code (.claude/settings.json): reads the edited file's name from the
                                         hook's JSON on standard input, checks it if it is a page, and stops the edit's
                                         turn (exit 2) with the problems when there are any
"""
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = ('node_modules', '.git', 'docs/record', 'dev/', 'vendor', 'test-results')

VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
# elements whose end tag may be left out (HTML's optional end tags): closed by the parser when a sibling or the parent ends
OPTIONAL = {'p', 'li', 'dt', 'dd', 'tr', 'td', 'th', 'thead', 'tbody', 'tfoot', 'option', 'optgroup', 'colgroup',
            'rt', 'rp', 'caption', 'html', 'head', 'body'}
# interactive content: none of these may hold another
INTERACTIVE = {'a', 'button', 'select', 'textarea', 'label', 'details', 'iframe', 'audio', 'video', 'embed'}
NO_NEST = {('a', 'a'), ('a', 'button'), ('a', 'select'), ('a', 'textarea'), ('a', 'details'), ('a', 'input'),
           ('a', 'label'), ('a', 'iframe'),
           ('button', 'a'), ('button', 'button'), ('button', 'select'), ('button', 'textarea'), ('button', 'input'),
           ('button', 'label'), ('button', 'details'), ('button', 'iframe'),
           ('label', 'label'), ('summary', 'a'), ('summary', 'button')}


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.problems, self.ids = [], [], {}

    def where(self):
        return f'line {self.getpos()[0]}'

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        # an optional end tag is closed by the next one of its kind at the same level (<li>…<li>, <p>…<div>)
        if tag in ('li', 'dt', 'dd', 'tr', 'td', 'th', 'option', 'p', 'tbody', 'thead', 'tfoot') or tag in BLOCKS_CLOSING_P:
            self._close_optional(tag)
        if 'id' in a and a['id']:
            self.ids.setdefault(a['id'], []).append(self.getpos()[0])
        if tag == 'img' and 'alt' not in a:
            self.problems.append(f'{self.where()}: a picture without alt text ({(a.get("src") or "")[:60]})')
        for outer in self.stack:
            if (outer[0], tag) in NO_NEST:
                self.problems.append(f'{self.where()}: <{tag}> inside <{outer[0]}> (opened on line {outer[1]}); '
                                     'interactive content cannot hold another')
                break
        if tag == 'input' and a.get('type') == 'hidden':
            return
        if tag not in VOID:
            self.stack.append((tag, self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        # <x/>: an element with nothing in it
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def _close_optional(self, tag):
        same = {'li': {'li'}, 'dt': {'dt', 'dd'}, 'dd': {'dt', 'dd'}, 'tr': {'tr', 'td', 'th'}, 'td': {'td', 'th'},
                'th': {'td', 'th'}, 'option': {'option'}, 'tbody': {'tbody', 'thead', 'tr', 'td', 'th'},
                'thead': {'tbody', 'thead', 'tr', 'td', 'th'}, 'tfoot': {'tbody', 'thead', 'tr', 'td', 'th'}}.get(tag, set())
        while self.stack:
            top = self.stack[-1][0]
            if top in same or (top == 'p' and (tag == 'p' or tag in BLOCKS_CLOSING_P)):
                self.stack.pop()
                if top == 'p':
                    break
                continue
            break

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        names = [t for t, _ in self.stack]
        if tag not in names:
            if tag != 'p':
                self.problems.append(f'{self.where()}: a stray </{tag}> (no <{tag}> is open)')
            return
        # close what is open above it: allowed only for elements whose end tag may be left out
        while self.stack and self.stack[-1][0] != tag:
            t, line = self.stack.pop()
            if t not in OPTIONAL:
                self.problems.append(f'{self.where()}: </{tag}> closes <{t}> (opened on line {line}) too; '
                                     f'its </{t}> is missing or misplaced')
        self.stack.pop()

    def close(self):
        super().close()
        for t, line in self.stack:
            if t not in OPTIONAL:
                self.problems.append(f'<{t}> opened on line {line} is never closed')
        for k, lines in self.ids.items():
            if len(lines) > 1:
                self.problems.append(f'the id "{k}" is used {len(lines)} times (lines {", ".join(map(str, lines))})')


# the start of any of these ends an open <p> (HTML's rule for a paragraph's optional end tag)
BLOCKS_CLOSING_P = {'address', 'article', 'aside', 'blockquote', 'details', 'dialog', 'div', 'dl', 'fieldset',
                    'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hgroup',
                    'hr', 'main', 'menu', 'nav', 'ol', 'pre', 'section', 'table', 'ul'}


def pages(names):
    if names:
        return [Path(n).resolve() for n in names]
    return sorted(p for p in ROOT.rglob('*.html')
                  if not any(s in p.relative_to(ROOT).as_posix() for s in SKIP))


def hook():
    import json
    try:
        name = json.load(sys.stdin).get('tool_input', {}).get('file_path', '')
    except ValueError:
        return 0
    if not name.endswith('.html') or not Path(name).exists():
        return 0
    pg = Page()
    pg.feed(Path(name).read_text(encoding='utf-8'))
    pg.close()
    if pg.problems:
        print(f'{name}: the structure of the HTML is broken (dev/check_html.py):', file=sys.stderr)
        for p in pg.problems:
            print('  ' + p, file=sys.stderr)
        return 2
    return 0


def main():
    if sys.argv[1:] == ['--hook']:
        sys.exit(hook())
    bad = 0
    files = pages(sys.argv[1:])
    for f in files:
        pg = Page()
        pg.feed(f.read_text(encoding='utf-8'))
        pg.close()
        for p in pg.problems:
            name = f.relative_to(ROOT) if f.is_relative_to(ROOT) else f
            print(f'{name}: {p}')
            bad += 1
    if bad:
        print(f'\n{bad} problem(s) in the structure of the HTML. A link or a button inside another breaks the page '
              '(the browser ends the outer one early); see docs/CHECKS.md, "Rules learned from Dec 2, 2026".')
        sys.exit(1)
    print(f'HTML structure: {len(files)} pages, no problems.')


if __name__ == '__main__':
    main()
