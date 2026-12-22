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
  await get('#snippetSearch').waitFor();
  assert.match(await get('#bl-count').innerText(),/of 169$/);
  const counts=await page.evaluate(()=>{
    const {list,build,clipboard}=HubGraphs;
    const groups={},slugs=new Set();
    for(const item of list){
      const g=build(item),text=clipboard(g);
      groups[item.group]=(groups[item.group]||0)+1;
      slugs.add(item.slug);
      const check=ok=>{if(!ok)throw Error(item.slug)};
      check(g.entry&&g.result&&!/undefined|NaN|Infinity/.test(text));
      check(text.split('Begin Object Class=').length-1===g.nodes.length);
      check(text.split('End Object').length-1===g.nodes.length);
      const pins=new Map();
      let owner,links=0;
      for(const line of text.split('\r\n')){
        if(line.startsWith('Begin Object'))owner=line.match(/Name="([^"]+)"/)[1];
        if(!line.includes('CustomProperties Pin'))continue;
        const id=line.match(/PinId=([A-F0-9]{32}),/)[1];
        check(!pins.has(id));
        const targets=[...line.matchAll(/(K2Node_\w+) ([A-F0-9]{32}),/g)];
        links+=targets.length;
        pins.set(id,{owner,targets});
      }
      check(links===2*g.edges.length);
      for(const [id,p] of pins)for(const [,name,key] of p.targets){
        const other=pins.get(key);
        check(other.owner===name&&other.targets.some(([,node,k])=>node===p.owner&&k===id));
      }
    }
    return [slugs.size,Object.values(groups),UE5_SNIPPET_DATA.snippets.length];
  });
  assert.deepEqual(counts,[130,[15,20,20,15,15,15,15,15],39]);
  const fits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await fits();
  await get('#snippetSearch').fill('death check');
  const href='#/snippets/hub/death-check';
  await get('[data-save="'+href+'"]').click();
  await page.reload();
  await get('#bl-type').selectOption({label:'Favourites'});
  await get('#bl-results a[href="'+href+'"]').click();
  const health=get('[data-field="0"]');
  await health.waitFor();
  assert.match(await get('.bl-output').innerText(),/Dead/);
  await health.fill('');
  assert.ok(await action('copy').isDisabled());
  await health.fill('23');
  assert.match(await get('.bl-output').innerText(),/Still alive/);
  await action('fit').click();
  await fits();
  await action('copy').click();
  const text=await page.evaluate(()=>window.copied);
  assert.match(text,/K2Node_IfThenElse/);
  assert.match(text,/DefaultValue="23"/);
  await action('link').click();
  const link=await page.evaluate(()=>window.copied);
  assert.equal(link,origin+href+'/23');
  await page.goto(origin+'#/snippets/share');
  await get('#bl-text').fill('invalid');
  assert.ok(await action('pack').isDisabled());
  for(const [key,value] of Object.entries({title:'Test',author:'Team A',version:'5.8',notes:'Connect BeginPlay',text}))await get('#bl-'+key).fill(value);
  await fits();
  const [download]=await Promise.all([page.waitForEvent('download'),action('pack').click()]);
  await page.reload();
  await get('#bl-file').setInputFiles({name:'Test.json',mimeType:'application/json',buffer:require('node:fs').readFileSync(await download.path())});
  await action('transfer').click();
  assert.equal(await page.evaluate(()=>window.copied),text.trim().replaceAll('\r',''));
  await page.goto(link);
  await page.waitForFunction(()=>document.querySelector('[data-field]')?.value==='23');
  await get('.bl-back').click();
  await get('#bl-type').selectOption({label:'Epic reference'});
  assert.match(await get('#bl-count').innerText(),/of 39$/);
  await get('#bl-results a').first().click();
  await get('#bl a[href^="https://"]').first().waitFor();
  await get('#globalSearch').fill('death check');
  await get('#searchPanel a[href="'+href+'"]').waitFor();
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS',width,'130 exports, reciprocal links, filters, favourites, clipboard, URL, file transfer, Epic and global search');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
