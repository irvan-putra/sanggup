// Build the skill landscape from data.js.
//
// The map's job is to answer "what might interest me next", so position means
// relatedness: skills that share a step are pulled together, skills whose
// descriptions read alike are pulled together weakly, everything else pushes
// apart. Nothing is hand-placed. Run this after any change to data.js and
// commit the result:
//
//     node tools/landscape.mjs
//
// tests/landscape.cjs regenerates the same object and fails when the committed
// file no longer matches, so the map cannot quietly describe an older set of
// skills.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

export const WEIGHTS = { joints: 0.6, text: 0.4, textThreshold: 0.3 };

// Hand-placed positions, for when the springs put a skill somewhere the drawing
// cannot use. Each entry is a decision, so it carries the reason and the number
// that justified it, and build(pins) takes an override for trying one out.
// Empty means every tile sits where the layout put it.
//
// Two of them are his: he reads the map by what belongs together in life, and
// the springs have no term for that. Both were pinned with the neighbours free
// to pack around them, so the rest of the picture still comes from the springs.
//   Cooking next to Home: the data says nothing about this pair at all, no
//   shared step and a description cosine of 0.000, and they were drawn 211px
//   apart. He asked for them together.
//   Surveying next to Branding: they share the AI-claims step, which spans 7
//   paths and is the weakest kind of joint, cosine 0.000, and they were drawn
//   265px apart. He asked for them together.
// Every tile's position is placed by hand. The springs still compute a layout,
// and its output is what these started from, but the picture is now a drawing
// someone arranged. This table is Irvan's own arrangement, taken from the
// editor's FIXED export and pasted in unchanged, coordinates and all: three
// relations he asked for early (Cooking by Home, Surveying by Branding,
// Swimming left and below Safety) and then the whole picture by hand.
// A new skill has no spring position to fall back on: add it here, in a cell
// that keeps the 96x74 tiles clear of each other, and the layout is whole again.
export const FIXED = {
  'Cooking': [165, 855],
  'Home': [95, 580],
  'Decisions': [50, 720],
  'Focus': [50, 850],
  'Projects': [250, 265],
  'Safety': [210, 100],
  'Security': [340, 35],
  'Network': [230, 470],
  'Money': [95, 295],
  'Writing': [225, 945],
  'Swimming': [340, 160],
  'Driving': [105, 120],
  'Languages': [50, 1065],
  'Music': [185, 1065],
  'Math': [90, 395],
  'Chess': [50, 35],
  'Branding': [235, 595],
  'Self care': [105, 975],
  'Speaking': [290, 820],
  'Surveying': [340, 720],
  'Teaching': [340, 565],
  'Negotiation': [340, 945],
  'Coding': [340, 1065],
  'Career': [185, 725],
  'Hardware': [90, 480],
};
export const BOX = [390, 1100];
export const NODE = [96, 74];

const STOP = new Set(
  `a an the and or of to in on for with at by from as is are was were be been
  being it its this that these those you your yours we our us they them their he
  she his her i me my not no so if then than there here what which who whom when
  where why how all any both each few more most other some such only own same too
  very can will just should now do does did doing done have has had having but
  about into over under again further once during before after above below up
  down out off between through against because while until upon within without
  one two three`.split(/\s+/)
);

function tokens(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
}

function readData() {
  const src = fs.readFileSync(path.join(root, 'data.js'), 'utf8');
  const window = {};
  new Function('window', src)(window);
  const tracks = window.SANGGUP_TRACKS.filter((t) => !t.parent);
  const groups = window.SANGGUP_SHARED_STEPS;
  return { tracks, groups };
}

// A pair in the same joint is pulled together, stronger for a smaller joint:
// a two-skill step is the strongest evidence there is.
function jointSignal(names, groups, tracks) {
  const index = new Map(names.map((n, i) => [n, i]));
  const shortOf = new Map();
  for (const t of tracks) for (const s of t.stages) shortOf.set(s.id, t.short);
  const A = names.map(() => new Array(names.length).fill(0));
  const members = {};
  for (const g of groups) {
    const list = [...new Set(g.stages.map((id) => shortOf.get(id)).filter((n) => index.has(n)))];
    if (list.length < 2) continue;
    members[g.id] = list;
    const w = 1 / (list.length - 1);
    for (let i = 0; i < list.length; i++) {
      for (let k = i + 1; k < list.length; k++) {
        const a = index.get(list[i]);
        const b = index.get(list[k]);
        A[a][b] += w;
        A[b][a] += w;
      }
    }
  }
  let max = 0;
  for (const row of A) for (const v of row) max = Math.max(max, v);
  for (const row of A) for (let i = 0; i < row.length; i++) row[i] = max ? row[i] / max : 0;
  return { A, members };
}

