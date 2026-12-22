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
  const get=s=>page.locator(s);
  const go=async hash=>{
    await page.goto(origin+'#/'+hash);
    await get('.wt-panel').waitFor();
  };
  const widthCheck=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' overflow '+page.url());
  await go('lesson/editor');
  const ticks=get('.wt-row input'),marks=get('.wt-track button');
  assert.equal(await ticks.count(),8);
  await ticks.first().check();
  await get('.wt-next').first().click();
  assert(await get('.flow-guide-step').nth(1).evaluate(el=>el===document.activeElement));
  await get('.wt-prev').first().click();
  assert(await get('.flow-guide-step').first().evaluate(el=>el===document.activeElement));
  await page.reload();
  await get('.wt-panel').waitFor();
  assert(await ticks.first().isChecked());
  await get('.wt-resume').click();
  assert(await get('.flow-guide-step').nth(1).evaluate(el=>el===document.activeElement));
  await go('lesson/editor/step/5');
  assert(await get('.flow-guide-step').nth(4).evaluate(el=>el.classList.contains('lh-highlight')));
  assert(await ticks.first().isChecked());
  await get('.wt-open').click();
  await get('.wt-options button').last().click();
  assert.match(await get('.wt-live').innerText(),/45°/);
  for(let n=1;n<8;n++)await ticks.nth(n).check();
  assert.equal(await get('.wt-top strong').innerText(),'8 of 8 steps checked');
  assert.equal(await get('#topDone').innerText(),'0');
  await get('.wt-next').last().click();
  assert(await get('#check').evaluate(el=>el===document.activeElement));
  await ticks.nth(3).uncheck();
  assert.equal(await get('.wt-resume').innerText(),'Continue at step 4');
  await go('lesson/branches');
  assert.equal(await get('.wt-track .wt-done').count(),0);
  await get('.wt-options button').nth(1).click();
  assert.equal(await get('.wt-flow span').last().innerText(),'Dead');
  await get('.wt-options button').first().click();
  assert.equal(await get('.wt-flow span').last().innerText(),'Still alive');
  await get('.wt-range input').fill('1');
  assert.equal(await get('.wt-flow span').last().innerText(),'Still alive');
  await get('.wt-range input').fill('-1');
  assert.equal(await get('.wt-flow span').last().innerText(),'Dead');
  const lessons=await page.evaluate(()=>window.UE5_COURSE_DATA.lessons.map(l=>l.id));
  assert.equal(lessons.length,20);
  for(const route of [...lessons.map(id=>'lesson/'+id),'tutorial/sprint']){
    await go(route);
    const missing=await get('.flow-guide-step .step-visual-wrap img').evaluateAll(async imgs=>{
      await Promise.all(imgs.map(im=>{im.loading='eager';return im.decode().catch(()=>{})}));
      return imgs.filter(im=>!im.naturalWidth).map(im=>im.src);
    });
    assert.deepEqual(missing,[],route);
    if(route==='lesson/editor'){
      await get('.flow-guide-step .visual-zoom').first().click();
      await get('#lightboxImage').waitFor();
      assert.match(await get('#lightboxImage').getAttribute('src'),/assets\/walkthrough/);
      await get('#closeImageLightbox').click();
    }
    if(route==='lesson/timelines'||route==='lesson/ui'){
      await get('.wt-range input').fill(route==='lesson/ui'?'37':'0.25');
      assert.equal(await get('.wt-flow span').last().innerText(),route==='lesson/ui'?'37%':'22.5°');
    }
    const options=get('.wt-options button');
    assert.equal(await marks.count(),route==='tutorial/sprint'?7:8,route);
    assert(await options.count()>=2,route);
    for(let i=0;i<await options.count();i++){
      await options.nth(i).click();
      assert.equal(await options.nth(i).getAttribute('aria-pressed'),'true');
      assert.equal(await get('.wt-flow span').count(),3);
      await widthCheck();
    }
  }
  assert.match(await get('.wt-live').innerText(),/600 cm/);
  assert.deepEqual(errors,[]);
  console.log('PASS',width,'step links, saved checks, navigation, 20 lesson examples and sprint');
  await page.close();
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
