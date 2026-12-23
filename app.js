// sanggup prototype. Everything lives in localStorage; there is no server.
// In this prototype the learner and instructor share one device. A real
// version would sync sign-off requests between the learner's and the
// instructor's devices.

const STORE_KEY = "sanggup-demo-v1";

// Shared steps (data.js): a stage can be the same act as stages in other paths.
// Done is a group question, so one tick counts in every path that teaches the
// step, and the step unlocks the next stage in each of them. Issue #8.
const SHARED_STEPS = window.SANGGUP_SHARED_STEPS || [];
const sharedGroupOf = {};
SHARED_STEPS.forEach((g) => g.stages.forEach((id) => { sharedGroupOf[id] = g; }));
function isDone(stageId) {
  const group = sharedGroupOf[stageId];
  if (!group) return !!state.done[stageId];
  return group.stages.some((id) => state.done[id]);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.done && typeof parsed.done === "object" &&
          Array.isArray(parsed.archive) && Array.isArray(parsed.requests)) {
        parsed.plans = Array.isArray(parsed.plans) ? parsed.plans : [];
        return parsed;
      }
    }
  } catch (e) { /* corrupted state falls through to fresh */ }
  return { done: {}, archive: [], requests: [], plans: [] };
}

function saveState(state) {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no easily-confused chars

function makeCode() {
  const buf = new Uint8Array(6);
  crypto.getRandomValues(buf);
  return Array.from(buf, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
}

// Cross-device sign-off: the request travels inside the share link as readable
// text, and the reviewer's decision comes back as a short code derived from a
// hash of the request code and the verdict. This is a conversation structure,
// not security: anyone can recompute a response code, so it is not proof of
// who reviewed. The honesty notes in the app say the same.

function base64urlEncode(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Share links must work when the app runs offline in the Android WebView
// (file:// assets), so they always point at the public web base; the
// reviewer or group member opens them in a browser.
const SHARE_BASE = "https://vanipy.com/sanggup/";

function signoffLink(req) {
  const payload = base64urlEncode(JSON.stringify({
    v: 1,
    code: req.code,
    track: req.trackTitle,
    stage: req.stageTitle,
    task: req.task,
    requestedAt: req.requestedAt,
  }));
  return SHARE_BASE + "signoff/#" + payload;
}

// Study group plans: the plan travels inside the share link as readable
// text (same idea as sign-off links). There is no member list, no group
// server and no comparing: each member imports the plan onto their own
// device, tracks their own progress locally, and reports for themselves
// with the check-in export.

function planLink(plan, track) {
  const payload = base64urlEncode(JSON.stringify({
    v: 1,
    id: plan.id,
    name: plan.name,
    path: track.title,
    pathId: track.id,
    stages: plan.stageIds.map((id) => {
      const s = track.stages.find((x) => x.id === id);
      return { id, title: s ? s.title : id };
    }),
    perWeek: plan.perWeek,
    start: plan.start,
  }));
  return SHARE_BASE + "plan/#" + payload;
}

function planWeekIndex(plan) {
  const start = new Date(plan.start + "T00:00:00").getTime();
  return Math.max(0, Math.floor((Date.now() - start) / (7 * 24 * 3600 * 1000)));
}

function planWeekStages(plan, track, w) {
  return plan.stageIds
    .slice(w * plan.perWeek, (w + 1) * plan.perWeek)
    .map((id) => track.stages.find((s) => s.id === id))
    .filter(Boolean);
}

function checkInText(plan, track) {
  const w = planWeekIndex(plan);
  const total = Math.ceil(plan.stageIds.length / plan.perWeek);
  const finished = (s) => stageState(track, s) === "done";
  const titles = (arr) => arr.map((s) => s.title).join("; ");
  const lines = ["Week " + (w + 1) + " of " + total + " - " + plan.name];
  if (w >= total) {
    lines.push("Plan finished: all " + plan.stageIds.length + " stages covered.");
  } else {
    const target = planWeekStages(plan, track, w);
    const doneT = target.filter(finished);
    const left = target.filter((s) => !finished(s));
    lines.push("Target this week: " + titles(target));
    lines.push("Done: " + (doneT.length ? titles(doneT) : "nothing yet"));
    if (left.length) lines.push("Still working: " + titles(left));
    const next = planWeekStages(plan, track, w + 1);
    if (next.length) lines.push("Next week: " + titles(next));
  }
  lines.push("(from my sanggup; everyone reports their own)");
  return lines.join("\n");
}

function importIncomingPlan() {
  let raw = null;
  try { raw = localStorage.getItem("sanggup-incoming-plan"); } catch (e) { return; }
  if (!raw) return;
  localStorage.removeItem("sanggup-incoming-plan");
  try {
    const p = JSON.parse(raw);
    if (p && p.v === 1 && p.id && p.pathId && Array.isArray(p.stages) && p.stages.length) {
      if (!state.plans.some((x) => x.id === p.id)) {
        state.plans.push({
          id: p.id,
          pathId: p.pathId,
          name: String(p.name).slice(0, 120),
          stageIds: p.stages.map((s) => s.id),
          perWeek: Math.max(1, Math.min(10, parseInt(p.perWeek, 10) || 1)),
          start: p.start,
          createdAt: new Date().toISOString(),
          imported: true,
        });
        saveState(state);
      }
    }
  } catch (e) { /* a malformed import is ignored */ }
}

async function responseCode(code, verdict) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`sanggup-signoff-v1|${code}|${verdict}`)
  );
  const bytes = new Uint8Array(digest);
  let out = "";
  for (let i = 0; i < 6; i++) out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  return out;
}

