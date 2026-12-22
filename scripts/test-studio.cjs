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
  const checkWidth=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' overflow '+page.url());
  await page.goto(origin+'#/');
  await get('.st-hero').waitFor();
  await checkWidth();
  const refs=['#/news','#/resources','#/glossary','cheatsheet.html','blueprint-checks.html'];
  for(const selector of ['.st-references','.st-reference-grid']){
    const links=get(selector+' a:visible');
    assert.deepEqual(await links.evaluateAll(items=>items.map(a=>a.getAttribute('href'))),refs);
    assert.equal(await get('details '+selector).count(),0);
  }
  assert(await get('.st-features img').evaluateAll(a=>a.length===3&&a.every(i=>i.naturalWidth>0)));
  assert.equal(await get('#mainNav .ux-nav-home + a[href="#/snippets"]').count(),1);
  assert.equal(await get('#mainNav a[href="#/snippets"]').count(),1);
  assert.equal(await get('#st-dock a').count(),7);
  assert(await get('.st-hero + .st-blueprints').isVisible());
  await get('.st-bp-routes a[href="#/snippets/functions"]').click();
  await get('#bl .bl-native').waitFor({state:'attached'});
  assert.equal(await get('#st-dock a[aria-current]').getAttribute('href'),'#/snippets');
  assert.equal(await get('#mainNav a.active').getAttribute('href'),'#/snippets');
  assert(await get('.bl-tabs b').first().evaluate(e=>e.offsetHeight<33));
  await checkWidth();
  if(width<=760){
    assert(await get('#st-dock a').evaluateAll(items=>items.every(a=>a.clientWidth>=44&&a.scrollWidth<=a.clientWidth+1)));
    await get('#st-dock a[href="#/snippets"]').click();
  }else await get('#mainNav .snippet-nav').click();
  await get('#app[data-screen="snippets"] #bl-results').waitFor();
  await get('#bl-results a[href="#/snippets/hub/line-trace-gun"]').click();
  await get('#bl-graph').waitFor();
  assert.equal(await get('#st-dock a[aria-current]').getAttribute('href'),'#/snippets');
  await page.goto(origin+'#/build');
  await get('.st-bp-routes a[href="#/snippets"]').click();
  await get('#bl-results').waitFor();
  await page.goto(origin+'#/');
  await get('.st-hero').waitFor();
  if(width<=760){
    await get('#menuButton').click();
    await get('#st-close-menu').click();
    assert(await get('#sidebar').evaluate(s=>s.inert));
    await get('#st-dock a[href="#/build"]').click();
    await get('#app[data-screen="build"]').waitFor();
    await get('#st-dock a').first().click();
  }
  await get('.st-hero .primary').click();
  await get('.st-jump').selectOption('4');
  assert(await get('.flow-guide-step').nth(4).evaluate(s=>s===document.activeElement));
  await checkWidth();
  await get('#st-library').click();
  await get('.st-toggle').click();
  await get('[data-drop]').waitFor();
  await page.reload();
  await get('#st-library').click();
  assert.equal(await get('.st-item a').first().getAttribute('href'),'#/lesson/editor');
  await get('[data-drop]').click();
  await get('[data-drop]').waitFor({state:'detached'});
  await get('.st-item a').first().click();
  await get('#st-dialog').waitFor({state:'hidden'});
  for(const route of ['paths','learn','build','study','level4','mini-projects','tutorials']){
    await page.goto(origin+'#/'+route);
    await get('#app[data-screen="'+route+'"]').waitFor();
    await checkWidth();
  }
  for(const route of ['programming','theory','design','modeling','resources','homework','revision','glossary','snippets','news','blocks','challenges','industry-careers']){
    await page.goto(origin+'#/'+route);
    await get('#app[data-screen="'+route+'"] .st-banner').waitFor();
    assert(await get('.st-banner').first().evaluate(el=>getComputedStyle(el).backgroundImage.includes('url(')),route);
    await checkWidth();
  }
  for(const file of ['cheatsheet','blueprint-checks']){
    await page.goto(origin+file+'.html');
    await get('.standalone-nav a.active').waitFor({state:'attached'});
    assert.equal(await get('.standalone-nav a.active').getAttribute('href'),file+'.html');
    assert.equal(await get('#st-dock a').count(),7);
    assert.equal(await get('#st-dock a[href="index.html#/snippets"]').count(),1);
    assert.equal(await get('.standalone-nav a[href="index.html#/snippets"]').count(),1);
    if(width<=820){
      await get('.standalone-menu').click();
      await get('#st-close-menu').click();
      assert(await get('#standaloneSidebar').evaluate(s=>s.inert));
    }
    if(file==='cheatsheet')await get('#cheatSearch').fill('branch');
    else await get('.quiz-q input').first().check({force:true});
    await checkWidth();
  }
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS studio',width);
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [320,390,768,1024,1440])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
