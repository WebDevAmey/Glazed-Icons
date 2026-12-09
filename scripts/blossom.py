"""Draws the Blossom collection: layered, multi-colour flower glyphs on the 24-unit grid.

Every flower is built from a few exact primitives (rounded, pointed, teardrop and
swirl petals, scalloped discs, stars and circles). A cream outline is drawn under
the whole flower by stroking a copy of every layer, like a sticker cut-out.
Output: one SVG per flower in src/glyphs/blossom/.

Run: python3 scripts/blossom.py
"""
import math, os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'src', 'glyphs', 'blossom')
C = 12.0  # centre

P = dict(
    coral='#ff6b4a', salmon='#ff9e7a', pink='#ff6f9e', blush='#ffaecb', gold='#ffc21a',
    orange='#ff8a1f', teal='#0f7d72', green='#1f9d58', mint='#7fd3a8', blue='#2c63d9',
    sky='#4aa6f2', violet='#a67cf2', purple='#6f45cf', navy='#1d2766', cream='#fff3dc',
)
OUTLINE = '#fff4de'  # same cream as the palette, its own value so it is its own slot

f = lambda v: f'{v:.2f}'.rstrip('0').rstrip('.')


def tf(points, deg, cx=C, cy=C):
    a = math.radians(deg - 90)  # 0 deg points up
    c, s = math.cos(a), math.sin(a)
    return [(cx + x * c - y * s, cy + x * s + y * c) for x, y in points]


def cubic(start, segs, deg, cx=C, cy=C):
    pts = tf([start] + [p for seg in segs for p in seg], deg, cx, cy)
    out = f'M{f(pts[0][0])} {f(pts[0][1])}'
    for i in range(len(segs)):
        a, b, c = pts[1 + 3 * i: 4 + 3 * i]
        out += f'C{f(a[0])} {f(a[1])} {f(b[0])} {f(b[1])} {f(c[0])} {f(c[1])}'
    return out + 'Z'


def petal(kind, b, L, w, deg, cx=C, cy=C):
    if kind == 'round':
        return cubic((b, 0), [((b + L * .2, w), (b + L * 1.06, w * .95), (b + L, 0)), ((b + L * 1.06, -w * .95), (b + L * .2, -w), (b, 0))], deg, cx, cy)
    if kind == 'tear':  # wide, round tip
        return cubic((b, 0), [((b + L * .25, w * .35), (b + L * 1.12, w * 1.35), (b + L, 0)), ((b + L * 1.12, -w * 1.35), (b + L * .25, -w * .35), (b, 0))], deg, cx, cy)
    if kind == 'point':
        return cubic((b, 0), [((b + L * .3, w), (b + L * .7, w * .6), (b + L, 0)), ((b + L * .7, -w * .6), (b + L * .3, -w), (b, 0))], deg, cx, cy)
    if kind == 'swirl':
        return cubic((0, 0), [((L * .35, -w * 1.2), (L * 1.05, -w * .9), (L, w * .45)), ((L * .62, w * 1.05), (L * .22, w * .55), (0, 0))], deg, cx, cy)
    raise ValueError(kind)


def circle(x, y, r):
    return f'M{f(x - r)} {f(y)}a{f(r)} {f(r)} 0 1 0 {f(2 * r)} 0a{f(r)} {f(r)} 0 1 0 {f(-2 * r)} 0Z'


def star(n, R, r, rot=0, cx=C, cy=C):
    pts = []
    for i in range(2 * n):
        a = math.radians(rot - 90 + i * 180 / n)
        rr = R if i % 2 == 0 else r
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return 'M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in pts) + 'Z'


# Layer builders, each returns (path, colour)
def ring(n, kind, b, L, w, col, off=0):
    return [(petal(kind, b, L, w, off + i * 360 / n), P[col]) for i in range(n)]


def two(n, kind, b, L, w, cols, off=0):
    return [(petal(kind, b, L, w, off + i * 360 / n), P[cols[i % 2]]) for i in range(n)]


def scallop(n, d, r, col, off=0):
    out = [(circle(C, C, d), P[col])]
    for i in range(n):
        a = math.radians(off - 90 + i * 360 / n)
        out.append((circle(C + d * math.cos(a), C + d * math.sin(a), r), P[col]))
    return out


def dot(r, col):
    return [(circle(C, C, r), P[col])]


def starl(n, R, r, col, rot=0):
    return [(star(n, R, r, rot), P[col])]


