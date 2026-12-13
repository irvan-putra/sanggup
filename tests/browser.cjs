const {chromium} = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const server = http.createServer((req,res)=>{
 let file=path.join(root,decodeURIComponent(req.url.split('?')[0])==='/'?'index.html':decodeURIComponent(req.url.split('?')[0]));
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 try {if(fs.statSync(file).isDirectory()) file=path.join(file,'index.html');}catch{}
 try {res.setHeader('Content-Type', file.endsWith('.js')?'application/javascript':file.endsWith('.css')?'text/css':file.endsWith('.svg')?'image/svg+xml':'text/html');res.end(fs.readFileSync(file));}catch{res.writeHead(404).end();}
});
async function openTile(page,name){
 const direct=page.getByRole('button',{name});
 if(await direct.count()===0){ await page.getByRole('button',{name:/^Career,/}).click(); }
 await page.getByRole('button',{name}).click();
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:['--no-sandbox']});
 try {
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 const url=process.env.TEST_URL||`http://127.0.0.1:${server.address().port}`;
 await page.goto(url);
 assert.equal(await page.locator('.track-card:disabled').count(),0);
 assert.equal(await page.locator('.track-card:not(:disabled)').count(),25);
 await page.getByRole('button',{name:/^Cooking,/}).click();
 assert.equal(await page.locator('.stage-card.locked').count(),6);
 await page.getByRole('button',{name:'I did it',exact:true}).click();
 await page.getByRole('button',{name:'I did it',exact:true}).click();
 await page.getByRole('button',{name:'Request sign-off',exact:true}).click();
 const code=await page.locator('.code-box strong').innerText();
 assert.match(code,/^[A-Z2-9]{6}$/);
 await page.getByRole('button',{name:"I'm teaching"}).click();
 await page.getByLabel('Sign-off code from the learner').fill('ZZZZZZ');
 await page.getByRole('button',{name:'Find request'}).click();
 assert.match(await page.locator('#request-detail').innerText(),/No pending request/);
 await page.getByLabel('Sign-off code from the learner').fill(code.toLowerCase());
 await page.getByRole('button',{name:'Find request'}).click();
 await page.getByLabel('Note for the learner').fill('Try once more');
 await page.getByRole('button',{name:'Ask for more practice'}).click();
 await page.getByRole('button',{name:"I'm learning"}).click();
 assert.equal(await page.getByRole('button',{name:'Request sign-off',exact:true}).count(),1);
 assert.equal(await page.locator('.stage-card.locked').count(),4);
 await page.getByRole('button',{name:'Request sign-off',exact:true}).click();
 await page.getByRole('button',{name:"I'm teaching"}).click();
 await page.locator('.request-row').click();
 const note='<img src=x onerror="window.noteExecuted=true">';
 await page.getByLabel('Note for the learner').fill(note);
 await page.getByRole('button',{name:'Sign off',exact:true}).click();
 assert.equal(await page.locator('#signed-list img').count(),0);
 await page.getByRole('button',{name:"I'm learning"}).click();
 assert.equal(await page.locator('.stage-card.done').count(),3);
 assert.equal(await page.getByRole('button',{name:'I did it',exact:true}).count(),1);
 assert.equal(await page.locator('#archive-list img').count(),0);
 assert.ok((await page.locator('#archive-list').innerText()).includes(note));
 await page.getByRole('button',{name:'I did it',exact:true}).click();
 await page.getByRole('button',{name:'I did it',exact:true}).click();
 await page.getByRole('button',{name:'I did it',exact:true}).click();
 await page.getByRole('button',{name:'Request sign-off',exact:true}).click();
 await page.getByRole('button',{name:"I'm teaching"}).click();
 await page.locator('.request-row').click();
 await page.getByRole('button',{name:'Sign off',exact:true}).click();
 await page.getByRole('button',{name:"I'm learning"}).click();
 assert.equal(await page.locator('.stage-card.done').count(),7);
 assert.equal(await page.locator('#archive-list .archive-row').count(),7);
 await page.reload();
 assert.match(await page.locator('#path-title').innerText(),/Cooking/);
 assert.equal(await page.locator('.stage-card.done').count(),7);
 await page.locator('#back-to-tracks').click();
 // new tracks: every one has notes and sources, practice stages complete in order, state survives reload
 for (const [name,count,noteRe] of [[/^Home,/,8,/not an official KonMari course/],[/^Decisions and priorities,/,9,/does not rank tasks or make decisions/],[/^Focus and habits,/,15,/Pomodoro/],[/^Projects and business,/,13,/[Nn]ot an official course/],[/^Safety and emergencies,/,18,/does not make you a trained rescuer/],[/^Security basics,/,8,/does not make you a security professional/],[/^Network and community,/,22,/does not contact anyone/],[/^Money and FIRE,/,11,/not personal financial/],[/^Writing and journalism,/,13,/does not write your book/],[/^Swimming,/,4,/No app can teach you to swim/],[/^Driving,/,4,/Reading cannot make you able to drive/],[/^Languages,/,5,/General method/],[/^Music,/,5,/Instrument-neutral/],[/^Math,/,6,/problem-solving method/],[/^Chess,/,6,/Beginner chess/],[/^Branding and creator,/,21,/does not write your profiles/],[/^Self care and calm,/,10,/not a medical service/],[/^Public speaking and presentation,/,12,/cannot listen to your talk/],[/^Surveying people,/,8,/does not run surveys/],[/^Teaching and mentoring,/,6,/does not teach for you/],[/^Negotiation,/,5,/does not negotiate for you/],[/^Coding,/,32,/does not run your code/],[/^Career,/,29,/does not apply for jobs/],[/^3D modelling,/,9,/not a professional CAD/]]) {
  await page.goto(url);
  await openTile(page,name);
  assert.match(await page.locator('#path-note').innerText(),noteRe);
  assert.ok(await page.locator('#path-sources a').count()>=1);
  for(let i=0;i<count;i++) {
   const finish=page.getByRole('button',{name:'I did it',exact:true});
   if(await finish.count()) { await finish.first().click(); continue; }
   // a stage shared with a path already completed counts as done already
   const reqBtn=page.getByRole('button',{name:'Request sign-off',exact:true});
   if(!(await reqBtn.count())) continue;
   // a milestone gates mid-path: complete it through the sign-off flow, then continue
   await reqBtn.first().click();
   await page.getByRole('button',{name:"I'm teaching"}).click();
   await page.locator('.request-row').first().click();
   await page.getByRole('button',{name:'Sign off',exact:true}).click();
   await page.getByRole('button',{name:"I'm learning"}).click();
  }
  assert.ok((await page.locator('.stage-card.done').count())>=count);
 }
 await page.goto(url);
 await page.getByRole('button',{name:/^Home,/}).click();
 assert.ok((await page.locator('.stage-card.done').count())>=8);
 // sub-skills: the slides run their own order, so they open while the talk milestone is pending
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 await openTile(page,/^Public speaking and presentation,/);
 assert.match(await page.locator('#path-subs').innerText(),/2 sub-skills: talk \(6 stages\), slides \(6 stages\)/);
 for(let i=0;i<5;i++) await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 assert.equal(await page.locator('#stage-sp4 button[data-act=request]').count(),1);
 assert.equal(await page.locator('#stage-pr1 button[data-act=finish]').count(),1);
 assert.equal(await page.locator('#stage-pr2 button[data-act=finish]').count(),0);
 assert.match(await page.locator('#stage-pr2').innerText(),/Finish the earlier slides steps/);
 assert.equal(await page.getByRole('button',{name:'Request sign-off',exact:true}).count(),1);
 // every stage card on every path renders real content, never schema gaps like "undefined"
 for (const name of [/^Cooking,/,/^Home,/,/^Decisions and priorities,/,/^Focus and habits,/,/^Projects and business,/,/^Safety and emergencies,/,/^Security basics,/,/^Network and community,/,/^Money and FIRE,/,/^Writing and journalism,/,/^Swimming,/,/^Driving,/,/^Languages,/,/^Music,/,/^Math,/,/^Chess,/,/^Branding and creator,/,/^Self care and calm,/,/^Public speaking and presentation,/,/^Surveying people,/,/^Teaching and mentoring,/,/^Negotiation,/,/^Coding,/,/^Career,/,/^3D modelling,/]) {
  await page.goto(url);
  await openTile(page,name);
  const cards=await page.locator('.stage-card').allInnerTexts();
  assert.ok(cards.length>=1);
  for (const c of cards) { assert.ok(!/undefined/.test(c), 'undefined text in stage card'); }
 }
 // direct skill links: fresh load on #branding opens that path, back returns to grid, tile click sets hash, unknown hash falls back to grid
 await page.goto(url+'/#branding');
 assert.match(await page.locator('#path-title').innerText(),/Branding and creator/);
 assert.equal(await page.locator('.track-card').count(),0);
 await page.locator('#back-to-tracks').click();
 await page.locator('.track-card:not(:disabled)').nth(24).waitFor();
 assert.equal(await page.locator('.track-card:not(:disabled)').count(),25);
 await page.getByRole('button',{name:/^Money and FIRE,/}).click();
 await page.locator('#path-title').waitFor();
 assert.equal(new URL(page.url()).hash,'#money');
 await page.goto(url+'/#career');
 await page.locator('#path-title').waitFor();
 assert.match(await page.locator('#path-title').innerText(),/^Career/);
 await page.goto(url+'/#presenting');
 await page.locator('#path-title').waitFor();
 assert.match(await page.locator('#path-title').innerText(),/^Public speaking and presentation/);
 await page.goto(url+'/#languages');
 await page.locator('#path-title').waitFor();
 assert.match(await page.locator('#path-title').innerText(),/^Languages/);
 // section deep links: fresh load on #track/stage opens the track and scrolls the stage into view, in-page anchors do the same
 // (the query forces a real document load; same-URL hash changes only fire hashchange and would miss boot-order bugs)
 await page.goto(url+'/?cold=1#network/cb6');
 await page.locator('#path-title').waitFor();
 assert.match(await page.locator('#path-title').innerText(),/^Network/);
 const jump = page.locator('#stage-cb6');
 await jump.waitFor();
 assert.ok(await jump.evaluate(el=>el.classList.contains('jump-target')));
 const jbox = await jump.boundingBox();
 assert.ok(jbox && jbox.y >= 0 && jbox.y < page.viewportSize().height, 'jump target scrolled into view');
 await page.goto(url+'/#branding');
 await page.locator('#stage-mk7 a[href="#network/n3"]').click();
 await page.locator('#stage-n3.jump-target').waitFor();
 assert.equal(new URL(page.url()).hash,'#network/n3');
 // Survey method additions stay educational and reachable; no survey backend is added.
 await page.goto(url+'/#surveying/sv7');
 assert.match(await page.locator('#path-title').innerText(),/Surveying/);
 for(const id of ['sv7','sv8','sv9']) assert.equal(await page.locator('#stage-'+id).count(),1);
 assert.match(await page.locator('#stage-sv7').innerText(),/skip route/);
 assert.match(await page.locator('#stage-sv8').innerText(),/cycle/);
 assert.match(await page.locator('#stage-sv9').innerText(),/not truth/);
 assert.match(await page.locator('#stage-sv9').innerText(),/No timer/);
 assert.equal(await page.locator('#path-sources a[href="https://pingpolls.com/whitepaper"]').count(),1);
 // whole-skill reference lands on the first stage: Writing's consent link goes to the first survey stage
 await page.goto(url+'/#write/w9');
 await page.locator('#stage-w9 a[href="#surveying/sv1"]').click();
 await page.locator('#stage-sv1.jump-target').waitFor();
 assert.equal(new URL(page.url()).hash,'#surveying/sv1');
 // track-level routes reset scroll: from a centered deep link, switching paths must not clamp to the bottom
 await page.goto(url+'/#write/w9');
 await page.locator('#stage-w9.jump-target').waitFor();
 assert.ok((await page.evaluate(()=>window.scrollY))>0);
 await page.evaluate(()=>{location.hash='decisions';});
 await page.waitForFunction(()=>document.getElementById('path-title').textContent==='Decisions and priorities');
 assert.equal(await page.evaluate(()=>window.scrollY),0);
 await page.goto(url+'/#nope');
 await page.locator('.track-card:not(:disabled)').nth(24).waitFor();
 assert.equal(await page.locator('.track-card:not(:disabled)').count(),25);
 // older saved progress (0.1.x shape) still loads and keeps cooking progress
 await page.goto(url);
 await page.evaluate(()=>localStorage.setItem('sanggup-demo-v1',JSON.stringify({done:{c1:true},archive:[{stageId:'c1',track:'Cooking',title:'Set up before you cook',how:'self',note:'',when:new Date().toISOString()}],requests:[]})));
 await page.reload();
 await page.getByRole('button',{name:/^Cooking,/}).click();
 assert.equal(await page.locator('.stage-card.done').count(),1);
 // pre-merge (25-path) progress and requests survive the merges: stage ids carry done state, old pending sign-off requests resolve and can be signed by code
 await page.goto(url);
 await page.evaluate(()=>localStorage.setItem('sanggup-demo-v1',JSON.stringify({done:{p1:true,p2:true,d1:true,cs1:true,fr1:true,c1:true,ca1:true},archive:[{stageId:'cs1',track:'Consulting',title:'Name the problem you solve',how:'self',note:'',when:new Date().toISOString()}],requests:[{code:'MERGE4',trackId:'consulting',trackTitle:'Consulting',stageId:'cs4',stageTitle:'Milestone: run one real consultation',task:'Run a consultation.',status:'pending',requestedAt:new Date().toISOString()}]})));
 await page.reload();
 await page.getByRole('button',{name:/^Decisions and priorities,/}).click();
 assert.equal(await page.locator('.stage-card.done').count(),3);
 await page.locator('#back-to-tracks').click();
 await openTile(page,/^Career,/);
 assert.equal(await page.locator('.stage-card.done').count(),3);
 assert.match(await page.locator('.code-box').innerText(),/MERGE4/);
 await page.getByRole('button',{name:"I'm teaching"}).click();
 await page.locator('#code-input').fill('MERGE4');
 await page.getByRole('button',{name:'Find request'}).click();
 await page.getByRole('button',{name:'Sign off',exact:true}).click();
 await page.getByRole('button',{name:"I'm learning"}).click();
 await page.goto(url);
 await openTile(page,/^Career,/);
 assert.equal(await page.locator('.stage-card.done').count(),4);
 // shared subskills are labeled in both directions on the paths that practice them
 for (const [name,labelRe] of [[/^Decisions and priorities,/,/also practiced in Focus/],[/^Surveying people,/,/also practiced in Branding and creator/],[/^Career,/,/segment stage in Branding and creator/],[/^Branding and creator,/,/Surveying people path/],[/^Projects and business,/,/Branding and creator, for marketing/],[/^Branding and creator,/,/KPI stage in Projects and business/],[/^Focus and habits,/,/home in Decisions and priorities/],[/^Branding and creator,/,/also practiced in the Career path|also practiced in Career/],[/^Career,/,/also practiced in Network and community/],[/^Network and community,/,/also practiced in the Career path/],[/^Network and community,/,/also practiced in Teaching and mentoring/],[/^Teaching and mentoring,/,/also practiced in Network and community/],[/^Negotiation,/,/also practiced in Network and community/],[/^Network and community,/,/home in the Negotiation path/]]) {
  await page.goto(url);
  await openTile(page,name);
  assert.match(await page.locator('#path-detail, #track-detail, main, body').first().innerText(),labelRe);
 }
 // shared steps: one tick counts in every path that teaches the same step, and the
 // joint unlocks the next stage in each of them (issue #8). Without the group-aware
 // done, Network's nt20 and Decisions' d5 stay locked and their next stages never open.
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 await page.evaluate(()=>{
  const T=window.SANGGUP_TRACKS;
  const done={};
  const fill=(short,n)=>{const t=T.find(x=>x.short===short);t.stages.slice(0,n).forEach(s=>done[s.id]=true);};
  fill('Career',21); fill('Network',10); fill('Decisions',7);
  localStorage.setItem('sanggup-demo-v1',JSON.stringify({done,archive:[],requests:[],plans:[]}));
 });
 await page.reload();
 await page.goto(url+'/#decisions/d5');
 assert.equal(await page.locator('#stage-d5.stage-card.done').count(),0);
 assert.equal(await page.locator('#stage-p4 button[data-act=finish]').count(),0);
 await page.goto(url);
 await openTile(page,/^Career,/);
 assert.equal(await page.locator('#stage-ca17 button[data-act=finish]').count(),1);
 await page.locator('#stage-ca17 button[data-act=finish]').click();
 assert.equal(await page.locator('#stage-ca9 button[data-act=finish]').count(),1);
 await page.locator('#back-to-tracks').click();
 await openTile(page,/^Network and community,/);
 assert.equal(await page.locator('#stage-nt20.stage-card.done').count(),1);
 assert.equal(await page.locator('#stage-cb6 button[data-act=finish]').count(),1);
 await page.locator('#back-to-tracks').click();
 await openTile(page,/^Decisions and priorities,/);
 assert.equal(await page.locator('#stage-d5.stage-card.done').count(),1);
 assert.equal(await page.locator('#stage-p4 button[data-act=finish]').count(),1);
 await page.locator('#back-to-tracks').click();
 // one shared step is one step: one tick starts every path that shares it
 await page.locator('#map-btn').click();
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.ok(await page.locator('.map-node-net.started').count() >= 3, 'one tick should start the paths that share the step');

 // the generated-draft joint spans five paths, so one tick in Cooking counts in
 // Teaching and Surveying as well (issue #10)
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 await openTile(page,/^Cooking,/);
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 // the milestone gates the next stage, so sign it off through the flow
 await page.getByRole('button',{name:'Request sign-off',exact:true}).first().click();
 await page.getByRole('button',{name:"I'm teaching"}).click();
 await page.locator('.request-row').first().click();
 await page.getByRole('button',{name:'Sign off',exact:true}).click();
 await page.getByRole('button',{name:"I'm learning"}).click();
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 assert.equal(await page.locator('#stage-c6 button[data-act=finish]').count(),1);
 await page.locator('#stage-c6 button[data-act=finish]').click();
 await page.locator('#back-to-tracks').click();
 await openTile(page,/^Teaching and mentoring,/);
 assert.equal(await page.locator('#stage-tm6.stage-card.done').count(),1);
 await page.locator('#back-to-tracks').click();
 await openTile(page,/^Surveying people,/);
 assert.equal(await page.locator('#stage-sv6.stage-card.done').count(),1);

 // skill map: 25 nodes on the home, hidden inside a path, reachable from the top menu, and it moves with progress
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 // home is the list of paths; the map lives in its own view behind the Map tab
 assert.equal(await page.locator('#skill-map[hidden]').count(),1,'the map renders on home');
 assert.equal(await page.locator('#track-list:not([hidden])').count(),1,'home does not show the path list');
 assert.equal(await page.locator('.map-node-net').count(),0,'map tiles are drawn on home');
 await page.locator('#map-btn').click();
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.equal(await page.locator('#track-list[hidden]').count(),1,'the path list still shows under the map view');
 assert.equal(await page.locator('.track-card').first().isVisible(),false,'the path cards are still painted in the map view');
 // the net must be one connected component, not one big island plus a pair
 const components = await page.evaluate(() => {
  const T = window.SANGGUP_TRACKS.filter((t) => !t.parent);
  const G = window.SANGGUP_SHARED_STEPS || [];
  const parent = {};
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const trackOf = (id) => T.find((t) => t.stages.some((s) => s.id === id)) || null;
  T.forEach((t) => { parent[t.id] = t.id; });
  G.forEach((g) => {
   const paths = [...new Set(g.stages.map((id) => (trackOf(id) || {}).id).filter(Boolean))];
   for (let i = 1; i < paths.length; i++) parent[find(paths[i])] = find(paths[0]);
  });
  const comps = {};
  T.forEach((t) => { const r = find(t.id); (comps[r] = comps[r] || []).push(t.short); });
  return Object.values(comps).sort((a, b) => b.length - a.length);
 });
 assert.equal(components.length,1,'the net has more than one component: '+JSON.stringify(components.map((c) => c.join('+'))) );
 assert.equal(components[0].length,25);
 assert.ok(components[0].includes('Math')&&components[0].includes('3D'));

 // the landscape: every skill is placed from landscape.js, no two tiles overlap,
 // and the marker plus the nearest-three list agree with the artifact.
 const land = await page.evaluate(() => {
  const L = window.SANGGUP_LANDSCAPE;
  const nodes = [...document.querySelectorAll('.map-node-net')].map((n) => {
   const r = n.getBoundingClientRect();
   return { x: r.x, y: r.y, w: r.width, h: r.height };
  });
  let overlaps = 0;
  for (let i = 0; i < nodes.length; i++)
   for (let j = i + 1; j < nodes.length; j++) {
    const a = nodes[i], b = nodes[j];
    if (Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 1 &&
        Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 1) overlaps++;
   }
  const wires = [...document.querySelectorAll('.map-wires path')].length;
  const lines = [...document.querySelectorAll('.map-wires line')].length;
  const members = Object.values(L.joints).reduce((n, j) => n + j.members.length, 0);
  // the routed wires were measured off these labels; if the font or the label
  // text moved, the artifact no longer matches the page
  const E = window.SANGGUP_LANDSCAPE_EDGES;
  const net = document.getElementById('map-net');
  const nr = net.getBoundingClientRect();
  const kx = nr.width / L.box[0];
  const ky = nr.height / L.box[1];
  let labelDrift = 0;
  const dotDrift = [];
  for (const node of document.querySelectorAll('.map-node-net')) {
    const name = node.querySelector('.map-name').textContent.trim();
    const parts = ['.map-name', '.map-count']
      .map((s) => node.querySelector(s))
      .filter(Boolean)
      .map((e) => e.getBoundingClientRect());
    const x0 = Math.min(...parts.map((r) => r.x));
    const y0 = Math.min(...parts.map((r) => r.y));
    const x1 = Math.max(...parts.map((r) => r.right));
    const y1 = Math.max(...parts.map((r) => r.bottom));
    const box = E.labels[name];
    if (!box) continue;
    const dx = Math.abs((x0 - nr.x) / kx - box.x);
    const dy = Math.abs((y0 - nr.y) / ky - box.y);
    const dw = Math.abs((x1 - x0) / kx - box.w);
    const dh = Math.abs((y1 - y0) / ky - box.h);
    labelDrift = Math.max(labelDrift, dx, dy, dw, dh);
  }
  for (const btn of document.querySelectorAll('.map-joint')) {
    const id = btn.dataset.joint;
    const want = E.dots[id];
    const r = btn.getBoundingClientRect();
    const cx = (r.x + r.width / 2 - nr.x) / kx;
    const cy = (r.y + r.height / 2 - nr.y) / ky;
    if (want) dotDrift.push(Math.hypot(cx - want[0], cy - want[1]));
  }
  const here = document.querySelector('.map-here');
  return {
   skills: Object.keys(L.skills).length,
   joints: Object.keys(L.joints).length,
   stats: L.stats,
   nodes: nodes.length,
   overlaps,
   lines,
   wires,
   members,
   labelDrift: Math.round(labelDrift * 10) / 10,
   dotDrift: Math.round(Math.max(...dotDrift) * 10) / 10,
   hereLeft: here ? here.style.left : null,
   // a dot may sit in a tile's padding, but not on its icon, not on its words
   // and not on another dot: that is what the router was asked to keep clear
   tileJointOverlaps: (() => {
    const RING = E.ring;
    const ids = Object.keys(E.dots);
    let n = 0;
    for (const id of ids) {
     const [cx, cy] = E.dots[id];
     for (const name of Object.keys(L.skills)) {
      const at = L.skills[name].at;
      const box = E.labels[name];
      if (Math.hypot(cx - at[0], cy - at[1]) < RING + 6) n++;
      else if (box && cx >= box.x - 2 && cx <= box.x + box.w + 2 && cy >= box.y - 2 && cy <= box.y + box.h + 2) n++;
     }
    }
    for (let i = 0; i < ids.length; i++)
     for (let k = i + 1; k < ids.length; k++) {
      const a = E.dots[ids[i]], b2 = E.dots[ids[k]];
      if (Math.hypot(a[0] - b2[0], a[1] - b2[1]) < 12) n++;
     }
    return n;
   })(),
   nearest: [...document.querySelectorAll('.nearest-row .nr-name')].map((n) => n.textContent),
   statsText: (document.getElementById('map-stats') || {}).textContent || '',
  };
 });
 assert.equal(land.skills, 25, 'landscape.js does not cover all 25 skills');
 assert.equal(land.joints, 22, 'landscape.js does not cover all 22 shared steps');
 assert.equal(land.nodes, 25, 'the map drew ' + land.nodes + ' tiles, not 25');
 assert.equal(land.overlaps, 0, land.overlaps + ' pairs of tiles overlap on the map');
 assert.equal(land.tileJointOverlaps, 0, land.tileJointOverlaps + ' joint dots sit on a tile icon, on a label, or on each other');
 assert.equal(land.lines, 0, 'the map still draws straight wires');
 assert.equal(land.wires, land.members, 'the routed wires are not one per skill-in-step');
 assert.ok(land.labelDrift < 2, 'the label boxes drifted ' + land.labelDrift + 'px from the artifact; re-run tools/measure-labels.mjs');
 assert.ok(land.dotDrift < 2, 'a joint dot sits ' + land.dotDrift + 'px from its routed spot');
 assert.ok(land.hereLeft !== null, 'the you-are-here marker is missing');
 const hereBox = await page.locator('.map-here span').first().boundingBox();
 assert.ok(hereBox && hereBox.width <= 1, 'the you-are-here text should not be painted, it is ' + (hereBox && hereBox.width) + 'px wide');
 const hereAt = await page.evaluate(() => {
   const here = document.querySelector('.map-here');
   const net = document.getElementById('map-net');
   const L = window.SANGGUP_LANDSCAPE;
   const nr = net.getBoundingClientRect();
   const r = here.getBoundingClientRect();
   const x = ((r.x + r.width / 2 - nr.x) / nr.width) * L.box[0];
   const y = ((r.y + r.height / 2 - nr.y) / nr.height) * L.box[1];
   const self = L.skills['Self care'].at;
   return { d: Math.round(Math.hypot(x - self[0], y - self[1])) };
 });
 assert.ok(hereAt.d < 6, 'with nothing started the marker should rest on Self care, it is ' + hereAt.d + 'px away');
 assert.equal(land.nearest.length, 3, 'the nearest-three list should name three skills');
 assert.equal(land.statsText, '', 'the map still explains its own numbers under the picture');

 // map edit mode is behind ?edit and changes nothing by default
 await page.goto(url);
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.goto(url + '/?edit');
 await page.waitForTimeout(900);
 assert.equal(await page.locator('.map-edit').count(),1,'edit mode did not open');
 assert.match(await page.locator('#me-stats').innerText(),/Overlaps \d+ · straight-line crossings \d+ · wires through a tile \d+/);
 const outText = await page.locator('#me-out').inputValue();
 assert.equal(outText.split('\n').length,25,'the FIXED table should have one line per skill');
 assert.match(outText,/^  '[^']+': \[\d+, \d+\],$/m);
 // drag the tile through the same pointer path the browser uses
 const movedText = await page.evaluate(async () => {
  const tile = document.querySelector('.map-node-net[aria-label^="Swimming:"]');
  const net = document.getElementById('map-net');
  const r = net.getBoundingClientRect();
  const box = tile.getBoundingClientRect();
  const opts = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'touch', isPrimary: true });
  tile.dispatchEvent(new PointerEvent('pointerdown', opts(box.x + box.width / 2, box.y + box.height / 2)));
  net.dispatchEvent(new PointerEvent('pointermove', opts(r.x + r.width * 0.25, r.y + r.height * 0.8)));
  net.dispatchEvent(new PointerEvent('pointerup', opts(r.x + r.width * 0.25, r.y + r.height * 0.8)));
  await new Promise((res) => setTimeout(res, 200));
  return document.getElementById('me-out').value;
 });
 assert.notEqual(movedText, outText, 'the table did not follow the drag');
 assert.match(movedText, /'Swimming': \[\d+, \d+\]/);
 // dots drag the same way, and the counts follow the dragged dot
 const dotMoved = await page.evaluate(async () => {
  const dot = document.querySelector('.map-joint');
  const net = document.getElementById('map-net');
  const r = net.getBoundingClientRect();
  const box = dot.getBoundingClientRect();
  const before = document.getElementById('me-dots').value;
  const statsBefore = document.getElementById('me-stats').textContent;
  const o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 2, pointerType: 'touch', isPrimary: true });
  dot.dispatchEvent(new PointerEvent('pointerdown', o(box.x + box.width / 2, box.y + box.height / 2)));
  net.dispatchEvent(new PointerEvent('pointermove', o(r.x + r.width * 0.5, r.y + r.height * 0.3)));
  net.dispatchEvent(new PointerEvent('pointerup', o(r.x + r.width * 0.5, r.y + r.height * 0.3)));
  await new Promise((res) => setTimeout(res, 200));
  return { before, after: document.getElementById('me-dots').value, statsBefore, statsAfter: document.getElementById('me-stats').textContent };
 });
 assert.notEqual(dotMoved.after, dotMoved.before, 'the dots table did not follow the dot drag');
 assert.equal(dotMoved.after.split('\n').length, 22, 'the dots table should have one line per shared step');
 assert.notEqual(dotMoved.statsAfter, dotMoved.statsBefore, 'the counts did not respond to the dot move');

 await page.reload();
 await page.waitForTimeout(900);
 assert.equal(await page.locator('#me-out').inputValue(), movedText, 'the arrangement did not survive a reload');
 assert.equal(await page.locator('#me-dots').inputValue(), dotMoved.after, 'the dots did not survive a reload');
 await page.locator('#me-reset').click();
 await page.waitForTimeout(300);
 assert.equal(await page.locator('#me-out').inputValue(), outText, 'reset did not restore the committed layout');
 assert.equal(await page.locator('#me-dots').inputValue(), dotMoved.before, 'reset did not restore the committed dots');
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));

 // the map is one net: every path is on it, and nothing is left outside
 assert.equal(await page.locator('.map-node-net').count(),25);
 assert.equal(await page.locator('.map-joint').count(),22);
 assert.equal(await page.locator('.map-node-net.started').count(),0);
 assert.ok(await page.locator('.map-wires path').count()>=40);
 assert.equal(await page.locator('#map-summary, #map-where, #skill-map h2, .map-legend').count(),0,'the map view still explains itself');
 const cookingTile = page.locator('.map-node-net[aria-label^="Cooking:"]');
 assert.equal(await cookingTile.count(),1);
 assert.match(await cookingTile.innerText(),/Cooking/);
 assert.match(await cookingTile.innerText(),/0\/7/);
 assert.equal(await page.locator('#map-nodes').count(),0);
 // a joint lists the paths that share the step, and each row opens its path
 await page.locator('.map-joint').first().click();
 assert.match(await page.locator('#map-joint-detail').innerText(),/Conflict modes/);
 assert.equal(await page.locator('#map-joint-detail .joint-row').count(),3);
 assert.match(await page.locator('#map-joint-detail').innerText(),/8 of 10/);
 await page.locator('#map-joint-detail .joint-row').first().click();
 assert.match(await page.locator('#path-title').innerText(),/Decisions and priorities/);
 await page.locator('#back-to-tracks').click();
 await page.getByRole('button',{name:/^Cooking,/}).click();
 assert.equal(await page.locator('#skill-map[hidden]').count(),1);
 await page.getByRole('button',{name:'I did it',exact:true}).click();
 await page.locator('#map-btn').click();
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.match(await page.locator('.map-node-net[aria-label^="Cooking:"]').innerText(),/1\/7/);
 assert.equal(await page.locator('.map-node-net.started').count(),1);
 assert.match(await page.locator('.map-node-net[aria-label^="Cooking:"]').getAttribute('aria-label'),/1 of 7 stages done/);
 for(const width of [320,390,1280]){
 await page.setViewportSize({width,height:900});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 if(process.env.SCREENSHOT_DIR) await page.screenshot({path:`${process.env.SCREENSHOT_DIR}/sanggup-path-${width}.png`,fullPage:true});
 }
 // study group plan: create a plan, share link carries it, plan page renders and imports, import dedupes by id, check-in export reflects own progress only
 await page.goto(url);
 await openTile(page,/^Cooking,/);
 await page.locator('#plan-make').click();
 await page.locator('#plan-name-input').fill('Tuesday cooking group');
 await page.locator('#plan-perweek').fill('2');
 await page.getByRole('button',{name:'Create plan'}).click();
 await page.locator('.plan-card').first().waitFor();
 assert.equal(await page.locator('.plan-card').count(),1);
 assert.match(await page.locator('.plan-card').first().innerText(),/Tuesday cooking group/);
 assert.match(await page.locator('.plan-card').first().innerText(),/Week 1 of /);
 // the app builds share links against its published base on purpose, so a link
 // made on a phone works for a friend. The test must still exercise the server it
 // just started, not production: rewrite the origin and keep the payload.
 const shareRaw=await page.locator('.plan-card input[aria-label="Plan share link"]').inputValue();
 assert.match(shareRaw,/^https:\/\/vanipy\.com\/sanggup\/plan\/#/,'share links should carry the published base');
 const planHref=shareRaw.replace('https://vanipy.com/sanggup/',url+'/');
 assert.match(planHref,/plan\/#/);
 await page.goto(planHref);
 await page.locator('#plan-view:not([hidden])').waitFor();
 assert.match(await page.locator('#plan-name').innerText(),/Tuesday cooking group/);
 assert.match(await page.locator('#plan-meta').innerText(),/2 stages per week/);
 assert.equal(await page.locator('.week').count(),4);
 // week dates are local dates: the first week starts on the chosen start date, never the UTC day before
 const expectedFirst=await page.evaluate(()=>{const d=new Date();return d.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});});
 assert.match(await page.locator('.week h3').first().innerText(),new RegExp(expectedFirst.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
 await page.getByRole('button',{name:'Import this plan into my sanggup'}).click();
 await page.locator('#import-note a').click();
 await page.waitForFunction(()=>document.getElementById('path-title').textContent==='Cooking');
 assert.equal(await page.locator('.plan-card').count(),1); // imported plan dedupes against the one made on this device
 // a malformed plan link shows the readable error, never throws
 await page.goto(url+'/plan/#not-a-plan');
 await page.locator('#bad-link:not([hidden])').waitFor();
 // community starter kit: page renders with three copyable templates, and network stages link to it
 await page.goto(url+'/kit/');
 await page.locator('h1').waitFor();
 assert.match(await page.locator('h1').innerText(),/Community starter kit/);
 assert.equal(await page.locator('button.copy').count(),3);
 await page.goto(url+'/#network');
 await page.waitForFunction(()=>document.getElementById('path-title').textContent==='Network and community');
 assert.match(await page.locator('#stage-list').innerText(),/community starter kit/);
 assert.deepEqual(errors,[]);
 assert.equal(await page.evaluate(()=>window.noteExecuted),undefined);
 assert.deepEqual(errors,[]);
 console.log('PASS: planned tracks, ordered gates, code lookup, retry, safe notes, immediate refresh, full path, persistence, 320/390/1280 overflow, no runtime errors');
 } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
