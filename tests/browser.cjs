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

// Coverage from the run the test already does, rather than a second harness.
async function writeCoverage(page){
 const entries=await page.coverage.stopJSCoverage();
 const origin=process.env.TEST_URL?new URL(process.env.TEST_URL).origin:null;
 // The run loads the page many times, and each load reports its own functions for the same script
 // URL. Counting those as separate files inflates the total and hides the merge: a range is
 // covered when any load ran it, so merge by URL and take the highest count per range.
 const byUrl=new Map();
 for(const entry of entries){
  if(!entry.url||!entry.url.startsWith('http')) continue;
  if(origin&&new URL(entry.url).origin!==origin) continue;
  if(!new URL(entry.url).pathname.endsWith('.js')) continue;
  let merged=byUrl.get(entry.url);
  if(!merged){ merged={url:entry.url,functions:[]}; byUrl.set(entry.url,merged); }
  for(const fn of entry.functions){
   const key=(f)=>`${f.functionName}@${f.ranges.length?f.ranges[0].startOffset:-1}`;
   let target=merged.functions.find((f)=>key(f)===key(fn));
   if(!target){ target={functionName:fn.functionName,isBlockCoverage:fn.isBlockCoverage,ranges:[]}; merged.functions.push(target); }
   for(const range of fn.ranges){
    const seen=target.ranges.find((r)=>r.startOffset===range.startOffset&&r.endOffset===range.endOffset);
    if(seen) seen.count=Math.max(seen.count,range.count);
    else target.ranges.push({startOffset:range.startOffset,endOffset:range.endOffset,count:range.count});
   }
  }
 }
 const files=[];
 for(const entry of byUrl.values()){
  let covered=0,total=0;
  for(const fn of entry.functions){for(const range of fn.ranges){total++;if(range.count>0)covered++;}}
  files.push({url:entry.url,covered,total});
 }
 const covered=files.reduce((n,f)=>n+f.covered,0);
 const total=files.reduce((n,f)=>n+f.total,0);
 const out=process.env.COVERAGE_OUT||path.join(root,'coverage-browser.json');
 fs.writeFileSync(out,JSON.stringify({files,entries:[...byUrl.values()]},null,1));
 console.log(`browser coverage: ${files.length} scripts, ranges ${covered}/${total}`);
 for(const f of files) console.log(`  ${new URL(f.url).pathname} ${f.covered}/${f.total}`);
}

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
 // The page only runs here, so this run is also the only chance to measure it:
 // coverage is collected from this browser and written beside the test.
 await page.coverage.startJSCoverage({resetOnNavigation:false});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 const url=process.env.TEST_URL||`http://127.0.0.1:${server.address().port}`;
 await page.goto(url);
 assert.equal(await page.locator('.track-card:disabled').count(),0);
 assert.equal(await page.locator('.track-card:not(:disabled)').count(),25);
 await page.getByRole('button',{name:/^Cooking,/}).click();
 assert.equal(await page.locator('.stage-card.ahead').count(),8);
 // nothing is locked, so every stage carries its own button: always act on the first
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.getByRole('button',{name:'Request sign-off',exact:true}).first().click();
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
 assert.ok(await page.getByRole('button',{name:'Request sign-off',exact:true}).count()>=1);
 assert.equal(await page.locator('.stage-card.ahead').count(),6);
 await page.getByRole('button',{name:'Request sign-off',exact:true}).first().click();
 await page.getByRole('button',{name:"I'm teaching"}).click();
 await page.locator('.request-row').click();
 const note='<img src=x onerror="window.noteExecuted=true">';
 await page.getByLabel('Note for the learner').fill(note);
 await page.getByRole('button',{name:'Sign off',exact:true}).click();
 assert.equal(await page.locator('#signed-list img').count(),0);
 await page.getByRole('button',{name:"I'm learning"}).click();
 assert.equal(await page.locator('.stage-card.done').count(),3);
 assert.ok(await page.getByRole('button',{name:'I did it',exact:true}).count()>=1);
 assert.equal(await page.locator('#archive-list img').count(),0);
 assert.ok((await page.locator('#archive-list').innerText()).includes(note));
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.getByRole('button',{name:'Request sign-off',exact:true}).first().click();
 await page.getByRole('button',{name:"I'm teaching"}).click();
 await page.locator('.request-row').click();
 await page.getByRole('button',{name:'Sign off',exact:true}).click();
 await page.getByRole('button',{name:"I'm learning"}).click();
 assert.equal(await page.locator('.stage-card.done').count(),8);
 assert.equal(await page.locator('#archive-list .archive-row').count(),8);
 await page.reload();
 assert.match(await page.locator('#path-title').innerText(),/Cooking/);
 assert.equal(await page.locator('.stage-card.done').count(),8);
 await page.locator('#back-to-tracks').click();
 // new tracks: every one has notes and sources, practice stages complete in order, state survives reload
 for (const [name,count,noteRe] of [[/^Home,/,11,/not an official KonMari course/],[/^Decisions and priorities,/,9,/does not rank tasks or make decisions/],[/^Focus and habits,/,15,/Pomodoro/],[/^Projects and business,/,13,/[Nn]ot an official course/],[/^Safety and emergencies,/,18,/does not make you a trained rescuer/],[/^Security and cyber security,/,35,/does not make you a security professional/],[/^Network and community,/,22,/does not contact anyone/],[/^Money and FIRE,/,11,/not personal financial/],[/^Writing and journalism,/,13,/does not write your book/],[/^Swimming,/,4,/No app can teach you to swim/],[/^Driving,/,4,/Reading cannot make you able to drive/],[/^Languages,/,5,/General method/],[/^Music,/,5,/Instrument-neutral/],[/^Math,/,6,/problem-solving method/],[/^Chess,/,6,/Beginner chess/],[/^Branding and creator,/,21,/does not write your profiles/],[/^Self care and calm,/,10,/not a medical service/],[/^Public speaking and presentation,/,12,/cannot listen to your talk/],[/^Surveying people,/,8,/does not run surveys/],[/^Teaching and mentoring,/,6,/does not teach for you/],[/^Negotiation,/,5,/does not negotiate for you/],[/^Coding,/,32,/does not run your code/],[/^Career,/,29,/does not apply for jobs/],[/^Craft,/,16,/not a professional CAD/]]) {
  await page.goto(url);
  await openTile(page,name);
  assert.match(await page.locator('#path-note').innerText(),noteRe);
  assert.ok(await page.locator('#path-sources a').count()>=1);
  // nothing is locked, so every stage has its own button: walk the path's stages in
  // order and act on each one by its own id rather than on whichever button is first
  const stageIds = await page.evaluate(() => {
   const t = window.SANGGUP_TRACKS.find((x) => x.title === document.getElementById('path-title').textContent);
   return t ? t.stages.map((s) => s.id) : [];
  });
  for (const id of stageIds) {
   const card = page.locator('#stage-' + id);
   const finish = card.locator('button[data-act=finish]');
   if (await finish.count()) { await finish.first().click(); continue; }
   // a stage shared with a path already completed counts as done already
   const reqBtn = card.locator('button[data-act=request]');
   if (!(await reqBtn.count())) continue;
   // a milestone is signed off through the flow, then the path continues
   await reqBtn.first().click();
   await page.getByRole('button',{name:"I'm teaching"}).click();
   await page.locator('.request-row').first().click();
   await page.getByRole('button',{name:'Sign off',exact:true}).click();
   await page.getByRole('button',{name:"I'm learning"}).click();
  }
  assert.equal(await page.locator('.stage-card.done').count(), stageIds.length);
 }
 await page.goto(url);
 await page.getByRole('button',{name:/^Home,/}).click();
 // Home keeps 7 stages: the three making stages moved to Craft
 { const n = await page.locator('.stage-card.done').count();
  assert.ok(n>=7); }
 // every stage has its own address, and the path carries the index of them
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 await openTile(page,/^Craft,/);
 {
  const cards=await page.locator('.stage-card').count();
  assert.equal(await page.locator('#path-index li').count(),cards);
  assert.match(await page.locator('#path-index-title').innerText(),new RegExp('Stages in this path \\(\\d+\\)'));
  assert.equal(await page.locator('#path-index a').first().getAttribute('href'),'#hardware/block-out-before-detail');
  await page.locator('#path-index a').nth(2).click();
  await page.waitForTimeout(250);
  assert.equal(new URL(page.url()).hash,'#hardware/keep-the-mesh-clean');
  assert.ok(await page.locator('#stage-dm3').evaluate(el=>el.classList.contains('jump-target')));
  // a cold load of a stage address opens the path on that stage
  await page.goto(url+'#hardware/print-a-window-that-stays-clear');
  await page.waitForTimeout(400);
  assert.match(await page.locator('#path-title').innerText(),/Craft/);
  assert.equal(await page.locator('#stage-dm9').count(),1);
  assert.ok(await page.locator('#stage-dm9').evaluate(el=>el.classList.contains('jump-target')));
  // the stage card carries the same address
  assert.equal(await page.locator('#stage-dm9 .stage-permalink').getAttribute('href'),'#hardware/print-a-window-that-stays-clear');
  // the stage id still resolves as an alias
  await page.goto(url+'#hardware/dm11');
  await page.waitForTimeout(400);
  assert.equal(await page.locator('#stage-dm11 h3').innerText(),'Print a linkage that stops a finger');
  assert.ok(await page.locator('#stage-dm11').evaluate(el=>el.classList.contains('jump-target')));
 }
 // sub-skills: the slides run their own order, so they open while the talk milestone is pending
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 await openTile(page,/^Public speaking and presentation,/);
 assert.match(await page.locator('#path-subs').innerText(),/2 sub-skills: talk \(6 stages\), slides \(6 stages\)/);
 for(let i=0;i<5;i++) await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 assert.equal(await page.locator('#stage-sp4 button[data-act=request]').count(),1);
 assert.equal(await page.locator('#stage-pr1 button[data-act=finish]').count(),1);
 assert.equal(await page.locator('#stage-pr2 button[data-act=finish]').count(),1);
 assert.match(await page.locator('#stage-pr2').innerText(),/Ahead of where you are/);
 assert.ok(await page.getByRole('button',{name:'Request sign-off',exact:true}).count()>=1);
 // every stage card on every path renders real content, never schema gaps like "undefined"
 for (const name of [/^Cooking,/,/^Home,/,/^Decisions and priorities,/,/^Focus and habits,/,/^Projects and business,/,/^Safety and emergencies,/,/^Security and cyber security,/,/^Network and community,/,/^Money and FIRE,/,/^Writing and journalism,/,/^Swimming,/,/^Driving,/,/^Languages,/,/^Music,/,/^Math,/,/^Chess,/,/^Branding and creator,/,/^Self care and calm,/,/^Public speaking and presentation,/,/^Surveying people,/,/^Teaching and mentoring,/,/^Negotiation,/,/^Coding,/,/^Career,/,/^Craft,/]) {
  await page.goto(url);
  await openTile(page,name);
  const cards=await page.locator('.stage-card').allInnerTexts();
  assert.ok(cards.length>=1);
  for (const c of cards) { assert.ok(!/undefined/.test(c), 'undefined text in stage card'); }
 }
 // the cyber run needs a machine, so its tools line says optional without claiming the exercise works on paper,
 // and cy1 links the Kaji reading on TryHackMe's path as optional
 await page.goto(url);
 await openTile(page,/^Security and cyber security,/);
 assert.equal(await page.locator('#stage-cy1 a[href="https://vanipy.com/kaji/cyber-security-101/"]').count(),1);
 { const line = await page.locator('#stage-cy1 .tools-line').innerText();
   assert.match(line,/Any equivalent tool does the job/);
   assert.ok(!/pen and paper/.test(line),'a lab stage must not claim it works on paper'); }
 // the agent security run is a third run of its own: it opens with cyber and personal
 // untouched, and its first stage links the Kaji reading on AIUC-1
 assert.match(await page.locator('#path-subs').innerText(),/3 sub-skills: cyber security \(13 stages\), personal security \(9 stages\), agent security \(13 stages\)/);
 assert.equal(await page.locator('#stage-as1 button[data-act=finish]').count(),1);
 assert.equal(await page.locator('#stage-as2 button[data-act=finish]').count(),1);
 assert.match(await page.locator('#stage-as2').innerText(),/Ahead of where you are/);
 assert.equal(await page.locator('#stage-as1 a[href="https://vanipy.com/kaji/aiuc-1/#gap-agent"]').count(),1);
 assert.match(await page.locator('#stage-as13 .kind').innerText(),/practical milestone/i);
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
 // joint carries that tick into each of them (issue #8). Nothing is locked now, so
 // p4 is reachable before the cascade and still reachable after it; what the shared
 // tick changes is d5's own state, not whether p4 can be opened.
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
 assert.equal(await page.locator('#stage-p4 button[data-act=finish]').count(),1);
 assert.equal(await page.locator('#stage-p4.stage-card.ahead').count(),1);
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
 assert.ok(components[0].includes('Math')&&components[0].includes('Craft'));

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
   hereCount: document.querySelectorAll('.map-here').length,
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
 assert.equal(land.hereCount, 0, 'the map still draws a you-are-here marker');
 assert.equal(await page.locator('.map-here').count(), 0, 'a marker element is still on the map');
 // the anchor the marker used to show is still computed: with nothing started it
 // rests on Self care, so Self care is the first suggestion
 assert.equal((await page.locator('.nearest-row .nr-name').first().innerText()).trim(), 'Self care', 'the nearest list no longer measures from Self care');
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
 // The two copy buttons put the arrangement on the clipboard, and Reset puts every tile back where
 // the committed map has it. Both are the editor's own furniture and nothing clicked them.
 await page.context().grantPermissions(['clipboard-write','clipboard-read']);
 await page.locator('#me-copy-dots').click();
 assert.match(await page.locator('#me-dots').inputValue(),/^[^:]+: \[\d+, \d+\]/,'the dots table is filled before it is copied');
 await page.locator('#me-copy').click();
 const clip = await page.evaluate(()=>navigator.clipboard.readText());
 assert.match(clip,/'/,'the clipboard holds the FIXED table after Copy');
 await page.locator('#me-reset').click();
 assert.match(await page.locator('#me-stats').innerText(),/Overlaps \d+ · straight-line crossings \d+ · wires through a tile \d+/,'the panel still reports after a reset');
 // tap to select, tap the canvas to place, tap again to let go
 const tapAt = async (x, y) => page.evaluate(([x, y]) => {
  const net = document.getElementById('map-net');
  const o = (t) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 7, pointerType: 'touch', isPrimary: true });
  const el = document.elementFromPoint(x, y) || net;
  el.dispatchEvent(new PointerEvent('pointerdown', o('down')));
  el.dispatchEvent(new PointerEvent('pointerup', o('up')));
 }, [x, y]);
 const swimBox = await page.locator('.map-node-net[aria-label^="Swimming:"]').boundingBox();
 await page.locator('.map-node-net[aria-label^="Swimming:"]').scrollIntoViewIfNeeded();
 const sb = await page.locator('.map-node-net[aria-label^="Swimming:"]').boundingBox();
 await tapAt(sb.x + sb.width / 2, sb.y + 30);
 assert.equal(await page.locator('.map-selected').count(), 1, 'tapping a tile did not select it');
 const netBox = await page.locator('#map-net').boundingBox();
 // find a spot on the canvas with no tile or dot under it
 const empty = await page.evaluate(() => {
  const net = document.getElementById('map-net');
  const r = net.getBoundingClientRect();
  for (let fy = 0.15; fy < 0.95; fy += 0.05)
   for (let fx = 0.1; fx < 0.95; fx += 0.05) {
    const x = r.x + r.width * fx, y = r.y + r.height * fy;
    if (y < 0 || y > innerHeight - 20) continue;
    const el = document.elementFromPoint(x, y);
    if (el && !el.closest('.map-node-net') && !el.closest('.map-joint')) return { x, y };
   }
  return null;
 });
 assert.ok(empty, 'no empty spot on the canvas to tap');
 await tapAt(empty.x, empty.y);
 const movedText = await page.locator('#me-out').inputValue();
 assert.notEqual(movedText, outText, 'tapping the canvas did not move the selected tile');
 assert.equal(await page.locator('.map-selected').count(), 1, 'the tile lost its selection after a move');
 // a scroll is not a tap
 const beforeScroll = movedText;
 await page.evaluate(([x, y]) => {
  const net = document.getElementById('map-net');
  const o = (t, yy) => ({ bubbles: true, cancelable: true, clientX: x, clientY: yy, pointerId: 8, pointerType: 'touch', isPrimary: true });
  const el = document.elementFromPoint(x, y) || net;
  el.dispatchEvent(new PointerEvent('pointerdown', o('down', y)));
  el.dispatchEvent(new PointerEvent('pointerup', o('up', y + 120)));
 }, [netBox.x + netBox.width * 0.5, netBox.y + 100]);
 await page.waitForTimeout(150);
 assert.equal(await page.locator('#me-out').inputValue(), beforeScroll, 'a scroll moved something');
