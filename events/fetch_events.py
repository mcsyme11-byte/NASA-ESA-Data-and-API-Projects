#!/usr/bin/env python3
# NASA and ESA Data Projects · events/fetch_events.py · the space events calendar's data · © 2026 Malcolm Syme · mcsyme11@gmail.com
#
# Writes events/data/events.json, read by the calendar page (events/) and the home page's "Next launch", in the format
# agreed in the handoffs of Dec 17, 2026 (Data updates to General, and back). Run by the Data updates job
# space-events-data.yml about every three hours, one part per step, so that a part whose source fails keeps its last
# copy (events/data/parts/<part>.json) while the others are renewed:
#
#   launches  launches of the past 30 days and the next 12 months    The Space Devs, Launch Library 2 (the backup:
#   station   spacewalks, dockings and landings                       NASA, ESA and SpaceX publish no launch feed)
#   passes    asteroids passing within one lunar distance, and larger NASA/JPL SBDB Close-Approach Data API
#             ones (H 22 or brighter, about 140 m and up) within 0.05 au
#   sky       eclipses and meteor-shower peaks                        events/reference.json, checked by hand from NASA
#   merge     joins the parts into events.json and checks every event against the agreed format; on any problem the
#             previous events.json is left as it is and the step fails
#
# Sources (checked Dec 17, 2026; docs/DATA-SOURCES.md):
#   https://ll.thespacedevs.com/2.3.0/launches/upcoming/   /launches/previous/   /events/upcoming/   /events/previous/
#   (mode=detailed: only the detailed answers carry the webcasts, the mission's agencies and the operator's country)
#   (free without a key, 15 requests an hour; this script asks at most 9 times a run, two seconds apart)
#   https://ssd-api.jpl.nasa.gov/cad.api                    (NASA/JPL; no key)
#
# Run by hand:  python3 events/fetch_events.py --part launches|station|passes|sky|merge   (standard library only)
#               --out DIR writes into DIR instead of events/data (for a trial run)
import argparse
import datetime as dt
import json
import math
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
LL2 = 'https://ll.thespacedevs.com/2.3.0/'
LL2_SOURCE = {'name': 'The Space Devs, Launch Library 2', 'url': 'https://thespacedevs.com/llapi'}
CAD = 'https://ssd-api.jpl.nasa.gov/cad.api'
CAD_SOURCE = {'name': 'NASA/JPL', 'url': 'https://ssd-api.jpl.nasa.gov/doc/cad.html'}
UA = {'User-Agent': 'NEDAP space events (github.com/mcsyme11-byte/NASA-ESA-Data-and-API-Projects)',
      'Accept': 'application/json'}
AU_KM = 149597870.7
LD_KM = 384400.0
PAST_DAYS, AHEAD_DAYS = 30, 365
MAX_PAGES = 5                      # 100 launches a page; 5 pages reach well past a year of the manifest
TYPES = {'launch', 'close-pass', 'eclipse', 'meteor-shower', 'spacewalk', 'docking', 'landing'}
PRECISIONS = {'second', 'minute', 'hour', 'day', 'month', 'quarter', 'year'}
STATUSES = {'go', 'tbc', 'tbd', 'hold', 'in-flight', 'success', 'failure', 'partial', 'scrubbed'}
AGENCY_KEYS = {'spacex', 'nasa', 'esa', 'other'}

NOW = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)


def iso(t):
    return t.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')


def parse_time(s):
    if not s:
        return None
    try:
        return dt.datetime.fromisoformat(str(s).replace('Z', '+00:00')).astimezone(dt.timezone.utc)
    except ValueError:
        return None


_last_call = [0.0]


def get_json(url):
    """One request, two seconds after the previous one; raises on anything but HTTP 200."""
    wait = 2.0 - (time.time() - _last_call[0])
    if wait > 0:
        time.sleep(wait)
    _last_call[0] = time.time()
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return json.load(r)


def https(u):
    return u if isinstance(u, str) and re.match(r'^https://[^\s"<>]+$', u) else ''


def clean(d):
    """Leaves out empty fields: the pages read a missing field, never a null."""
    out = {}
    for k, v in d.items():
        if v is None or v == '' or v == [] or v == {}:
            continue
        if isinstance(v, dict):
            v = clean(v)
            if not v:
                continue
        out[k] = v
    return out


# ------------------------------------------------------------------------------------------------ Launch Library 2
PRECISION = {'SEC': 'second', 'MIN': 'minute', 'HR': 'hour', 'DAY': 'day', 'MONTH': 'month', 'YEAR': 'year',
             'Q1': 'quarter', 'Q2': 'quarter', 'Q3': 'quarter', 'Q4': 'quarter', 'H1': 'year', 'H2': 'year',
             'NET': 'day', 'FY': 'year'}