let state = loadState();
importIncomingPlan();
let currentTrack = null;
function escapeText(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

const $ = (id) => document.getElementById(id);
const learnerView = $("learner-view");
const teacherView = $("teacher-view");

// Home is the list of paths. The map is its own view, opened by the Map tab:
// it is a thing to sit with, not a banner above the list, so nothing of it is
// drawn on home.
let mapOpen = false;

function setRole(role) {
  learnerView.hidden = role !== "learner";
  teacherView.hidden = role !== "teacher";
  $("role-learner").classList.toggle("active", role === "learner");
  $("role-teacher").classList.toggle("active", role === "teacher");
  if (role === "teacher") renderTeacher();
  else if (currentTrack) renderPath(currentTrack);
  else renderTracks();
}

// The view lives in the address: #map, #teach, #<skill>, and nothing for home.
// The hash never reloads the page, so ?edit stays in the query and the editor
// keeps its state; ?edit on its own means the map, and boot settles it there.
$("map-btn").addEventListener("click", () => {
  if (location.hash === "#map") {
    mapOpen = true;
    currentTrack = null;
    setRole("learner");
    return;
  }
  location.hash = "map";
});

$("role-learner").addEventListener("click", () => {
  if (location.hash === "#teach") {
    location.hash = "";
    return;
  }
  mapOpen = false;
  setRole("learner");
});
$("role-teacher").addEventListener("click", () => {
  if (location.hash === "" || location.hash === "#map") {
    location.hash = "teach";
    return;
  }
  setRole("teacher");
});

// ---------- learner: skill map ----------

// The map is a landscape, not a wiring diagram. Its job is to answer "what
// might interest me next", so a skill's position means relatedness: two skills
// sit close when they share a step, or when their descriptions read alike, and
// far apart otherwise. None of these coordinates are drawn by hand; they come
// from landscape.js, which tools/landscape.mjs builds out of data.js. When a
// skill is added or renamed, that file is regenerated and a test fails until
// the committed copy matches.
// If the generated artifact is missing, the map hides itself rather than taking
// the whole app down: the skill list below is still usable.
const LANDSCAPE = window.SANGGUP_LANDSCAPE || null;
// The wires are routed once, at build time, so each one can go around the tiles
// and their labels instead of across them: see tools/landscape-edges.mjs. When
// that artifact is missing the map still draws, with straight lines.
const EDGES = window.SANGGUP_LANDSCAPE_EDGES || null;
const LAND_BOX = LANDSCAPE ? LANDSCAPE.box : [390, 1300];

function jointAt(id) {
  if (EDGES && EDGES.dots && EDGES.dots[id]) return EDGES.dots[id];
  const j = LANDSCAPE && LANDSCAPE.joints[id];
  return j ? j.at : null;
}

function trackOfStageId(id) {
  return window.SANGGUP_TRACKS.find((t) => t.stages.some((s) => s.id === id));
}

// Distinct steps versus places to do them: a shared step is one step that sits
// in two or three paths, so the map cannot say "N of 305" any more without
// saying which one it means.
function stepCounts() {
  const seen = new Set();
  const doneSeen = new Set();
  let places = 0;
  for (const track of window.SANGGUP_TRACKS) {
    if (track.parent) continue;
    for (const s of track.stages) {
      places += 1;
      const key = sharedGroupOf[s.id] ? 'g:' + sharedGroupOf[s.id].id : s.id;
      seen.add(key);
      if (isDone(s.id)) doneSeen.add(key);
    }
  }
  return { places: places, steps: seen.size, done: doneSeen.size };
}


function landscapeAt(short) {
  if (!LANDSCAPE) return null;
  const entry = LANDSCAPE.skills[short];
  return entry ? entry.at : null;
}

// Where the learner is: the middle of what they have ticked, or the middle of
// the map when nothing is ticked. Ticking one stage in a path is enough to move
// the marker, because the map is about direction, not about scores.
function landscapePosition() {
  const started = [];
  for (const track of window.SANGGUP_TRACKS) {
    if (track.parent) continue;
    const at = landscapeAt(track.short);
    if (!at) continue;
    if (track.stages.some((s) => isDone(s.id))) started.push(at);
  }
  // nothing logged yet: the marker rests on Self care rather than the middle of
  // the picture, which he asked for ("choose self care if no start yet")
  if (!started.length) return landscapeAt('Self care') || [LAND_BOX[0] / 2, LAND_BOX[1] / 2];
  return [
    started.reduce((a, p) => a + p[0], 0) / started.length,
    started.reduce((a, p) => a + p[1], 0) / started.length,
  ];
}

// The three skills nearest the marker that the learner has not started yet.
function landscapeNext() {
  if (!LANDSCAPE) return [];
  const [mx, my] = landscapePosition();
  return window.SANGGUP_TRACKS
    .filter((t) => !t.parent && landscapeAt(t.short) && !t.stages.some((s) => isDone(s.id)))
    .map((t) => {
      const at = landscapeAt(t.short);
      return { track: t, d: Math.hypot(at[0] - mx, at[1] - my) };
    })
    .sort((a, b) => a.d - b.d)
    .slice(0, 3);
}

function mapTile(track) {
  const total = track.stages.length;
  const done = track.stages.filter((s) => isDone(s.id)).length;
  const next = track.stages.find((s) => !isDone(s.id));
  const pct = total ? Math.round((done / total) * 100) : 0;
  const node = document.createElement('div');
  node.className =
    'map-node' + (done ? ' started' : '') + (total && done === total ? ' complete' : '');
  node.setAttribute(
    'aria-label',
    track.title + ': ' + done + ' of ' + total + ' stages done' +
      (next ? ', next is ' + next.title : ', all stages done')
  );
  node.innerHTML =
    `<span class="map-ring" style="--p:${pct}%"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${track.icon}</svg></span>` +
    `<span class="map-name">${escapeText(track.short || track.title)}</span>` +
    `<span class="map-count">${done}/${total}</span>`;
  return node;
}

function renderLandscape(joints) {
  const net = $('map-net');
  if (!net) return;
  net.innerHTML = '';
  if (!LANDSCAPE) {
    net.hidden = true;
    return;
  }
  net.hidden = false;
  net.style.aspectRatio = LAND_BOX[0] + ' / ' + LAND_BOX[1];
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${LAND_BOX[0]} ${LAND_BOX[1]}`);
  svg.setAttribute('class', 'map-wires');
  svg.setAttribute('aria-hidden', 'true');
  for (const j of joints) {
    const at = jointAt(j.group.id);
    if (!at) continue;
    for (const track of j.tracks) {
      const from = landscapeAt(track.short);
      if (!from) continue;
      const d = EDGES && EDGES.paths && EDGES.paths[j.group.id + '|' + track.short];
      if (d) {
        const wire = document.createElementNS(svgNS, 'path');
        wire.setAttribute('d', d);
        svg.appendChild(wire);
        continue;
      }
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', from[0]);
      line.setAttribute('y1', from[1]);
      line.setAttribute('x2', at[0]);
      line.setAttribute('y2', at[1]);
      svg.appendChild(line);
    }
  }
  net.appendChild(svg);

  // The joint card floats beside its dot instead of sitting under the map: the
  // canvas is the thing being read, so the answer belongs on it. It is
  // positioned absolutely, so it takes no space and nothing reflows, and it is
  // moved to the other side of the dot near any edge rather than being clipped.
  const tip = document.createElement('div');
  tip.className = 'map-joint-tip';
  tip.setAttribute('role', 'group');
  tip.setAttribute('aria-label', 'Step detail');
  net.appendChild(tip);
  jointTipEl = tip;
  jointTipPlace = (btn) => {
    const nr = net.getBoundingClientRect();
    const x = (parseFloat(btn.style.left) / 100) * nr.width;
    const y = (parseFloat(btn.style.top) / 100) * nr.height;
    tip.style.maxHeight = Math.max(80, nr.height - 8) + 'px';
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const gap = 14;
    let left = x + gap;
    if (left + w > nr.width - 4) left = x - gap - w;
    if (left < 4) left = Math.max(4, Math.min(x + gap, nr.width - w - 4));
    let top = y - h / 2;
    top = Math.min(Math.max(top, 4), Math.max(4, nr.height - h - 4));
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  };
  if (!window.__jointCardOutside) {
    window.__jointCardOutside = true;
    document.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('.map-joint') && !e.target.closest('.map-joint-tip')) closeJoint();
    }, true);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeJoint();
    });
  }

  for (const track of window.SANGGUP_TRACKS) {
    if (track.parent) continue;
    const at = landscapeAt(track.short);
    if (!at) continue;
    const node = mapTile(track);
    node.classList.add('map-node-net');
    node.style.left = (at[0] / LAND_BOX[0]) * 100 + '%';
    node.style.top = (at[1] / LAND_BOX[1]) * 100 + '%';
    net.appendChild(node);
  }
  for (const j of joints) {
    const at = jointAt(j.group.id);
    if (!at) continue;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'map-joint';
    btn.dataset.joint = j.group.id;
    btn.style.left = (at[0] / LAND_BOX[0]) * 100 + '%';
    btn.style.top = (at[1] / LAND_BOX[1]) * 100 + '%';
    btn.innerHTML = `<span>${j.number}</span>`;
    btn.dataset.name = j.group.name;
    btn.setAttribute(
      'aria-label',
      j.group.name + ': ' + j.tracks.map((t) => t.title).join(', ') +
        '. Opens the stages that share this step.'
    );
    // A click is the only way in: focus fires before the click that caused it,
    // and toggling on both would open and close the card in one tap.
    btn.addEventListener('click', () => showJoint(j, btn));
    net.appendChild(btn);
  }
  // No marker is drawn any more: landscapePosition() still answers "where is
  // this learner", but the map shows it through the nearest-three list rather
  // than a purple dot on the canvas.
}

// A joint lists the paths that share the step, and each row opens that path.
// The card lives on the map, next to its dot, and closes on a second tap on the
// same dot, a tap anywhere else, Escape, or opening another dot.
let jointTipEl = null;
let jointTipPlace = null;
let jointOpenId = '';

function closeJoint() {
  jointOpenId = '';
  if (jointTipEl) delete jointTipEl.dataset.show;
}

function showJoint(j, btn) {
  if (!jointTipEl || !jointTipPlace) return;
  if (jointOpenId === j.group.id) {
    closeJoint();
    return;
  }
  const rows = j.tracks
    .map((track) => {
      const stage = track.stages.find((s) => j.group.stages.includes(s.id));
      const idx = track.stages.indexOf(stage) + 1;
      return (
        `<button type="button" class="joint-row" data-path="${escapeText(track.id)}">` +
        `<span class="jr-path">${escapeText(track.short || track.title)}</span>` +
        `<span class="jr-stage">${escapeText(stage.title)}</span>` +
        `<span class="jr-at">${idx} of ${track.stages.length}` +
        (isDone(stage.id) ? ' &middot; done' : '') +
        `</span></button>`
      );
    })
    .join('');
  jointTipEl.innerHTML =
    `<p class="joint-title">${j.number}. ${escapeText(j.group.name)}</p>` +
    `<p class="joint-note">One step, ${j.tracks.length} places. Ticking it in any of them ticks it in all.</p>` +
    rows;
  jointTipEl.dataset.show = 'on';
  jointOpenId = j.group.id;
  jointTipPlace(btn);
  jointTipEl.querySelectorAll('button.joint-row').forEach((b) => {
    b.addEventListener('click', () => {
      const track = window.SANGGUP_TRACKS.find((t) => t.id === b.dataset.path);
      if (!track) return;
      closeJoint();
      location.hash = track.id;
      renderPath(track);
      window.scrollTo(0, 0);
    });
  });
}

// One node per path, showing stages done out of that path's stages. A started
// path also names the stage the learner would do next. This is a map of where
// you are, not a scoreboard: nothing is compared across people, and an
// untouched path is drawn quiet rather than empty.
function renderMap() {
  const net = $('map-net');
  if (!net) return;
  const where = $('map-where');
  const summary = $('map-summary');
  const counts = stepCounts();
  if (summary) {
    summary.textContent =
      counts.done + ' of ' + counts.steps + ' steps logged, in ' +
      counts.places + ' places to do them.';
  }
  const joints = SHARED_STEPS.map((group, i) => {
    const tracks = [];
    for (const id of group.stages) {
      const track = trackOfStageId(id);
      if (track && !tracks.includes(track)) tracks.push(track);
    }
    return { number: i + 1, group: group, tracks: tracks, at: LANDSCAPE.joints[group.id] || null };
  }).filter((j) => j.tracks.length > 1);
  renderLandscape(joints);
  const started = [];
  for (const track of window.SANGGUP_TRACKS) {
    if (track.parent) continue;
    const total = track.stages.length;
    const done = track.stages.filter((s) => isDone(s.id)).length;
    if (!done) continue;
    const next = track.stages.find((s) => !isDone(s.id));
    started.push(
      escapeText(track.title) + ': ' + done + ' of ' + total +
        (next ? ', next ' + escapeText(next.title) : ', all stages done')
    );
  }
  if (where) {
    where.textContent = started.length
      ? 'You are here. ' + started.join('. ') + '.'
      : 'Nothing started yet, so the marker sits in the middle of the map. Any tile opens a path, and the ring fills as you log stages.';
  }
  const nextBox = $('map-nearest');
  if (nextBox) {
    const next = landscapeNext();
    nextBox.innerHTML = next.length
      ? '<p class="nearest-title">Nearest to you, not started yet</p>' +
        next
          .map(
            (n) =>
              `<button type="button" class="nearest-row" data-path="${escapeText(n.track.id)}">` +
              `<span class="nr-name">${escapeText(n.track.short || n.track.title)}</span>` +
              `<span class="nr-why">${escapeText(n.track.tagline)}</span></button>`
          )
          .join('')
      : '<p class="nearest-title">Every path is started. Nothing left to point at.</p>';
    nextBox.hidden = false;
    nextBox.querySelectorAll('button.nearest-row').forEach((b) => {
      b.addEventListener('click', () => {
        const track = window.SANGGUP_TRACKS.find((t) => t.id === b.dataset.path);
        if (!track) return;
        location.hash = track.id;
        renderPath(track);
        window.scrollTo(0, 0);
      });
    });
  }
  const stats = $('map-stats');
  if (stats && LANDSCAPE) {
    const s = LANDSCAPE.stats;
    stats.textContent =
      'Of ' + s.pairs + ' pairs of skills, ' + s.tiedPairs +
      ' share a step, so most of the space between tiles means nothing: ' +
      'a pair that shares a step is drawn about ' + s.meanTiedPx +
      'px apart, a pair that shares none about ' + s.meanUntiedPx + 'px.';
  }
}

// ---------- learner: track list ----------

function renderTracks() {
  currentTrack = null;
  const wrap = $("track-list");
  wrap.innerHTML = "";
  $("path-view").hidden = true;
  // the map view replaces the list rather than sitting above it
  wrap.hidden = mapOpen;
  const mapSection = $("skill-map");
  if (mapSection) {
    mapSection.hidden = !mapOpen;
    if (mapOpen) renderMap();
  }
  for (const track of window.SANGGUP_TRACKS) {
    if (track.parent) continue;
    const planned = track.status === "planned";
    const card = document.createElement("button");
    card.className = "track-card" + (planned ? " planned" : "");
    card.title = track.title + ": " + track.tagline;
    card.setAttribute(
      "aria-label",
      track.title + ", " + track.tagline + (planned ? ", planned, not available yet" : ", prototype path")
    );
    card.innerHTML =
      `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${track.icon}</svg>` +
      `<span class="tt">${track.short || track.title}</span>` +
      (planned ? `<em>soon</em>` : "");
    if (!planned) {
      card.addEventListener("click", () => {
        location.hash = track.id;
        if (track.children) renderGroup(track); else renderPath(track);
      });
    } else {
      card.disabled = true;
    }
    wrap.appendChild(card);
  }
}

$("back-to-tracks").addEventListener("click", () => { location.hash = ""; renderTracks(); });


// ---------- learner: parent tile chooser (retired; aliases kept) ----------

function renderGroup(track) {
  currentTrack = null;
  const wrap = $("track-list");
  wrap.innerHTML = "";
  $("path-view").hidden = true;
  const back = document.createElement("button");
  back.className = "link-btn";
  back.style.gridColumn = "1 / -1";
  back.style.justifySelf = "start";
  back.innerHTML = "&larr; all skills";
  back.addEventListener("click", () => { location.hash = ""; renderTracks(); });
  wrap.appendChild(back);
  for (const childId of track.children) {
    const child = window.SANGGUP_TRACKS.find((t) => t.id === childId);
    if (!child) continue;
    const card = document.createElement("button");
    card.className = "track-card";
    card.title = child.title + ": " + child.tagline;
    card.setAttribute("aria-label", child.title + ", " + child.tagline + ", prototype path");
    card.innerHTML =
      `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${child.icon}</svg>` +
      `<span class="tt">${child.short || child.title}</span>`;
    card.addEventListener("click", () => { location.hash = child.id; renderPath(child); });
    wrap.appendChild(card);
  }
}

// ---------- learner: one path ----------

// The sub-skills a path has, in the order they first appear, with stage counts.
function subSkills(track) {
  const list = [];
  for (const s of track.stages) {
    if (!s.sub) continue;
    const found = list.find((x) => x.name === s.sub);
    if (found) found.count += 1;
    else list.push({ name: s.sub, count: 1 });
  }
  return list;
}

function stageState(track, stage) {
  if (isDone(stage.id)) return "done";
  if (stage.kind === "milestone") {
    const req = state.requests.find(
      (r) => r.stageId === stage.id && r.status === "pending"
    );
    if (req) return "awaiting";
  }
  // A stage unlocks when every earlier stage in its own run is done. Stages
  // tagged with the same sub-skill form a run of their own, so a path can hold
  // two independent sequences. A path with no tags is one run, as before.
  const idx = track.stages.indexOf(stage);
  const sub = stage.sub || null;
  const unlocked = track.stages
    .slice(0, idx)
    .filter((s) => (s.sub || null) === sub)
    .every((s) => isDone(s.id));
  return unlocked ? "open" : "locked";
}

function renderPath(track) {
  currentTrack = track;
  $("track-list").innerHTML = "";
  $("path-view").hidden = false;
  mapOpen = false;
  const mapSection = $("skill-map");
  if (mapSection) mapSection.hidden = true;
  $("path-title").textContent = track.title;
  $("path-tagline").textContent = track.tagline;
  const subs = subSkills(track);
  const subsLine = $("path-subs");
  if (subsLine) {
    subsLine.hidden = !subs.length;
    subsLine.textContent = subs.length
      ? subs.length +
        (subs.length === 1 ? " sub-skill: " : " sub-skills: ") +
        subs.map((x) => x.name + " (" + x.count + " stages)").join(", ") +
        (subs.length > 1 ? ". Each runs its own order, so you can do any of them first." : ".")
      : "";
  }
  $("path-note").textContent = track.note || "";
  $("path-note").hidden = !track.note;
  // A path can point at where its exercises are done for real, such as the
  // recipes behind the cooking stages. The lead-in is the path's own words.
  const more = $("path-more");
  if (more) {
    const links = (track.more && track.more.items) || [];
    more.hidden = !links.length;
    more.innerHTML = links.length
      ? `<strong>${escapeText((track.more && track.more.lead) || "")}</strong> ` +
        links
          .map(
            (m) =>
              `<a href="${m.url}" target="_blank" rel="noopener">${escapeText(m.label)}</a>` +
              (m.note ? ` <span class="muted">(${escapeText(m.note)})</span>` : "")
          )
          .join(" \u00b7 ")
      : "";
  }
  const src = $("path-sources");
  src.innerHTML = "";
  for (const s of track.sources || []) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = s.url;
    a.textContent = s.label;
    a.rel = "noopener noreferrer";
    li.appendChild(a);
    src.appendChild(li);
  }
  $("path-sources-wrap").hidden = !(track.sources && track.sources.length);

  // Every stage has its own address, #<skill>/<stage>, so a link can point at
  // the one step it is about instead of the top of the path. The index is that
  // list of addresses on the page; each stage card carries its own as well.
  const idxWrap = $("path-index-wrap");
  const idxList = $("path-index");
  if (idxWrap && idxList) {
    idxWrap.hidden = !track.stages.length;
    const idxTitle = $("path-index-title");
    if (idxTitle) {
      idxTitle.textContent =
        "Stages in this path (" + track.stages.length + ")";
    }
    idxList.innerHTML = "";
    track.stages.forEach((stage) => {
      const li = document.createElement("li");
      li.className = "index-" + stageState(track, stage);
      const a = document.createElement("a");
      a.href = "#" + track.id + "/" + stageSlug(stage);
      a.textContent = stage.title;
      li.appendChild(a);
      idxList.appendChild(li);
    });
  }

  const list = $("stage-list");
  list.innerHTML = "";

  track.stages.forEach((stage, i) => {
    const st = stageState(track, stage);
    const card = document.createElement("article");
    card.className = "stage-card " + st;
    card.id = "stage-" + stage.id;

    const kindLabel = stage.kind === "milestone" ? "practical milestone" : "practice";
    const subLabel = stage.sub
      ? `<span class="sub-tag">${escapeText(stage.sub)}</span>`
      : "";
    let html =
      `<header><span class="stage-num">${i + 1}</span>` +
      `<h3>${stage.title}</h3><span class="kind">${kindLabel}</span>${subLabel}` +
      `<a class="stage-permalink" href="#${track.id}/${stageSlug(stage)}" ` +
      `title="Link to this stage" aria-label="Link to stage ${i + 1}">#</a>` +
      `</header>` +
      `<p>${stage.lesson}</p>`;

    if (stage.kind === "practice") {
      html += `<p class="task"><strong>Do it:</strong> ${stage.practice}</p>`;
    } else {
      html += `<p class="task"><strong>Do it:</strong> ${stage.milestone}</p>`;
    }

    if (Array.isArray(stage.tools) && stage.tools.length) {
      const items = stage.tools
        .map((t) => {
          const name = t.url
            ? `<a href="${t.url}" target="_blank" rel="noopener">${t.label}</a>`
            : t.label;
          return t.note ? `${name} <span class="muted">(${t.note})</span>` : name;
        })
        .join(" · ");
      html +=
        `<p class="tools-line"><strong>Tools to try, optional:</strong> ${items}. ` +
        (stage.toolsNote ||
          `Never required: the exercise above works with pen and paper.`) +
        `</p>`;
    }

    if (st === "open" && stage.kind === "practice") {
      html += `<button class="primary" data-act="finish" data-id="${stage.id}">I did it</button>`;
    } else if (st === "open" && stage.kind === "milestone") {
      html += `<button class="primary" data-act="request" data-id="${stage.id}">Request sign-off</button>`;
    } else if (st === "awaiting") {
      const req = state.requests.find(
        (r) => r.stageId === stage.id && r.status === "pending"
      );
      html +=
        `<div class="code-box">Show this code to your instructor: ` +
        `<strong>${req.code}</strong><br><span class="muted">Same device: open ` +
        `the teaching view here. Another device: use the share link below.</span></div>` +
        `<details class="share-box"><summary>Share with a reviewer on another device</summary>` +
        `<p class="muted">The link carries this request as readable text: anyone ` +
        `who has the link can read it, so send it only to your reviewer. The ` +
        `response code is not proof of who reviewed; it records that a ` +
        `conversation happened.</p>` +
        `<div class="code-row">` +
        `<input id="share-link-${req.code}" readonly aria-label="Share link">` +
        `<button type="button" data-share-copy="${req.code}">Copy link</button>` +
        `</div>` +
        `<div class="qr-wrap" id="share-qr-${req.code}"></div>` +
        `<label for="resp-${req.code}">Response code from your reviewer</label>` +
        `<div class="code-row">` +
        `<input id="resp-${req.code}" inputmode="latin" maxlength="6" placeholder="e.g. Q7KM2P" autocomplete="off">` +
        `<button type="button" class="primary" data-resp-apply="${req.code}">Apply response</button>` +
        `</div>` +
        `<p class="muted" id="resp-msg-${req.code}" role="status"></p>` +
        `</details>`;
    } else if (st === "done") {
      html += `<p class="done-label">done</p>`;
    } else {
      const run = stage.sub ? " earlier " + escapeText(stage.sub) + " " : " ";
      html += `<p class="muted">Finish the${run}steps to unlock this.</p>`;
    }

    card.innerHTML = html;
    list.appendChild(card);
  });

  list.querySelectorAll("button[data-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const stage = track.stages.find((s) => s.id === id);
      if (btn.getAttribute("data-act") === "finish") {
        completeStage(track, stage, "self");
      } else {
        requestSignOff(track, stage);
      }
    });
  });

  list.querySelectorAll("[data-share-copy]").forEach((btn) => {
    const code = btn.getAttribute("data-share-copy");
    const req = state.requests.find(
      (r) => r.code === code && r.status === "pending"
    );
    if (!req) return;
    const link = signoffLink(req);
    const input = $("share-link-" + code);
    if (input) input.value = link;
    const qrWrap = $("share-qr-" + code);
    if (qrWrap && typeof qrcode === "function") {
      try {
        const qr = qrcode(0, "M");
        qr.addData(link);
        qr.make();
        qrWrap.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      } catch (e) { /* QR is a convenience; the link above still works */ }
    }
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(link).then(
        () => { btn.textContent = "Copied"; },
        () => { btn.textContent = "Copy failed; long-press the link field."; }
      );
    });
  });

  list.querySelectorAll("[data-resp-apply]").forEach((btn) => {
    btn.addEventListener("click", () =>
      applyResponse(btn.getAttribute("data-resp-apply"))
    );
  });

  renderArchive();
  renderPlans(track);
}