// Centred tf-idf cosine: subtract the mean document so the vocabulary every
// path shares stops making every pair look alike.
export function textSignal(tracks) {
  const docs = tracks.map((t) =>
    tokens((t.tagline + ' ').repeat(2) + ' ' + t.stages.map((s) => s.title + ' ' + (s.practice || '')).join(' '))
  );
  const vocab = [...new Set(docs.flat())];
  const col = new Map(vocab.map((w, i) => [w, i]));
  const X = docs.map(() => new Array(vocab.length).fill(0));
  docs.forEach((doc, r) => doc.forEach((w) => (X[r][col.get(w)] += 1)));
  for (const row of X) for (let i = 0; i < row.length; i++) if (row[i] > 0) row[i] = 1 + Math.log(row[i]);
  const df = new Array(vocab.length).fill(0);
  for (const row of X) for (let i = 0; i < row.length; i++) if (row[i] > 0) df[i] += 1;
  for (const row of X) for (let i = 0; i < row.length; i++) if (row[i] > 0) row[i] *= Math.log((1 + docs.length) / (1 + df[i])) + 1;
  for (const row of X) {
    let sq = 0;
    for (const v of row) sq += v * v;
    const len = Math.sqrt(sq) || 1;
    for (let i = 0; i < row.length; i++) row[i] /= len;
  }
  const mean = new Array(vocab.length).fill(0);
  for (const row of X) for (let i = 0; i < row.length; i++) mean[i] += row[i] / X.length;
  const C = X.map((row) => row.map((v, i) => v - mean[i]));
  for (const row of C) {
    let sq = 0;
    for (const v of row) sq += v * v;
    const len = Math.sqrt(sq) || 1;
    for (let i = 0; i < row.length; i++) row[i] /= len;
  }
  const n = C.length;
  const B = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++)
    for (let k = 0; k < n; k++) {
      let s = 0;
      for (let j = 0; j < C[i].length; j++) s += C[i][j] * C[k][j];
      B[i][k] = i === k ? 0 : Math.max(0, s);
    }
  let max = 0;
  for (const row of B) for (const v of row) max = Math.max(max, v);
  for (const row of B) for (let i = 0; i < row.length; i++) row[i] = max ? row[i] / max : 0;
  return B;
}

function layout(names, A, B) {
  const n = names.length;
  const tied = [];
  const above = [];
  const textOnly = [];
  for (let i = 0; i < n; i++)
    for (let k = i + 1; k < n; k++) {
      if (A[i][k] > 0) tied.push([i, k, A[i][k]]);
      if (B[i][k] >= WEIGHTS.textThreshold) above.push([i, k]);
      if (B[i][k] >= WEIGHTS.textThreshold && A[i][k] === 0) textOnly.push([i, k]);
    }
  const springs = tied.map(([i, k, w]) => [i, k, 62 + 14 * (1 - w)]);
  for (const [i, k] of textOnly) springs.push([i, k, 285]);

  // deterministic start: a circle ordered by the joint graph
  const adj = names.map(() => new Set());
  for (const [i, k] of tied) {
    adj[i].add(k);
    adj[k].add(i);
  }
  const seen = new Set();
  const comps = [];
  for (let s = 0; s < n; s++) {
    if (seen.has(s)) continue;
    const stack = [s];
    const comp = [];
    while (stack.length) {
      const u = stack.pop();
      if (seen.has(u)) continue;
      seen.add(u);
      comp.push(u);
      for (const v of [...adj[u]].sort((a, b) => b - a)) stack.push(v);
    }
    comps.push(comp);
  }
  comps.sort((a, b) => b.length - a.length);
  const flat = comps.flat();
  let P = flat.map((_, r) => [Math.cos((2 * Math.PI * r) / n) * 300, Math.sin((2 * Math.PI * r) / n) * 300]);
  const P2 = new Array(n);
  flat.forEach((idx, r) => (P2[idx] = P[r]));
  P = P2;

  for (let step = 0; step < 2600; step++) {
    const F = P.map(() => [0, 0]);
    for (let i = 0; i < n; i++)
      for (let k = i + 1; k < n; k++) {
        const dx = P[i][0] - P[k][0];
        const dy = P[i][1] - P[k][1];
        const d = Math.hypot(dx, dy) || 1e-6;
        const rep = (300 * 300) / (d * d);
        F[i][0] += (dx / d) * rep;
        F[i][1] += (dy / d) * rep;
        F[k][0] -= (dx / d) * rep;
        F[k][1] -= (dy / d) * rep;
      }
    for (const [i, k, len] of springs) {
      const dx = P[k][0] - P[i][0];
      const dy = P[k][1] - P[i][1];
      const d = Math.hypot(dx, dy) || 1e-6;
      const pull = (d - len) * 0.11;
      F[i][0] += (dx / d) * pull;
      F[i][1] += (dy / d) * pull;
      F[k][0] -= (dx / d) * pull;
      F[k][1] -= (dy / d) * pull;
    }
    for (let i = 0; i < n; i++) {
      F[i][0] -= P[i][0] * 0.0025;
      F[i][1] -= P[i][1] * 0.0025;
      P[i][0] += F[i][0] * 0.5;
      P[i][1] += F[i][1] * 0.5;
    }
    const cx = P.reduce((a, p) => a + p[0], 0) / n;
    const cy = P.reduce((a, p) => a + p[1], 0) / n;
    for (const p of P) {
      p[0] -= cx;
      p[1] -= cy;
    }
  }
  return { P, tied, above, textOnly };
}

