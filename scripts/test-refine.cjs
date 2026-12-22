#!/usr/bin/env node
// Disposable browser contexts only. No student accounts, remote writes or submissions.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');
const origin='https://hub.test/';
async function test(browser,width){
  const page=await browser.newPage({viewport:{width,height:820},reducedMotion:'reduce'});
  const errors=[];
  page.setDefaultTimeout(7000);
  page.on('pageerror',err=>errors.push(err.message));
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(url.origin+'/'!==origin)return route.abort();
    const file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));
    if(!file.startsWith(root+path.sep))return route.abort();
    return route.fulfill({path:file}).catch(()=>route.abort());
  });
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>{window.copied=s}}}));
  const get=s=>page.locator(s), action=id=>get('[data-bl="'+id+'"]');
  await page.goto(origin+'#/');
  await page.evaluate(()=>Object.defineProperty(window,'LanguageModel',{configurable:true,value:undefined}));
  await get('.ba-launch').click();await get('#ba-search-tab').click();
  const q=get('#ba-q'),result=get('#ba-result');
  await q.waitFor();
  const submit=async text=>{await q.fill(text);await get('#ba-form .bl-primary').click()};
  const change=async text=>{await get('#ba-edit').fill(text);await get('#ba-refine .bl-primary').click()};
  const plan=()=>get('.bm-plan').innerText();
  const fits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await submit('A zombie that follows me, attacks me and drops coins when it dies');
  const original=await plan();
  await change('Make it hunt by sound instead');
  assert.match(await plan(),/LastHeardLocation/);
  assert.doesNotMatch(await plan(),/Detect the player|Chase the current/);
  assert.match(await plan(),/Attack within reach/);
  const sound=await plan();
  await change('Remove the coins');
  assert.doesNotMatch(await plan(),/coin/i);
  assert.match(await plan(),/Handle enemy death/);
  assert.match(await plan(),/sound/);
  await fits();
  const before=await plan();
  await change('Turn this into a 3D model');
  assert.equal(await plan(),before);
  assert.match(await get('#ba-refine small').innerText(),/No change/);
  await get('#ba-undo').click();
  assert.equal(await plan(),sound);
  await get('#ba-undo').click();
  assert.equal(await plan(),original);
  await change('Add a torch retreat');
  assert.match(await plan(),/Give retreat priority/);
  await submit('An enemy that chases me');
  await change('Add attacks and coin drops');
  assert.match(await plan(),/Collect the coin/);
  await submit('A door that needs a key');
  await change('Add a sliding door');
  assert.match(await plan(),/Animate the door/);
  await submit('A rifle with 12 rounds and 40 damage');
  assert.match(await result.innerText(),/default to 12/);
  await change('Remove reload');
  assert.match(await result.innerText(),/Line trace gun/);
  await change('Add reload');
  assert.match(await result.innerText(),/Rifle with reload/);
  await get('#ba-undo').click();
  await get('#ba-undo').click();
  await change('Range 50 m');
  await change('Make it 20 rounds');
  assert.match(await result.innerText(),/Fire 20 shots/);
  await change('0 rounds');
  assert.match(await get('#ba-refine small').innerText(),/Nothing changed/);
  await get('#ba-undo').click();
  await fits();
  if(process.env.SNAP)await page.screenshot({path:'../refine'+width+'.jpg'});
  await get('#ba-copy').click();
  const values=await page.evaluate(()=>{
    const g=BlueprintDoctor.parse(window.copied);
    const read=(name,key)=>g.nodes.flatMap(n=>n.member===name?n.pins:[]).find(p=>p.name===key&&!p.out&&p.value&&!p.links.length)?.value;
    return [read('Multiply_VectorFloat','B'),read('ApplyDamage','BaseDamage'),read('Ammo','Ammo')].map(Number);
  });
  assert.deepEqual(values,[5000,40,12]);
  await result.locator('a[href$="/5000,40,12"]').click();
  await get('.bl-setup').waitFor();
  assert.match(await get('.bl-setup').innerText(),/default 12/);
  assert.match(await get('.bl-help').innerText(),/Fire 12 shots/);
  await page.goto(origin+'#/snippets/ask/library');
  assert.equal(await q.inputValue(),'');
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS',width,'follow-ups, undo, invalid edits, exported pin values, hand-off and reset');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
