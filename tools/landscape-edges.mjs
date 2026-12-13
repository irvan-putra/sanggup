// Route the shared-step wires so they keep clear of the tiles and their labels.
//
// The landscape fixes where each tile sits. This script does not move a tile:
// it takes the positions from landscape.js, hands every tile's icon and its
// label to Graphviz as an obstacle, and lets neato route the edges between
// them. Graphviz 2.43 writes coordinates into SVG in the wrong order, so the
// only output trusted here is -Tplain.
//
//     node tools/landscape-edges.mjs
//
// Two inputs cannot be computed here: `neato` has to be installed, and the
// label boxes have to be measured in a browser (fonts decide their width).
// tests/browser.cjs checks the stored boxes against the live DOM, and
// tests/landscape.cjs hashes them so a stale artifact fails without Graphviz.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
export const ARTIFACT = path.join(root, 'landscape-edges.js');
export const RING = 21; // tile icon circle, px

// Hand-placed dots, from the map editor (?edit). One line per shared step, in
// the same shape the editor exports. Empty means the generator places them:
// centroid of the members, nudged clear of tiles, labels, other dots and other
// steps' wires. Filled means every dot is exactly where it was put, and a dot
// that lands on a wire is reported rather than quietly moved. This table is
// Irvan's, pasted in unchanged.
export const DOTS = {
  'conflict-modes': [125, 645],
  'sop': [315, 380],
  'raci': [235, 370],
  'continuity': [250, 185],
  'sponsor': [275, 525],
  'first-contact': [175, 635],
  'water-rescue': [295, 105],
  'review-revise': [260, 1060],
  'retrospective': [50, 170],
  'star': [210, 645],
  'urgency': [50, 790],
  'ai-claims': [230, 770],
  'ai-model': [160, 450],
  'spacing': [50, 910],
  'budget-cashflow': [165, 295],
  'threats': [160, 35],
  'rehearse-pushback': [325, 885],
  'fix-or-call': [75, 635],
  'evacuation-drive': [165, 105],
  'energy-log': [105, 885],
  'unit-price': [175, 360],
  'measure-to-fit': [150, 530],
};
export const CLEAR = 3; // daylight a wire keeps from a label or a ring
const TILE_BOX = 50; // what the router treats a tile as
const JOINT = 0.01; // the dot node is a point: wires start at the dot's centre

export function readLandscape() {
  const src = fs.readFileSync(path.join(root, 'landscape.js'), 'utf8');
  const window = {};
  new Function('window', src)(window);
  return window.SANGGUP_LANDSCAPE;
}

// The label is the skill's short name over its count at zero progress; that is
// what the map draws before anything is ticked, and the widest case is a count
// with the same number of digits.
export function labelTexts() {
  const src = fs.readFileSync(path.join(root, 'data.js'), 'utf8');
  const window = {};
  new Function('window', src)(window);
  const texts = {};
  for (const t of window.SANGGUP_TRACKS) {
    if (t.parent) continue;
    texts[t.short] = t.short + ' 0/' + t.stages.length;
  }
  return texts;
}

export function inputHash(labels) {
  const L = readLandscape();
  const texts = labelTexts();
  const skills = {};
  for (const [name, s] of Object.entries(L.skills)) skills[name] = { at: s.at, label: texts[name] };
  const joints = {};
  for (const [id, j] of Object.entries(L.joints)) joints[id] = { members: j.members, at: j.at };
  const payload = JSON.stringify({ skills, joints, labels });
  return crypto.createHash('sha256').update(payload).digest('hex');
}

// ---- geometry helpers, shared with the tests -------------------------------

