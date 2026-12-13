import json, math, random, time
W, H, TW, TH = 390, 1100, 96, 74
def load(f):
    t = open(f).read(); s = t[t.index('{'):t.rindex('}')+1]; return json.loads(s)
E = load('landscape-edges.js'); L = load('landscape.js')
tiles = list(L['skills'].keys()); dots = list(E['dots'].keys())
edges = [tuple(k.split('|')) for k in E['paths']]
off = {n: (E['labels'][n]['x'] - L['skills'][n]['at'][0], E['labels'][n]['y'] - L['skills'][n]['at'][1], E['labels'][n]['w'], E['labels'][n]['h']) for n in tiles}
COLS, ROWS = 3, 14
gx = (W - COLS*TW)/(COLS+1); gy = (H - ROWS*TH)/(ROWS+1)
cells = [(c, r) for r in range(ROWS) for c in range(COLS)]
px = lambda c: gx + TW/2 + c*(TW+gx)
py = lambda r: gy + TH/2 + r*(TH+gy)
def seg_hit(a,b,c,d):
    def o(p,q,r): return (q[0]-p[0])*(r[1]-p[1]) - (q[1]-p[1])*(r[0]-p[0])
    return o(a,b,c)*o(a,b,d) < 0 and o(c,d,a)*o(c,d,b) < 0
def stats(pos):
    cross = 0
    for i in range(len(edges)):
        for j in range(i+1, len(edges)):
            e1, e2 = edges[i], edges[j]
            if set(e1) & set(e2): continue
            if seg_hit(pos[e1[0]], pos[e1[1]], pos[e2[0]], pos[e2[1]]): cross += 1
    ring = 0; lab = 0
    for e in edges:
        a, b = pos[e[0]], pos[e[1]]
        for k in range(21):
            p = (a[0] + (b[0]-a[0])*k/20, a[1] + (b[1]-a[1])*k/20)
            for n in tiles:
                if n == e[1]: continue
                if math.hypot(p[0]-pos[n][0], p[1]-pos[n][1]) < 21: ring += 1
                dx, dy, w, h = off[n]; lx, ly = pos[n][0]+dx, pos[n][1]+dy
                if lx <= p[0] <= lx+w and ly <= p[1] <= ly+h: lab += 1
    return cross, ring, lab
random.seed(3)
t0 = time.time()
free = cells[:]; assign = {}
for t in tiles: assign[t] = free.pop(random.randrange(len(free)))
dpos = {d: [random.randrange(20, W-20), random.randrange(20, H-20)] for d in dots}
def build():
    pos = {t: (px(assign[t][0]), py(assign[t][1])) for t in tiles}
    for d in dots: pos[d] = tuple(dpos[d])
    return pos
def cost():
    c, r, l = stats(build())
    return 20*c + r + l
cur = cost(); T = 400.0
best = (cur, dict(assign), {d: v[:] for d, v in dpos.items()})
while time.time() - t0 < 78:
    if random.random() < 0.45:
        t = random.choice(tiles); used = set(assign.values()); empty = [c for c in cells if c not in used]
        if not empty: continue
        old = assign[t]; assign[t] = random.choice(empty); nv = cost()
        if nv <= cur or random.random() < math.exp((cur-nv)/T): cur = nv
        else: assign[t] = old
    else:
        d = random.choice(dots); old = dpos[d][:]
        dpos[d][0] = max(6, min(W-6, dpos[d][0] + random.choice([-24,-12,-6,6,12,24])))
        dpos[d][1] = max(6, min(H-6, dpos[d][1] + random.choice([-24,-12,-6,6,12,24])))
        nv = cost()
        if nv <= cur or random.random() < math.exp((cur-nv)/T): cur = nv
        else: dpos[d] = old
    if cur < best[0]: best = (cur, dict(assign), {d: v[:] for d, v in dpos.items()})
    T = max(1.0, T*0.999)
cur, assign, dpos = best
pos = {t: (px(assign[t][0]), py(assign[t][1])) for t in tiles}
pos.update({d: tuple(v) for d, v in dpos.items()})
c, r, l = stats(pos)
print(json.dumps({'seconds': round(time.time()-t0,1), 'straight_crossings': c, 'ring_points': r, 'label_points': l, 'cost': round(cur,1)}))
json.dump({'tiles': {t: list(pos[t]) for t in tiles}, 'dots': {d: list(pos[d]) for d in dots}}, open('/tmp/tsm-free.json','w'))