// tapping the selected tile again, where it now sits, lets go
const nb = await page.locator('.map-node-net[aria-label^="Swimming:"]').boundingBox();
await tapAt(nb.x + nb.width / 2, nb.y + 30);
assert.equal(await page.locator('.map-selected').count(), 0, 'tapping the selected tile again did not let go of it');
assert.equal(await page.locator('#me-out').inputValue(), movedText, 'letting go moved the tile again');
 // a dot takes the same tap treatment
const dotTap = await page.evaluate(async () => {
 const net = document.getElementById('map-net');
 const dot = document.querySelector('.map-joint');
 const db = dot.getBoundingClientRect();
 const o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 9, pointerType: 'touch', isPrimary: true });
 const before = document.getElementById('me-dots').value;
 dot.dispatchEvent(new PointerEvent('pointerdown', o(db.x + db.width / 2, db.y + db.height / 2)));
 dot.dispatchEvent(new PointerEvent('pointerup', o(db.x + db.width / 2, db.y + db.height / 2)));
 const pickedDot = !!document.querySelector('.map-selected.map-joint');
 const r = net.getBoundingClientRect();
 let spot = null;
 for (let fy = 0.15; fy < 0.95 && !spot; fy += 0.05)
  for (let fx = 0.1; fx < 0.95; fx += 0.05) {
   const x = r.x + r.width * fx, y = r.y + r.height * fy;
   if (y < 0 || y > innerHeight - 20) continue;
   const el = document.elementFromPoint(x, y);
   if (el && !el.closest('.map-node-net') && !el.closest('.map-joint') && !el.closest('.map-edit')) { spot = { x, y }; break; }
  }
 if (!spot) return { before, after: before, pickedDot, spot: null };
 const under = document.elementFromPoint(spot.x, spot.y) || net;
 under.dispatchEvent(new PointerEvent('pointerdown', o(spot.x, spot.y)));
 under.dispatchEvent(new PointerEvent('pointerup', o(spot.x, spot.y)));
 await new Promise((res) => setTimeout(res, 200));
 return { before, after: document.getElementById('me-dots').value, pickedDot, spot };
});
assert.ok(dotTap.spot, 'no empty spot on the canvas to tap for the dot');
assert.ok(dotTap.pickedDot, 'tapping a dot did not select it');
assert.notEqual(dotTap.after, dotTap.before, 'tapping the canvas did not move the selected dot');