export function samplePath(d, steps = 30) {
  const nums = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const pts = [[nums[0], nums[1]]];
  let cur = pts[0];
  for (let i = 2; i + 5 < nums.length; i += 6) {
    const c1 = [nums[i], nums[i + 1]];
    const c2 = [nums[i + 2], nums[i + 3]];
    const end = [nums[i + 4], nums[i + 5]];
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const u = 1 - t;
      pts.push([
        u * u * u * cur[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * end[0],
        u * u * u * cur[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * end[1],
      ]);
    }
    cur = end;
  }
  return pts;
}

export function inLabel(x, y, box, pad = 0) {
  return x >= box.x - pad && x <= box.x + box.w + pad && y >= box.y - pad && y <= box.y + box.h + pad;
}

function crossBox(p, q, box, pad) {
  const x0 = box.x - pad;
  const x1 = box.x + box.w + pad;
  const y0 = box.y - pad;
  const y1 = box.y + box.h + pad;
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  let t0 = 0;
  let t1 = 1;
  for (const [pp, qq] of [[-dx, p[0] - x0], [dx, x1 - p[0]], [-dy, p[1] - y0], [dy, y1 - p[1]]]) {
    if (pp === 0) {
      if (qq < 0) return false;
    } else {
      const r = qq / pp;
      if (pp < 0) t0 = Math.max(t0, r);
      else t1 = Math.min(t1, r);
      if (t0 > t1) return false;
    }
  }
  return true;
}

// A joint dot sits at the middle of the skills that share the step, moved out
// until its own spokes clear every other tile's icon and label. Without this a
// dot can land under a label and its wire has to be drawn through the word.
function placeDots(L, labels) {
  const names = Object.keys(L.skills);
  const ring = (name) => ({ x: L.skills[name].at[0] - RING, y: L.skills[name].at[1] - RING, w: 2 * RING, h: 2 * RING });
  const blocked = (x, y) => {
    for (const n of names) {
      const at = L.skills[n].at;
      if (Math.hypot(x - at[0], y - at[1]) < RING + 9) return at;
      if (inLabel(x, y, labels[n], 3)) return [labels[n].x + labels[n].w / 2, labels[n].y + labels[n].h / 2];
    }
    return null;
  };
  const cost = (cx, cy, members) => {
    let n = 0;
    for (const m of members) {
      const t = L.skills[m].at;
      for (const other of names) {
        if (other === m) continue;
        const at = L.skills[other].at;
        if (Math.hypot(cx - at[0], cy - at[1]) < RING + 6) n += 2;
        if (crossBox([cx, cy], t, labels[other], 2)) n += 3;
        if (crossBox([cx, cy], t, ring(other), 2)) n += 2;
      }
    }
    return n;
  };
  const dots = {};
  const placed = [];
  for (const [id, j] of Object.entries(L.joints)) {
    const members = j.members.filter((m) => L.skills[m]);
    const mx = members.reduce((a, m) => a + L.skills[m].at[0], 0) / members.length;
    const my = members.reduce((a, m) => a + L.skills[m].at[1], 0) / members.length;
    let best = null;
    for (const r of [0, 12, 20, 30, 42]) {
      for (let k = 0; k < (r ? 12 : 1); k++) {
        const a = (2 * Math.PI * k) / (r ? 12 : 1);
        const x = mx + r * Math.cos(a);
        const y = my + r * Math.sin(a);
        if (blocked(x, y)) continue;
        if (placed.some((p) => Math.hypot(x - p[0], y - p[1]) < 14)) continue;
        const c = cost(x, y, members) + r * 0.02;
        if (!best || c < best[0]) best = [c, x, y];
      }
    }
    const px = best ? best[1] : mx;
    const py = best ? best[2] : my;
    dots[id] = [Math.round(px * 100) / 100, Math.round(py * 100) / 100];
  }
  settleDots(dots, L, labels);
  return dots;
}

// The chosen spots can still fight: a dot pushed off a tile lands on another
// dot, or on a wire that belongs to a different step. Settle the whole set
// together until nothing moves.
export function settleDots(dots, L, labels) {
  const ids = Object.keys(dots);
  for (let pass = 0; pass < 200; pass++) {
    let moved = false;
    for (const id of ids) {
      let [x, y] = dots[id];
      const push = (tx, ty, want) => {
        const d = Math.hypot(x - tx, y - ty);
        if (d >= want) return false;
        // two dots can land on the same point; pick a fixed direction rather
        // than divide by zero and leave them stacked
        const a = d < 0.01 ? (id.length * 1.7) % (2 * Math.PI) : 0;
        const ux = d < 0.01 ? Math.cos(a) : (x - tx) / d;
        const uy = d < 0.01 ? Math.sin(a) : (y - ty) / d;
        x = tx + ux * want;
        y = ty + uy * want;
        return true;
      };
      for (const name of Object.keys(L.skills)) {
        const at = L.skills[name].at;
        if (push(at[0], at[1], RING + 9)) moved = true;
        const b = labels[name];
        if (inLabel(x, y, b, 3)) {
          x = x < b.x + b.w / 2 ? b.x - 4 : b.x + b.w + 4;
          moved = true;
        }
      }
      for (const other of ids) {
        if (other === id) continue;
        if (push(dots[other][0], dots[other][1], 14)) moved = true;
      }
      dots[id] = [Math.max(10, Math.min(L.box[0] - 10, x)), Math.max(10, Math.min(L.box[1] - 10, y))];
    }
    if (!moved) break;
  }
  for (const id of ids) dots[id] = [Math.round(dots[id][0] * 100) / 100, Math.round(dots[id][1] * 100) / 100];
  return dots;
}

// A dot sitting on another step's wire reads as a bend in that wire, not as a
// step of its own. Push every dot off every wire that is not its own, then let
// the dots settle against tiles, labels and each other again.
export function pushDotsOffWires(dots, L, labels, paths) {
  const WIRE_CLEAR = 12; // px between a dot's centre and a wire that is not its own
  const curves = Object.entries(paths).map(([key, d]) => ({ key, pts: samplePath(d, 16) }));
  const moved = new Set();
  for (const id of Object.keys(dots)) {
    let [x, y] = dots[id];
    for (let guard = 0; guard < 6; guard++) {
      let worst = null;
      for (const { key, pts } of curves) {
        if (key.split('|')[0] === id) continue; // its own wires leave from here
        for (let i = 0; i < pts.length - 1; i++) {
          const [ax, ay] = pts[i];
          const [bx, by] = pts[i + 1];
          const dx = bx - ax;
          const dy = by - ay;
          const len2 = dx * dx + dy * dy || 1;
          let t = ((x - ax) * dx + (y - ay) * dy) / len2;
          t = Math.max(0, Math.min(1, t));
          const px = ax + dx * t;
          const py = ay + dy * t;
          const d = Math.hypot(x - px, y - py);
          if (d < WIRE_CLEAR && (!worst || d < worst.d)) worst = { d, px, py };
        }
      }
      if (!worst) break;
      const ux = (x - worst.px) / (worst.d || 0.01);
      const uy = (y - worst.py) / (worst.d || 0.01);
      x = worst.px + ux * (WIRE_CLEAR + 1);
      y = worst.py + uy * (WIRE_CLEAR + 1);
      moved.add(id);
    }
    dots[id] = [x, y];
  }
  settleDots(dots, L, labels);
  return moved;
}

function route(L, labels, dots) {
  const [, H] = L.box;
  const lines = ['graph G {', '  graph [splines=true, outputorder=edgesfirst, margin=0, nodesep=0, ranksep=0];',
    '  node [shape=box, fixedsize=true, label="", color=white];'];
  for (const [name, s] of Object.entries(L.skills)) {
    lines.push(`  "t:${name}" [pos="${s.at[0]},${H - s.at[1]}!", pin=true, width=${(TILE_BOX / 72).toFixed(3)}, height=${(TILE_BOX / 72).toFixed(3)}];`);
    const b = labels[name];
    lines.push(`  "l:${name}" [pos="${(b.x + b.w / 2).toFixed(1)},${(H - b.y - b.h / 2).toFixed(1)}!", pin=true, width=${(Math.max(b.w, 6) / 72).toFixed(3)}, height=${(Math.max(b.h, 6) / 72).toFixed(3)}];`);
  }
  for (const [id, at] of Object.entries(dots)) {
    lines.push(`  "j:${id}" [pos="${at[0]},${H - at[1]}!", pin=true, width=${(JOINT / 72).toFixed(4)}, height=${(JOINT / 72).toFixed(4)}];`);
  }
  for (const [id, j] of Object.entries(L.joints)) {
    for (const m of j.members) if (L.skills[m]) lines.push(`  "j:${id}" -- "t:${m}";`);
  }
  lines.push('}');
  const dotFile = path.join(root, '.landscape-edges.dot');
  fs.writeFileSync(dotFile, lines.join('\n'));
  let plain;
  try {
    plain = execFileSync('neato', ['-n2', '-Tplain', dotFile], { encoding: 'utf8' });
  } catch (e) {
    fs.unlinkSync(dotFile);
    throw new Error('neato failed. Install graphviz (the router needs neato on PATH). ' + (e.message || ''));
  }
  fs.unlinkSync(dotFile);

  // plain reports inches from the bottom-left; pin the transform to one node
  const pos = {};
  for (const line of plain.split('\n')) {
    const m = line.match(/^node "([^"]+)" ([-\d.]+) ([-\d.]+)/);
    if (m) pos[m[1]] = [Number(m[2]) * 72, Number(m[3]) * 72];
  }
  const first = Object.keys(L.skills)[0];
  const dx = L.skills[first].at[0] - pos['t:' + first][0];
  const dy = L.skills[first].at[1] - (H - pos['t:' + first][1]);

  const paths = {};
  for (const line of plain.split('\n')) {
    const m = line.match(/^edge "([^"]+)" "([^"]+)" (\d+) (.*)$/);
    if (!m) continue;
    const n = Number(m[3]);
    const nums = m[4].split(/\s+/).slice(0, 2 * n).map(Number);
    const pts = [];
    for (let i = 0; i < nums.length; i += 2) pts.push([nums[i] * 72 + dx, H - nums[i + 1] * 72 + dy]);
    const tile = m[1].startsWith('t:') ? m[1].slice(2) : m[2].slice(2);
    const joint = m[1].startsWith('j:') ? m[1].slice(2) : m[2].slice(2);
    // neato writes the edge from whichever end it likes; wires are drawn from
    // the dot outward, so put the dot first
    if (m[1].startsWith('t:')) pts.reverse();
    let d = `M${pts[0][0].toFixed(2)},${pts[0][1].toFixed(2)}`;
    for (let i = 1; i + 2 < pts.length; i += 3) {
      d += ' C' + pts.slice(i, i + 3).map((p) => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' ');
    }
    paths[joint + '|' + tile] = d;
  }
  return paths;
}