def lotus(side, mid, centre, base='green', leaves=False):
    """Upright lotus: pointed petals fanning from a base point."""
    out = []
    def up(cx, cy, L, w, deg, col):
        a = math.radians(deg - 90); c, s = math.cos(a), math.sin(a)
        loc = [(0, 0), (L * .3, w), (L * .7, w * .6), (L, 0), (L * .7, -w * .6), (L * .3, -w), (0, 0)]
        pts = [(cx + x * c - y * s, cy + x * s + y * c) for x, y in loc]
        return (f'M{f(pts[0][0])} {f(pts[0][1])}C{f(pts[1][0])} {f(pts[1][1])} {f(pts[2][0])} {f(pts[2][1])} {f(pts[3][0])} {f(pts[3][1])}'
                f'C{f(pts[4][0])} {f(pts[4][1])} {f(pts[5][0])} {f(pts[5][1])} {f(pts[6][0])} {f(pts[6][1])}Z', P[col])
    if leaves:
        out += [up(12, 19.6, 9, 3.2, -78, base), up(12, 19.6, 9, 3.2, 78, base)]
    out += [up(12, 19, 10, 3.6, -55, side), up(12, 19, 10, 3.6, 55, side)]
    out += [up(12, 19, 12, 4, -26, mid), up(12, 19, 12, 4, 26, mid)]
    out += [up(12, 19.2, 14, 4.4, 0, centre)]
    return out


def dots(n, d, r, col, off=0):
    """n small discs on a circle of radius d, like stamens."""
    return [(circle(C + d * math.cos(math.radians(off - 90 + i * 360 / n)), C + d * math.sin(math.radians(off - 90 + i * 360 / n)), r), P[col]) for i in range(n)]


def floret(cx, cy, n, L, w, col, eye='cream', off=0):
    """A small flower anywhere on the grid, for clusters."""
    return [(petal('round', 0.2, L, w, off + i * 360 / n, cx, cy), P[col]) for i in range(n)] + [(circle(cx, cy, w * .45), P[eye])]


def raw(d, col):
    """A hand-drawn layer, for flowers seen from the side."""
    return [(d, P[col])]


F = {}
def add(name, *layers):
    F[name] = [l for layer in layers for l in layer]

