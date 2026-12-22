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
  assert.match(await get('#bl-count').innerText(),/of 100$/);
  const counts=await page.evaluate(()=>{
    const {list,build,clipboard}=HubGraphs;
    const groups={},slugs=new Set();
    for(const item of list){
      const g=build(item),raw=clipboard(g);
      let text=raw;
      if(!item.full&&!item.fn)groups[item.group]=(groups[item.group]||0)+1;
      slugs.add(item.slug);
      const check=ok=>{if(!ok)throw Error(item.slug)};
      if(item.fn){
        if(item.use)check(list.some(t=>t.full&&t.slug===item.use[0]));
        check(g.nodes.every(n=>n.pure)&&!text.includes('PrintString'));
        check(g.returnType===(typeof item.expected==='boolean'?'b':'n'));
        check(build(item,item.test).result===String(item.expected));
        const prefix='BPGraph(GraphName="'+item.name+'",GraphType=GT_Function,OriginalBlueprint=None,NodesString=';
        check(raw.startsWith(prefix)&&raw.endsWith(')'));
        text=JSON.parse(raw.slice(prefix.length,-1));
        const first=g.nodes[0],last=g.nodes.at(-1);
        check(first.cls==='K2Node_FunctionEntry'&&last.cls==='K2Node_FunctionResult');
        check(text.split('Class=/Script/BlueprintGraph.K2Node_FunctionEntry ').length===2);
        check(text.split('Class=/Script/BlueprintGraph.K2Node_FunctionResult ').length===2);
        check(!text.includes('MakeLiteral')&&text.includes('ExtraFlags=469893120'));
        check(text.split('CustomProperties UserDefinedPin').length===item.inputs.length+2);
        check(first.pins[0].links[0]===last.pins[0]&&last.pins[0].type==='exec');
        check(last.pins[1].name===item.output&&last.pins[1].links.length===1);
        for(const [i,x] of item.inputs.entries()){
          const pin=first.pins[i+1];
          check(pin.name===x.label&&pin.value===x.value&&pin.out&&pin.links.length>0);
          check(text.includes('UserDefinedPin (PinName="'+x.label+'"'));
        }
        check(g.nodes.every(n=>n.pins.every(p=>!p.out||p.links.length)));
        const fallback=clipboard(build(item,undefined,true));
        check(fallback.includes('MakeLiteral')&&!fallback.includes('BPGraph(')&&fallback.includes('NodeComment="Return '+item.output+'"'));
      }
      if(item.full){
        const roots=g.nodes.filter(n=>['K2Node_InputKey','K2Node_Event'].includes(n.cls));
        check(roots.length&&g.nodes.length>=5&&!text.includes('PrintString'));
        const reached=new Set(roots);
        for(const n of reached)for(const p of n.pins)if(p.type==='exec'&&p.out)for(const q of p.links)reached.add(q.node);
        for(const n of g.nodes){
          if(n.pins.some(p=>p.type==='exec'))check(reached.has(n));
          else check(n.pins.some(p=>p.out&&p.links.length));
          if(n.cls.startsWith('K2Node_Variable'))check(n.property.includes('"'+item.variable[0]+'"'));
        }
        check(list.some(t=>t.slug===item.related)&&UE5_TUTORIAL_DATA.tutorials.some(t=>t.id===item.guide));
        check(!text.includes('Default__PlayerCameraManager'));
      }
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
  assert.deepEqual(counts,[280,[15,20,20,15,15,15,15,15],39]);
  // Follow generated execution and value links with a stubbed line trace. This does not run Unreal.
  const shots=await page.evaluate(()=>{
    const graph=slug=>HubGraphs.build(HubGraphs.list.find(t=>t.slug===slug));
    const gun=graph('line-trace-gun'),rifle=graph('magazine-rifle'),target=graph('damage-target');
    const state={Ammo:6,Health:100,traces:0,destroyed:false};
    function run(g,event,hit,amount){
      function read(p){
        if(!p.out)return p.links.length?read(p.links[0]):p.value;
        const n=p.node,field=name=>read(n.pins.find(q=>q.name===name));
        if(n.cls==='K2Node_VariableGet')return state[p.name];
        if(n.cls==='K2Node_VariableSet')return state[n.label.slice(4)];
        if(n.cls==='K2Node_Event'&&p.name==='Damage')return amount;
        switch(n.name){
          case 'LineTraceSingle':return p.name==='OutHit'?{actor:hit}:!!hit;
          case 'BreakHitResult':return field('Hit').actor;
          case 'Conv_FloatToDouble':return field('InFloat');
          case 'Greater_IntInt':return field('A')>field('B');
          case 'LessEqual_DoubleDouble':return field('A')<=field('B');
          case 'Subtract_IntInt':case 'Subtract_DoubleDouble':return field('A')-field('B');
          default:throw Error(n.label);
        }
      }
      let n=g.nodes.find(x=>x.label===event);
      if(!n)throw Error(event);
      while(n){
        const node=n,input=name=>read(node.pins.find(p=>p.name===name));
        if(n.cls==='K2Node_VariableSet'){
          const name=n.label.slice(4);state[name]=input(name);
        }
        if(n.name==='LineTraceSingle')state.traces++;
        if(n.name==='ApplyDamage')run(input('DamagedActor'),'Any damage',null,input('BaseDamage'));
        if(n.name==='K2_DestroyActor')state.destroyed=true;
        const next=n.cls==='K2Node_InputKey'?'Pressed':n.cls==='K2Node_IfThenElse'&&!input('Condition')?'else':'then';
        n=n.pins.find(p=>p.name===next)?.links[0]?.node;
      }
    }
    run(gun,'LeftMouseButton',null);
    const miss=state.Health;
    for(let i=0;i<3;i++)run(gun,'LeftMouseButton',target);
    const third=[state.Health,state.destroyed];
    run(gun,'LeftMouseButton',target);
    for(let i=0;i<7;i++)run(rifle,'LeftMouseButton',null);
    const empty=[state.Ammo,state.traces];
    run(rifle,'R');run(rifle,'LeftMouseButton',null);
    return [miss,third,state.destroyed,empty,state.Ammo,state.traces];
  });
  assert.deepEqual(shots,[100,[25,false],true,[0,11],5,12]);
  const fits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await fits();
  await get('#bl-type').selectOption('new');
  assert.match(await get('#bl-count').innerText(),/of 60$/);
  await get('.bl-tabs a[href="#/snippets/functions"]').click();
  await get('.bl-native').waitFor({state:'attached'});
  assert.match(await get('#bl-count').innerText(),/of 50$/);
  await get('#bl-type').selectOption('Boolean');
  await get('#snippetSearch').fill('can fire');
  await get('#bl-results a[href="#/snippets/hub/fn-can-fire"]').click();
  await get('.bl-signature').waitFor();
  assert.equal(await get('.bl-output').innerText(),'CanShoot = true');
  await action('case').click();
  assert.equal(await get('.bl-output').innerText(),'CanShoot = false');
  await action('copy').click();
  const complete=await page.evaluate(()=>window.copied);
  assert.ok(complete.startsWith('BPGraph(GraphName="CanFire"'));
  assert.match(complete,/K2Node_FunctionResult/);
  await action('end').click();
  assert.ok(await get('#bl-scroll').evaluate(e=>e.scrollLeft>0));
  await action('start').click();
  assert.equal(await get('#bl-scroll').evaluate(e=>e.scrollLeft),0);
  await get('.bl-help summary').click();
  await action('body').click();
  assert.match(await page.evaluate(()=>window.copied),/NodeComment="Return CanShoot"/);
  const [file]=await Promise.all([page.waitForEvent('download'),action('download').click()]);
  assert.equal(require('node:fs').readFileSync(await file.path(),'utf8'),complete);
  await action('link').click();
  await page.goto(await page.evaluate(()=>window.copied));
  await page.reload();
  await get('.bl-signature').waitFor();
  assert.equal(await get('.bl-output').innerText(),'CanShoot = false');
  await page.goto(origin+'#/snippets/share');
  await get('#bl-text').fill(complete);
  await action('transfer').click();
  assert.equal(await page.evaluate(()=>window.copied),complete);
  await page.goto(origin+'#/snippets/functions');
  await get('.bl-tabs a[href="#/snippets"]').click();
  await get('#bl-type option[value="new"]').waitFor({state:'attached'});
  await action('next').click();
  assert.match(await get('#bl-count').innerText(),/13–24/);
  await action('prev').click();
  await get('#bl-results a[href="#/snippets/hub/line-trace-gun"]').click();
  await get('.bl-setup').waitFor();
  await fits();
  await get('[data-field="1"]').fill('35');
  await action('copy').click();
  const gun=await page.evaluate(()=>window.copied);
  assert.match(gun,/InputKey=LeftMouseButton/);
  assert.match(gun,/PinName="BaseDamage".*DefaultValue="35"/);
  assert.match(gun,/PinName="HitActor".*LinkedTo=/);
  await get('.bl-setup a[href="#/tutorial/line-trace-gun"]').click();
  await get('.bl-companion[href="#/snippets/hub/line-trace-gun"]').click();
  await get('.bl-setup a[href="#/snippets/hub/damage-target"]').click();
  await page.reload();
  await get('.bl-setup').waitFor();
  assert.match(await get('.bl-setup').innerText(),/Health · Float · default 100/);
  await get('.bl-back').click();
  await get('#bl-type').selectOption('parts');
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
  await get('#globalSearch').fill('line trace gun');
  await get('#searchPanel a[href="#/snippets/hub/line-trace-gun"]').waitFor();
  await get('#globalSearch').fill('death check');
  await get('#searchPanel a[href="'+href+'"]').waitFor();
  await get('#globalSearch').fill('functions library');
  await get('#searchPanel a[href="#/snippets/functions"]').waitFor();
  for(const slug of await page.evaluate(()=>HUB_FUNCTIONS.map(x=>x.slug))){
    await page.goto(origin+'#/snippets/hub/'+slug);
    await page.waitForFunction(s=>document.querySelector('#bl h1')?.textContent===HUB_FUNCTIONS.find(x=>x.slug===s).title,slug);
    await fits();
    assert.ok(await action('copy').isEnabled(),slug);
    assert.equal(await get('.bl-node.event').count(),0);
    assert.equal(await get('.bl-node.entry').count(),1);
    assert.equal(await get('.bl-node.return').count(),1);
  }
  for(const slug of await page.evaluate(()=>HUB_MECHANICS.map(x=>x.slug))){
    await page.goto(origin+'#/snippets/hub/'+slug);
    await page.waitForFunction(s=>document.querySelector('#bl h1')?.textContent===HUB_MECHANICS.find(x=>x.slug===s).title,slug);
    await fits();
    assert.ok(await action('copy').isEnabled(),slug);
    assert.ok(await get('.bl-node.event').count(),slug);
    assert.ok(await get('.bl-source textarea').inputValue(),slug);
  }
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS',width,'100 mechanics, 50 pure functions and 130 block exports, reciprocal links, filters, favourites, clipboard, URL, file transfer, Epic and global search');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
