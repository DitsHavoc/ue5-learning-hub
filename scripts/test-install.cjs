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
  await page.addInitScript(w=>{
    Object.defineProperty(navigator,'userAgent',{value:w===320?'Android':w===390?'iPhone':'Desktop'});
    Object.defineProperty(navigator,'standalone',{value:w===768});
  },width);
  await page.goto(origin+'#/');
  await get('.hub-install').waitFor({state:'attached'});
  assert.equal(await get('.hub-install').isVisible(),width!==768);
  if(width!==768){
    for(const kind of ['android','iphone']){
      await get('[data-hub-install='+kind+']').click();
      const modal=get('#hub-install-help');
      assert.match(await modal.innerText(),kind==='iphone'?/Open as Web App/:/Add to Home screen/);
      assert(await modal.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
      if(width>768)assert(await modal.locator('img').evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
      await page.keyboard.press('Escape');
      await modal.waitFor({state:'detached'});
    }
    if(width===320){
      for(const outcome of ['dismissed','accepted']){
        await page.evaluate(result=>{
          const e=new Event('beforeinstallprompt',{cancelable:true});
          e.prompt=async()=>{window.calls=(window.calls||0)+1};
          e.userChoice=Promise.resolve({outcome:result});
          dispatchEvent(e);
        },outcome);
        await get('[data-hub-install=android]').click();
        assert.equal(await get('.hub-install').isVisible(),outcome==='dismissed');
      }
      assert.equal(await page.evaluate(()=>window.calls),2);
    }
  }
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS install',width);
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [320,390,768,1024,1440])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