# Row one
add('aster', two(4, 'tear', 1, 9, 3.6, ['salmon', 'orange'], 45), ring(4, 'point', 2, 6, 1.2, 'gold', 45), dot(1.4, 'coral'))
add('waterlily', lotus('violet', 'purple', 'gold'))
add('camellia', scallop(8, 6.4, 3.6, 'coral'), ring(4, 'tear', 1, 5, 2, 'teal', 45), dot(1.8, 'gold'))
add('periwinkle', ring(8, 'point', 1.2, 10, 2, 'cream'), ring(8, 'point', 1.2, 7.2, 1.3, 'blue', 22.5), dot(2.4, 'gold'))
add('mallow', two(4, 'tear', 1, 9.4, 3.8, ['pink', 'blush'], 45), ring(4, 'point', 2.4, 5.6, 1.1, 'gold', 45))
add('marigold', scallop(8, 6.2, 3.6, 'gold'), starl(8, 6.6, 3, 'blue'), starl(8, 3.6, 1.6, 'cream'))
add('plumeria', [(petal('swirl', 0, 10.4, 2.6, i * 36), P['salmon' if i % 2 else 'blush']) for i in range(10)], dot(1.2, 'gold'))
add('shamrock', ring(4, 'round', 0.6, 9, 4.2, 'green'), dot(1.8, 'gold'))
# Row two
add('cornflower', ring(12, 'round', 1.4, 9.4, 1.9, 'blue'), ring(12, 'point', 1.4, 6.4, 1, 'sky', 15), dot(2.2, 'gold'))
add('jasmine', ring(4, 'point', 1, 10.4, 3.8, 'cream'), ring(4, 'point', 1.6, 6, 1.6, 'green'), dot(1.4, 'orange'))
add('zinnia', ring(8, 'point', 1, 10, 2.8, 'coral'), ring(8, 'point', 1, 6.6, 1.4, 'salmon'), dot(1.4, 'gold'))
add('pinwheel-bloom', [(petal('swirl', 0, 10.4, 3.4, i * 72), P[['gold', 'violet', 'pink', 'gold', 'purple'][i]]) for i in range(5)], dot(1.3, 'cream'))
add('rangoli', starl(4, 10.6, 6.2, 'teal', 45), ring(4, 'point', 1.4, 7.2, 2.6, 'cream'), ring(4, 'point', 1.6, 5.4, 1.4, 'gold'), dot(1.4, 'teal'))
add('peony', lotus('pink', 'blush', 'pink', 'green', leaves=True))
add('bluebell', ring(4, 'point', 0.8, 10.4, 3.2, 'blue'), dot(1.2, 'gold'))
add('dahlia', scallop(8, 6.6, 3.6, 'gold'), ring(8, 'round', 1, 6.4, 2.2, 'pink', 22.5), dot(2.6, 'blush'))
# Row three
add('primrose', ring(4, 'round', 0.6, 9.6, 4.4, 'blush'), ring(4, 'tear', 1, 6, 2.2, 'green'), dot(1.6, 'cream'))
add('kamal', lotus('violet', 'purple', 'gold', 'gold', leaves=True))
add('hibiscus', ring(6, 'point', 0.8, 10.6, 3.2, 'coral'), ring(6, 'point', 1, 5, 1, 'gold'), dot(1.4, 'green'))
add('champa', ring(4, 'tear', 1, 8.4, 3.2, 'cream'), ring(4, 'tear', 1.2, 6.4, 2.4, 'green'), dot(1.6, 'pink'))
add('cosmos', ring(8, 'round', 1.2, 9.4, 2.6, 'pink'), dot(2.4, 'orange'))
add('lantana', scallop(4, 5.8, 4.6, 'green', 45), ring(4, 'tear', 1, 7.4, 3, 'gold', 45), ring(4, 'point', 1.2, 5, 1.4, 'mint'), dot(1.8, 'gold'))
add('magnolia', lotus('teal', 'pink', 'blush', 'teal', leaves=True))
add('iris', ring(4, 'point', 0.8, 10.4, 3.6, 'sky'), ring(4, 'point', 1.2, 6, 1.4, 'blue'), dot(1.5, 'orange'))
# Row four
add('frangipani', [(petal('swirl', 0, 10.4, 3.4, i * 60), P[['gold', 'violet', 'gold', 'purple', 'gold', 'violet'][i]]) for i in range(6)], dot(1.3, 'cream'))
add('kolam', scallop(4, 5.6, 4.8, 'teal', 45), starl(4, 6.2, 2.4, 'pink', 45), dot(1.2, 'gold'))
add('begonia', two(4, 'tear', 1, 9.4, 3.8, ['pink', 'blush'], 45), ring(4, 'point', 2, 6, 1.1, 'coral', 45))
add('gerbera', ring(16, 'point', 1.6, 10, 1.4, 'sky'), ring(16, 'point', 1.6, 6.6, 1, 'teal', 11.25), dot(2.2, 'gold'))
add('marsh-marigold', ring(4, 'tear', 0.8, 9.4, 3, 'orange'), dot(1.4, 'pink'))
add('pansy', ring(4, 'round', 0.6, 9, 3.8, 'violet'), ring(1, 'point', 1, 7, 1.6, 'pink', 180), dot(1.6, 'gold'))
add('lily', ring(8, 'point', 1, 10.6, 2.6, 'coral'), ring(8, 'point', 1, 6.2, 1.4, 'salmon', 22.5), dot(1.6, 'gold'))
add('sakura', ring(4, 'tear', 0.6, 9.8, 4, 'pink', 45), ring(4, 'point', 2, 5, 0.9, 'green', 45))
# Row five
add('mogra', starl(4, 10.8, 4.4, 'gold', 45), ring(4, 'point', 1.4, 7, 2, 'green', 45), dot(1.6, 'gold'))
add('ranunculus', scallop(8, 6.4, 3.6, 'pink'), starl(8, 6, 2.8, 'navy'), starl(8, 3.6, 1.6, 'cream'))
add('forget-me-not', ring(4, 'round', 0.6, 9.4, 4, 'sky'), dot(2, 'orange'))
add('star-jasmine', ring(6, 'point', 0.8, 10.6, 3.2, 'gold'), ring(6, 'point', 1, 6, 1.6, 'green'), dot(1.6, 'mint'))
add('gulmohar', scallop(8, 6.6, 3.6, 'salmon'), scallop(4, 3, 2.6, 'cream', 45), starl(4, 4.6, 1.6, 'teal'), dot(1.2, 'teal'))
add('butterfly-pea', ring(4, 'point', 0.6, 10.8, 4.2, 'teal', 45), ring(4, 'point', 1.2, 6.4, 1.6, 'cream', 45))
add('sunflower', dot(10.4, 'cream'), [(f'M{f(C)} {f(C)}L' + 'L'.join(f'{f(C + 10 * math.cos(math.radians(a)))} {f(C + 10 * math.sin(math.radians(a)))}' for a in (i * 22.5 - 5, i * 22.5 + 5)) + 'Z', P['gold' if i % 2 else 'navy']) for i in range(16)], dot(3, 'navy'))
add('phlox', ring(4, 'round', 1, 9.4, 3.8, 'pink'), ring(4, 'round', 2, 6.2, 2.2, 'cream'), dot(1.8, 'pink'))
# Row six
add('carnation', ring(4, 'tear', 0.6, 9.8, 4, 'blush', 45), ring(4, 'tear', 1.4, 6.2, 2.2, 'pink', 45), dot(1.4, 'cream'))
add('oxalis', ring(4, 'round', 0.6, 9.6, 4.6, 'green'), ring(4, 'point', 1.2, 6, 1.6, 'gold', 45), dot(2, 'orange'))
add('chrysanthemum', ring(16, 'point', 1.4, 10, 1.5, 'orange'), ring(16, 'point', 1.4, 6.6, 1, 'salmon', 11.25), dot(2.2, 'gold'))
add('poppy', ring(4, 'round', 0.6, 9.4, 4.4, 'pink', 45), dot(1.8, 'gold'))
add('crocus', lotus('orange', 'blue', 'gold', 'sky', leaves=True))
add('orchid', ring(4, 'tear', 0.6, 10, 3.4, 'violet', 45), ring(4, 'point', 2.4, 4.6, 0.8, 'cream', 45))
add('mandala', scallop(8, 6.4, 3.6, 'mint'), starl(8, 7, 3.2, 'teal'), starl(8, 4.2, 2, 'cream'), dot(1.2, 'gold'))
add('geranium', ring(5, 'round', 0.6, 9.8, 4.6, 'coral'), dot(2, 'gold'))
# Row seven
add('daisy', ring(14, 'round', 2, 9.2, 1.7, 'cream'), dot(3.6, 'gold'), dots(6, 1.9, 0.55, 'orange'), dot(0.7, 'orange'))
add('rose', ring(5, 'round', 0.4, 9.8, 4.6, 'coral'), ring(5, 'round', 0.4, 7, 3.6, 'pink', 36), [(petal('swirl', 0, 4.8, 1.8, i * 120), P['blush']) for i in range(3)], dot(1, 'pink'))
add('tulip', raw('M11.2 13H12.8V21.6H11.2Z', 'green'), raw('M11.4 21.6Q4.6 20.2 4.2 13Q9.8 14.6 11.4 21.6Z', 'green'), raw('M12.6 21.6Q19.4 20.2 19.8 13Q14.2 14.6 12.6 21.6Z', 'mint'),
    raw('M6.4 3.6L9.2 7L12 2.6L14.8 7L17.6 3.6Q18.6 15 12 15Q5.4 15 6.4 3.6Z', 'coral'), raw('M12 2.6Q15.2 6.4 14.4 11.8Q12 14.2 9.6 11.8Q8.8 6.4 12 2.6Z', 'pink'))
