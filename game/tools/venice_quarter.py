"""Venice quarter: streets that reach Venice Apartments and dense Italian apartment blocks on the free land around it.
Run once:  python -I game/tools/venice_quarter.py   then  python game/tools/city_check.py --fix  and  game/tools/traffic_sim.py
- Streets: an access street from the boulevard node south of Venice up to its front, then east along its south side to the
  bridge street; a waterfront street from the old dead-end loop to the boulevard. Existing roads are split where they meet.
- Blocks: U-shaped corte blocks and palazzo bars (4 storeys, terracotta hip roofs come from city2.js), packed greedily into the
  land that every city rule leaves free: 10 ft from back of sidewalk, project parcels and water, 20 ft between buildings.
  They are tagged style 'it' (Italian palette in the game shader).
- Ground: building plots paved, the orphan grey strip south of Venice back to lawn; the lone tower in the lawn (x 273-288,
  z 918-932) is replaced by the blocks.
"""
import json, math, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from shapely.geometry import Polygon, LineString, Point
from shapely.ops import unary_union
from shapely import affinity

G = 'G:/My Drive/github/archiwatts-com/game/citydata/'
C = json.load(open(G + 'city.json')); g = C['ground']; X0, Z0, PX, GW, GH = g['x0'], g['z0'], g['px'], g['w'], g['h']
gr = np.array(Image.open(G + 'ground.png'))
ROWH = {'street': 3.3 + 2.4, 'blvd': 10.6}; SET = 3.048; SEP = 6.096
sys.path.insert(0, 'G:/My Drive/github/archiwatts-com/game/tools')

def fillet(p, rmax=40.0):   # same as city2.js / city_check.py
    if len(p) < 3: return p
    out = [p[0]]
    for i in range(1, len(p) - 1):
        a, b, c = p[i - 1], p[i], p[i + 1]; l1 = math.hypot(b[0] - a[0], b[1] - a[1]); l2 = math.hypot(c[0] - b[0], c[1] - b[1])
        if l1 < 1e-6 or l2 < 1e-6: out.append(b); continue
        u = ((b[0] - a[0]) / l1, (b[1] - a[1]) / l1); v = ((c[0] - b[0]) / l2, (c[1] - b[1]) / l2)
        th = math.acos(max(-1.0, min(1.0, u[0] * v[0] + u[1] * v[1])))
        if th < .01: out.append(b); continue
        t = min(l1 / 2, l2 / 2, rmax * math.tan(th / 2)); r = t / math.tan(th / 2); sg = 1 if u[0] * v[1] - u[1] * v[0] > 0 else -1
        T1 = (b[0] - u[0] * t, b[1] - u[1] * t); O = (T1[0] - u[1] * r * sg, T1[1] + u[0] * r * sg); n = max(2, math.ceil(r * th / 1.2)); a0 = math.atan2(T1[1] - O[1], T1[0] - O[0])
        out += [(O[0] + math.cos(a0 + sg * th * k / n) * r, O[1] + math.sin(a0 + sg * th * k / n) * r) for k in range(n + 1)]
    return out + [p[-1]]

R = C['roads']
def nearest_vertex(ri, pt):
    p = R[ri]['pts']; k = min(range(1, len(p) - 1), key=lambda i: math.hypot(p[i][0] - pt[0], p[i][1] - pt[1])); return k
def split(ri, pt):
    k = nearest_vertex(ri, pt); p = R[ri]['pts']; R.append({'c': R[ri]['c'], 'pts': p[k:]}); R[ri]['pts'] = p[:k + 1]; return list(p[k])

# ---------- 1. streets ----------
node_s = list(R[301]['pts'][-1])                    # boulevard node south of Venice (183.8, 966.9)
node_e = list(R[299]['pts'][0])                     # bridge street node (313.8, 920.8)
assert math.hypot(node_s[0] - 183.8, node_s[1] - 966.9) < .2 and math.hypot(node_e[0] - 313.8, node_e[1] - 920.8) < .2
arc = [[195.8 - 12 * math.cos(a), 933.0 - 12 * math.sin(a)] for a in np.linspace(0, math.pi / 2, 7)]   # a 12 m corner, north then east
front = {'c': 'street', 'pts': [node_s] + [[round(x, 2), round(z, 2)] for x, z in arc] + [[250.0, 921.0], node_e]}; R.append(front)   # Venice's front street
loopv = split(144, (119.5, 1021.6)); blv = split(145, (203.0, 1092.0))
water = {'c': 'street', 'pts': [loopv, [121.5, 1040.0], [128.0, 1058.0], [139.0, 1074.0], [153.0, 1087.0], [168.0, 1096.0], [184.0, 1100.0], [196.0, 1097.0], blv]}; R.append(water)   # the waterfront street
for r in (front, water): print('new street', [[round(a, 1), round(b, 1)] for a, b in r['pts']])

