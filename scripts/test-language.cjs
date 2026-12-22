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
  const cases=require('node:fs').readFileSync(path.resolve(__dirname,'ask-prompts.txt'),'utf8').trim().split('\n');
  const errorsFound=await page.evaluate(lines=>{
    const misses=[];
    for(const line of lines){
      const [expected,raw]=line.split('|'),text=BlueprintLanguage.normalise(raw);
      const counter=BlueprintLanguage.counted(raw);
      const move=BlueprintMentor.movement(text);
      const choices=BlueprintAsk.search(text);
      const match=counter?'counter':move?move.mode:BlueprintMentor.find(text)?.id||
        (BlueprintMentor.compose(text).length?'plan':BlueprintLanguage.clarify(text,choices.slice(0,4))?'clarify':choices[0]?.id||'?');
      if(!expected.split(',').includes(match))misses.push({expected,raw,match,scores:choices.slice(0,3).map(r=>r.id+" "+r.score.toFixed(1))});
    }
    return misses;
  },cases);
  assert.deepEqual(errorsFound,[]);
  const ask=async question=>{
    await q.fill(question);
    await get('#ba-form .bl-primary').click();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    return result.innerText();
  };
  assert.match(await ask('How can I make an enemy?'),/What should the enemy/);
  await get('#ba-pick button').first().click();
  assert.match(await result.innerText(),/Chasing hazard/);
  assert.match(await ask('Make a door'),/What opens the door/);
  await get('#ba-pick button').first().click();
  assert.match(await result.innerText(),/Key and consumable lock/);
  assert.match(await ask('grapling hock'),/Grappling hook/);
  assert.match(await ask('How do I make a fridge that explodes when I put three apples inside it?'),/Set up the fridge/);
  assert.match(await result.innerText(),/Required \(Integer, 3\)/);
  if(process.env.SNAP)await page.screenshot({path:'../counter'+width+'.jpg'});
  assert.match(await ask('Put 4 crystals into the altar to open a gate'),/Set up the altar/);
  assert.match(await result.innerText(),/OpenDoor/);
  await get('#bm-copy').click();
  assert.match(await page.evaluate(()=>window.copied),/QuestItem_crystals/);
  assert.match(await ask('Collect 8 gems to win'),/win widget/);
  assert.equal(await result.locator('#ba-copy').count(),0);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS',width,cases.length,'intent fixtures, clarifications, spelling, custom counts and copied plans');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