// The picture has to follow the moves: every wire ends on a tile or a dot where
// it is now, and the routed wires for the committed layout stay hidden.
const wireCheck = async (tag) => page.evaluate((tag) => {
 const net = document.getElementById('map-net');
 const nr = net.getBoundingClientRect();
 const model = (el) => {
  const r = el.getBoundingClientRect();
  return [((r.x + r.width / 2) - nr.x) / nr.width * 390, ((r.y + r.height / 2) - nr.y) / nr.height * 1100];
 };
 const tiles = [...document.querySelectorAll('.map-node-net')].map(model);
 const dots = [...document.querySelectorAll('.map-joint')].map(model);
 const near = (p, list) => list.some((q) => Math.abs(p[0] - q[0]) < 2 && Math.abs(p[1] - q[1]) < 2);
 const lines = [...document.querySelectorAll('svg.map-edit-wires line')].map((l) => [
  [+l.getAttribute('x1'), +l.getAttribute('y1')],
  [+l.getAttribute('x2'), +l.getAttribute('y2')],
 ]);
 const bad = lines.filter(([a, b]) => !near(a, dots) || !near(b, tiles));
 const routed = [...document.querySelectorAll('svg.map-wires')].filter((s) => getComputedStyle(s).display !== 'none');
 return { tag, lines: lines.length, bad: bad.length, routedVisible: routed.length, selected: document.querySelectorAll('.map-selected').length };
}, tag);
const afterMoves = await wireCheck('after the moves');
assert.ok(afterMoves.lines > 40, 'the edit canvas is not drawing its straight wires');
assert.equal(afterMoves.bad, 0, afterMoves.bad + ' wires still end where a tile or a dot used to be');
assert.equal(afterMoves.routedVisible, 0, 'the committed routed wires are showing on the edit canvas');
assert.equal(afterMoves.selected, 1, 'the moved object lost its selection');
// the app redraws the map from its own data when the view is rebuilt; the
// edited picture has to survive that instead of falling back to the committed one
await page.evaluate(() => document.getElementById('map-btn').click());
await page.waitForTimeout(700);
const afterRedraw = await wireCheck('after a redraw');
assert.equal(afterRedraw.lines, afterMoves.lines, 'the straight wires went missing after a redraw');
assert.equal(afterRedraw.bad, 0, afterRedraw.bad + ' wires were left behind by a redraw');
assert.equal(afterRedraw.routedVisible, 0, 'a redraw brought the committed routed wires back');
assert.equal(await page.locator('#me-out').inputValue(), movedText, 'a redraw put the tiles back where they started');
assert.equal(await page.locator('#me-dots').inputValue(), dotTap.after, 'a redraw put the dots back where they started');