# ---------- 2. free land (raster, 0.85 m) ----------
T = gr[..., 0]; land = (T != 0) & (gr[..., 1] > 127); parcel = gr[..., 2] > 127
disk = lambda r: (lambda k: (np.add.outer(np.arange(-k, k + 1) ** 2, np.arange(-k, k + 1) ** 2) <= k * k))(int(math.ceil(r / PX)))
landE = ndi.binary_erosion(land, disk(SET + .3)); parcD = ndi.binary_dilation(parcel, disk(SET + .3))
okR = landE & ~parcD
_H = np.array(Image.open(G + 'project-heights.png')); DSOL = ndi.distance_transform_edt(~((_H[..., 3] > 0) & (_H[..., 1] / 4 - 32 > 0.6)))   # metres to the 3D project models (1 m grid)
def model_ok(poly):
    pts = [poly.exterior.interpolate(t, normalized=True).coords[0] for t in np.linspace(0, 1, 120, endpoint=False)] + [poly.centroid.coords[0]]
    return all(not (0 <= int(x - X0) < DSOL.shape[1] and 0 <= int(z - Z0) < DSOL.shape[0]) or DSOL[int(z - Z0), int(x - X0)] >= SET + 1.2 for x, z in pts)
def raster_ok(poly):
    x0, z0, x1, z1 = poly.bounds
    for x in np.arange(x0, x1 + .01, .8):
        for z in np.arange(z0, z1 + .01, .8):
            if not poly.buffer(.01).contains(Point(x, z)): continue
            i, j = int((x - X0) / PX), int((z - Z0) / PX)
            if not (0 <= i < GW and 0 <= j < GH) or not okR[j, i]: return False
    return True
rows = unary_union([LineString(fillet(r['pts'])).buffer(ROWH[r['c']] + SET) for r in R if len(r['pts']) > 1 and r['c'] in ROWH])
REG = Polygon([(60, 860), (330, 860), (330, 1125), (60, 1125)])
lone = [i for i, b in enumerate(C['buildings']) if abs(min(p[0] for p in b['pts']) - 273) < 2 and abs(min(p[1] for p in b['pts']) - 918) < 2]
keepB = [b for i, b in enumerate(C['buildings']) if i not in lone]
others = unary_union([Polygon(b['pts'], b.get('holes', [])).buffer(0).buffer(SEP) for b in keepB if Polygon(b['pts']).distance(REG) < 40])
posts = unary_union([Point(l[0], l[1]).buffer(1.2) for l in C['lamps'] + C['stops'] if REG.buffer(20).contains(Point(l[0], l[1]))])
blocked = unary_union([rows, others, posts])

# ---------- 3. blocks: greedy, largest first, each zone aligned to its street ----------
def shape(w, d, kind):   # local frame: x along the street, z away from it; U opens away from the street
    if kind == 'U':
        wing = 9.0; return Polygon([(0, 0), (w, 0), (w, d), (w - wing, d), (w - wing, wing), (wing, wing), (wing, d), (0, d)])
    if kind == 'L':
        wing = 10.0; return Polygon([(0, 0), (w, 0), (w, wing), (wing, wing), (wing, d), (0, d)])
    return Polygon([(0, 0), (w, 0), (w, d), (0, d)])