function renderPlans(track) {
  const list = $("plan-list");
  const maker = $("plan-maker");
  if (!list || !maker) return;
  list.innerHTML = "";
  maker.innerHTML = "";
  const plans = state.plans.filter((p) => p.pathId === track.id);
  plans.forEach((plan) => {
    const card = document.createElement("article");
    card.className = "plan-card";
    const w = planWeekIndex(plan);
    const total = Math.ceil(plan.stageIds.length / plan.perWeek);
    let html =
      `<header><h4>${escapeText(plan.name)}</h4>` +
      `<span class="kind">${plan.perWeek} stage${plan.perWeek === 1 ? "" : "s"}/week</span></header>`;
    if (w >= total) {
      html += `<p class="muted">Plan finished: all ${plan.stageIds.length} stages covered.</p>`;
    } else {
      const target = planWeekStages(plan, track, w);
      const items = target
        .map((s) => `<li>${stageState(track, s) === "done" ? "\u2713" : "\u00b7"} ${escapeText(s.title)}</li>`)
        .join("");
      html += `<p class="muted">Week ${w + 1} of ${total}. This week:</p><ul class="plan-week">${items}</ul>`;
    }
    html +=
      `<div class="code-row"><input id="plan-link-${plan.id}" readonly aria-label="Plan share link">` +
      `<button type="button" data-plan-copy="${plan.id}">Copy link</button></div>` +
      `<div class="qr-wrap" id="plan-qr-${plan.id}"></div>` +
      `<p><button type="button" data-plan-week="${plan.id}">Copy my week</button> ` +
      `<span class="muted">a short text summary of your own progress, to paste into your group's chat</span></p>`;
    card.innerHTML = html;
    list.appendChild(card);
  });

  plans.forEach((plan) => {
    const link = planLink(plan, track);
    const input = $("plan-link-" + plan.id);
    if (input) input.value = link;
    const qrWrap = $("plan-qr-" + plan.id);
    if (qrWrap && typeof qrcode === "function") {
      try {
        const qr = qrcode(0, "M");
        qr.addData(link);
        qr.make();
        qrWrap.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      } catch (e) { /* QR is a convenience; the link above still works */ }
    }
  });

  list.querySelectorAll("[data-plan-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = plans.find((p) => p.id === btn.getAttribute("data-plan-copy"));
      navigator.clipboard.writeText(planLink(plan, track)).then(
        () => { btn.textContent = "Copied"; },
        () => { btn.textContent = "Copy failed; use the link field."; }
      );
    });
  });
  list.querySelectorAll("[data-plan-week]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = plans.find((p) => p.id === btn.getAttribute("data-plan-week"));
      navigator.clipboard.writeText(checkInText(plan, track)).then(
        () => { btn.textContent = "Copied"; },
        () => { btn.textContent = "Copy failed"; }
      );
    });
  });

  const btn = document.createElement("button");
  btn.className = "link-btn";
  btn.id = "plan-make";
  btn.textContent = plans.length ? "Make another study group plan" : "Make a study group plan";
  btn.addEventListener("click", () => showPlanForm(track));
  maker.appendChild(btn);
}