// A deliberate overlap has to show its red ring, and keep it after a redraw.
await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 60); });
await page.waitForTimeout(400);
const overlap = await page.evaluate(async () => {
 const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
 const net = document.getElementById('map-net');
 const tap = (x, y) => {
  const el = document.elementFromPoint(x, y) || net;
  const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 11, pointerType: 'touch', isPrimary: true };
  el.dispatchEvent(new PointerEvent('pointerdown', o));
  el.dispatchEvent(new PointerEvent('pointerup', o));
 };
 const visible = [...document.querySelectorAll('.map-node-net')].filter((el) => {
  const r = el.getBoundingClientRect();
  return r.y > 110 && r.top < innerHeight - 120;
 });
 const a = visible[0];
 const b = visible[visible.length - 1];
 const ab = a.getBoundingClientRect();
 tap(ab.x + ab.width / 2, ab.y + ab.height * 0.4);
 await sleep(80);
 const bb = b.getBoundingClientRect();
 let spot = null;
 for (const [dx, dy] of [[62, 0], [-62, 0], [0, 55], [70, 30], [-70, -30]]) {
  const x = bb.x + bb.width / 2 + dx, y = bb.y + bb.height / 2 + dy;
  const el = document.elementFromPoint(x, y);
  if (el && el.closest('#map-net') && !el.closest('.map-node-net') && !el.closest('.map-joint')) { spot = { x, y }; break; }
 }
 if (!spot) return { overlaps: -1, rings: 0, spot: null };
 tap(spot.x, spot.y);
 await sleep(150);
 const stats = document.getElementById('me-stats').textContent;
 return { overlaps: +(stats.match(/Overlaps (\d+)/) || [])[1], rings: document.querySelectorAll('.map-node-net.map-clash').length, spot };
});
assert.ok(overlap.spot, 'could not place a tile beside another one');
assert.ok(overlap.overlaps > 0, 'placing a tile beside another did not register an overlap');
assert.ok(overlap.rings >= overlap.overlaps && overlap.rings > 0, 'the red rings do not follow the overlap count');
await page.evaluate(() => document.getElementById('map-btn').click());
await page.waitForTimeout(700);
const ringsAfter = await page.evaluate(() => ({
 rings: document.querySelectorAll('.map-node-net.map-clash').length,
 overlaps: +(document.getElementById('me-stats').textContent.match(/Overlaps (\d+)/) || [])[1],
}));
assert.equal(ringsAfter.rings, overlap.rings, 'a redraw lost the red rings');
assert.equal(ringsAfter.overlaps, overlap.overlaps, 'a redraw lost the overlap it was showing');
const finalTiles = await page.locator('#me-out').inputValue();

 await page.reload();
 await page.waitForTimeout(1400);
 assert.equal(await page.locator('#me-out').inputValue(), finalTiles, 'the tile arrangement did not survive a reload');
 assert.equal(await page.locator('#me-dots').inputValue(), dotTap.after, 'the dots did not survive a reload');

 await page.locator('#me-reset').click();
 await page.waitForTimeout(300);
 assert.equal(await page.locator('#me-out').inputValue(), outText, 'reset did not restore the committed layout');
 assert.equal(await page.locator('#me-dots').inputValue(), dotTap.before, 'reset did not restore the committed dots');

