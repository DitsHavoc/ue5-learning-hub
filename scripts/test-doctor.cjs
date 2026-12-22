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
  await get('.dr-launch').click();
  await get('#dr-input').waitFor();
  const checked=await page.evaluate(()=>{
   const {parse,demo}=BlueprintDoctor,{build,clipboard,list}=HubGraphs;
   const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
   for(const x of list){
    const g=build(x),r=parse(clipboard(g));
    assert(g.nodes.length===r.nodes.length&&g.edges.length===r.edges.length,x.slug);
    assert(!r.issues.some(f=>f.level==='error'),x.slug);
    if(x.full||x.fn)assert(!r.issues.length,x.slug);
   }
   const has=(s,t)=>parse(s).issues.some(f=>f.title.includes(t));
   const gun=demo(false),bad=demo(true);
   assert(has(bad,'zero length')&&!has(gun,'zero length'),'gun test');
   const sample=(cls,method,pins)=>'Begin Object Class=/Script/BlueprintGraph.K2Node_'+cls+' Name="K2Node_'+cls+'_0"\n'+(method?'FunctionReference=(MemberName="'+method+'")\n':'')+pins.map(([name,type,def,more=''],i)=>'CustomProperties Pin (PinId='+String(i+1).padStart(32,'0')+',PinName="'+name+'",PinType.PinCategory="'+type+'",DefaultValue="'+def+'",'+more+',)').join('\n')+'\nEnd Object';
   const trace=(end,method='LineTraceSingle')=>sample('CallFunction',method,[['Start','struct','(X=1,Y=2,Z=3)'],['End','struct',end]]);
   assert(has(trace('1.0,2,3'),'zero length')&&!has(trace('1,2,4'),'zero length')&&!has(trace('1,2,3','SphereTraceSingle'),'zero length'),'vector literals');
   const divide=b=>sample('CallFunction','Divide_DoubleDouble',[['B','real',b]]);
   assert(has(divide('0.0'),'Zero divisor')&&!has(divide('0.5'),'Zero divisor'),'divide');
   const branch=sample('IfThenElse','',[['Condition','bool','false']]);
   assert(has(branch,'Fixed branch'),'branch');
   assert(has(sample('CallFunction','ApplyDamage',[['DamagedActor','object','']]),'Damage target'),'damage');
   assert(has(sample('VariableGet','',[['Health','real','1','Direction="EGPD_Output"']]),'Unused variable'),'unused');
   const pair=(src='Event',dest='exec',dir='')=>sample(src,'ReceiveTick',[['then','exec','','Direction="EGPD_Output",LinkedTo=(K2Node_DynamicCast_0 '+('0'.repeat(31))+'1,)']])+'\n'+sample('DynamicCast','',[['execute',dest,'',dir+'LinkedTo=(K2Node_'+src+'_0 '+('0'.repeat(31))+'1,)']]);
   const p=pair();
   assert(has(p,'Tick path')&&!has(p.replace('ReceiveTick','ReceiveBeginPlay'),'Tick path'),'tick');
   assert(has(pair('Event','bool'),'Execution and data'),'type');
   assert(has(pair('Event','exec','Direction="EGPD_Output",'),'direction conflict'),'direction');
   assert(has(p.replace(/LinkedTo=\(K2Node_DynamicCast_0 \w+,/,'LinkedTo=(K2Node_DynamicCast_0 '+('A'.repeat(32))+','),'missing pin'),'dangling pin');
   const half=parse(p.split('\nEnd Object')[0]+'\nEnd Object');
   assert(half.issues.some(f=>f.title.includes('leaves'))&&!half.issues.some(f=>f.level==='error'),'partial');
   assert(has(sample('CallFunction','Jump',[['execute','exec','']]),'no wire'),'disconnected');
   assert(has(p.replace(/LinkedTo=\(K2Node_Event_0 \w+,\)/,''),'one end'),'one-way');
   for(const broken of ['bad',gun.slice(0,-50),gun+gun,'a'.repeat(1000001)]){
    let failed=false;try{parse(broken)}catch{failed=true}
    assert(failed,'invalid clipboard');
   }
   return list.length;
  });
  await get('#dr-demo').click();
  assert.match(await get('#dr-findings').innerText(),/zero length/);
  await get('#dr-findings button').first().click();
  assert.match(await get('#dr-inspect').innerText(),/Line Trace/);
  await get('#dr-fit').click();await get('#dr-plus').click();
  await get('#dr-teacher summary').click();
  assert.match(await get('#dr-teacher').innerText(),/Apply Damage/);
  assert.match(await get('#dr-teacher').innerText(),/sends damage to a target/);
  await get('#dr-clear').click();await get('#dr-fixed').click();
  assert.match(await get('#dr-findings').innerText(),/does not prove/);
  await get('#dr-copy').click();
  assert.equal(await page.evaluate(()=>window.copied),await get('#dr-input').inputValue());
  const raw=await get('#dr-input').inputValue();
  await get('#dr-input').fill(raw.replace('LeftMouseButton','<img src=x onerror=alert(1)>'));
  assert(await get('#dr-results').isHidden());
  await get('#dr-run').click();
  assert.equal(await get('#doctor img').count(),0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await get('#dr-input').fill('not a graph');
  await get('#dr-run').click();
  assert(await get('#dr-results').isHidden());
  assert(await get('#dr-error').innerText());
  await get('#globalSearch').fill('Blueprint Doctor');
  await get('#searchPanel a[href="#/snippets/doctor"]').first().waitFor();
  await page.goto(origin+'#/snippets');
  await get('.bl-tabs a[href="#/snippets/doctor"]').click();
  await page.reload();
  await get('#dr-input').waitFor();
  assert.equal(await get('#dr-input').inputValue(),'');
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS Doctor',width,checked,'graphs, rule fixtures, graph navigation, clipboard, escaping and search');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