function showPlanForm(track) {
  const maker = $("plan-maker");
  maker.innerHTML = "";
  const form = document.createElement("div");
  form.className = "plan-card";
  const now = new Date();
  const today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  form.innerHTML =
    `<label for="plan-name-input">Plan name</label>` +
    `<input id="plan-name-input" maxlength="120" value="${escapeText(track.title)} study group">` +
    `<label for="plan-perweek">Stages per week</label>` +
    `<input id="plan-perweek" type="number" min="1" max="10" value="1">` +
    `<label for="plan-start">First week starts</label>` +
    `<input id="plan-start" type="date" value="${today}">` +
    `<p class="muted">Covers all ${track.stages.length} stages of this path, in order. ` +
    `The plan travels inside the share link; anyone holding the link can read it.</p>` +
    `<button id="plan-create">Create plan</button>`;
  maker.appendChild(form);
  $("plan-create").addEventListener("click", () => {
    const name = $("plan-name-input").value.trim() || `${track.title} study group`;
    const perWeek = Math.max(1, Math.min(10, parseInt($("plan-perweek").value, 10) || 1));
    const start = $("plan-start").value || today;
    state.plans.push({
      id: makeCode(),
      pathId: track.id,
      name,
      stageIds: track.stages.map((s) => s.id),
      perWeek,
      start,
      createdAt: new Date().toISOString(),
    });
    saveState(state);
    renderPlans(track);
  });
}

