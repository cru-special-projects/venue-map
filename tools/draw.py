#!/usr/bin/env python3
"""Draws a plain version of each floor from venues.js plus the walls below: no callout boxes, sharp at any zoom.
Run from the repo folder:  python3 tools/draw.py     (needs Node, to read venues.js)
A stand-in for testing. The walls were traced from the 2026 images by eye, so a designer should make the real ones."""
import json, subprocess
V = json.loads(subprocess.run(['node', '-e', 'global.window={};require("./venues.js");console.log(JSON.stringify(window.VENUES))'], capture_output=True, text=True, check=True).stdout)
WALL, ROOM, HALL, STAFF, EASY, INK = '#33383f', '#dfe8f6', '#f8e8d8', '#e3e4e6', '#e4f1ec', '#22262b'
EXTRA = {
 '1st floor': dict(out='indy-1st.svg',
  shell=[[498,234],[2226,234],[2226,1036],[2240,1036],[2240,1240],[2014,1240],[2014,1480],[1819,1480],[1819,1421],[1495,1421],[1495,1500],[1170,1500],[1170,1418],[816,1418],[816,1528],[312,1528],[312,1588],[110,1588],[110,1102],[298,1102],[298,1289],[466,1289],[466,1305],[498,1305]],
  staff=[[963,1255,1018,1418]], lifts=[[521,1458,611,1506,2]], steps=[[1310,1434,1494,1496],[1822,1408,2010,1474]],
  words=[('White River Ballroom',1212,700,44),('Doors',222,1150,24),('Doors',1917,1330,24)]),
 '2nd floor': dict(out='indy-2nd.svg',
  shell=[[308,493],[1393,493],[1393,157],[1465,157],[1657,180],[1712,186],[1712,490],[1760,488],[1795,700],[1867,975],[1911,1093],[1953,1194],[1145,1194],[1145,1291],[569,1291],[569,1259],[354,1259],[354,1303],[269,1303],[269,1259],[164,1259],[164,1292],[47,1292],[47,994],[167,994],[167,912],[264,912],[264,494],[208,494],[208,420],[250,420],[250,467],[308,467]],
  staff=[[[308,493],[1033,493],[1033,967],[453,967],[453,932],[385,932],[385,743],[308,743]],[[1457,365],[1630,365],[1637,506],[1503,520],[1464,520]]],
  lifts=[[1464,165,1576,205,3],[1464,248,1568,320,3],[1504,924,1608,962,3],[269,1260,354,1303,2]], steps=[[764,1190,996,1242],[[1731,662],[1768,656],[1801,838],[1764,845]]],
  words=[('Walkway to Courtyard / SpringHill Suites',232,362,24),('To Fitness Center',1692,130,24)]),
 '3rd floor': dict(out='indy-3rd.svg',
  shell=[[439,1207],[528,1207],[528,800],[1443,800],[1443,722],[1455,722],[1455,408],[1520,408],[1604,41],[1804,105],[1758,282],[1729,449],[1717,628],[1722,810],[1733,975],[1784,967],[1798,1030],[1842,1180],[1911,1364],[1251,1364],[1251,1447],[794,1447],[794,1428],[439,1428],[439,1456],[326,1456],[326,1207]],
  staff=[[1507,690,1606,815]], lifts=[[1516,522,1603,558,3],[1510,594,1598,656,3],[1560,1116,1640,1147,3],[540,1389,598,1417,2]], steps=[[[1744,978],[1777,973],[1799,1102],[1768,1108]]],
  words=[('Foyer',1020,1398,28)]),
}
esc = lambda t: t.replace('&', '&amp;').replace('<', '&lt;')
poly = lambda a: a if isinstance(a[0], list) else [[a[0], a[1]], [a[2], a[1]], [a[2], a[3]], [a[0], a[3]]]
pts = lambda a: ' '.join(f'{x},{y}' for x, y in poly(a))
def text(t, x, y, size, color=INK, weight=600, wide=None, halo=''):
    words, lines = t.split(' '), ['']
    for w in words:
        if wide and lines[-1] and len(lines[-1] + ' ' + w) * size * .56 > wide: lines.append(w)
        else: lines[-1] = (lines[-1] + ' ' + w).strip()
    top = y - (len(lines) - 1) * size * .58
    return ''.join(f'<text x="{x:.0f}" y="{top + i * size * 1.16:.0f}" font-size="{size:.0f}" font-weight="{weight}" fill="{color}"{halo}>{esc(l)}</text>' for i, l in enumerate(lines))