add('daffodil', ring(6, 'point', 0.8, 10.4, 3.4, 'cream'), scallop(10, 4, 1.1, 'orange'), dot(2.8, 'gold'), dot(1.2, 'orange'))
add('anemone', ring(6, 'round', 0.6, 9.8, 4, 'violet'), dot(3.6, 'navy'), dots(12, 4.6, 0.6, 'navy'), dot(1.4, 'mint'))
add('edelweiss', ring(10, 'point', 1, 10.4, 1.9, 'cream'), ring(10, 'point', 1, 6.6, 1, 'mint', 18), dot(3, 'gold'), dots(6, 2.1, 0.7, 'orange'), dot(0.8, 'orange'))
add('passionflower', ring(10, 'round', 1, 10, 2.2, 'violet'), two(20, 'point', 1.2, 7.6, 0.7, ['purple', 'cream'], 9), dot(2.6, 'mint'), dots(5, 1.4, 0.6, 'gold'))
add('protea', ring(12, 'point', 1, 10.4, 2.4, 'pink'), ring(12, 'point', 1, 8, 1.8, 'blush', 15), ring(12, 'point', 1, 5.4, 1.2, 'pink'), scallop(8, 2.2, 0.9, 'cream'))
# Row eight
add('clematis', ring(6, 'point', 0.8, 10.4, 3.8, 'purple'), ring(6, 'point', 1.4, 8.8, 1, 'violet'), dot(2.6, 'cream'), dots(8, 2.8, 0.6, 'gold'))
add('hydrangea', *[floret(C + d * math.cos(math.radians(a)), C + d * math.sin(math.radians(a)), 4, 2.7, 1.5, col, off=45 if d else 0)
                   for d, a, col in [(6.6, -90 + k * 60, ['sky', 'blue', 'violet'][k % 3]) for k in range(6)] + [(0, 0, 'sky')]])