SIZES = [('U', 40, 30), ('U', 34, 28), ('U', 30, 26), ('U', 28, 24), ('L', 30, 24), ('L', 26, 22), ('bar', 36, 14), ('bar', 30, 13), ('bar', 24, 12), ('bar', 20, 11), ('bar', 16, 10), ('bar', 12, 10)]
ZONES = [   # name, polygon, street direction (deg), the side the street is on (+1: low z/local 0 edge faces the street)
    ('front', Polygon([(185, 922), (330, 922), (330, 980), (185, 980)]), 0.0, 1),
    ('east', Polygon([(250, 860), (312, 860), (312, 918), (250, 918)]), 0.0, -1),
    ('south-west', Polygon([(60, 985), (215, 985), (215, 1125), (60, 1125)]), 78.0, 1),
    ('south-west', Polygon([(60, 985), (215, 985), (215, 1125), (60, 1125)]), -12.0, 1),   # a second pass across: fills what the first left
    ('front', Polygon([(185, 922), (330, 922), (330, 980), (185, 980)]), 90.0, 1),
]
from shapely.prepared import prep
placed = []
for name, Z, ang, side in ZONES:
    free = Z.difference(blocked); fp = prep(free)
    for kind, w, d in SIZES:
        for flip in (False, True):
            cand = shape(w, d, kind)
            if flip: cand = affinity.scale(cand, -1, 1, origin=(w / 2, 0))   # the other hand (L) / same U
            if side < 0: cand = affinity.scale(cand, 1, -1, origin=(0, 0))
            cand = affinity.rotate(cand, ang, origin=(0, 0))
            bx0, bz0 = cand.bounds[0], cand.bounds[1]; cw, cd = cand.bounds[2] - bx0, cand.bounds[3] - bz0
            cx0, cz0, cx1, cz1 = free.bounds
            for z in np.arange(cz0, cz1 - cd + .01, 1.0):
                for x in np.arange(cx0, cx1 - cw + .01, 1.0):
                    P = affinity.translate(cand, x - bx0, z - bz0)
                    if not fp.contains(P) or not model_ok(P) or not raster_ok(P): continue
                    placed.append((name, kind, P)); free = free.difference(P.buffer(SEP)); fp = prep(free); blocked = blocked.union(P.buffer(SEP))
    print(name, 'blocks', sum(1 for p in placed if p[0] == name), [p[1] for p in placed if p[0] == name])

# ---------- 4. write ----------
H = {'U': 13.2, 'L': 13.2, 'bar': 13.2}
newB = []
for k, (name, kind, P) in enumerate(placed):
    ring = [[round(x, 2), round(z, 2)] for x, z in list(P.exterior.coords)[:-1]]
    newB.append({'k': 'town', 'h': 16.5 if name == 'front' and k % 2 == 0 else H[kind], 'roof': 'flat', 'zone': 'T5', 'style': 'it', 'pts': ring})
dropT = [i for i, t in enumerate(C['trees']) if any(Polygon(b['pts']).buffer(2.2).contains(Point(t[0], t[1])) for b in newB)]
C['buildings'] = keepB + newB
C['trees'] = [t for i, t in enumerate(C['trees']) if i not in set(dropT)]
print('removed lone tower', lone, '| new blocks', len(newB), '| trees inside new blocks removed', len(dropT))
# ground: the orphan paving strip south of Venice back to lawn; each new block's plot (2.5 m round it) paved
def paint(poly, typ):
    x0, z0, x1, z1 = poly.bounds
    for j in range(max(0, int((z0 - Z0) / PX)), min(GH, int((z1 - Z0) / PX) + 2)):
        for i in range(max(0, int((x0 - X0) / PX)), min(GW, int((x1 - X0) / PX) + 2)):
            x, z = X0 + (i + .5) * PX, Z0 + (j + .5) * PX
            if gr[j, i, 0] != 0 and gr[j, i, 2] < 128 and poly.contains(Point(x, z)): gr[j, i, 0] = typ; gr[j, i, 1] = 255
strip = Polygon([(140, 900), (195, 900), (195, 966), (140, 966)])
paint(strip, 2)
for b in newB: paint(Polygon(b['pts']).buffer(2.5, join_style=2), 1)
# lamps along the new streets (every ~28 m, alternating sides, on the pavement 0.8 m behind the kerb, arm over the road)
for r in (front, water):
    ln = LineString(fillet(r['pts'])); hw = 3.3; s = 14.0; side = 1
    while s < ln.length - 14:
        p = ln.interpolate(s); q = ln.interpolate(min(ln.length, s + 1)); dx, dz = q.x - p.x, q.y - p.y; L = math.hypot(dx, dz) or 1
        nx, nz = -dz / L * side, dx / L * side; x, z = p.x + nx * (hw + .8), p.y + nz * (hw + .8)
        C['lamps'].append([round(x, 2), round(z, 2), round(math.atan2(-nz, -nx), 3)]); s += 28; side = -side
json.dump(C, open(G + 'city.json', 'w'), separators=(',', ':'))
Image.fromarray(gr).save(G + 'ground.png')
print('saved: roads', len(R), 'buildings', len(C['buildings']), 'lamps', len(C['lamps']), 'trees', len(C['trees']))
