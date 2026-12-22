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
  const ask=async question=>{
    await q.fill(question);
    await get('#ba-form .bl-primary').click();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    return result.innerText();
  };
  const original='Top down character movement point and click';
  const answer=await ask(original);
  for(const value of ['Top Down','Camera','PlayerController','Left Mouse Button','Nav Mesh Bounds Volume','Get Hit Result Under Cursor by Channel','Return Value','Condition','Break Hit Result','Impact Point','Simple Move to Location','Goal'])assert.ok(answer.includes(value),value);
  assert.doesNotMatch(answer,/weak point|Apply Damage|undefined/i);
  assert.equal(await result.locator('a[href*="tutorial"]').count(),0);
  if(process.env.SNAP)await page.screenshot({path:'../movement'+width+'.jpg'});
  await get('#bm-copy').click();
  assert.match(await page.evaluate(()=>window.copied),/Simple Move to Location/);
  for(const text of ['Click-to-move','Move my character to wherever I click','Walk where I click with the mouse','Point & click movement','Isometric right click to move','Diablo style movement using my mouse']){
   assert.match(await ask(text),/Simple Move to Location/,text);
  }
  assert.match(await ask('Right mouse button to move my player'),/Right Mouse Button/);
  assert.match(await ask('Top down movement'),/What should the controls do/);
  await result.getByText('Move with WASD',{exact:true}).click();
  assert.match(await result.innerText(),/Add Movement Input/);
  assert.doesNotMatch(await result.innerText(),/Simple Move to Location/);
  assert.match(await ask('Top down click to shoot'),/muzzle/);
  assert.match(await ask('RTS click to move selected units'),/Strategy/);
  assert.match(await ask('A gun with a weak point headshot'),/Precision weak point/);
  assert.doesNotMatch(await ask('Point system for a cooking game'),/Precision weak point/);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS',width,'click movement, alternative inputs, clarification and regression prompts');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