function completeStage(track, stage, how, extra) {
  if (stage.kind !== "practice" || stageState(track, stage) !== "open") return;
  state.done[stage.id] = true;
  state.archive.push({
    stageId: stage.id,
    track: track.title,
    title: stage.title,
    how, // "self" practice log or "signed" by an instructor
    note: extra || "",
    when: new Date().toISOString(),
  });
  saveState(state);
  if (window.SanggupAndroid && typeof window.SanggupAndroid.stageDone === "function") window.SanggupAndroid.stageDone();
  renderPath(track);
}

function requestSignOff(track, stage) {
  if (stageState(track, stage) !== "open") return;
  const req = {
    code: makeCode(),
    trackId: track.id,
    trackTitle: track.title,
    stageId: stage.id,
    stageTitle: stage.title,
    task: stage.milestone,
    status: "pending",
    requestedAt: new Date().toISOString(),
  };
  state.requests.push(req);
  saveState(state);
  renderPath(track);
}

function renderArchive() {
  const wrap = $("archive-list");
  wrap.innerHTML = "";
  if (state.archive.length === 0) {
    wrap.innerHTML = `<p class="muted">Nothing finished yet.</p>`;
    return;
  }
  for (const item of [...state.archive].reverse()) {
    const row = document.createElement("div");
    row.className = "archive-row";
    const when = new Date(item.when).toLocaleDateString();
    const badge = item.how === "signed" ? "signed off" : "self-logged";
    row.innerHTML =
      `<span>${item.title}</span><span class="badge">${badge}</span>` +
      `<span class="muted">${when}</span>` +
      (item.note ? `<span class="muted">“${escapeText(item.note)}”</span>` : "");
    wrap.appendChild(row);
  }
}

