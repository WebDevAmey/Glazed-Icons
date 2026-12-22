"""Reads src/catalog.py and pulls each glyph from @tabler/icons into src/data.json.

Run after `npm install`, then `npm run build`.
"""
import json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.join(ROOT, 'src'))
from catalog import CATALOG, HUES  # noqa: E402

TABLER = os.path.join(ROOT, 'node_modules', '@tabler', 'icons', 'icons')
ABSTRACT = os.path.join(ROOT, 'src', 'glyphs', 'abstract')
BLOSSOM = os.path.join(ROOT, 'src', 'glyphs', 'blossom')
INK = '#141414'  # Abstract glyphs are drawn dark, like ink on coloured card
THIN = {'minus', 'separator', 'exclamation-mark', 'antenna-bars-1'}  # straight-line glyphs, see `thin` in src/core.mjs
icons, seen = [], set()
for line in CATALOG.strip().splitlines():
    name, src, category, hue, tags = line.split('|')
    kind, glyph = src.split(':')
    if name in seen:
        sys.exit(f'duplicate icon name: {name}')
    if hue not in HUES:
        sys.exit(f'unknown hue "{hue}" on {name}')
    seen.add(name)
    if kind == 'a':
        path = os.path.join(ABSTRACT, glyph + '.svg')
    elif kind == 'b':
        path = os.path.join(BLOSSOM, glyph + '.svg')
    else:
        path = os.path.join(TABLER, 'filled' if kind == 'f' else 'outline', glyph + '.svg')
    svg = open(path).read()
    body = re.search(r'<svg[^>]*>(.*)</svg>', svg, re.S).group(1)
    body = re.sub(r'<path stroke="none" d="M0 0h24v24H0z" fill="none"\s*/>', '', body)
    body = re.sub(r'\s+', ' ', body).strip().replace('currentColor', '#fff')
    entry = dict(name=name, category=category, hue=hue, tags=tags.split(),
                 style='stroke' if kind == 'o' else 'fill', source=glyph, body=body)
    if name in THIN:
        entry['thin'] = True
    if kind == 'a':
        entry['ink'] = INK
        entry['glyph'] = 20  # bold shapes read best a little larger
    if kind == 'b':
        entry['multi'] = True  # paints its own colours; ink does not apply
        seen_c = []
        for c in re.findall(r'fill="(#[0-9a-fA-F]{3,8})"', body):
            if c.lower() not in seen_c: seen_c.append(c.lower())
        entry['palette'] = seen_c  # slot 0 is the outline
        entry['glyph'] = 24
        entry['shadow'] = 0.3
    icons.append(entry)

with open(os.path.join(ROOT, 'src', 'data.json'), 'w') as f:
    json.dump(dict(hues=HUES, icons=icons), f)
print(len(icons), 'icons written to src/data.json')