for f in V['Indianapolis']['floors']:
    e = EXTRA[f['name']]; o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f["w"]} {f["h"]}" width="{f["w"]}" height="{f["h"]}" font-family="-apple-system,system-ui,Roboto,Arial,sans-serif" text-anchor="middle" dominant-baseline="central">',
      f'<rect width="{f["w"]}" height="{f["h"]}" fill="#fff"/>', f'<polygon points="{pts(e["shell"])}" fill="#fafbfc" stroke="{WALL}" stroke-width="5" stroke-linejoin="round"/>']
    for s in e['staff']: o.append(f'<polygon points="{pts(s)}" fill="{STAFF}" stroke="{WALL}" stroke-width="2.5"/>')
    late = []
    for r in f['rooms']:
        if r.get('whole'): continue
        p = poly(r['at']); xs, ys = [a[0] for a in p], [a[1] for a in p]; w, h = max(xs) - min(xs), max(ys) - min(ys)
        cx, cy = sum(xs) / len(p), sum(ys) / len(p)
        if len(p) > 4: cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
        big = r['name'].startswith('WR ') and len(r['name']) == 4 or r['name'] in ('Grand Ballroom', 'Griffin Hall')
        fill = HALL if big else EASY if r.get('plain') or 'Prefunction' in r['name'] else ROOM
        o.append(f'<polygon points="{pts(r["at"])}" fill="{fill}" stroke="{WALL}" stroke-width="3" stroke-linejoin="round"/>')
        name = r['name'].replace('WR ', '') if big else 'Restrooms' if r['name'].startswith('Restrooms') else 'Check-In' if 'Prefunction' in r['name'] else 'Skywalk' if r['name'].startswith('Skywalk') else 'Info' if r['name'] == 'Info Desk' else r['name']
        size = 64 if r['name'] in ('Grand Ballroom', 'Griffin Hall') else 42 if big else min(34, w / max(len(max(name.split(' '), key=len)), 3) / .6, h * .5)
        if name in ('E', 'F'): cy = 420
        late.append(text(name, cx, cy, max(size, 13), wide=w * .95))
    for x0, y0, x1, y1, n in e['lifts']:
        k = (x1 - x0) / n
        for i in range(n): o.append(f'<rect x="{x0 + i * k:.0f}" y="{y0}" width="{k:.0f}" height="{y1 - y0}" fill="#fff" stroke="{WALL}" stroke-width="2.5"/>')
        late.append(text('Elevators', (x0 + x1) / 2, y1 + 13, 17))
    for s in e['steps']:
        p = poly(s); (ax, ay), (bx, by), (cx, cy), (dx, dy) = p
        long_x = abs(bx - ax) > abs(dy - ay); o.append(f'<polygon points="{pts(s)}" fill="#fff" stroke="{WALL}" stroke-width="2.5"/>')
        for i in range(1, 15):
            t = i / 15; a, b = ((ax + (bx - ax) * t, ay + (by - ay) * t), (dx + (cx - dx) * t, dy + (cy - dy) * t)) if long_x else ((ax + (dx - ax) * t, ay + (dy - ay) * t), (bx + (cx - bx) * t, by + (cy - by) * t))
            o.append(f'<path d="M{a[0]:.0f} {a[1]:.0f}L{b[0]:.0f} {b[1]:.0f}" stroke="{WALL}" stroke-width="1.6"/>')
    for t, x, y, size in e['words']: late.append(text(t, x, y, size, '#5a616a', 500, 260 if size < 30 else None, ' stroke="#f8e8d8" stroke-width="14" paint-order="stroke"' if 'Ballroom' in t else ''))
    open('img/' + e['out'], 'w').write('\n'.join(o + late) + '\n</svg>\n'); print(e['out'])