// ---------- teacher ----------

function renderTeacher() {
  renderRequestDetail(null);
  const pending = state.requests.filter((r) => r.status === "pending");
  const signed = state.requests.filter((r) => r.status !== "pending");

  const pendingWrap = $("pending-list");
  pendingWrap.innerHTML = pending.length
    ? ""
    : `<p class="muted">No pending requests on this device.</p>`;
  for (const req of pending) {
    const btn = document.createElement("button");
    btn.className = "request-row";
    btn.innerHTML = `<span>${req.stageTitle}</span><span class="muted">${req.code}</span>`;
    btn.addEventListener("click", () => renderRequestDetail(req));
    pendingWrap.appendChild(btn);
  }

  const signedWrap = $("signed-list");
  signedWrap.innerHTML = signed.length
    ? ""
    : `<p class="muted">Nothing signed off yet.</p>`;
  for (const req of [...signed].reverse()) {
    const row = document.createElement("div");
    row.className = "archive-row";
    row.innerHTML =
      `<span>${req.stageTitle}</span>` +
      `<span class="badge">${req.status === "signed" ? "signed off" : "more practice"}</span>` +
      (req.instructorNote ? `<span class="muted">“${escapeText(req.instructorNote)}”</span>` : "");
    signedWrap.appendChild(row);
  }
}

