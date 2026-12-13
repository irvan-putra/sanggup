// The map's positions are a committed artifact. This check regenerates them
// from data.js and fails when the committed copy no longer matches, so adding,
// renaming or re-scoping a skill cannot leave the map describing an older set.
//
// Fix when it fails: node tools/landscape.mjs && commit landscape.js
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');

function committed() {
  const src = fs.readFileSync(path.join(root, 'landscape.js'), 'utf8');
  const window = {};
  new Function('window', src)(window);
  return window.SANGGUP_LANDSCAPE;
}

function tracks() {
  const src = fs.readFileSync(path.join(root, 'data.js'), 'utf8');
  const window = {};
  new Function('window', src)(window);
  return window.SANGGUP_TRACKS.filter((t) => !t.parent);
}

(async () => {
  const { build } = await import(path.join(root, 'tools', 'landscape.mjs'));
  const want = build();
  const have = committed();

  const list = tracks();
  assert.equal(
    Object.keys(have.skills).length,
    list.length,
    'landscape.js covers ' + Object.keys(have.skills).length + ' skills but data.js has ' + list.length
  );
  for (const track of list) {
    assert.ok(have.skills[track.short], 'landscape.js has no position for ' + track.short);
  }

  // the artifact must be exactly what the generator produces today
  assert.deepEqual(
    have,
    want,
    'landscape.js is stale: data.js changed since it was generated. Run `node tools/landscape.mjs` and commit the result.'
  );

  // and the artifact must be drawable: every pair of tiles has room
  const names = Object.keys(have.skills);
  const [nw, nh] = have.node;
  for (let i = 0; i < names.length; i++)
    for (let k = i + 1; k < names.length; k++) {
      const a = have.skills[names[i]].at;
      const b = have.skills[names[k]].at;
      assert.ok(
        Math.abs(a[0] - b[0]) >= nw || Math.abs(a[1] - b[1]) >= nh,
        names[i] + ' and ' + names[k] + ' would be drawn on top of each other'
      );
    }

  // every named neighbour is a real skill, and the stats agree with the lists
  for (const [name, entry] of Object.entries(have.skills)) {
    assert.equal(entry.nearest.length, 3, name + ' should name three neighbours');
    for (const near of entry.nearest) {
      assert.ok(have.skills[near.name], name + ' points at a skill that does not exist: ' + near.name);
      assert.notEqual(near.name, name, name + ' names itself as a neighbour');
    }
  }
  assert.ok(have.stats.tiedPairs > 0, 'no pair shares a step, so the map has nothing to draw');
  assert.ok(
    have.stats.meanTiedPx < have.stats.meanUntiedPx,
    'the map draws related skills further apart than unrelated ones'
  );

  console.log(
    'PASS: landscape.js matches data.js (' +
      names.length +
      ' skills, ' +
      Object.keys(have.joints).length +
      ' shared steps, ' +
      have.stats.tiedPairs +
      ' tied pairs)'
  );
})().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
