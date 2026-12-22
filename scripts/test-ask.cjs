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
  await get('.ba-launch').click();
  const q=get('#ba-q'),result=get('#ba-result');
  await q.waitFor();
  const cases={
    'How do I make a gun that needs reloading?':'magazine-rifle',
    'A gun without reloading':'line-trace-gun',
    'How do I make a gun that shoots projectiles?':'projectile-gun',
    'A gun with reserve ammo':'ammo-reload',
    'A door that needs a key':'keyring',
    'A door that opens when I press E':'line-trace-interact',
    'A function for critical hits':'fn-critical-hit',
    'A health bar':'health-bar',
    'An enemy that chases me':'chaser',
    'A grappling hook':'grapple',
    'How do I jump twice?':'double-jump',
    'A moving platform':'shuttle'
  };
  for(const [question,id] of Object.entries(cases)){
    await q.fill(question);
    await get('#ba-form .bl-primary').click();
    assert.ok((await result.locator('a').first().getAttribute('href')).endsWith('/'+id),question);
    assert.ok(!/undefined|\[object Object\]/.test(await result.innerText()));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    if(id==='magazine-rifle'||id==='fn-critical-hit'){
      await get('.ba-wires summary').click();
      assert.match(await get('.ba-wires').innerText(),/Data wires/);
      await get('.ba-wires summary').click();
      await get('#ba-copy').click();
      assert.ok(await page.evaluate(()=>BlueprintDoctor.parse(window.copied).nodes.length>1));
    }
    if(id==='magazine-rifle'){
      assert.match(await result.innerText(),/Ammo \(Integer\)/);
      if(process.env.SNAP)await page.screenshot({path:'../build'+width+'.jpg'});
    }
    if(id==='line-trace-interact')assert.equal(await result.locator('a[href="#/tutorial/timeline-door"]').count(),1);
  }
  const zombie='How do I make a zombie that follows me, attacks me and drops coins when it dies?';
  const ask=async text=>{
    await q.fill(text);await get('#ba-form .bl-primary').click();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  };
  await get('#bm-dict summary').first().click();
  await get('#bm-search').fill('apply damage');
  await get('#bm-list summary').first().click();
  await get('#bm-list .bm-pins').first().waitFor();
  assert.match(await get('#bm-list').innerText(),/DamagedActor/);
  await get('#bm-dict summary').first().click();
  const totals=await page.evaluate(()=>{
    const all=BlueprintMentor.index(),pins=all.filter(x=>x.pins);
    for(const row of all){
      if(!row.body||!row.title||!row.url||row.pins&&!row.pins.length)throw Error(row.id);
      if(!BlueprintMentor.lookup(row.title).some(x=>x.url===row.url))throw Error(row.title);
    }
    return [pins.length,all.length-pins.length];
  });
  assert.deepEqual(totals,[100,47]);
  await ask('What does Apply Damage do?');
  assert.match(await result.innerText(),/BaseDamage/);
  if(process.env.SNAP)await page.screenshot({path:'../pins'+width+'.jpg'});
  await ask('Explain NavMesh');
  assert.equal(await result.locator('a[href="#/block/navmesh"]').count(),1);
  for(const [prompt,length] of [['A saved checkpoint where I respawn',3],['A sliding door that needs a key',3],['A health bar that changes when I take damage',2],['An enemy hunts by sound and retreats from my torch',4],[zombie,7]]){
    await ask(prompt);
    assert.equal(await result.locator('.bm-plan li').count(),length,prompt);
    assert.ok(await result.locator('.bm-plan a').evaluateAll(links=>links.every(a=>window.UE5_TUTORIAL_DATA.tutorials.some(t=>a.hash==='#/tutorial/'+t.id))));
  }
  assert.match(await result.innerText(),/BP_Coin/);
  await get('#bm-copy').click();
  assert.match(await page.evaluate(()=>window.copied),/7. Collect the coin once/);
  assert.match(await page.evaluate(()=>window.copied),/#\/tutorial\/spawn-destroy/);
  if(process.env.SNAP)await page.screenshot({path:'../plan'+width+'.jpg'});
  await q.fill('Underwater symphony orchestra');
  await get('#ba-form .bl-primary').click();
  assert.match(await result.innerText(),/No close/);
  assert.ok(await get('#ba-ai').isHidden());
  await page.evaluate(()=>{
    window.requests=[];
    Object.defineProperty(window,'LanguageModel',{configurable:true,value:{
      availability:async()=>'available',
      create:async()=>({destroy(){},prompt:async text=>{
        requests.push(JSON.parse(text));
        if(window.delay)return new Promise(resolve=>window.done=resolve);
        return '<img src=x> test';
      }})
    }});
  });
  await get('a[href="#/snippets/doctor"]').first().click();
  await get('#dr-input').waitFor();
  await get('#bl a[href="#/snippets/ask"]').first().click();
  await q.fill('A rifle that reloads');
  await get('#ba-generate').click();
  await get('#ba-answer').getByText(/test/).waitFor();
  assert.equal(await get('#ba-answer img').count(),0);
  assert.ok(await page.evaluate(()=>requests[0].example.connections.length>0));
  await get('#ba-extra').fill('Make it slower');
  await get('#ba-send').click();
  assert.equal(await page.evaluate(()=>requests[1].followUp),'Make it slower');
  await q.fill(zombie);await get('#ba-generate').click();
  assert.equal(await page.evaluate(()=>requests.at(-1).buildOrder.length),7);
  await q.fill('What does Apply Damage do?');await get('#ba-generate').click();
  assert.equal(await page.evaluate(()=>requests.at(-1).knowledge.title),'Apply Damage');
  await page.evaluate(()=>window.delay=true);
  await get('#ba-send').click();
  await page.waitForFunction(()=>window.done);
  await q.fill('A new idea');
  await page.evaluate(()=>window.done('stale reply'));
  assert.equal(await get('#ba-answer').innerText(),'');
  await get('#ba-samples button').first().click();
  await get('#ba-more button').first().click();
  await get('#ba-form button[type=reset]').click();
  assert.equal(await q.inputValue(),'');
  await get('#globalSearch').fill('Ask Copilot');
  await get('#searchPanel a[href="#/snippets/ask"]').first().waitFor();
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS Ask',width,'12 prompts, graph and function copy, alternatives, search, AI protocol, stale answer protection');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