function renderRequestDetail(req) {
  const wrap = $("request-detail");
  if (!req) {
    wrap.innerHTML = "";
    return;
  }
  wrap.innerHTML =
    `<article class="stage-card open">` +
    `<h3>${req.stageTitle}</h3>` +
    `<p class="task"><strong>The learner had to:</strong> ${req.task}</p>` +
    `<label for="instructor-note">Note for the learner (optional)</label>` +
    `<input id="instructor-note" maxlength="200" placeholder="e.g. rice was great, stir-fry a bit salty">` +
    `<div class="code-row">` +
    `<button class="primary" id="sign-btn">Sign off</button>` +
    `<button id="practice-btn">Ask for more practice</button>` +
    `</div></article>`;

  $("sign-btn").addEventListener("click", () => decide(req, "signed"));
  $("practice-btn").addEventListener("click", () => decide(req, "practice"));
}

async function applyResponse(code) {
  const req = state.requests.find(
    (r) => r.code === code && r.status === "pending"
  );
  const input = $("resp-" + code);
  const msg = $("resp-msg-" + code);
  if (!req || !input) return;
  const value = input.value.trim().toUpperCase();
  const signedCode = await responseCode(req.code, "signed");
  const practiceCode = await responseCode(req.code, "practice");
  if (value === signedCode) {
    resolveRequest(req, "signed", "");
    if (currentTrack) renderPath(currentTrack); else renderTracks();
  } else if (value === practiceCode) {
    resolveRequest(req, "practice", "");
    if (currentTrack) renderPath(currentTrack); else renderTracks();
  } else if (msg) {
    msg.textContent =
      "That code does not match this request. Check it with your reviewer.";
  }
}

