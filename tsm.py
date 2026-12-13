import json, math, random, sys
import networkx as nx

W, H, TW, TH = 390, 1100, 96, 74
def load(f):
    t = open(f).read(); s = t[t.index('{'):t.rindex('}')+1]; return json.loads(s)
E = load('landscape-edges.js'); L = load('landscape.js')
tiles = list(L['skills'].keys()); dots = list(E['dots'].keys())
edges = [tuple(k.split('|')) for k in E['paths']]
members = {}
for d, t in edges: members.setdefault(d, []).append(t)
# label boxes move with their tile: keep the offset from the tile centre
off = {n: (E['labels'][n]['x'] - L['skills'][n]['at'][0], E['labels'][n]['y'] - L['skills'][n]['at'][1], E['labels'][n]['w'], E['labels'][n]['h']) for n in tiles}

G = nx.Graph(); G.add_nodes_from(tiles + dots); G.add_edges_from(edges)
planar, emb = nx.check_planarity(G)

COLS, ROWS = 3, 14
gx = (W - COLS*TW)/(COLS+1); gy = (H - ROWS*TH)/(ROWS+1)
cells = [(c, r) for r in range(ROWS) for c in range(COLS)]
px = lambda c: gx + TW/2 + c*(TW+gx)
py = lambda r: gy + TH/2 + r*(TH+gy)

def seg_hit(a,b,c,d):
    def o(p,q,r): return (q[0]-p[0])*(r[1]-p[1]) - (q[1]-p[1])*(r[0]-p[0])
    return o(a,b,c)*o(a,b,d) < 0 and o(c,d,a)*o(c,d,b) < 0

def positions(assign, tile_names):
    pos = {t: (px(assign[t][0]), py(assign[t][1])) for t in tile_names}
    for d, ms in members.items():
        if all(m in pos for m in ms):
            pos[d] = (sum(pos[m][0] for m in ms)/len(ms), sum(pos[m][1] for m in ms)/len(ms))
    return pos

def straight_stats(pos, edge_list, tile_names):
    cross = 0; pairs = []
    for i in range(len(edge_list)):
        for j in range(i+1, len(edge_list)):
            e1, e2 = edge_list[i], edge_list[j]
            if set(e1) & set(e2): continue
            if seg_hit(pos[e1[0]], pos[e1[1]], pos[e2[0]], pos[e2[1]]):
                cross += 1; pairs.append((e1, e2))
    ring = 0; lab = 0; ringw = set(); labw = set()
    for e in edge_list:
        a, b = pos[e[0]], pos[e[1]]
        steps = 40
        for k in range(steps+1):
            p = (a[0] + (b[0]-a[0])*k/steps, a[1] + (b[1]-a[1])*k/steps)
            for n in tile_names:
                if n == e[1]: continue
                if math.hypot(p[0]-pos[n][0], p[1]-pos[n][1]) < 21: ring += 1; ringw.add((e, n))
            for n in tile_names:
                if n == e[1]: continue
                dx, dy, w, h = off[n]
                lx, ly = pos[n][0]+dx, pos[n][1]+dy
                if lx <= p[0] <= lx+w and ly <= p[1] <= ly+h: lab += 1; labw.add((e, n))
    return cross, pairs, ring, lab, ringw, labw

def rotation_ok(pos, edge_list, emb, names):
    good = 0; bad = []
    for n in names:
        nb = [m for m in G.neighbors(n)]
        if len(nb) < 3: good += 1; continue
        ang = sorted(nb, key=lambda m: math.atan2(pos[m][1]-pos[n][1], pos[m][0]-pos[n][0]))
        want = list(emb[n])
        if ang == want or ang == list(reversed(want)): good += 1
        else: bad.append(n)
    return good, bad

def anneal(tile_names, edge_list, iters=4000, seed=5):
    random.seed(seed)
    best = None
    for restart in range(8):
        free = cells[:]; assign = {}
        for t in tile_names:
            assign[t] = free.pop(random.randrange(len(free)))
        def cost(a):
            p = positions(a, tile_names)
            c = 0
            for i in range(len(edge_list)):
                for j in range(i+1, len(edge_list)):
                    e1, e2 = edge_list[i], edge_list[j]
                    if set(e1) & set(e2): continue
                    if seg_hit(p[e1[0]], p[e1[1]], p[e2[0]], p[e2[1]]): c += 1
            return c
        cur = cost(assign); T = 3.0
        for it in range(iters):
            t = random.choice(tile_names)
            used = set(assign.values()); empty = [c for c in cells if c not in used]
            if not empty: continue
            old = assign[t]; assign[t] = random.choice(empty)
            nv = cost(assign)
            if nv <= cur or random.random() < math.exp((cur-nv)/T): cur = nv
            else: assign[t] = old
            T = max(0.02, T*0.997)
        if best is None or cur < best[0]: best = (cur, dict(assign))
    return best

# ---- phase one: topology on a big canvas (Tutte, planar embedding) --------
u, v = edges[0]
outer = emb.traverse_face(u, v)
inner = [n for n in G.nodes() if n not in outer]
idx = {n: i for i, n in enumerate(inner)}
import numpy as np
A = np.zeros((len(inner), len(inner))); bx = np.zeros(len(inner)); by = np.zeros(len(inner))
R = 500.0
ring = {n: (R*math.cos(2*math.pi*k/len(outer)), R*math.sin(2*math.pi*k/len(outer))) for k, n in enumerate(outer)}
for n in inner:
    i = idx[n]; A[i, i] = 1.0; nb = list(G.neighbors(n))
    for m in nb:
        if m in idx: A[i, idx[m]] -= 1.0/len(nb)
        else: bx[i] += ring[m][0]/len(nb); by[i] += ring[m][1]/len(nb)
sx = np.linalg.solve(A, bx); sy = np.linalg.solve(A, by)
tutte = dict(ring); tutte.update({n: (sx[idx[n]], sy[idx[n]]) for n in inner})
big_cross, _, _, _, _, _ = straight_stats(tutte, edges, tiles)
print(json.dumps({'phase1_big_canvas_crossings': big_cross, 'nodes': G.number_of_nodes(), 'edges': G.number_of_edges()}))

# ---- phase two: compact to the canvas grid, keep the embedding -----------
score, assign = anneal(tiles, edges)
pos = positions(assign, tiles)
cross, pairs, ringp, labp, ringw, labw = straight_stats(pos, edges, tiles)
good, bad = rotation_ok(pos, edges, emb, tiles + dots)
print(json.dumps({
  'phase2_straight_crossings': cross,
  'ring_points': ringp, 'label_points': labp,
  'rotation_preserved_nodes': good, 'rotation_total': len(tiles)+len(dots), 'rotation_bad': bad[:8],
  'ring_examples': [list(map(str, x)) for x in list(ringw)[:5]],
  'label_examples': [list(map(str, x)) for x in list(labw)[:5]],
}))
json.dump({t: list(pos[t]) for t in tiles}, open('/tmp/tsm-best.json','w'))