add('allium', dot(9.8, 'purple'), *[[(star(6, 1.7, 0.7, 0, C + d * math.cos(math.radians(a)), C + d * math.sin(math.radians(a))), P[col])]
                                     for d, n, o, col in ((0, 1, 0, 'cream'), (4, 6, 0, 'cream'), (7.6, 12, 15, 'violet')) for a in [o - 90 + i * 360 / n for i in range(n)]])
add('morning-glory', dot(10, 'blue'), starl(5, 9.8, 1.8, 'sky'), dot(3.6, 'cream'), dot(1.6, 'gold'))
add('snowdrop', raw('M4.2 21.6Q4.2 4.2 12 3L12.2 4.6Q5.8 5.6 5.8 21.6Z', 'green'), raw('M5.6 21.6Q10.4 17.8 18.6 18.8Q11.8 19.6 7.8 21.6Z', 'mint'), raw(circle(12, 5.6, 1.5), 'green'),
    raw('M11.6 6.8C7.4 7.6 6 12.6 7.2 16C9.8 15.8 11.6 11.6 11.6 6.8Z', 'cream'), raw('M12.4 6.8C16.6 7.6 18 12.6 16.8 16C14.2 15.8 12.4 11.6 12.4 6.8Z', 'cream'),
    raw('M12 6.4C14.2 8.4 14 15.2 12 17.4C10 15.2 9.8 8.4 12 6.4Z', 'cream'), raw(circle(12, 15.6, 0.8), 'green'))
add('lavender', raw('M11.3 11H12.7V21.6H11.3Z', 'green'), raw('M11.6 21Q5.6 19.4 5 13.6Q10 15.6 11.6 21Z', 'green'), raw('M12.4 21Q18.4 19.4 19 13.6Q14 15.6 12.4 21Z', 'green'),
    *[[(petal('round', 0, 3, 1.3, a, 12 + sx, y), P['violet' if k % 2 else 'purple'])] for k, y in enumerate((12.6, 10.4, 8.2, 6, 3.8)) for sx, a in ((-0.6, -48), (0.6, 48))],
    [(petal('round', 0, 3, 1.4, 0, 12, 4.4), P['violet'])])
add('azalea', ring(5, 'round', 0.6, 9.6, 4.4, 'coral'), [(circle(C, C - r, 0.55), P['navy']) for r in (3.4, 4.8, 6.2)],
    ring(5, 'point', 1, 8.6, 0.5, 'gold', 36), dots(5, 9, 0.8, 'gold', 36), dot(1.8, 'salmon'))
add('parijat', ring(6, 'swirl', 0, 10.2, 2.4, 'cream'), starl(6, 3.6, 1.6, 'orange'), dot(1.2, 'gold'))
# Row nine
add('kadamba', starl(24, 10.2, 7.4, 'gold'), dot(7.2, 'orange'), dots(12, 5.2, 0.8, 'cream'), dots(6, 2.6, 0.8, 'cream', 30), dot(0.9, 'cream'))
add('buttercup', ring(5, 'round', 0.4, 9.6, 4.6, 'gold'), ring(5, 'tear', 4.6, 3, 0.9, 'cream'), dot(2.6, 'green'), dot(1.2, 'mint'))
add('borage', ring(5, 'point', 0.6, 10.4, 3.6, 'blue'), starl(5, 4.4, 1.6, 'navy', 36), dot(1.4, 'cream'))
add('thistle', raw('M11.3 19H12.7V21.6H11.3Z', 'green'), *[[(petal('point', 0, 8.6, 0.9, a, 12, 11.4), P['violet' if i % 2 else 'purple'])] for i, a in enumerate(range(-60, 61, 20))],
    raw(circle(12, 15.2, 4.2), 'green'), *[[(petal('tear', 0, 2.2, 0.8, a, 12 + dx, 15.6), P['mint'])] for dx, a in ((-2, -30), (0, 0), (2, 30))])

assert len(F) == 68, len(F)


def write():
    os.makedirs(OUT, exist_ok=True)
    for name, layers in F.items():
        outline = ''.join(f'<path d="{d}" fill="{OUTLINE}" stroke="{OUTLINE}" stroke-width="1.7" stroke-linejoin="round"/>' for d, _ in layers)
        colour = ''.join(f'<path d="{d}" fill="{c}"/>' for d, c in layers)
        with open(os.path.join(OUT, f'{name}.svg'), 'w') as fh:
            fh.write(f'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">{outline}{colour}</svg>\n')
    print(len(F), 'blossom glyphs written to src/glyphs/blossom')


if __name__ == '__main__':
    write()