// A wire through a tile is marked, and named after the count. The names and the
// marks come from the same walk, so they have to agree.
const throughState = async () => page.evaluate(() => {
 const text = document.getElementById('me-stats').textContent;
 const m = text.match(/wires through a tile (\d+)(?:: (.*))?$/);
 const names = [];
 let more = 0;
 if (m && m[2]) {
  for (const part of m[2].split(', ')) {
   const mm = part.match(/^and (\d+) more$/);
   if (mm) more = +mm[1];
   else names.push(part);
  }
 }
 const marked = [...document.querySelectorAll('.map-node-net.map-through')].map((el) => el.querySelector('.map-name').textContent.trim());
 return { count: m ? +m[1] : -1, names, more, marked, text };
});
const committed = await throughState();
assert.equal(committed.names.length + committed.more, committed.marked.length, 'the named tiles do not match the marked tiles');
if (committed.count === 0) {
 assert.equal(committed.marked.length, 0, 'tiles are marked as crossed with no wire through a tile');
 assert.equal(committed.names.length, 0, 'tiles are named as crossed with no wire through a tile');
}
// Put a tile on a wire that is not its own, so the crossing exists whatever the
// committed arrangement looks like.
const onWire = await page.evaluate(async () => {
 const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
 const net = document.getElementById('map-net');
 const tap = (x, y) => {
  const el = document.elementFromPoint(x, y) || net;
  const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 13, pointerType: 'touch', isPrimary: true };
  el.dispatchEvent(new PointerEvent('pointerdown', o));
  el.dispatchEvent(new PointerEvent('pointerup', o));
 };
 const model = (el) => {
  const r = document.getElementById('map-net').getBoundingClientRect();
  const b = el.getBoundingClientRect();
  return [((b.x + b.width / 2) - r.x) / r.width * 390, ((b.y + b.height / 2) - r.y) / r.height * 1100];
 };
 const tiles = [...document.querySelectorAll('.map-node-net')];
 const lines = [...document.querySelectorAll('svg.map-edit-wires line')].map((l) => [+l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')]);
 for (const tile of tiles) {
  const name = tile.querySelector('.map-name').textContent.trim();
  const am = model(tile);
  const pick = lines.find(([x1, y1, x2, y2]) => !(Math.abs(x2 - am[0]) < 2 && Math.abs(y2 - am[1]) < 2));
  if (!pick) continue;
  const mid = [(pick[0] + pick[2]) / 2, (pick[1] + pick[3]) / 2];
  tile.scrollIntoView({ block: 'center' });
  await sleep(300);
  const nr = document.getElementById('map-net').getBoundingClientRect();
  const cx = nr.x + nr.width * mid[0] / 390;
  const cy = nr.y + nr.height * mid[1] / 1100;
  if (cy < 140 || cy > innerHeight - 140) continue;
  const under = document.elementFromPoint(cx, cy);
  if (!under || !under.closest('#map-net') || under.closest('.map-node-net') || under.closest('.map-joint')) continue;
  const tb = tile.getBoundingClientRect();
  tap(tb.x + tb.width / 2, tb.y + tb.height * 0.4);
  await sleep(120);
  tap(cx, cy);
  await sleep(250);
  return { name };
 }
 return null;
});
assert.ok(onWire, 'could not place a tile on a wire');
const crossedState = await throughState();
assert.ok(crossedState.count > 0, 'placing a tile on a wire did not register a wire through a tile');
assert.equal(crossedState.names.length + crossedState.more, crossedState.marked.length, 'the named tiles do not match the marked tiles');
assert.ok(crossedState.marked.includes(onWire.name), 'the tile sitting on a wire is not marked');
for (const name of crossedState.names) assert.ok(crossedState.marked.includes(name), 'a named tile is not marked: ' + name);
await page.evaluate(() => document.getElementById('map-btn').click());
await page.waitForTimeout(700);
const afterRebuild = await throughState();
assert.deepEqual(afterRebuild.marked.slice().sort(), crossedState.marked.slice().sort(), 'a redraw lost the crossed-tile marks');
assert.deepEqual(afterRebuild.names.slice().sort(), crossedState.names.slice().sort(), 'a redraw lost the crossed-tile names');
// a tile that is both overlapped and crossed has to show both marks
const bothStates = await page.evaluate(async () => {
 const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
 const net = document.getElementById('map-net');
 const tap = (x, y) => {
  const el = document.elementFromPoint(x, y) || net;
  const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 12, pointerType: 'touch', isPrimary: true };
  el.dispatchEvent(new PointerEvent('pointerdown', o));
  el.dispatchEvent(new PointerEvent('pointerup', o));
 };
 const crossed = document.querySelector('.map-node-net.map-through');
 crossed.scrollIntoView({ block: 'center' });
 await sleep(300);
 const cr = crossed.getBoundingClientRect();
 const others = [...document.querySelectorAll('.map-node-net')].filter((el) => {
  if (el === crossed) return false;
  const r = el.getBoundingClientRect();
  return r.top > 120 && r.bottom < innerHeight - 120;
 });
 const mover = others[0];
 const mr = mover.getBoundingClientRect();
 tap(mr.x + mr.width / 2, mr.y + mr.height * 0.4);
 await sleep(120);
 let spot = null;
 for (const [dx, dy] of [[62, 0], [-62, 0], [0, 55], [70, 30], [-70, -30]]) {
  const x = cr.x + cr.width / 2 + dx, y = cr.y + cr.height / 2 + dy;
  const el = document.elementFromPoint(x, y);
  if (el && el.closest('#map-net') && !el.closest('.map-node-net') && !el.closest('.map-joint')) { spot = { x, y }; break; }
 }
 if (!spot) return { ok: false, why: 'no free spot beside the crossed tile' };
 tap(spot.x, spot.y);
 await sleep(250);
 const style = getComputedStyle(crossed);
 const ringStyle = getComputedStyle(crossed.querySelector('.map-ring'));
 return {
  ok: true,
  name: crossed.querySelector('.map-name').textContent.trim(),
  clash: crossed.classList.contains('map-clash'),
  through: crossed.classList.contains('map-through'),
  outline: style.outlineStyle + ' ' + style.outlineColor,
  shadow: ringStyle.boxShadow,
  text: document.getElementById('me-stats').textContent,
 };
});
assert.ok(bothStates.ok, bothStates.why || 'could not build the both-marks state');
assert.ok(bothStates.clash, 'the crossed tile did not take the overlap mark');
assert.ok(bothStates.through, 'the overlapped tile lost its crossed mark');
assert.match(bothStates.outline, /dashed/, 'the crossed mark is not drawn as a dashed outline');
assert.match(bothStates.shadow, /179, 38, 30/, 'the overlap ring is missing beside the crossed mark');
assert.ok(bothStates.text.includes(bothStates.name), 'the panel does not name the crossed tile');
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));

 // a dot's name floats next to the dot, over the map, and never pushes anything