// Scale to the phone width, then walk outward from each ideal spot until the
// node fits without touching another one. Deterministic, no overlap.
function place(P, names, pins = {}) {
  const [W, H] = BOX;
  const [nw, nh] = NODE;
  const pad = 4;
  const minX = Math.min(...P.map((p) => p[0]));
  const minY = Math.min(...P.map((p) => p[1]));
  const scale = Math.min((W - 2 * pad - nw) / (Math.max(...P.map((p) => p[0])) - minX), (H - 2 * pad - nh) / (Math.max(...P.map((p) => p[1])) - minY));
  const Q = P.map((p) => [(p[0] - minX) * scale + pad + nw / 2, (p[1] - minY) * scale + pad + nh / 2]);
  const cx = Q.reduce((a, p) => a + p[0], 0) / Q.length;
  const cy = Q.reduce((a, p) => a + p[1], 0) / Q.length;
  const order = Q.map((p, i) => [Math.hypot(p[0] - cx, p[1] - cy), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const placed = [];
  const hits = (x, y) =>
    placed.some((j) => {
      const b = Q[j];
      return Math.abs(x - b[0]) < nw + 10 && Math.abs(y - b[1]) < nh + 10;
    });
  const clamp = (x, y) => [
    Math.min(W - nw / 2 - pad, Math.max(nw / 2 + pad, x)),
    Math.min(H - nh / 2 - pad, Math.max(nh / 2 + pad, y)),
  ];
  // Pins are hard: they go down first, at the exact spot asked for, and every
  // other tile packs around them. The springs still decide the rest.
  const pinned = new Set();
  for (const [name, at] of Object.entries(pins)) {
    const i = names.indexOf(name);
    if (i === -1) continue;
    Q[i] = clamp(at[0], at[1]);
    placed.push(i);
    pinned.add(i);
  }
  for (const i of order) {
    if (pinned.has(i)) continue;
    const [tx, ty] = clamp(Q[i][0], Q[i][1]);
    let spot = null;
    let best = null;
    let bestCost = Infinity;
    for (let ring = 0; ring < 200 && !spot; ring++) {
      for (let a = 0; a < 24; a++) {
        const ang = (2 * Math.PI * a) / 24;
        const [x, y] = clamp(tx + (ring === 0 ? 0 : Math.cos(ang) * ring * 5), ty + (ring === 0 ? 0 : Math.sin(ang) * ring * 5));
        let cost = 0;
        for (const j of placed) {
          const ox = nw + 10 - Math.abs(x - Q[j][0]);
          const oy = nh + 10 - Math.abs(y - Q[j][1]);
          if (ox > 0 && oy > 0) cost += ox * oy;
        }
        if (cost === 0) {
          spot = [x, y];
          break;
        }
        if (cost < bestCost) {
          bestCost = cost;
          best = [x, y];
        }
      }
    }
    Q[i] = spot || best || [tx, ty];
    placed.push(i);
  }
  return Q;
}

export const PINS = {};
export function build(pins = PINS) {
  const { tracks, groups } = readData();
  const names = tracks.map((t) => t.short);
  const { A, members } = jointSignal(names, groups, tracks);
  const B = textSignal(tracks);
  const { P, tied, above } = layout(names, A, B);
  const Q = place(P, names, pins);
  // the drawing is hand-placed: FIXED wins, and a skill without a spot is an
  // error rather than a quiet spring guess
  const missing = names.filter((n) => !FIXED[n]);
  if (missing.length) throw new Error('landscape: no hand-placed spot for ' + missing.join(', ') + '; add it to FIXED');
  names.forEach((n, i) => (Q[i] = [FIXED[n][0], FIXED[n][1]]));
  for (const name of Object.keys(pins)) {
    if (names.indexOf(name) === -1) throw new Error('landscape: pinned skill ' + name + ' does not exist');
  }
  const n = names.length;
  for (let i = 0; i < n; i++)
    for (let k = i + 1; k < n; k++) {
      const dx = Math.abs(Q[i][0] - Q[k][0]);
      const dy = Math.abs(Q[i][1] - Q[k][1]);
      if (dx < NODE[0] + 8 && dy < NODE[1] + 8)
        throw new Error('landscape: ' + names[i] + ' and ' + names[k] + ' are too close to draw');
    }

  const dist = (i, k) => Math.hypot(Q[i][0] - Q[k][0], Q[i][1] - Q[k][1]);
  const drawnTied = tied.map(([i, k]) => dist(i, k));
  const drawnUntied = [];
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (A[i][k] === 0) drawnUntied.push(dist(i, k));
  const mean = (xs) => Math.round(xs.reduce((a, b) => a + b, 0) / xs.length);

  const skills = {};
  names.forEach((name, i) => {
    const near = names
      .map((other, k) => ({ name: other, d: k === i ? Infinity : dist(i, k), shares: A[i][k] > 0 }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .map((e) => ({ name: e.name, shares: e.shares }));
    skills[name] = {
      at: [Math.round(Q[i][0]), Math.round(Q[i][1])],
      nearest: near,
    };
  });

  // A joint's diamond wants to sit between its members, but it must not land on
  // a tile: search outward from the centroid for the nearest free spot.
  const JOINT = 30;
  const taken = names.map((n) => skills[n].at);
  const joints = {};
  for (const [id, list] of Object.entries(members)) {
    const pts = list.map((m) => skills[m].at);
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
    const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const clash = (x, y) =>
      taken.some((q) => Math.abs(x - q[0]) < (NODE[0] + JOINT) / 2 && Math.abs(y - q[1]) < (NODE[1] + JOINT) / 2);
    let spot = null;
    for (let ring = 0; ring < 220 && !spot; ring++) {
      for (let a = 0; a < 24; a++) {
        const ang = (2 * Math.PI * a) / 24;
        const x = cx + (ring === 0 ? 0 : Math.cos(ang) * ring * 4);
        const y = cy + (ring === 0 ? 0 : Math.sin(ang) * ring * 4);
        if (x < JOINT || x > BOX[0] - JOINT || y < JOINT || y > BOX[1] - JOINT) continue;
        if (clash(x, y)) continue;
        spot = [Math.round(x), Math.round(y)];
        break;
      }
    }
    const at = spot || [Math.round(cx), Math.round(cy)];
    taken.push(at);
    joints[id] = { members: list, at };
  }

  return {
    generatedFrom: 'data.js',
    box: BOX,
    node: NODE,
    weights: WEIGHTS,
    stats: {
      skills: n,
      pairs: (n * (n - 1)) / 2,
      tiedPairs: tied.length,
      aboveThreshold: above.length,
      meanTiedPx: mean(drawnTied),
      meanUntiedPx: mean(drawnUntied),
    },
    skills,
    joints,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = path.join(root, 'landscape.js');
  fs.writeFileSync(out, 'window.SANGGUP_LANDSCAPE = ' + JSON.stringify(build(), null, 1) + ';\n');
  const stats = build().stats;
  console.log('wrote', path.relative(root, out));
  console.log(
    `skills ${stats.skills}, pairs sharing a step ${stats.tiedPairs} of ${stats.pairs}, ` +
      `above the description threshold ${stats.aboveThreshold}, drawn apart ${stats.meanTiedPx}px against ${stats.meanUntiedPx}px`
  );
}
