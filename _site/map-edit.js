// Edit mode for the skill map, behind ?edit.
//
// A normal visitor never sees this: without the query parameter the file does
// nothing at all. With it, the tiles become draggable, and the panel reports
// what the arrangement costs so a layout can be judged before it is shipped.
//
// The counts are a straight-line approximation. The real wires are routed by
// Graphviz at build time and cannot be recomputed in the browser, so the
// numbers here count straight lines from each step's dot to each of its tiles.
// They are for comparing one arrangement against another, not for quoting.
(function () {
  if (!/[?&]edit(&|=|$)/.test(location.search)) return;
  const KEY = 'sanggup-map-edit-v1';
  const SNAP = 5;
  const RING = 21;
  const TILE = [96, 74];
  const GAP = 8;

  const L = window.SANGGUP_LANDSCAPE;
  const E = window.SANGGUP_LANDSCAPE_EDGES;
  if (!L) return;
  const BOX = L.box;
  const halfW = TILE[0] / 2;
  const halfH = TILE[1] / 2;

  const committed = {};
  for (const [name, s] of Object.entries(L.skills)) committed[name] = [s.at[0], s.at[1]];
  const committedDots = {};
  for (const [id, at] of Object.entries((E && E.dots) || {})) committedDots[id] = [at[0], at[1]];
  let pos = load();
  let dotPos = loadDots();

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && typeof raw === 'object') {
        const out = {};
        for (const [name, at] of Object.entries(committed)) out[name] = Array.isArray(raw[name]) ? raw[name] : at;
        return out;
      }
    } catch {}
    return { ...committed };
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(pos));

  function loadDots() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY + '-dots') || 'null');
      if (raw && typeof raw === 'object') {
        const out = {};
        for (const [id, at] of Object.entries(committedDots)) out[id] = Array.isArray(raw[id]) ? raw[id] : at;
        return out;
      }
    } catch {}
    return { ...committedDots };
  }
  const saveDots = () => localStorage.setItem(KEY + '-dots', JSON.stringify(dotPos));

  const clampX = (x) => Math.min(BOX[0] - halfW, Math.max(halfW, x));
  const clampY = (y) => Math.min(BOX[1] - halfH, Math.max(halfH, y));
  const snap = (v) => Math.round(v / SNAP) * SNAP;

  // --- the panel -----------------------------------------------------------
  const panel = document.createElement('div');
  panel.className = 'map-edit';
  panel.innerHTML =
    '<p class="map-edit-title">Map edit mode</p>' +
    '<p class="map-edit-note">Tap a tile or a dot to pick it up, tap the map to place it, tap it again to let go. Snaps to ' + SNAP + 'px. Counts are straight lines from each dot to its tiles, not the routed wires. A dashed amber ring marks a tile a wire runs through, a red ring marks two tiles on top of each other.</p>' +
    '<p class="map-edit-stats" id="me-stats"></p>' +
    '<div class="map-edit-actions"><button type="button" id="me-reset" class="link-btn">Reset to the committed layout</button><button type="button" id="me-copy" class="role-btn">Copy FIXED table</button></div>' +
    '<label class="map-edit-label" for="me-out">Tiles: FIXED for tools/landscape.mjs</label>' +
    '<textarea id="me-out" class="map-edit-out" readonly spellcheck="false" aria-label="FIXED table for tools/landscape.mjs"></textarea>' +
    '<div class="map-edit-actions"><button type="button" id="me-copy-dots" class="role-btn">Copy dots table</button></div>' +
    '<label class="map-edit-label" for="me-dots">Dots: DOTS for tools/landscape-edges.mjs</label>' +
    '<textarea id="me-dots" class="map-edit-out" readonly spellcheck="false" aria-label="DOTS table for tools/landscape-edges.mjs"></textarea>';

  function tiles() {
    return [...document.querySelectorAll('.map-node-net')].map((el) => ({
      el,
      name: el.querySelector('.map-name').textContent.trim(),
    }));
  }

  function segments() {
    const out = [];
    for (const [id, joint] of Object.entries(L.joints)) {
      const dot = dotPos[id] || null;
      if (!dot) continue;
      for (const m of joint.members) {
        if (!pos[m]) continue;
        out.push({ id, tile: m, a: dot, b: pos[m] });
      }
    }
    return out;
  }

  const cross = (p, q, r, s) => {
    const d = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    return d(p, q, r) > 0 !== d(p, q, s) > 0 && d(r, s, p) > 0 !== d(r, s, q) > 0;
  };

  function counts() {
    const segs = segments();
    let pairs = 0;
    for (let i = 0; i < segs.length; i++)
      for (let k = i + 1; k < segs.length; k++) {
        const A = segs[i], B = segs[k];
        if (A.tile === B.tile || A.id === B.id) continue;
        if (cross(A.a, A.b, B.a, B.b)) pairs++;
      }
    // One pass, two answers: how many wire-throughs there are, and which tiles
    // they land on. The count and the marks cannot disagree because they come
    // from this same walk.
    let through = 0;
    const throughTiles = new Map();
    for (const s of segs) {
      for (const [name, at] of Object.entries(pos)) {
        if (name === s.tile) continue;
        // distance from the tile centre to the straight segment
        const vx = s.b[0] - s.a[0], vy = s.b[1] - s.a[1];
        const wx = at[0] - s.a[0], wy = at[1] - s.a[1];
        const len2 = vx * vx + vy * vy || 1;
        const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / len2));
        if (Math.hypot(s.a[0] + vx * t - at[0], s.a[1] + vy * t - at[1]) < RING) {
          through++;
          throughTiles.set(name, (throughTiles.get(name) || 0) + 1);
        }
      }
    }
    const names = Object.keys(pos);
    const clashes = [];
    for (let i = 0; i < names.length; i++)
      for (let k = i + 1; k < names.length; k++) {
        const a = pos[names[i]], b = pos[names[k]];
        if (Math.abs(a[0] - b[0]) < TILE[0] + GAP && Math.abs(a[1] - b[1]) < TILE[1] + GAP) clashes.push([names[i], names[k]]);
      }
    return { pairs, through, throughTiles, clashes };
  }

  function dotsText() {
    return Object.keys(committedDots)
      .map((id) => "  '" + id + "': [" + dotPos[id][0] + ', ' + dotPos[id][1] + '],')
      .join('\n');
  }

  function fixedText() {
    return Object.keys(L.skills)
      .map((n) => "  '" + n + "': [" + pos[n][0] + ', ' + pos[n][1] + '],')
      .join('\n');
  }

  // Most-crossed first, then by name, so the list reads the same every time.
  const NAME_CAP = 6;
  function crossedNames(throughTiles) {
    const names = [...throughTiles.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name]) => name);
    if (!names.length) return '';
    const shown = names.slice(0, NAME_CAP);
    const rest = names.length - shown.length;
    return ': ' + shown.join(', ') + (rest ? ', and ' + rest + ' more' : '');
  }

  function paint() {
    const { pairs, through, throughTiles, clashes } = counts();
    const set = new Set(clashes.flat());
    for (const t of tiles()) {
      t.el.style.left = (pos[t.name][0] / BOX[0]) * 100 + '%';
      t.el.style.top = (pos[t.name][1] / BOX[1]) * 100 + '%';
      t.el.classList.toggle('map-clash', set.has(t.name));
      t.el.classList.toggle('map-through', throughTiles.has(t.name));
    }
    const stats = document.getElementById('me-stats');
    if (stats) {
      stats.textContent =
        'Overlaps ' + clashes.length + ' · straight-line crossings ' + pairs +
        ' · wires through a tile ' + through + crossedNames(throughTiles);
      stats.classList.toggle('bad', clashes.length > 0);
    }
    const out = document.getElementById('me-out');
    if (out) out.value = fixedText();
    const dotsOut = document.getElementById('me-dots');
    if (dotsOut) dotsOut.value = dotsText();
    for (const btn of document.querySelectorAll('.map-joint')) {
      const at = dotPos[btn.dataset.joint];
      if (at) {
        btn.style.left = (at[0] / BOX[0]) * 100 + '%';
        btn.style.top = (at[1] / BOX[1]) * 100 + '%';
      }
    }
  }

  function straightWires() {
    const net = document.getElementById('map-net');
    if (!net) return;
    let svg = net.querySelector('svg.map-edit-wires');
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'map-edit-wires');
      svg.setAttribute('viewBox', '0 0 ' + BOX[0] + ' ' + BOX[1]);
      svg.setAttribute('aria-hidden', 'true');
      net.insertBefore(svg, net.firstChild);
    }
    svg.innerHTML = '';
    for (const s of segments()) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', s.a[0]);
      line.setAttribute('y1', s.a[1]);
      line.setAttribute('x2', s.b[0]);
      line.setAttribute('y2', s.b[1]);
      svg.appendChild(line);
    }
  }

  function activate() {
    const net = document.getElementById('map-net');
    if (!net) return;
    // the tiles are drawn when the map view opens: open it, then come back
    if (!net.querySelector('.map-node-net')) {
      const btn = document.getElementById('map-btn');
      if (btn) btn.click();
      setTimeout(activate, 120);
      return;
    }
    if (net.dataset.edit === 'on') return;
    net.dataset.edit = 'on';
    document.getElementById('skill-map').hidden = false;
    document.getElementById('track-list').hidden = true;
    net.parentNode.insertBefore(panel, net);
    // The routed wires belong to the committed layout, so they are hidden while
    // editing (styles.css keys on data-edit). The straight wires drawn here are
    // the ones that follow a move.
    straightWires();
    paint();

    // Tap to select, tap the canvas to place, tap the selected object to let go.
    // A drag is not an interaction here: the canvas is taller than the screen,
    // so scrolling it is the common gesture and must move nothing.
    const MOVE_LIMIT = 12; // px a pointer may wander and still count as a tap
    let press = null;
    let selected = null; // { kind: 'dot', id } or { kind: 'tile', name }

    const objectAt = (el) => {
      const dot = el.closest('.map-joint');
      if (dot) return { kind: 'dot', id: dot.dataset.joint };
      const tile = el.closest('.map-node-net');
      if (tile) return { kind: 'tile', name: tile.querySelector('.map-name').textContent.trim() };
      return null;
    };

    // The selection is kept as a name, not as an element: the app rebuilds the
    // tiles and dots whenever it redraws the map, and the ring has to land on
    // the new element rather than on a detached one.
    function elementOf(obj) {
      if (!obj) return null;
      if (obj.kind === 'dot') return net.querySelector('.map-joint[data-joint="' + obj.id + '"]');
      const hit = tiles().find((t) => t.name === obj.name);
      return hit ? hit.el : null;
    }
    const sameObject = (a, b) =>
      !!a && !!b && a.kind === b.kind && (a.kind === 'dot' ? a.id === b.id : a.name === b.name);

    // Everything on the canvas is redrawn from the current positions, so the
    // picture cannot drift from the counts: the wires, the tiles, the dots, the
    // overlap rings and the selection ring all come from the same numbers.
    let refreshing = false;
    function refresh() {
      if (refreshing) return;
      refreshing = true;
      straightWires();
      paint();
      for (const el of net.querySelectorAll('.map-selected')) el.classList.remove('map-selected');
      const el = elementOf(selected);
      if (el) el.classList.add('map-selected');
      refreshing = false;
    }

    net.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.map-edit')) return;
      press = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    net.addEventListener('pointercancel', () => { press = null; });
    net.addEventListener('pointerup', (e) => {
      if (!press || press.id !== e.pointerId) { press = null; return; }
      const moved = Math.hypot(e.clientX - press.x, e.clientY - press.y);
      press = null;
      if (moved > MOVE_LIMIT) return; // that was a scroll, not a tap

      const hit = objectAt(e.target);
      if (hit) {
        selected = sameObject(selected, hit) ? null : hit;
        refresh();
        return;
      }
      if (!selected) return;
      const r = net.getBoundingClientRect();
      const x = snap(clampX(((e.clientX - r.left) / r.width) * BOX[0]));
      const y = snap(clampY(((e.clientY - r.top) / r.height) * BOX[1]));
      if (selected.kind === 'dot') {
        dotPos[selected.id] = [x, y];
        saveDots();
      } else {
        pos[selected.name] = [x, y];
        save();
      }
      refresh();
    });

    // The app rebuilds the map from its own data whenever it redraws the view
    // (opening a path and coming back, switching role). That puts the committed
    // tiles, dots and routed wires back on the canvas. Re-apply the edited
    // arrangement on top instead of leaving a picture that disagrees with the
    // counts.
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      setTimeout(() => {
        queued = false;
        refresh();
      }, 0);
    }).observe(net, { childList: true });

    document.getElementById('me-reset').addEventListener('click', () => {
      pos = { ...committed };
      dotPos = { ...committedDots };
      selected = null;
      save();
      saveDots();
      refresh();
    });
    document.getElementById('me-copy-dots').addEventListener('click', async () => {
      const out = document.getElementById('me-dots');
      out.value = dotsText();
      try {
        await navigator.clipboard.writeText(out.value);
        document.getElementById('me-copy-dots').textContent = 'Copied';
        setTimeout(() => (document.getElementById('me-copy-dots').textContent = 'Copy dots table'), 1500);
      } catch {
        out.select();
      }
    });
    document.getElementById('me-copy').addEventListener('click', async () => {
      const out = document.getElementById('me-out');
      out.value = fixedText();
      try {
        await navigator.clipboard.writeText(out.value);
        document.getElementById('me-copy').textContent = 'Copied';
        setTimeout(() => (document.getElementById('me-copy').textContent = 'Copy FIXED table'), 1500);
      } catch {
        out.select();
      }
    });
  }

  // the map is drawn when the view opens; try now and again when it redraws
  const boot = () => setTimeout(activate, 0);
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
  const net = document.getElementById('map-net');
  if (net) new MutationObserver(() => { if (!net.dataset.edit) activate(); }).observe(net, { childList: true });
})();