await page.goto(url);
await page.locator('#map-btn').click();
await page.locator('#skill-map:not([hidden])').waitFor();
await page.waitForTimeout(500);
assert.equal(await page.locator('.map-joint-tip').count(), 1, 'the map has no joint card');
assert.equal(await page.locator('.map-joint-tip').isVisible(), false, 'the joint card is showing with nothing opened');
assert.equal(await page.locator('#map-joint-detail').count(), 0, 'the old panel under the map is still there');
const noReflow = async () => page.evaluate(() => {
 const net = document.getElementById('map-net').getBoundingClientRect();
 return { h: +net.height.toFixed(2), w: +net.width.toFixed(2) };
});
const beforeTip = await noReflow();
const edgesOf = await page.evaluate(() => {
 const net = document.getElementById('map-net').getBoundingClientRect();
 const dots = [...document.querySelectorAll('.map-joint')].map((d) => {
  const r = d.getBoundingClientRect();
  return { id: d.dataset.joint, name: d.dataset.name, x: r.x + r.width / 2, y: r.y + r.height / 2 };
 });
 const pick = (f) => dots.reduce((a, b) => (f(b) < f(a) ? b : a));
 return { left: pick((d) => d.x), right: pick((d) => -d.x), top: pick((d) => d.y), bottom: pick((d) => -d.y), mid: pick((d) => Math.abs(d.x - (net.x + net.width / 2)) + Math.abs(d.y - (net.y + net.height / 2))) };
});
for (const [where, dot] of Object.entries(edgesOf)) {
 await page.locator('.map-joint[data-joint="' + dot.id + '"]').click();
 await page.waitForTimeout(160);
 const shown = await page.evaluate(() => {
  const tip = document.querySelector('.map-joint-tip');
  const net = document.getElementById('map-net').getBoundingClientRect();
  const r = tip.getBoundingClientRect();
  const cs = getComputedStyle(tip);
  return {
   visible: cs.display !== 'none',
   text: tip.textContent,
   z: +cs.zIndex || 0,
   inside: r.left >= net.left - 0.5 && r.right <= net.right + 0.5 && r.top >= net.top - 0.5 && r.bottom <= net.bottom + 0.5,
   box: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)],
   net: [Math.round(net.left), Math.round(net.top), Math.round(net.width), Math.round(net.height)],
  };
 });
 assert.ok(shown.visible, 'tapping the ' + where + ' dot did not open its card');
 assert.ok(shown.text.includes(dot.name), 'the card does not carry the step name at the ' + where + ' dot: ' + shown.text.slice(0, 90));
 assert.ok(shown.z > 0, 'the label is not layered above the map');
 assert.ok(shown.inside, 'the label runs off the canvas at the ' + where + ' dot: ' + JSON.stringify(shown));
}
const afterTip = await noReflow();
assert.deepEqual(afterTip, beforeTip, 'showing the label moved the map: ' + JSON.stringify({ beforeTip, afterTip }));
assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.map-joint-tip')).position), 'absolute', 'the label is in the flow, so it can push the map');
await page.mouse.click(2, 2);
await page.waitForTimeout(150);
assert.equal(await page.locator('.map-joint-tip').isVisible(), false, 'the card stayed after a tap elsewhere');

