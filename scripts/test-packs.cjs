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
  await page.goto(origin+'#/snippets');
  await get('[data-pack]').first().waitFor();
  assert.equal(await get('[data-pack]').count(),6);
  for(const b of await get('[data-pack]').all()){
    await b.click();
    assert.match(await get('#bl-count').innerText(),/of 10$/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    const slugs=await get('#bl-results article a').evaluateAll(links=>links.map(a=>a.hash.split('/').pop()));
    assert.equal(slugs.length,10);
    const [d]=await Promise.all([page.waitForEvent('download'),action('zip').click()]);
    require('node:child_process').execFileSync('python3',['-c',`
import zipfile,sys
with zipfile.ZipFile(sys.argv[1]) as z:
 assert len(z.namelist())==11 and z.testzip() is None
 notes=z.read('README.txt').decode()
 for slug in sys.argv[2:]:
  assert slug+'.txt' in notes
  assert z.read(slug+'.txt').startswith(b'Begin Object')
`,await d.path(),...slugs]);
  }
  await get('.bl-tabs a[href="#/snippets/functions"]').click();
  await get('.bl-native').waitFor({state:'attached'});
  await get('#bl-type').selectOption('new');
  assert.match(await get('#bl-count').innerText(),/of 26$/);
  for(const [query,slug] of [['consumable lock','keyring'],['revive health floor','fn-revive-health']]){
    await get('#globalSearch').fill(query);
    await get('#searchPanel a[href="#/snippets/hub/'+slug+'"]').waitFor({timeout:4000});
    await page.goto(origin+'#/snippets/hub/'+slug);
    await page.reload();
    await get('.bl-source textarea').waitFor({state:'attached',timeout:5000});
    assert.ok(await get('.bl-source textarea').inputValue());
  }
  await page.close();
  console.log('PASS',width,'all six ZIPs, contents, checksums and new function filter');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
