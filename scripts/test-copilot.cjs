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
  await page.goto(origin+'#/snippets/doctor');
  await page.evaluate(()=>Object.defineProperty(window,'LanguageModel',{configurable:true,value:undefined}));
  await page.waitForSelector('#dr-demo');
  const total=await page.evaluate(()=>{
   const {parse,demo}=BlueprintDoctor;
   const {list,build,clipboard}=HubGraphs;
   for(const x of list){
    const r=BlueprintCopilot.analyse(parse(clipboard(build(x))));
    if(!r.steps.length||((x.full||x.fn)&&r.first))throw Error(x.slug);
   }
   const gun=demo(false);
   if(!BlueprintCopilot.analyse(parse(gun.split('\nEnd Object')[0]+'\nEnd Object')).partial)throw Error('Incomplete graph');
   return list.length;
  });
  assert.equal(total,280);
  await page.evaluate(()=>{
   const {list,build,clipboard}=HubGraphs;
   const check=(ok,name)=>{if(!ok)throw Error(name)};
   function variant(slug,edit){
    const graph=build(list.find(x=>x.slug===slug));
    const pin=(member,name)=>graph.nodes.find(n=>n.name===member&&n.pins.some(p=>p.name===name)).pins.find(p=>p.name===name);
    edit(pin,graph);
    const parsed=BlueprintDoctor.parse(clipboard(graph));
    check(!parsed.issues.length,'Unexpected parser findings '+slug);
    return BlueprintCopilot.analyse(parsed).logic;
   }
   const gun='line-trace-gun';
   const miss=variant(gun,pin=>{
    const action=pin('ApplyDamage','execute'),path=pin(null,'else');
    action.links[0].links=[];action.links=[path];path.links=[action];
   });
   check(miss.observations[0]?.title.includes('miss path'),'miss path');
   check(miss.route(miss.targets.at(-1)).at(-1).via==='False','wrong branch');
   for(const [slug,name,key,value,title] of [
    [gun,'ApplyDamage','BaseDamage',0,'Base Damage'],
    [gun,'Multiply_VectorFloat','B',0,'range'],
    ['jump-pad','LaunchCharacter','LaunchVelocity','0,0,0','Launch vector']
   ]){
    const r=variant(slug,pin=>pin(name,key).value=value);
    check(r.observations[0]?.title.includes(title),title);
   }
   const ammo=variant('magazine-rifle',()=>{});
   const reload=ammo.route(ammo.targets.at(-1));
   check(reload.length===1&&reload[0].node===19,'reloading follows R');
   check(ammo.route(ammo.targets.find(t=>t.member==='ApplyDamage'))[0].node===0,'firing follows left mouse');
   const big={nodes:Array.from({length:160},(_,i)=>[i+1,'Very long node name here'.repeat(4)]),wires:Array.from({length:159},(_,i)=>[i+1,'out',i+2,'in']),findings:[],wiringChecks:[],tests:[]};
   const subset=BlueprintCopilot.focused(big,{target:155});
   check(subset.incomplete&&subset.nodes.some(n=>n[0]===155)&&subset.nodes.length<=28,'large graph');
  });

  await get('#dr-demo').click();
  assert.match(await get('#bc-guide').innerText(),/zero length/);
  assert.match(await get('#bc-guide a').first().innerText(),/Line trace gun/i);
  assert.ok(await get('#bc-form').isHidden());
  await get('[data-task=explain]').click();
  assert.match(await get('#bc-guide').innerText(),/sends damage/);
  await get('[data-task=test]').click();
  assert.match(await get('#bc-guide').innerText(),/Damaged Actor/);
  if(process.env.SNAP)await get('#bp-coach').screenshot({path:'../guide'+width+'.jpg'});
  await get('#dr-fixed').click();
  assert.match(await get('#bc-guide').innerText(),/Needs testing/);
  await get('#dr-clear').click();
  // Protocol fixture only. No model download or inference needed in CI.
  await page.evaluate(()=>{
   window.probes=[];
   Object.defineProperty(window,'LanguageModel',{configurable:true,value:{
    availability:async()=>window.mode||'available',
    create:async()=>({
     prompt:async msg=>{
      probes.push(JSON.parse(msg));
      if(window.bad)return 'Check node #999';
      if(window.fail)throw Error();
      if(window.delay)return new Promise(resolve=>window.finish=resolve);
      return '<img src=x> Try a wall';
     },destroy:()=>window.destroyed=true
    })
   }});
  });
  await get('#dr-demo').click();
  await get('#bc-path summary').click();
  await get("#bc-target").selectOption("12");
  assert.match(await get('#bc-route').innerText(),/Left Mouse Button/);
  assert.match(await get('#bc-route').innerText(),/True/);
  await get('[data-reached=false]').click();
  assert.match(await get('#bc-hint').innerText(),/entry/);
  await get('[data-reached=true]').click();
  assert.match(await get('#bc-hint').innerText(),/AnyDamage/);
  if(process.env.SNAP)await get('#bc-path').screenshot({path:'../trace'+width+'.jpg'});
  await get('#bc-question').fill('Why no damage?');
  if(process.env.SNAP)await get('#bp-coach').screenshot({path:'../coach'+width+'.jpg'});
  await get('#bc-ask').click();
  await get('#bc-answer').getByText(/Try a wall/).waitFor();
  assert.equal(await get('#bc-answer img').count(),0);
  const a=await page.evaluate(()=>probes[0]);
  assert.equal(a.question,'Why no damage?');
  assert.equal(a.focus.target,13);
  assert.equal(a.focus.studentReportedReached,true);
  assert.equal(a.graph.nodes.length,13);
  assert.equal(a.graph.epicNotes.length,2);
  assert.equal(a.graph.findings[0][2],'Line trace has zero length');
  assert.ok(a.graph.wires.length&&!JSON.stringify(a).includes('PinId='));
  await get('#bc-ask').click();
  assert.equal(await page.evaluate(()=>probes[1].previous[0]),a.question);
  await page.evaluate(()=>window.delay=true);
  await get('#bc-ask').click();
  await page.waitForFunction(()=>window.finish);
  await get('#dr-fixed').click();
  await page.evaluate(()=>{window.finish('stale');window.delay=false;window.fail=true});
  assert.equal(await get('#bc-answer').innerText(),'');
  await get('#bc-ask').click();
  assert.match(await get('#bc-answer').innerText(),/No AI answer/);
  assert.deepEqual(await page.evaluate(()=>probes.at(-1).previous),[]);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.evaluate(()=>window.bad=true);
  await get('#bc-ask').click();
  assert.match(await get('#bc-answer').innerText(),/withheld/);
  await page.evaluate(()=>window.mode='downloadable');
  await get('#dr-demo').click();
  page.once('dialog',d=>d.dismiss());
  await get('#bc-ask').click();
  assert.equal(await page.evaluate(()=>probes.length),5);
  await get('#globalSearch').fill('Blueprint Copilot');
  await get('#searchPanel a[href="#/snippets/doctor"]').first().waitFor();
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS Copilot',width,'offline guidance, model protocol, context isolation, failure and download consent');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