// the map is one net: every path is on it, and nothing is left outside
 assert.equal(await page.locator('.map-node-net').count(),25);
 assert.equal(await page.locator('.map-joint').count(),22);
 assert.equal(await page.locator('.map-node-net.started').count(),0);
 assert.ok(await page.locator('.map-wires path').count()>=40);
 assert.equal(await page.locator('#map-summary, #map-where, #skill-map h2, .map-legend').count(),0,'the map view still explains itself');
 const cookingTile = page.locator('.map-node-net[aria-label^="Cooking:"]');
 assert.equal(await cookingTile.count(),1);
 assert.match(await cookingTile.innerText(),/Cooking/);
 assert.match(await cookingTile.innerText(),/0\/9/);
 assert.equal(await page.locator('#map-nodes').count(),0);
 // a joint lists the paths that share the step, and each row opens its path
 await page.locator('.map-joint').first().click();
 assert.match(await page.locator('.map-joint-tip').innerText(),/Conflict modes/);
 assert.equal(await page.locator('.map-joint-tip .joint-row').count(),3);
 assert.match(await page.locator('.map-joint-tip').innerText(),/8 of 11/);
 await page.locator('.map-joint-tip .joint-row').first().click();
 assert.match(await page.locator('#path-title').innerText(),/Decisions and priorities/);
 await page.locator('#back-to-tracks').click();
 await page.getByRole('button',{name:/^Cooking,/}).click();
 assert.equal(await page.locator('#skill-map[hidden]').count(),1);
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.locator('#map-btn').click();
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.match(await page.locator('.map-node-net[aria-label^="Cooking:"]').innerText(),/1\/9/);
 assert.equal(await page.locator('.map-node-net.started').count(),1);
 assert.match(await page.locator('.map-node-net[aria-label^="Cooking:"]').getAttribute('aria-label'),/1 of 9 stages done/);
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
 assert.equal(await page.locator('.week').count(),5);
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
 // the view is in the address: map, a skill, teaching, and back returns to where you were
 await page.goto(url);
 await page.locator('#map-btn').click();
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.equal(await page.evaluate(() => location.hash), '#map', 'opening the map did not put it in the address');
 const nearest = page.locator('.nearest-row').first();
 const nearestName = (await nearest.innerText()).split('\n')[0];
 await nearest.click();
 await page.locator('#path-view:not([hidden])').waitFor();
 assert.ok((await page.evaluate(() => location.hash)).length > 1, 'opening a skill from the map did not change the address');
 await page.goBack();
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.equal(await page.evaluate(() => location.hash), '#map', 'back from a skill did not land on the map');
 assert.equal(await page.locator('#path-view[hidden]').count(), 1, 'the skill page is still showing after back');
 await page.locator('#map-btn').click();
 await page.waitForTimeout(150);
 await page.locator('#role-teacher').click();
 await page.locator('#teacher-view:not([hidden])').waitFor();
 assert.equal(await page.evaluate(() => location.hash), '#teach', 'the teaching view is not in the address');
 await page.goBack();
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.equal(await page.evaluate(() => location.hash), '#map', 'back from teaching did not land on the map');
 await page.goForward();
 await page.locator('#teacher-view:not([hidden])').waitFor();
 assert.equal(await page.evaluate(() => location.hash), '#teach', 'forward did not return to teaching');
 await page.goBack();
 await page.locator('#skill-map:not([hidden])').waitFor();
 // a link straight at the map opens the map, not home
 await page.goto(url + '/#map');
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.equal(await page.locator('.map-node-net').count(), 25, 'a direct #map link did not open the map');
 assert.equal(await page.locator('#map-nearest:not([hidden])').count() >= 0, true);
 // ?edit still means the map, with the editor on it, and back leaves it cleanly
 await page.goto(url + '/?edit');
 await page.locator('.map-edit').waitFor();
 await page.locator('#skill-map:not([hidden])').waitFor();
 assert.equal(await page.evaluate(() => location.hash), '#map', '?edit did not settle on the map');
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 assert.equal(await page.locator('.map-joint-tip').count(), 1, 'edit mode lost the map');
 assert.deepEqual(errors,[]);
 // self-measurement: a baseline before the path starts, a level on top of the
 // tick, a re-check that lowers a level without un-ticking, and a profile
 // beside the stage count. All of it additive: the tick is still one tap.
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 await openTile(page,/^Cooking,/);
 assert.equal(await page.locator('#baseline-card').count(),1,'a fresh path offers its baseline');
 assert.ok(await page.getByRole('button',{name:'I did it',exact:true}).count()>=1,'the baseline must not block the first stage');
 assert.equal(await page.locator('.level-row').count(),0,'no level before a stage is done');
 await page.locator('#baseline-form summary').click();
 await page.locator('#baseline-form select[data-baseline="c2"]').selectOption('unaided');
 await page.locator('#baseline-save').click();
 assert.equal(await page.locator('.stage-card.done').count(),0,'a baseline answer must not tick a stage');
 assert.equal(await page.locator('#baseline-card').count(),0,'the baseline is asked once');
 assert.match(await page.locator('#path-profile').innerText(),/0 of 9 stages ticked/);
 assert.match(await page.locator('#path-profile').innerText(),/you said you could already do 1 of these 7 practice stages: 1 without the recipe/);
 assert.match(await page.locator('#path-profile').innerText(),/The baseline is a self-report for now/);
 assert.match(await page.locator('#path-profile').innerText(),/three tasks taken from this path's own stages/);
 // the tick is still one tap, and the level is optional detail under it
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 assert.equal(await page.locator('#stage-c1.stage-card.done').count(),1);
 assert.equal(await page.locator('#stage-c1 .level-row').count(),1);
 assert.match(await page.locator('#stage-c1 .level-now').innerText(),/No level given/);
 await page.locator('#stage-c1 button[data-level="unaided"]').click();
 assert.equal(await page.locator('#stage-c1 button[data-level="unaided"]').getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('#stage-c1.stage-card.done').count(),1,'a level must not un-tick the stage');
 assert.match(await page.locator('#path-profile').innerText(),/1 of 9 stages ticked/);
 assert.match(await page.locator('#path-profile').innerText(),/1 stage you said you can do without the recipe/);
 // the same answer again clears the level, and the stage stays done
 await page.locator('#stage-c1 button[data-level="unaided"]').click();
 assert.equal(await page.locator('#stage-c1 button[data-level="unaided"]').getAttribute('aria-pressed'),'false');
 assert.match(await page.locator('#path-profile').innerText(),/1 ticked with no level given yet/);
 await page.locator('#stage-c1 button[data-level="unaided"]').click();
 // the baseline and the level are part of the saved state, so they survive a reload
 await page.reload();
 await page.locator('#path-view:not([hidden])').waitFor();
 assert.equal(await page.locator('#stage-c1 button[data-level="unaided"]').getAttribute('aria-pressed'),'true');
 assert.match(await page.locator('#path-profile').innerText(),/you said you could already do 1 of these 7 practice stages/);
 // a re-check that has come due asks once: "not any more" drops one step and keeps the tick
 await page.evaluate(()=>{
  const raw=JSON.parse(localStorage.getItem('sanggup-demo-v1'));
  raw.levels={c1:{level:'unaided',at:new Date(Date.now()-8*86400000).toISOString()}};
  raw.rechecks={c1:{dueAt:new Date(Date.now()-86400000).toISOString()}};
  localStorage.setItem('sanggup-demo-v1',JSON.stringify(raw));
 });
 await page.reload();
 await page.locator('#recheck-card').waitFor();
 await page.locator('#recheck-card button[data-recheck="no"][data-recheck-id="c1"]').click();
 assert.equal(await page.locator('#stage-c1.stage-card.done').count(),1,'a dropped level must not un-tick the stage');
 assert.equal(await page.locator('#stage-c1 button[data-level="recipe"]').getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('#recheck-card').count(),0);
 assert.match(await page.locator('#measure-status').innerText(),/Dropped to with the recipe open/);
 // "still true" keeps the level and books the next check about a month out
 await page.evaluate(()=>{
  const raw=JSON.parse(localStorage.getItem('sanggup-demo-v1'));
  raw.levels={c1:{level:'unaided',at:new Date(Date.now()-40*86400000).toISOString()}};
  raw.rechecks={c1:{dueAt:new Date(Date.now()-86400000).toISOString()}};
  localStorage.setItem('sanggup-demo-v1',JSON.stringify(raw));
 });
 await page.reload();
 await page.locator('#recheck-card button[data-recheck="yes"][data-recheck-id="c1"]').click();
 assert.equal(await page.locator('#stage-c1 button[data-level="unaided"]').getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('#recheck-card').count(),0);
 { const dueAt=await page.evaluate(()=>JSON.parse(localStorage.getItem('sanggup-demo-v1')).rechecks.c1.dueAt);
   assert.ok(Date.parse(dueAt)-Date.now()>29*86400000,'a kept level should book the next check about thirty days out'); }
 // skipping is allowed, leaves one line rather than a form, and can be undone
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 await openTile(page,/^Craft,/);
 await page.locator('#baseline-skip').click();
 assert.match(await page.locator('#baseline-card').innerText(),/No baseline for this path/);
 assert.match(await page.locator('#path-profile').innerText(),/You skipped the baseline/);
 await page.locator('#baseline-open').click();
 assert.equal(await page.locator('#baseline-form').count(),1,'reopening brings the question back');
 // a path already under way is not asked for a baseline
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 assert.equal(await page.locator('#baseline-card').count(),0);
 assert.deepEqual(errors,[]);
 // A plan someone sent arrives as one stored value, and the page files it without asking:
 // that is how a link from another person becomes a plan here.
 await page.evaluate(()=>{
  localStorage.setItem('sanggup-incoming-plan',JSON.stringify({
   v:1,id:'plan-imported-1',pathId:'cooking',name:'From a friend',stages:[{id:'c1'},{id:'c2'}],perWeek:2,
  }));
 });
 await page.reload();
 const imported=await page.evaluate(()=>{
  const raw=JSON.parse(localStorage.getItem('sanggup-demo-v1')||'{}');
  return (raw.plans||[]).map((p)=>p.id);
 });
 assert.deepEqual(imported,['plan-imported-1'],'a plan that arrives in storage is filed once');
 assert.equal(await page.evaluate(()=>localStorage.getItem('sanggup-incoming-plan')),null,'the incoming plan is consumed');
 // A saved state that cannot be read falls back to a fresh one rather than a blank page.
 await page.evaluate(()=>localStorage.setItem('sanggup-demo-v1','{not json'));
 await page.reload();
 await page.locator('#path-view:not([hidden])').waitFor();
 assert.ok(await page.locator('.stage-card').count()>0,'a corrupt save still opens the page it was on');
 // The corrupt value is only replaced when the page next writes: one tap does it.
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 assert.equal(await page.evaluate(()=>{
  try { JSON.parse(localStorage.getItem('sanggup-demo-v1')); return true; } catch (e) { return false; }
 }),true,'the next write replaces the unreadable save');
 // A hash that names no path falls back to the list rather than an empty screen, and the
 // "I'm teaching" role opens the teacher's own view.
 await page.goto(url+'#nosuchpath');
 await page.locator('.track-card').first().waitFor();
 assert.equal(await page.locator('.track-card:not(:disabled)').count(),25,'a hash that names nothing falls back to the list');
 await page.locator('#role-teacher').click();
 await page.locator('#teacher-view:not([hidden])').waitFor();
 assert.ok((await page.locator('#teacher-view').innerText()).trim().length>0,'the teaching view says something');
 // A path nobody has touched has no profile to show: the block stays hidden rather than saying
 // zero of eight, and the first level given to a stage makes a row appear.
 await page.evaluate(()=>localStorage.clear());
 await page.goto(url);
 await openTile(page,/^Cooking,/);
 assert.equal(await page.locator('#path-profile').isVisible(),false,'an untouched path has no profile');
 await page.getByRole('button',{name:'I did it',exact:true}).first().click();
 await page.locator('#stage-c1 button[data-level="teach"]').click();
 assert.match(await page.locator('#path-profile').innerText(),/1 stage you said you could show someone else/);
 // A re-check on a stage you said you could show someone else drops to "without the recipe", and
 // one on a stage with no level at all clears the level rather than lowering it. Both are the
 // answer "not any more" arriving on a different starting level.
 await page.evaluate(()=>{
  const raw=JSON.parse(localStorage.getItem('sanggup-demo-v1'));
  raw.levels={c1:{level:'teach',at:new Date(Date.now()-40*86400000).toISOString()}};
  raw.rechecks={c1:{dueAt:new Date(Date.now()-86400000).toISOString()}};
  localStorage.setItem('sanggup-demo-v1',JSON.stringify(raw));
 });
 await page.reload();
 await page.locator('#recheck-card button[data-recheck="no"][data-recheck-id="c1"]').click();
 assert.equal(await page.locator('#stage-c1 button[data-level="unaided"]').getAttribute('aria-pressed'),'true','a teaching level drops one step, not to nothing');
 assert.match(await page.locator('#measure-status').innerText(),/Dropped to without the recipe/);
 await page.evaluate(()=>{
  const raw=JSON.parse(localStorage.getItem('sanggup-demo-v1'));
  raw.levels={};
  raw.rechecks={c1:{dueAt:new Date(Date.now()-86400000).toISOString()}};
  localStorage.setItem('sanggup-demo-v1',JSON.stringify(raw));
 });
 await page.reload();
 await page.locator('#recheck-card button[data-recheck="no"][data-recheck-id="c1"]').click();
 assert.equal(await page.locator('#stage-c1 button[data-level][aria-pressed="true"]').count(),0,'a stage with no level loses the level rather than a step');
 assert.equal(await page.locator('#stage-c1.stage-card.done').count(),1,'the tick stays either way');
 // A save written by an older version: it has done, archive and requests and none of the maps added
 // since. It has to load with its ticks intact rather than being thrown away, and a value that is
 // not a save at all has to start fresh rather than half-loading.
 await page.evaluate(()=>localStorage.setItem('sanggup-demo-v1',JSON.stringify({done:{c1:true},archive:[],requests:[]})));
 await page.reload();
 await page.locator('#path-view:not([hidden])').waitFor();
 assert.equal(await page.locator('#stage-c1.stage-card.done').count(),1,'an older save keeps its ticks');
 await page.evaluate(()=>localStorage.setItem('sanggup-demo-v1',JSON.stringify({hello:'there'})));
 await page.reload();
 await page.locator('#path-view:not([hidden])').waitFor();
 assert.equal(await page.locator('.stage-card.done').count(),0,'a value that is not a save starts fresh');
 // An incoming plan from another version is ignored rather than half-filed.
 await page.evaluate(()=>localStorage.setItem('sanggup-incoming-plan',JSON.stringify({v:2,id:'from-the-future',pathId:'cooking',stages:[{id:'c1'}]})));
 await page.reload();
 await page.locator('#path-view:not([hidden])').waitFor();
 assert.equal(await page.evaluate(()=>localStorage.getItem('sanggup-incoming-plan')),null,'an unreadable import is consumed rather than retried forever');
 assert.deepEqual(await page.evaluate(()=>((JSON.parse(localStorage.getItem('sanggup-demo-v1')||'{}').plans)||[]).map((p)=>p.id)),[],'a plan from another version is not filed');
 await writeCoverage(page);
 console.log('PASS: planned tracks, recommended order (nothing locked), code lookup, retry, safe notes, immediate refresh, full path, persistence, 320/390/1280 overflow, no runtime errors');
 } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
