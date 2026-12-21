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
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>{window.copied=value}}});
  });
  const visit=async (hash,selector)=>{
    await page.goto(origin+hash);
    await page.locator(selector).first().waitFor({state:'attached'});
  };
  const get=selector=>page.locator(selector).first();
  const href=selector=>get(selector).getAttribute('href');
  await visit('#/','.lh-hero');
  assert.equal(await href('.lh-hero .primary'),'#/lesson/editor');
  if(width<760){
    assert(await get('#sidebar').evaluate(s=>s.inert));
    await get('#menuButton').click();
    assert.equal(await get('#menuButton').getAttribute('aria-expanded'),'true');
    await page.keyboard.press('Escape');
    assert(await get('#menuButton').evaluate(b=>b===document.activeElement));
  }
  await get('.lh-hero .primary').click();
  await get('#guided').waitFor();
  const editorSteps=page.locator('.flow-guide-step');
  assert.equal(await editorSteps.count(),8);
  assert.match(await editorSteps.nth(3).locator('h3').innerText(),/name.*cube/i);
  assert.match(await editorSteps.nth(4).innerText(),/Location/);
  assert.match(await editorSteps.nth(5).locator('h3').innerText(),/Rotate Cube_Right by 45°/);
  assert.match(await editorSteps.nth(6).locator('h3').innerText(),/Find a cube/);
  await page.locator('.flow-guide-step').nth(4).evaluate(el=>el.scrollIntoView({behavior:'instant'}));
  await get('#globalSearch').fill('actor');
  await get('#searchPanel a[href="#/glossary/Actor"]').click();
  await get('.glossary-item.lh-highlight').waitFor();
  assert.equal(await href('.lh-place a'),'#/lesson/editor/step/5');
  await get('.lh-place a').click();
  await get('.flow-guide-step.lh-highlight').waitFor();
  assert.equal(await page.locator('.flow-guide-step').nth(4).locator('h3').innerText(),'Position the three cubes');
  await visit('#/lesson/editor','#guided');
  await get('[data-mode="independent"]').click();
  assert.equal(await get('.lh-actions .primary').getAttribute('data-target'),'game');
  await get('[data-mode="guided"]').click();
  await get('[data-target="homework"]').click();
  assert(await get('#homework').isVisible());
  await get('[data-action="complete"]').click();
  await page.reload();
  assert.equal(await get('#topDone').innerText(),'1');
  await visit('#/','.lh-hero');
  assert.equal(await href('.lh-hero .primary'),'#/lesson/actors-components');
  await visit('#/paths','.lh-grid');
  assert.equal(await href('.lh-next'),'#/lesson/actors-components');
  assert.equal(await page.locator('.lh-next').count(),6);
  await visit('#/lesson/actors-components','.lesson-hero');
  await visit('#/revision','#revisionFocusedForm');
  assert.equal(await href('.lh-place a'),'#/lesson/actors-components');
  await get('[data-revision-topic-id="ue:actors-components"]').click();
  assert.equal(await page.locator('#revisionFocusedForm').count(),0);
  await visit('#/homework','#lh-query');
  const tasks=await page.locator('a[data-access="home"]').evaluateAll(ns=>ns.map(a=>a.hash));
  assert.equal(new Set(tasks).size,56);
  await get('#lh-query').fill('portal 2');
  await get('[data-lh-task]:visible').click();
  await get('.lh-task').waitFor();
  await get('[data-action="copy-homework"]').click();
  assert((await page.evaluate(()=>window.copied)).includes(page.url()));
  await page.goBack();
  assert.equal(await get('#lh-query').inputValue(),'portal 2');
  for(const task of tasks){
    await visit(task,'.lh-task');
    assert(await get('.study-evidence').isVisible());
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  await visit('#/mini-projects/balloon-popper/balloon-1','.mini-task-list');
  await visit('#/glossary','#glossarySearch');
  await visit('#/','.lh-hero');
  assert.equal(await href('.lh-hero .primary'),'#/mini-projects/balloon-popper/balloon-1');
  await get('.lh-copy').click();
  assert((await page.evaluate(()=>window.copied)).includes('#/mini-projects/balloon-popper/balloon-1'));
  const input=get('#globalSearch');
  for(const [q,dest] of [['door','#/tutorial-family/keys-locked-doors'],['how to make a door','#/tutorial-family/keys-locked-doors'],['mini projects','#/mini-projects'],['level 4','#/level4'],['colision','#/lesson/collision'],['walk faster','#/tutorial/sprint']]){
    await input.fill(q);
    assert.equal(await href('#searchPanel a'),dest,q);
    const matches=await page.locator('#searchPanel a').evaluateAll(a=>a.map(x=>x.href));
    assert.equal(matches.length,new Set(matches).size);
  }
  await input.press('ArrowDown');
  await page.keyboard.press('Enter');
  await get('#tutorial-proof').waitFor();
  assert(await get('#searchPanel').isHidden());
  assert(await page.evaluate(()=>!!(document.querySelector('#tutorial-proof').compareDocumentPosition(document.querySelector('[data-action="complete-tutorial"]')) & Node.DOCUMENT_POSITION_FOLLOWING)));
  await visit('#/tutorial/bp-editor-align-tool','#tutorial-start');
  assert.equal(await page.locator('[href*="undefined"]').count(),0);
  await visit('#/level4/unreal-cpp-programming','.cpp-entry-hero');
  await visit('#/projects','#app h1');
  assert((await get('#app').innerText()).includes('Teams'));
  await page.evaluate(()=>localStorage.setItem('unrelated','keep'));
  page.once('dialog',d=>d.accept());
  await Promise.all([page.waitForEvent('load'),get('#resetProgress').click()]);
  assert.equal(await get('#topDone').innerText(),'0');
  assert.equal(await page.evaluate(()=>localStorage.getItem('unrelated')),'keep');
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS',width,'keyboard, resume, storage, homework, search, lesson and revision journeys');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