// Graphviz routes around the obstacles it is given, but a wire can still clip a
// ring where it leaves a dot next to a tile. Push those points out, then draw
// the result back as smooth curves.
function clearPaths(paths, labels, dots, L) {
  const tiles = Object.keys(labels);
  const push = (x, y, own) => {
    for (const name of tiles) {
      if (name === own) continue;
      const b = labels[name];
      const [cx, cy] = L.skills[name].at;
      const dd = Math.hypot(x - cx, y - cy);
      if (dd < RING + CLEAR) {
        const ux = (x - cx) / (dd || 1);
        const uy = (y - cy) / (dd || 1);
        return [cx + ux * (RING + CLEAR), cy + uy * (RING + CLEAR)];
      }
      if (inLabel(x, y, b, CLEAR)) {
        const sides = [
          [b.y - CLEAR - y, [x, b.y - CLEAR]],
          [y - (b.y + b.h + CLEAR), [x, b.y + b.h + CLEAR]],
          [b.x - CLEAR - x, [b.x - CLEAR, y]],
          [x - (b.x + b.w + CLEAR), [b.x + b.w + CLEAR, y]],
        ].sort((a, b2) => b2[0] - a[0]);
        return sides[0][1];
      }
    }
    return null;
  };
  const out = {};
  for (const [key, d] of Object.entries(paths)) {
    const own = key.split('|')[1];
    const pts = samplePath(d);
    // start the wire at the dot itself: Graphviz stops at the node's boundary
    const dot = dots[key.split('|')[0]];
    if (dot) pts[0] = [dot[0], dot[1]];
    for (let pass = 0; pass < 120; pass++) {
      let moved = false;
      for (let i = 1; i < pts.length - 1; i++) {
        const p = push(pts[i][0], pts[i][1], own);
        if (p) {
          pts[i] = p;
          moved = true;
        }
      }
      if (!moved) break;
      for (let i = 1; i < pts.length - 1; i++) {
        const a = pts[i - 1];
        const b = pts[i + 1];
        pts[i] = [pts[i][0] * 0.7 + (a[0] + b[0]) * 0.15, pts[i][1] * 0.7 + (a[1] + b[1]) * 0.15];
      }
    }
    // Graphviz stops on the tile's box, which is up to 35px from its centre.
    // Pull the tail onto the icon's edge so the wire meets the ring the way the
    // straight version did, instead of stopping in mid-air.
    const at = L.skills[own].at;
    const last = pts[pts.length - 1];
    const gap = Math.hypot(last[0] - at[0], last[1] - at[1]);
    if (gap > RING) {
      const ux = (last[0] - at[0]) / gap;
      const uy = (last[1] - at[1]) / gap;
      pts[pts.length - 1] = [at[0] + ux * RING, at[1] + uy * RING];
    }
    let s = `M${pts[0][0].toFixed(2)},${pts[0][1].toFixed(2)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      s += `C${c1[0].toFixed(2)},${c1[1].toFixed(2)} ${c2[0].toFixed(2)},${c2[1].toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`;
    }
    out[key] = s;
  }
  return out;
}

export function readArtifact() {
  const src = fs.readFileSync(ARTIFACT, 'utf8');
  return JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
}

// A hand-placed dot is allowed to sit anywhere; this only says where the
// arrangement costs clarity, so the page can render his position and the build
// can report the count instead of silently correcting it.
export function dotViolations(dots, paths, L, labels) {
  const out = [];
  const curves = Object.entries(paths).map(([key, d]) => ({ id: key.split('|')[0], pts: samplePath(d, 16) }));
  for (const [id, p] of Object.entries(dots)) {
    for (const name of Object.keys(L.skills)) {
      const at = L.skills[name].at;
      if (Math.hypot(p[0] - at[0], p[1] - at[1]) < RING + 6) out.push(id + ' on tile ' + name);
      const b = labels[name];
      if (inLabel(p[0], p[1], b, 2)) out.push(id + ' on label ' + name);
    }
    let worst = Infinity;
    let owner = null;
    for (const { id: other, pts } of curves) {
      if (other === id) continue;
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i];
        const [bx, by] = pts[i + 1];
        const dx = bx - ax;
        const dy = by - ay;
        const len2 = dx * dx + dy * dy || 1;
        let t = ((p[0] - ax) * dx + (p[1] - ay) * dy) / len2;
        t = Math.max(0, Math.min(1, t));
        const d = Math.hypot(p[0] - (ax + dx * t), p[1] - (ay + dy * t));
        if (d < worst) { worst = d; owner = other; }
      }
    }
    if (worst < 12) out.push(id + ' on wire of ' + owner + ' (' + worst.toFixed(1) + 'px)');
  }
  return out;
}

export function build(labels) {
  const L = readLandscape();
  const dots = placeDots(L, labels);
  const handPlaced = Object.keys(DOTS).length > 0;
  if (handPlaced) for (const [id, at] of Object.entries(DOTS)) dots[id] = [at[0], at[1]];
  let paths = clearPaths(route(L, labels, dots), labels, dots, L);
  // Wires and dots constrain each other: move the dots off other steps' wires,
  // route again, and repeat until a pass moves nothing. A hand-placed dot is
  // left alone; moving it would undo the arrangement it came from.
  const moved = new Set();
  if (!handPlaced) {
    for (let pass = 0; pass < 4; pass++) {
      const step = pushDotsOffWires(dots, L, labels, paths);
      if (!step.size) break;
      for (const id of step) moved.add(id);
      paths = clearPaths(route(L, labels, dots), labels, dots, L);
    }
  }
  const violations = handPlaced ? dotViolations(dots, paths, L, labels) : [];
  return {
    generatedFrom: 'landscape.js + label boxes measured in the browser',
    inputHash: inputHash(labels),
    ring: RING,
    wireClear: 12,
    dotsMoved: [...moved].sort(),
    dotsHandPlaced: handPlaced,
    dotViolations: violations,
    labels,
    dots,
    paths,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const prev = fs.existsSync(ARTIFACT) ? readArtifact() : null;
  const labels = prev && prev.labels ? prev.labels : null;
  const L = readLandscape();
  const missing = L ? Object.keys(L.skills).filter((n) => !labels || !labels[n]) : [];
  if (missing.length) {
    console.error('no label boxes for: ' + missing.join(', '));
    console.error('Label boxes are measured in a browser (fonts decide them). Run `node tools/measure-labels.mjs` first.');
    process.exit(1);
  }
  const art = build(labels);
  fs.writeFileSync(ARTIFACT, 'window.SANGGUP_LANDSCAPE_EDGES = ' + JSON.stringify(art, null, 1) + ';\n');
  console.log('wrote landscape-edges.js: ' + Object.keys(art.paths).length + ' wires, ' + Object.keys(art.dots).length + ' dots');
  if (art.dotsHandPlaced && art.dotViolations.length) {
    console.warn('hand-placed dots with a problem: ' + art.dotViolations.length);
    for (const v of art.dotViolations) console.warn('  ' + v);
    console.warn('These are reported, not corrected: the dots stay where they were placed.');
  }
}
