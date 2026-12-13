import { samplePath, inLabel, RING } from './tools/landscape-edges.mjs';
import fs from 'node:fs';
const grab = async (f) => { const t = fs.readFileSync('/tmp/served-' + f, 'utf8'); const w = {}; new Function('window', t)(w); return w; };
const a = await grab('landscape-edges.js');
const L = await grab('landscape.js');
const art = a.SANGGAP_LANDSCAPE_EDGES;
const land = L.SANGGAP_LANDSCAPE;
const skills = land.skills;
const entries = Object.entries(art.paths).map(([k, d]) => { const [dot, tile] = k.split('|'); return { key: k, dot, tile, pts: samplePath(d, 24) }; });
const segHit = (p1, p2, p3, p4) => {
 const d = (o, u, v) => (u[0] - o[0]) * (v[1] - o[1]) - (u[1] - o[1]) * (v[0] - o[0]);
 return d(p1, p2, p3) > 0 !== d(p1, p2, p4) > 0 && d(p3, p4, p1) > 0 !== d(p3, p4, p2) > 0;
};
let crossings = 0; const pairs = [];
for (let i = 0; i < entries.length; i++)
 for (let k = i + 1; k < entries.length; k++) {
  const A = entries[i], B = entries[k];
  if (A.dot === B.dot || A.tile === B.tile) continue;
  let hit = false;
  for (let x = 0; x < A.pts.length - 1 && !hit; x++)
   for (let y = 0; y < B.pts.length - 1 && !hit; y++)
    if (segHit(A.pts[x], A.pts[x + 1], B.pts[y], B.pts[y + 1])) hit = true;
  if (hit) { crossings++; pairs.push(A.key + ' x ' + B.key); }
}
let ringPoints = 0, labelPoints = 0; const ringWires = new Set(), labelWires = new Set();
for (const e of entries) {
 for (const p of e.pts) {
  for (const [name, s] of Object.entries(skills)) {
   if (name === e.tile) continue;
   if (Math.hypot(p[0] - s.at[0], p[1] - s.at[1]) < RING) { ringPoints++; ringWires.add(e.key + ' in ' + name); }
  }
  for (const [name, box] of Object.entries(art.labels)) {
   if (inLabel(p[0], p[1], box, 0)) { labelPoints++; labelWires.add(e.key + ' over ' + name); }
  }
 }
}
console.log(JSON.stringify({
 cooking: skills.Cooking.at,
 wires: entries.length,
 dots: Object.keys(art.dots).length,
 dotsHandPlaced: art.dotsHandPlaced,
 crossings, crossingPairs: pairs,
 ringPoints, labelPoints,
 ringWires: [...ringWires], labelWires: [...labelWires],
 dotViolations: art.dotViolations,
}, null, 1));