STATUS = {1: 'go', 2: 'tbd', 3: 'success', 4: 'failure', 5: 'hold', 6: 'in-flight', 7: 'partial', 8: 'tbc',
          9: 'success'}   # 9 is "Payload Deployed": the launch itself succeeded


def precision_of(p):
    """LL2's net_precision ({name, abbrev}) as one of the agreed words; a day when it is not given."""
    if not isinstance(p, dict):
        return 'day'
    a = str(p.get('abbrev') or '').upper()
    if a in PRECISION:
        return PRECISION[a]
    n = str(p.get('name') or '').lower()
    for word, value in (('second', 'second'), ('minute', 'minute'), ('hour', 'hour'), ('day', 'day'),
                        ('month', 'month'), ('quarter', 'quarter'), ('half', 'year'), ('year', 'year')):
        if word in n:
            return value
    return 'day'


def floor_to(t, precision):
    """The first moment, in UTC, of a coarse date (the pages read day, month, quarter and year dates that way)."""
    if precision == 'day':
        return t.replace(hour=0, minute=0, second=0)
    if precision == 'month':
        return t.replace(day=1, hour=0, minute=0, second=0)
    if precision == 'quarter':
        return t.replace(month=(t.month - 1) // 3 * 3 + 1, day=1, hour=0, minute=0, second=0)
    if precision == 'year':
        return t.replace(month=1, day=1, hour=0, minute=0, second=0)
    return t


def agency_keys(names):
    keys = []
    for n in names:
        low = n.lower()
        k = ('spacex' if 'spacex' in low else 'nasa' if 'national aeronautics' in low or low == 'nasa'
             else 'esa' if 'european space agency' in low or low == 'esa' else None)
        if k and k not in keys:
            keys.append(k)
    return keys


def org_name(o):
    """A short operator name: the name, or its abbreviation when the name is long."""
    if not isinstance(o, dict):
        return ''
    name, abbrev = o.get('name') or '', o.get('abbrev') or ''
    return abbrev if abbrev and len(name) > 28 else name


def first_url(items):
    for it in items or []:
        u = https(it.get('url') if isinstance(it, dict) else it)
        if u:
            return u
    return ''


def launch_event(l):
    t = parse_time(l.get('net'))
    if not t:
        return None
    prec = precision_of(l.get('net_precision'))
    provider = l.get('launch_service_provider') or {}
    mission = l.get('mission') or {}
    mission_agencies = [a.get('name', '') for a in mission.get('agencies') or [] if isinstance(a, dict)]
    keys = agency_keys([provider.get('name', '')] + mission_agencies)
    operator = org_name(provider)
    if not keys and operator:                         # "CASC (China)": the country names an operator the pages show as "other"
        country = provider.get('country')
        country = (country[0] if isinstance(country, list) and country else country) or {}
        cname = country.get('name') if isinstance(country, dict) else ''
        if cname and cname not in operator and cname not in ('United States of America', 'USA'):
            operator = f'{operator} ({cname})'
    for k, word in (('nasa', 'NASA'), ('esa', 'ESA')):
        if k in keys and word.lower() not in operator.lower() and not (k == 'nasa' and 'national aeronautics' in operator.lower()):
            operator = f'{operator} for {word}' if operator else word
            break
    rocket = ((l.get('rocket') or {}).get('configuration') or {})
    pad = l.get('pad') or {}
    location = (pad.get('location') or {}).get('name', '')
    status = STATUS.get((l.get('status') or {}).get('id'))
    window_end = parse_time(l.get('window_end'))
    return clean({
        'id': 'launch-' + str(l.get('id'))[:8],   # the first 8 characters of LL2's id: unique, and the same each run
        'type': 'launch',
        'title': str(l.get('name') or 'Launch').replace(' | ', ' · '),
        'start': iso(floor_to(t, prec)),
        'precision': prec,
        'window_end': iso(window_end) if window_end and prec in ('second', 'minute') and window_end > t else None,
        'status': status,
        'agencies': keys or ['other'],
        'operator': operator,
        'rocket': rocket.get('full_name') or rocket.get('name'),
        'pad': ', '.join(x for x in (pad.get('name'), location) if x),
        'mission': (mission.get('description') or '').strip()[:400],
        'links': {'official': first_url(mission.get('info_urls')) or first_url(l.get('info_urls')),
                  'webcast': first_url(mission.get('vid_urls')) or first_url(l.get('vid_urls'))},
        'source': LL2_SOURCE,
    })


STATION_TYPES = (('spacewalk', ('eva', 'spacewalk', 'extravehicular')), ('docking', ('docking', 'berthing')),
                 ('landing', ('landing', 'splashdown', 'touchdown')))


def station_type(name):
    low = name.lower()
    if 'undock' in low or 'unberth' in low:
        return None
    for key, words in STATION_TYPES:
        if any(w in low for w in words):
            return key
    return None


def station_event(e):
    kind = station_type(str((e.get('type') or {}).get('name') or '')) or station_type(str(e.get('name') or ''))
    t = parse_time(e.get('date'))
    if not kind or not t:
        return None
    prec = precision_of(e.get('date_precision')) if e.get('date_precision') else 'minute'
    names = [a.get('name', '') for a in e.get('agencies') or [] if isinstance(a, dict)]
    keys = agency_keys(names)
    duration = e.get('duration')                      # ISO 8601 duration, when given ("PT6H30M")
    end = None
    m = re.match(r'^P(?:T)?(?:(\d+)H)?(?:(\d+)M)?', duration) if isinstance(duration, str) else None
    if m and (m.group(1) or m.group(2)):
        end = t + dt.timedelta(hours=int(m.group(1) or 0), minutes=int(m.group(2) or 0))
    return clean({
        'id': 'event-' + str(e.get('id'))[:8],
        'type': kind,
        'title': str(e.get('name') or kind.title()),
        'start': iso(floor_to(t, prec)),
        'precision': prec,
        'end': iso(end) if end else None,
        'agencies': keys or ['other'],
        'operator': org_name((e.get('agencies') or [{}])[0]) if e.get('agencies') else '',
        'details': (e.get('description') or '').strip()[:400],
        'links': {'official': first_url(e.get('info_urls')), 'webcast': first_url(e.get('vid_urls'))},
        'source': LL2_SOURCE,
    })


def ll2_list(path, params, pages=1):
    rows, url, count = [], LL2 + path + '?' + urllib.parse.urlencode(params), None
    for _ in range(pages):
        d = get_json(url)
        count = d.get('count') if count is None else count
        rows += d.get('results') or []
        url = d.get('next')
        if not url:
            break
    print(f'Launch Library 2 {path}: {len(rows)} read of {count}')
    return rows


def part_launches():
    lo, hi = NOW - dt.timedelta(days=PAST_DAYS), NOW + dt.timedelta(days=AHEAD_DAYS)
    rows = ll2_list('launches/previous/', {'limit': 100, 'mode': 'detailed', 'net__gte': iso(lo), 'format': 'json'})
    rows += ll2_list('launches/upcoming/', {'limit': 100, 'mode': 'detailed', 'net__lte': iso(hi), 'format': 'json'},
                     pages=MAX_PAGES)
    out = {}
    for l in rows:
        e = launch_event(l)
        if e:
            out[e['id']] = e                          # the later copy (upcoming) wins when a launch is in both lists
    if not out:
        raise RuntimeError('Launch Library 2 answered with no launches')
    return list(out.values())


def part_station():
    lo = NOW - dt.timedelta(days=PAST_DAYS)
    rows = ll2_list('events/previous/', {'limit': 100, 'mode': 'detailed', 'date__gte': iso(lo), 'format': 'json'})
    rows += ll2_list('events/upcoming/', {'limit': 100, 'mode': 'detailed', 'format': 'json'})
    out = {}
    for r in rows:
        e = station_event(r)
        if e:
            out[e['id']] = e
    return list(out.values())


# ------------------------------------------------------------------------------------------------ NASA/JPL close passes
def size_range(h, diameter):
    """The size in metres: the measured diameter when JPL gives one, else the range for albedos 0.25 to 0.05."""
    if diameter:
        d = float(diameter) * 1000
        return [round(d), round(d)]
    lo, hi = (1329 / math.sqrt(p) * 10 ** (-h / 5) * 1000 for p in (0.25, 0.05))
    return [max(1, round(lo)), max(1, round(hi))]


def time_precision(sigma):
    """JPL's 3-sigma time uncertainty ("< 00:01", "00:12", "2_03:00") as the date's precision."""
    s = (sigma or '').replace('<', '').strip()
    m = re.match(r'^(?:(\d+)_)?(\d+):(\d+)$', s)
    if not m:
        return 'day'
    minutes = int(m.group(1) or 0) * 1440 + int(m.group(2)) * 60 + int(m.group(3))
    return 'minute' if minutes <= 10 else 'hour' if minutes <= 720 else 'day'


def part_passes():
    params = {'date-min': (NOW - dt.timedelta(days=PAST_DAYS)).strftime('%Y-%m-%d'),
              'date-max': (NOW + dt.timedelta(days=AHEAD_DAYS)).strftime('%Y-%m-%d'),
              'dist-max': '0.05', 'diameter': 'true', 'fullname': 'true'}
    d = get_json(CAD + '?' + urllib.parse.urlencode(params))
    fields = d.get('fields') or []
    if 'des' not in fields or 'cd' not in fields or 'dist' not in fields:
        raise RuntimeError('cad.api answered without the expected fields')
    out = []
    for row in d.get('data') or []:
        r = dict(zip(fields, row))
        dist_au = float(r['dist'])
        h = float(r['h']) if r.get('h') else 99.0
        if not (dist_au * AU_KM <= LD_KM or (h <= 22 and dist_au <= 0.05)):
            continue
        t = dt.datetime.strptime(r['cd'], '%Y-%b-%d %H:%M').replace(tzinfo=dt.timezone.utc)
        prec = time_precision(r.get('t_sigma_f'))
        des = r['des']
        name = (r.get('fullname') or des).strip()
        km = dist_au * AU_KM
        out.append(clean({
            'id': 'pass-' + re.sub(r'[^A-Za-z0-9]+', '-', des).strip('-').lower() + '-' + t.strftime('%Y%m%d'),
            'type': 'close-pass',
            'title': f'Asteroid {name[1:-1] if name.startswith("(") and name.endswith(")") else name} passes Earth',
            'start': iso(floor_to(t, prec)),
            'precision': prec,
            'distance_ld': round(km / LD_KM, 2),
            'distance_km': round(km, -2),
            'size_m': size_range(h, r.get('diameter')) if h < 99 else None,
            'speed_kms': round(float(r['v_rel']), 1) if r.get('v_rel') else None,
            'designation': des,
            'agencies': ['nasa'],
            'operator': 'NASA/JPL',
            'links': {'official': 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=' + urllib.parse.quote(des)},
            'source': CAD_SOURCE,
        }))
    return out


# ------------------------------------------------------------------------------------------------ eclipses and showers
def part_sky():
    ref = json.load(open(os.path.join(HERE, 'reference.json'), encoding='utf-8'))
    out = []
    for e in ref.get('events', []):
        e = dict(e)
        e.setdefault('agencies', ['nasa'])
        out.append(clean(e))
    return out


# ------------------------------------------------------------------------------------------------ joining and checking
def check(events):
    """Every problem with the events against the agreed format; an empty list when all is well."""
    problems, ids = [], set()
    for i, e in enumerate(events):
        where = e.get('id') or f'event {i}'
        if not e.get('id') or e['id'] in ids:
            problems.append(f'{where}: missing or repeated id')
        ids.add(e.get('id'))
        if e.get('type') not in TYPES:
            problems.append(f'{where}: type {e.get("type")!r}')
        if not parse_time(e.get('start')):
            problems.append(f'{where}: start {e.get("start")!r}')
        if e.get('precision') not in PRECISIONS:
            problems.append(f'{where}: precision {e.get("precision")!r}')
        if 'status' in e and e['status'] not in STATUSES:
            problems.append(f'{where}: status {e["status"]!r}')
        if not e.get('title'):
            problems.append(f'{where}: no title')
        if not isinstance(e.get('agencies'), list) or not set(e['agencies']) <= AGENCY_KEYS:
            problems.append(f'{where}: agencies {e.get("agencies")!r}')
        for k in ('end', 'window_end'):
            if k in e and not parse_time(e[k]):
                problems.append(f'{where}: {k} {e[k]!r}')
        for k, v in list((e.get('links') or {}).items()) + [('source', (e.get('source') or {}).get('url'))]:
            if v is not None and not https(v):
                problems.append(f'{where}: {k} is not a full https:// address')
        if any(v is None for v in e.values()):
            problems.append(f'{where}: a null field')
    launches = sum(1 for e in events if e.get('type') == 'launch')
    if launches < 20:
        problems.append(f'only {launches} launches (at least 20 expected)')
    return problems


def short(text, limit=160):
    """The first sentences of a description, up to about limit characters (the pages show a line or two)."""
    text = ' '.join(str(text).split())
    if len(text) <= limit:
        return text
    cut = max(text.rfind('. ', 0, limit), text.rfind('! ', 0, limit), text.rfind('? ', 0, limit))
    if cut >= 60:
        return text[:cut + 1]
    return text[:text.rfind(' ', 0, limit - 1)].rstrip(',;:') + '…'


def merge(out_dir):
    lo, hi = NOW - dt.timedelta(days=PAST_DAYS), NOW + dt.timedelta(days=AHEAD_DAYS)
    events, parts = [], {}
    for part in ('launches', 'station', 'passes', 'sky'):
        path = os.path.join(out_dir, 'parts', part + '.json')
        if os.path.exists(path):
            d = json.load(open(path, encoding='utf-8'))
            parts[part] = d.get('updated')
            events += d.get('events', [])
    kept = []
    for e in events:
        t = parse_time(e.get('start'))
        if t and lo <= t <= hi:
            for k in ('mission', 'details'):
                if e.get(k):
                    e[k] = short(e[k])
            kept.append(e)
    kept.sort(key=lambda e: (e['start'], e['id']))
    problems = check(kept)
    if problems:
        print('events.json not written; problems:')
        for p in problems[:40]:
            print('  ' + p)
        return 1
    doc = {'updated': iso(NOW), 'sample': False, 'parts': parts, 'events': kept}
    path = os.path.join(out_dir, 'events.json')
    old = None
    if os.path.exists(path):
        try:
            old = json.load(open(path, encoding='utf-8'))
        except ValueError:
            old = None
    if old and not old.get('sample') and old.get('events') == kept:
        print(f'events.json: no change ({len(kept)} events)')
        return 0
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(doc, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
    counts = {}
    for e in kept:
        counts[e['type']] = counts.get(e['type'], 0) + 1
    print('events.json written: ' + ', '.join(f'{n} {k}' for k, n in sorted(counts.items())))
    summary(kept)
    return 0


def summary(events):
    """A few lines for the run's log: what the pages will show next."""
    now = iso(NOW)
    tally = lambda key: ', '.join(f'{k} {n}' for k, n in sorted(
        {v: sum(1 for e in events if e['type'] == 'launch' and (v in e.get(key, []) if key == 'agencies' else e.get(key) == v))
         for v in {x for e in events if e['type'] == 'launch' for x in (e.get(key) if key == 'agencies' else [e.get(key)])}}.items(), key=str))
    print('  launches by precision: ' + tally('precision'))
    print('  launches by status: ' + tally('status'))
    print('  launches by agency: ' + tally('agencies'))
    print('  last launch date: ' + max((e['start'] for e in events if e['type'] == 'launch'), default='-'))
    for e in [e for e in events if e['type'] == 'launch' and e['start'] >= now][:5]:
        print(f"  next: {e['start']} {e['precision']} {e.get('status', '-')} | {e['title']} | {e.get('operator', '-')} | "
              f"webcast {'yes' if (e.get('links') or {}).get('webcast') else 'no'}")
    for e in [e for e in events if e['type'] not in ('launch', 'close-pass')][:12]:
        print(f"  {e['type']}: {e['start']} | {e['title']}")
    passes = [e for e in events if e['type'] == 'close-pass' and e['start'] >= now]
    if passes:
        e = min(passes, key=lambda x: x.get('distance_ld', 99))
        print(f"  closest pass ahead: {e['title']} {e['start']} {e.get('distance_ld')} LD {e.get('size_m')} m")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--part', required=True, choices=['launches', 'station', 'passes', 'sky', 'merge'])
    ap.add_argument('--out', default=os.path.join(HERE, 'data'))
    a = ap.parse_args()
    if a.part == 'merge':
        return merge(a.out)
    try:
        events = {'launches': part_launches, 'station': part_station, 'passes': part_passes, 'sky': part_sky}[a.part]()
    except (urllib.error.URLError, OSError, ValueError, KeyError, RuntimeError) as e:
        code = getattr(e, 'code', '')
        print(f'not found: {a.part} ({code or ""} {str(e)[:200]}); the previous copy is kept')
        return 1
    problems = [p for p in check(events) if 'launches (at least' not in p]   # the count is checked when merging
    if problems:
        print(f'{a.part}: not saved; problems:')
        for p in problems[:40]:
            print('  ' + p)
        return 1
    os.makedirs(os.path.join(a.out, 'parts'), exist_ok=True)
    with open(os.path.join(a.out, 'parts', a.part + '.json'), 'w', encoding='utf-8') as f:
        json.dump({'updated': iso(NOW), 'events': events}, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
    print(f'{a.part}: {len(events)} events')
    return 0


if __name__ == '__main__':
    sys.exit(main())
