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
  await page.evaluate(()=>{
    window.calls=[];
    Object.defineProperty(window,'LanguageModel',{configurable:true,value:{
      availability:async()=>'available',
      create:async()=>({prompt:async text=>{
        calls.push(text);
        if(window.bad)return window.bad;
        if(window.fail)throw Error('failed');
        if(window.pause)return new Promise(()=>{});
        return calls.length%2?'Inspect Set Timer by Event':'**BP_Kite**\nWind = 4 <img src=x> '+calls.length;
      },destroy(){}})
    }});
  });
  await get('.ba-launch').click();
  const brief='Store the last four gusts inside a kite and replay them when I whistle.';
  assert.equal(await get('#ba-form').count(),0);
  await page.evaluate(()=>{BlueprintAsk.search=()=>{throw Error('catalogue accessed')}});
  await get('#bd-brief').fill(brief);
  await get('#bd-run').click();
  await get('#bd-copy').click();
  assert.match(await page.evaluate(()=>window.copied),/BP_Kite/);
  assert.equal(await get('#bd-output img').count(),0);
  assert.deepEqual(await page.evaluate(()=>BlueprintDesigner.gaps('Glow only while holding a ruby for 3 seconds','IF walking THEN glow ELSE reset\nTest: holding a ruby for 3 seconds')),['3','holding a ruby for 3 seconds']);
  assert.deepEqual(await page.evaluate(()=>BlueprintDesigner.gaps('Glow only while holding a ruby for 3 seconds','IF IsHoldingRuby AND Timer >= 3 THEN glow ELSE reset')),[]);
  await get('#bd-change').fill('Reverse the order');
  await get('#bd-follow button').click();
  await get('#bd-copy').waitFor();
  const calls=await page.evaluate(()=>window.calls);
  assert.equal(calls.length,4);
  for(const s of calls){assert.ok(s.includes(brief));assert.doesNotMatch(s,/#\/snippets|Quick Tutorial/)}
  assert.match(calls[3],/Reverse the order/);assert.match(calls[3],/BP_Kite/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.evaluate(()=>window.pause=true);
  await get('#bd-run').click();await get('#bd-stop').click();
  assert.match(await get('#bd-status').innerText(),/Stopped/);
  await page.evaluate(()=>window.fail=true);await get('#bd-run').click();
  await get('#bd-copy').waitFor();
  assert.match(await get('#bd-status').innerText(),/could not answer/);
  await get('#bd-clear').click();
  assert.ok(await get('#bd-card').isHidden());
  const issues=await page.evaluate(()=>{
    window.bad='PlayerController (Actor)\nGet Player Camera Manager(PlayerController)\nPlayerCameraManager.Get Hit Result Under Cursor(0)\nIF HitResult IS NOT NULL THEN\nEND IF\nIF ImpactPoint IS NOT NULL THEN\nEND IF\nELSE\nEND IF';
    return BlueprintDesigner.inspect(window.bad,true);
  });
  assert.equal(issues.length,8);
  await get('#bd-brief').fill('Top Down Point and Click Player Movement');
  await get('#bd-run').click();await get('#bd-copy').click();
  assert.match(await page.evaluate(()=>window.calls.at(-1)),/Rewrite the whole answer/);
  const repaired=await page.evaluate(()=>window.copied);
  for(const pin of ['Left Mouse Button','Pressed','Return Value','Break Hit Result','Simple Move to Location','Impact Point','Nav Mesh Bounds Volume','Self','Show Mouse Cursor'])assert.ok(repaired.includes(pin),pin);
  assert.doesNotMatch(repaired,/CameraManager|IS NOT NULL|PlayerIndex/);
  assert.equal(await page.evaluate(s=>BlueprintDesigner.review('click to move','',s),repaired),repaired);
  const custom=repaired+'\nStop when stamina reaches zero.';
  assert.equal(await page.evaluate(s=>BlueprintDesigner.review('click to move with stamina','',s),custom),custom);
  await get('#bd-change').fill('use right click instead');await get('#bd-follow button').click();
  await get('#bd-copy').click();assert.match(await page.evaluate(()=>window.copied),/Right Mouse Button/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await get('#ba-search-tab').click();await get('#ba-form').waitFor();
  await page.evaluate(()=>delete window.LanguageModel);
  await get('.bd-tabs a').first().click();
  await get('#bd-brief').fill(brief);await get('#bd-run').click();
  await get('#bd-cancel').click();assert.ok(await get('#bd-consent').isHidden());
  assert.deepEqual(errors,[]);await page.close();console.log('PASS designer',width);
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