function resolveRequest(req, verdict, note) {
  if (req.status !== "pending") return;
  req.status = verdict;
  req.instructorNote = note || "";
  req.decidedAt = new Date().toISOString();
  if (verdict === "signed") {
    // Paths can be merged between versions, so an older request's trackId may
    // no longer exist; fall back to locating the stage across current tracks.
    let track = window.SANGGUP_TRACKS.find((t) => t.id === req.trackId);
    if (!track) {
      track = window.SANGGUP_TRACKS.find((t) =>
        t.stages.some((s) => s.id === req.stageId)
      );
    }
    const stage = track.stages.find((s) => s.id === req.stageId);
    state.done[stage.id] = true;
    state.archive.push({
      stageId: stage.id,
      track: track.title,
      title: stage.title,
      how: "signed",
      note: req.instructorNote,
      when: req.decidedAt,
    });
  }
  saveState(state);
}

function decide(req, verdict) {
  resolveRequest(req, verdict, $("instructor-note").value.trim());
  renderTeacher();
}

$("code-lookup").addEventListener("click", () => {
  const code = $("code-input").value.trim().toUpperCase();
  const req = state.requests.find((r) => r.code === code && r.status === "pending");
  if (req) {
    renderRequestDetail(req);
  } else {
    $("request-detail").innerHTML =
      `<p class="muted">No pending request with that code on this device.</p>`;
  }
});


// ---------- hash routing: shareable direct links, e.g. #branding ----------

// A stage's address is the stage's own words, #<skill>/<slug of the title>, so
// a link says what it opens. The stage id (#<skill>/<dm11>) still resolves as an
// alias, because a link written before a title changed should not break.
function stageSlug(stage) {
  return String(stage.title || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function findStage(track, part) {
  let want = part;
  try {
    want = decodeURIComponent(part);
  } catch (e) {
    // a malformed escape is compared as written
  }
  want = want.toLowerCase();
  return (
    track.stages.find((s) => stageSlug(s) === want) ||
    track.stages.find((s) => s.id === part) ||
    null
  );
}

function applyRoute() {
  const raw = location.hash.replace(/^#/, "");
  const slash = raw.indexOf("/");
  const id = slash === -1 ? raw : raw.slice(0, slash);
  const stageId = slash === -1 ? "" : raw.slice(slash + 1);
  if (id === "map") {
    mapOpen = true;
    currentTrack = null;
    setRole("learner");
    const el = $("skill-map");
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
    return;
  }
  if (id === "teach") {
    mapOpen = false;
    currentTrack = null;
    setRole("teacher");
    return;
  }
  if (!id) {
    mapOpen = false;
    renderTracks();
    return;
  }
  mapOpen = false;
  const alias = { career: "work", clientwork: "work", firstaid: "disaster", languages: "language", presenting: "speaking", modelling: "hardware" };
  const track = (window.SANGGUP_TRACKS || []).find(
    (t) => t.id === (alias[id] || id) && t.status !== "planned"
  );
  if (track && track.children) {
    renderGroup(track);
  } else if (track) {
    renderPath(track);
  } else {
    renderTracks();
  }
  if (track && stageId) {
    const stage = findStage(track, stageId);
    const el = stage ? document.getElementById("stage-" + stage.id) : null;
    if (el) {
      const jump = () => {
        el.classList.add("jump-target");
        el.scrollIntoView({ block: "center" });
      };
      jump();
      // A cold load can scroll back to top after subresources finish;
      // re-assert the target once the page is fully loaded.
      if (document.readyState !== "complete") {
        window.addEventListener("load", jump, { once: true });
      }
    }
  } else if (track) {
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", applyRoute);

// ---------- boot ----------

// ?edit is the map in edit mode, so the address says so without a second entry
if (/[?&]edit(&|=|$)/.test(location.search) && !location.hash) {
  history.replaceState(null, "", location.pathname + location.search + "#map");
}
setRole("learner");
applyRoute();

