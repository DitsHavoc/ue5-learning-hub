// The library lives at the established snippets route. No uploads or third-party embeds.
const BlueprintLibrary=(()=>{
 const {build,clipboard,list,fmt}=HubGraphs;
 const key='ue5hub:blueprint-shelf:v1',base='#/snippets',url=x=>base+'/hub/'+x.slug;
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const button=(action,text,extra='')=>'<button type="button" class="bl-btn '+extra+'" data-bl="'+action+'">'+text+'</button>';
 const home='<a class="bl-back" href="#/snippets">← Blueprint Library</a>';
 const groups=[...new Set(list.filter(x=>!x.full&&!x.fn).map(x=>x.group))];
 const items=list.map(x=>{
  const g=build(x);
  return {...x,outputType:g.returnType==='b'?'Boolean':'Float',count:g.nodes.length,level:g.nodes.length>5?'Intermediate':'Beginner',search:[x.pack,x.group,x.title,x.description,x.kind,x.name,x.output,x.variable?.[0],x.target,x.yes,x.no,...x.inputs.map(f=>f.label),...g.nodes.map(n=>n.label)].join(' ')};
 });
 function saved(){try{const a=JSON.parse(localStorage.getItem(key));return Array.isArray(a)?a:[]}catch{return []}}
 const filter={q:'',type:'Mechanic',group:'',source:'',page:0};
 const opts=xs=>xs.map(x=>'<option>'+esc(x)+'</option>').join('');
 const fnBase=base+'/functions';
 const functionHome='<a class="bl-back" href="'+fnBase+'">← Functions Library</a>';
 const native='<details class="bl-native"><summary>C++ project? Get all '+window.HUB_FUNCTIONS.length+' functions</summary><p>Save the header in Source/YourModule beside your project’s C++ classes. Keep the filename. Close the editor, rebuild your Development Editor target and reopen the project. Search Blueprint actions for UE5 Hub. This requires a C++ toolchain and has not been built in UE5.8.</p><a class="bl-btn" href="HubGameplayFunctions.h?v=5.1.0" download="HubGameplayFunctions.h">Download HubGameplayFunctions.h</a></details>';
 const packs=[...new Set(items.map(x=>x.pack).filter(Boolean))];
 function catalogue(functions){
  const tabs='<nav class="bl-tabs" aria-label="Blueprint libraries"><a href="'+base+'" '+(!functions?'aria-current="page"':'')+'>Game mechanics <b>'+window.HUB_MECHANICS.length+'</b></a><a href="'+fnBase+'" '+(functions?'aria-current="page"':'')+'>Functions <b>'+window.HUB_FUNCTIONS.length+'</b></a><a href="#/snippets/ask">Ask Copilot ↗</a><a href="#/snippets/doctor">Blueprint Doctor ↗</a></nav>';
  const heading=functions?'Functions Library':'Blueprint Library';
  const intro=functions?'Each pure function includes its Entry, calculation and Return Node. Try the inputs, then copy the whole function into My Blueprint.':'Pick a mechanic, check the setup and copy its Event Graph. The Functions tab has reusable calculations and checks.';
  const modes=functions?'<option value="Function">All functions</option><option value="new">Latest additions</option><option>Float</option><option>Boolean</option><option>Favourites</option>':'<option value="Mechanic">Game mechanics</option><option value="new">Latest additions</option><optgroup label="Packs">'+opts(packs)+'</optgroup><option value="parts">Building blocks (130)</option><option>Epic reference</option><option>Favourites</option><option value="">Everything</option>';
  return '<header class="page-head"><span class="eyebrow">Build · Reusable graphs</span><h1>'+heading+'</h1><p>'+intro+'</p></header>'+tabs+
   (functions?'':'<div class="bl-packs" role="group" aria-label="Mechanic packs"><strong>Try a pack</strong>'+packs.map(p=>'<button type="button" data-pack="'+esc(p)+'">'+esc(p)+'</button>').join('')+'<span hidden>'+button('zip','Download all 10 (.zip)')+'</span></div>')+
   '<div class="bl-tools"><label>Search the library<input type="search" id="snippetSearch" placeholder="'+(functions?'Try armour, reload or XP':'Try gun, reload, health or door')+'"></label>'+
   '<label>Category<select id="bl-group"><option value="">All categories</option>'+opts(groups)+'</select></label>'+
   '<label>Show<select id="bl-type">'+modes+'</select></label>'+
   button('clear','Clear filters')+'</div>'+
   '<div class="bl-bar"><strong id="bl-count" role="status"></strong><a href="#/snippets/share">Share a student graph ↗</a></div>'+
   (functions?native+'<p class="bl-notice">Use Copy function in the My Blueprint panel. Copy body is available for an existing function graph. UE5.8 import is unverified.</p>':
   '<p class="bl-notice">First time here? Pair the <a href="#/snippets/hub/line-trace-gun">line trace gun</a> with the <a href="#/snippets/hub/damage-target">damage target</a>. Test in a spare project. UE5.8 import and compilation are unverified.</p>')+
   '<div id="bl-results"></div><div class="bl-bar" id="bl-pages"></div>';
 }
 const graphLink=x=>x.slug?url(x):base+'/'+encodeURIComponent(x.title);
 const fav=x=>'<button type="button" class="bl-star" data-save="'+esc(graphLink(x))+'" aria-label="Favourite '+esc(x.title)+'" aria-pressed="'+saved().includes(graphLink(x))+'">'+(saved().includes(graphLink(x))?'★':'☆')+'</button>';
 function card(x){
  return '<article class="bl-item">'+fav(x)+'<a href="'+esc(graphLink(x))+'"><span class="bl-badge bl-'+(x.slug?x.kind:'epic')+'">'+esc(x.slug&&!x.full&&!x.fn?'Block · '+x.kind:x.kind)+'</span><h2>'+esc(x.title)+'</h2><p>'+esc(x.description)+'</p><small>'+esc(x.slug?x.count+' nodes · '+x.target+' · '+(x.fn?'Returns '+x.outputType:x.full?(x.variable?x.variable[0]+' needed':'No variables'):x.level):'Epic Games · UE '+x.sourceVersion)+'</small><strong>'+esc(x.group)+' →</strong></a></article>';
 }
 function render(parts,epic,epicCard){
  const [_,section,id]=parts;
  let html;
  if(!section||section==='functions')html=catalogue(section==='functions');
  else if(section==='ask')html=BlueprintAsk.page(id==='library');
  else if(section==='doctor')html=BlueprintDoctor.render();
  else if(section==='share')html=sharePage();
  else if(section==='hub'){
   const x=items.find(t=>t.slug===id);
   if(x)html=details(x);
  }else{
   let title;try{title=decodeURIComponent(section)}catch{}
   const x=epic.snippets.find(t=>t.title===title);
   if(x)html=home+'<header class="page-head"><span class="eyebrow">Official Epic reference</span><h1>'+esc(x.title)+'</h1><p>Open the original page and choose Copy Full Snippet. Check the destination graph and reconnect any project references.</p></header>'+epicCard(x)+'<p class="bl-notice">'+esc(epic.policy.versions)+'</p>';
  }
  return '<div id="bl">'+(html||home+'<h1>Graph unavailable</h1><p>Check the shared link or search the library.</p>')+'<p id="bl-msg" role="status"></p><textarea id="bl-manual" hidden readonly aria-label="Select and copy manually"></textarea></div>';
 }
 function bindCatalogue(root,epic,searchText,functions){
  const defaultType=functions?'Function':'Mechanic';
  if(filter.source!==defaultType)Object.assign(filter,{source:defaultType,type:defaultType,q:'',group:'',page:0});
  const q=root.querySelector('#snippetSearch'),group=root.querySelector('#bl-group'),type=root.querySelector('#bl-type');
  const cats={interaction:2,ui:4,world:5,combat:1,ai:3,flow:6,animation:0};
  const refs=epic.snippets.map(x=>({...x,kind:'Epic reference',description:x.what,group:groups[cats[x.category]??7],search:searchText(x)+' Epic Games'}));
  const recent=functions?items.filter(x=>x.fn).slice(24):items.filter(x=>x.pack);
  const featured=[...items.slice(0,2),...packs.map(p=>items.find(x=>x.pack===p))];
  const all=functions?items.filter(x=>x.fn):[...featured,...items.filter(x=>!featured.includes(x)),...refs];
  const visible=x=>!filter.type||(filter.type==='new'?recent.includes(x):filter.type==='parts'?x.slug&&!x.full&&!x.fn:filter.type===x.pack||filter.type===x.kind||(functions&&x.outputType===filter.type));
  function apply(scroll=false){
   for(const b of root.querySelectorAll('[data-pack]'))b.setAttribute('aria-pressed',String(filter.type===b.dataset.pack));
   if(!functions)root.querySelector('.bl-packs span').hidden=!packs.includes(filter.type);
   const tokens=filter.q.trim().toLowerCase().split(/\s+/),stars=saved();
   const available=groups.filter(g=>all.some(x=>x.group===g&&(filter.type==='Favourites'||visible(x))));
   if(!available.includes(filter.group))filter.group='';
   group.innerHTML='<option value="">All categories</option>'+opts(available);group.value=filter.group;
   const results=all.filter(x=>(filter.type==='Favourites'?stars.includes(graphLink(x)):visible(x))&&(!filter.group||filter.group===x.group)&&tokens.every(t=>(x.search+' '+x.group).toLowerCase().includes(t)));
   const pages=Math.ceil(results.length/12);
   filter.page=Math.max(0,Math.min(filter.page,pages-1));
   const start=filter.page*12;
   root.querySelector('#bl-results').innerHTML=results.length?results.slice(start,start+12).map(card).join(''):'<p>No matching examples. Try clearing the filters or changing library tabs.</p>';
   root.querySelector('#bl-count').textContent=results.length?'Showing '+(start+1)+'–'+Math.min(start+12,results.length)+' of '+results.length:'0 examples';
   root.querySelector('#bl-pages').innerHTML=pages>1?(filter.page?button('prev','← Previous'):'<span></span>')+'<span>Page '+(filter.page+1)+' of '+pages+'</span>'+(filter.page+1<pages?button('next','Next →'):'<span></span>'):'';
   if(scroll){q.focus({preventScroll:true});q.scrollIntoView({behavior:'instant',block:'center'})}
  }
  const sync=()=>{q.value=filter.q;group.value=filter.group;type.value=filter.type;apply()};
  q.oninput=group.onchange=type.onchange=()=>{Object.assign(filter,{q:q.value,group:group.value,type:type.value,page:0});apply()};
  root.addEventListener('click',e=>{
   const a=e.target.closest('button')?.dataset.bl;
   const pack=e.target.closest('[data-pack]')?.dataset.pack;
   if(pack){Object.assign(filter,{type:filter.type===pack?defaultType:pack,q:'',group:'',page:0});sync()}
   if(a==='zip'&&packs.includes(filter.type))downloadPack(filter.type);
   if(a==='prev'||a==='next'){filter.page+=a==='prev'?-1:1;apply(true)}
   if(a==='clear'){Object.assign(filter,{q:'',group:'',type:defaultType,page:0});sync();q.focus()}
   if(e.target.closest('[data-save]')&&type.value==='Favourites')apply();
  });
  sync();
 }
 function companions(x){
  const related=items.filter(t=>t.use?.[0]===x.slug);
  if(!related.length)return '';
  return '<div class="bl-related">Extend with '+related.map(t=>'<a href="'+url(t)+'">'+esc(t.title)+'</a>').join(' · ')+'</div>';
 }
 function instructions(x){
  const v=x.variable,other=items.find(t=>t.slug===x.related);
  return '<section class="bl-setup"><h2>Before you paste · '+x.target+' Event Graph</h2><p>'+esc(x.setup)+'</p>'+
   (v?'<p><strong>Create '+v[0]+' · '+v[1]+' · default '+v[2]+'</strong>. In My Blueprint, add the variable with this exact name and type. Compile, set its default and compile again.</p>':'<p><strong>No custom variables.</strong> Edit the values below before copying.</p>')+
   '<div class="bl-actions"><a href="'+url(other)+'">Pair or try next · '+esc(other.title)+' →</a><a href="#/tutorial/'+x.guide+'">Related tutorial →</a></div>'+companions(x)+'</section>';
 }
 function signature(x){
  const inputs=x.inputs.map(f=>'<span>'+esc(f.label)+' <small>'+(typeof f.value==='boolean'?'Boolean':'Float')+'</small></span>').join('');
  return '<section class="bl-setup"><h2>Function Entry · <b id="bl-entry">'+esc(x.name)+'</b></h2><div class="bl-signature">'+inputs+'<span>→ '+esc(x.output)+' <small>'+x.outputType+'</small></span></div><p>Choose <b>Copy function</b>, then open <b>My Blueprint → Functions</b> in Unreal and use <b>Paste Function</b>. The entry, calculation and return are wired together.</p></section>';
 }
 function functionSteps(x){
  const use=x.use?items.find(t=>t.slug===x.use[0]):null;
  const next=use?'<p><a href="'+url(use)+'">Try it in '+esc(use.title)+' →</a></p><p>'+esc(x.use[1])+'</p>':'';
  return '<div class="bl-help"><section><h2>Paste the whole function</h2><ol><li>Open a test Blueprint or Blueprint Function Library. Pick a destination without a function named '+esc(x.name)+'.</li><li>Choose Copy function here. In Unreal, right-click in the My Blueprint panel and choose Paste Function.</li><li>Open '+esc(x.name)+'. Check that the Entry connects to Return Node and the final value feeds '+esc(x.output)+'. Compile and save.</li></ol>'+
   '<details><summary>Already have a function, or paste unavailable?</summary><p>Create a pure function with the inputs and output listed above. Choose Copy body here and paste into the graph canvas. Replace each labelled literal with its matching Entry pin. Connect the final calculation to '+esc(x.output)+' on Return Node. Keep the white wire between Entry and Return.</p>'+button('body','Copy body')+'</details></section>'+
   '<section><h2>Check the result</h2><p>Call '+esc(x.name)+' in a different Blueprint. Try the values above, then this second case.</p><p>'+x.inputs.map((f,i)=>esc(f.label)+' = '+x.test[i]).join(' · ')+'</p><p><strong>Expected '+esc(x.output)+' = '+x.expected+'</strong></p>'+button('case','Load second case')+'<p>Change an input on the call node to check that the result updates.</p>'+next+'</section></div>'+native;
 }
 function details(x){
  const input=(f,i)=>'<label>'+esc(f.label)+(typeof f.value==='boolean'?'<select data-field="'+i+'"><option>true</option><option>false</option></select>':'<input type="number" step="any" data-field="'+i+'">')+'</label>';
  const controls='<div class="bl-fields">'+x.inputs.map(input).join('')+button('reset','Reset inputs')+'</div>';
  return (x.fn?functionHome:home)+'<header class="page-head"><span class="eyebrow">'+esc(x.group)+' · '+(x.full||x.fn?x.kind:'Building block · '+x.kind)+' · '+x.level+'</span><h1>'+esc(x.title)+'</h1><p>'+esc(x.description)+'</p></header>'+
   (x.fn?signature(x)+controls+'<div class="bl-output" aria-live="polite"></div>':x.full?instructions(x)+controls:'<p class="bl-notice">Building block only. Add an event and connect this fragment to your game logic.</p>')+
   '<div class="bl-bar"><div class="bl-actions">'+button('copy',x.fn?'Copy function':'Copy for Unreal','bl-primary')+button('link','Copy share link')+button('download','Save .txt')+fav(x)+'</div><small>UE5.8 · Engine test pending</small></div>'+
   '<section class="bl-board"><div class="bl-bar"><strong>'+x.count+' nodes · '+(x.fn?'Function Entry → Return Node':x.target+' Event Graph')+'</strong><div class="bl-actions">'+button('minus','− Zoom')+button('fit','Fit')+button('plus','+ Zoom')+(x.fn?button('start','Entry')+button('end','Return'):'')+'</div></div>'+
   '<small>Scroll across the graph or choose Fit to see all nodes.</small>'+
   '<div id="bl-scroll" tabindex="0" aria-label="Scrollable Blueprint graph"><div id="bl-space"><div id="bl-graph"></div></div></div>'+
   (x.fn?'':(x.full?'':controls)+'<div class="bl-output" aria-live="polite"></div>')+'</section>'+
   (x.fn?functionSteps(x):x.full?'<div class="bl-help"><section><h2>Paste and play</h2><ol><li>Use a test copy. Remove any unused duplicate event stubs first. Keep existing connected logic safe.</li><li>Choose Copy for Unreal. Click empty space in the '+x.target+' Event Graph and press Ctrl + V. The <b id="bl-entry"></b> event is included.</li><li>Compile, '+(x.target==='Actor'?'place the Actor in the level, ':'')+'then press Play.</li></ol></section>'+
   '<section><h2>Test it</h2><p>'+esc(x.test)+'</p><p>If it fails, check Compiler Results for missing variables or duplicate events. '+(x.target==='Character'?'Check possession and conflicting input bindings.':'Check the collision preset and event settings.')+'</p></section></div>':
   '<div class="bl-help"><section><h2>Set up in Unreal</h2><ol><li>Open a test '+x.target+' Blueprint and switch to its Event Graph. Use a copy of your project.</li>'+
   '<li>Choose Copy for Unreal, click empty graph space and press Ctrl + V. Connect your event’s white execution wire to <b id="bl-entry"></b>.</li>'+
   '<li>Compile, then Play. '+(x.actor?'Trigger it once and check the action sequence.':'Check the printed result against the preview.')+'</li></ol></section>'+
   '<section><h2>What you need</h2><p>'+esc(x.target)+' Blueprint · Built-in nodes · No project assets or variables required.</p><p>'+
   (x.actor?'The target is Self. Use a movable root for transforms. Timed actions use Delay and should finish before you trigger them again.':'The inputs are sample constants. Replace each matching value pin with your own variable. '+(x.yes?'Replace the two Print String nodes with actions for True and False.':'Reuse the final number before To String. Connect it to the property you want to change.'))+
   '</p><p>If a node fails, check the graph type and function names before reconnecting it. These exports have not been compiled in UE5.8.</p></section></div>')+
   '<details class="bl-source"><summary>View clipboard text</summary><textarea readonly aria-label="Unreal clipboard text"></textarea></details>';
 }
 const colours={exec:'#f2f6fd',b:'#ff737d',string:'#ea91fc',n:'#79edb9',float:'#79edb9',Vector:'#ffd578',Rotator:'#a6bdfb'};
 function diagram(g,root){
  let html='',paths='',w=0,h=0;
  for(const n of g.nodes){
   const x=n.depth*284+18,y=(n.viewY??n.y/352*260)+18;
   w=Math.max(w,x+250);
   h=Math.max(h,y+75);let rows='';
   n.pins.filter(p=>!p.hidden).forEach((p,i)=>{
    p.x=p.out?x+230:x;p.y=y+52+i*26;h=Math.max(h,p.y+40);
    const label=p.category&&p.type==='exec'&&n.cls!=='K2Node_IfThenElse'?p.name:p.type==='exec'?(n.cls!=='K2Node_IfThenElse'?p.out?(p.label||'Then'):'Exec':p.out?p.name==='then'?'True':'False':'Exec'):p.label||p.name;
    rows+='<div class="bl-pin '+(p.out?'out':'')+'" style="--wire:'+(colours[p.type]||'#92b8fb')+'"><span>'+esc(label)+'</span>'+(p.value!==undefined?'<b>'+esc(fmt(p.value))+'</b>':'')+'</div>';
   });
   html+='<div class="bl-node '+(n.boundary||(n.pure?'pure':n.cls==='K2Node_IfThenElse'?'branch':n.cls==='K2Node_Event'||n.cls==='K2Node_InputKey'?'event':'call'))+'" style="left:'+x+'px;top:'+y+'px"><strong>'+esc(n.label)+'</strong>'+rows+'</div>';
  }
  for(const [p,q] of g.edges){
   const mid=(p.x+q.x)/2;
   paths+='<path stroke="'+(colours[p.type]||'#92b8fb')+'" d="M'+p.x+' '+p.y+' C'+mid+' '+p.y+' '+mid+' '+q.y+' '+q.x+' '+q.y+'"/>';
  }
  const el=root.querySelector('#bl-graph');
  el.innerHTML='<svg width="'+w+'" height="'+h+'" fill="none" stroke-width="3" aria-hidden="true">'+paths+'</svg>'+html;
  return {w,h};
 }
 function bindDetails(root,x,raw,copy,notice){
  const fields=[...root.querySelectorAll('[data-field]')],out=root.querySelector('.bl-output');
  const source=root.querySelector('.bl-source textarea'),scroll=root.querySelector('#bl-scroll'),space=root.querySelector('#bl-space');
  const buttons=[...root.querySelectorAll('[data-bl="body"],[data-bl="copy"],[data-bl="link"],[data-bl="download"]')];
  let zoom=1,size,share,values;
  function scale(z){
   zoom=Math.min(1.6,Math.max(0.055,z));root.querySelector('#bl-graph').style.transform='scale('+zoom+')';
   space.style.width=size.w*zoom+'px';space.style.height=size.h*zoom+'px';
  }
  function update(){
   try{
    values=fields.map(f=>f.tagName==='SELECT'?f.value==='true':f.valueAsNumber);
    const graph=build(x,values);source.value=clipboard(graph);
    if(x.slug==='magazine-rifle'||x.slug==='line-trace-gun'){
     if(x.slug==='magazine-rifle')root.querySelector('.bl-setup strong').textContent='Create Ammo · Integer · default '+values[2];
     root.querySelector('.bl-help section:nth-child(2) p').textContent=BlueprintAsk.rifleTest(x.slug,values);
    }
    root.querySelector('#bl-entry').textContent=graph.entry;
    const first=!size;size=diagram(graph,root);
    scale(first?(x.fn?Math.min(1,scroll.clientWidth/size.w,500/size.h):Math.max(.78,Math.min(1,scroll.clientWidth/size.w))):zoom);
    share=location.href.split('#')[0]+url(x)+'/'+values.join(',');
    out.textContent=(x.fn?x.output+' = ':x.full?'Graph flow · ':x.actor?'Action order · ':'Expected print · ')+graph.result;
    buttons.forEach(b=>b.disabled=false);
   }catch(err){
    out.textContent=err.message;source.value='';root.querySelector('#bl-graph').replaceChildren();
    buttons.forEach(b=>b.disabled=true);
   }
  }
  function reset(){fields.forEach((f,i)=>f.value=x.inputs[i].value);update()}
  reset();
  if(raw){
   const values=raw.split(',');
   if(values.length===fields.length&&values.every((v,i)=>fields[i].tagName==='SELECT'?['true','false'].includes(v):/^-?\d+(\.\d+)?(e-?\d+)?$/i.test(v)&&Math.abs(+v)<=1e9)){
    fields.forEach((f,i)=>f.value=values[i]);update();
   }else notice('Invalid shared inputs. Showing the original values.');
  }
  fields.forEach(f=>f.oninput=update);
  root.addEventListener('click',e=>{
   const a=e.target.closest('button')?.dataset.bl;
   if(a==='copy')copy(source.value,x.fn?'Function copied. Use Paste Function in My Blueprint.':'Nodes copied. Paste into the '+x.target+' Event Graph.');
   if(a==='body'&&x.fn)copy(clipboard(build(x,values,true)),'Body copied. Paste on the function canvas and connect the entry and return pins.');
   if(size&&x.fn&&(a==='start'||a==='end')){
    scale(Math.min(1,scroll.clientWidth/256));scroll.scrollTop=0;
    scroll.scrollTo({left:a==='end'?size.w:0,top:0,behavior:'instant'});
   }
   if(a==='link')copy(share,'Share link copied with these input values.');
   if(a==='download')download(x.slug+'.txt',source.value);
   if(a==='reset')reset();
   if(a==='case'){fields.forEach((f,i)=>f.value=x.test[i]);update();out.scrollIntoView({block:'center'})}
   if(size&&['fit','minus','plus'].includes(a))scale(a==='fit'?Math.min(scroll.clientWidth/size.w,500/size.h):zoom*(a==='plus'?1.25:.8));
  });
 }
 // Small, stored ZIP archives. All paths come from catalogue slugs.
 function archive(files){
  const encoder=new TextEncoder(),body=[],directory=[];
  let offset=0;
  for(const [name,text] of files){
   const path=encoder.encode(name),data=encoder.encode(text);
   let crc=-1;
   for(const byte of data){
    crc^=byte;
    for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
   }
   const header=new Uint8Array(30),h=new DataView(header.buffer);
   h.setUint32(0,0x04034b50,true);
   h.setUint16(4,20,true);
   h.setUint16(6,0x800,true);
   h.setUint16(12,(2026-1980)*512+12*32+22,true);
   h.setUint32(14,~crc,true);
   h.setUint32(18,data.length,true);
   h.setUint32(22,data.length,true);
   h.setUint16(26,path.length,true);
   const record=new Uint8Array(46),r=new DataView(record.buffer);
   r.setUint32(0,0x02014b50,true);
   r.setUint16(4,20,true);
   record.set(header.subarray(4),6);
   r.setUint32(42,offset,true);
   directory.push(record,path);
   body.push(header,path,data);
   offset+=header.length+path.length+data.length;
  }
  const footer=new DataView(new ArrayBuffer(22));
  footer.setUint32(0,0x06054b50,true);
  footer.setUint16(8,files.length,true);
  footer.setUint16(10,files.length,true);
  footer.setUint32(12,directory.reduce((n,b)=>n+b.length,0),true);
  footer.setUint32(16,offset,true);
  return new Blob([...body,...directory,footer],{type:'application/zip'});
 }
 function downloadPack(pack){
  const files=[],notes=['UE5 Learning Hub | '+pack,'Try each example separately in a test project. UE5.8 import and gameplay are unverified.',
   'Follow the setup. Create any variable in My Blueprint, compile, set its default and compile again.',
   'Open the matching text file, select all and copy. Paste into the Event Graph. Resolve duplicate events or input bindings, compile and play.'];
  for(const x of items.filter(x=>x.pack===pack)){
   const file=x.slug+'.txt';
   files.push([file,clipboard(build(x))]);
   notes.push('',x.title+' | '+file+' | '+x.target+' Event Graph',x.description,x.setup,
    x.variable?'Variable, type and default — '+x.variable.join(' · '):'No custom variables.',
    x.inputs.map(f=>f.label+' = '+f.value).join(' · '),'Test — '+x.test,'https://ue5-learning-hub.onrender.com/'+url(x));
  }
  files.unshift(['README.txt',notes.join('\r\n')]);
  download('UE5-'+pack.replaceAll(' ','-')+'.zip',archive(files));
 }
 function download(name,content){
  const a=document.createElement('a');a.href=URL.createObjectURL(content instanceof Blob?content:new Blob([content],{type:'text/plain'}));
  a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 }
 function sharePage(){
  return home+'<header class="page-head"><span class="eyebrow">Class exchange</span><h1>Share a student graph</h1><p>Send your own Blueprint through Teams. Nothing you enter here is uploaded or published.</p></header>'+
   '<section class="bl-board"><h2>Make or open a submission</h2><p>Copy a whole function or select nodes in Unreal and press Ctrl + C. Paste below. To review a file from a classmate, choose a .json submission or .txt node export.</p>'+
   '<label>Open file<input type="file" accept=".txt,.json" id="bl-file"></label>'+
   '<div class="bl-fields"><label>Graph title<input id="bl-title" maxlength="80"></label><label>Creator alias<input id="bl-author" maxlength="48"></label><label>Engine version<input id="bl-version" maxlength="20" placeholder="e.g. 5.8"></label></div>'+
   '<label>Destination, dependencies and credit<textarea maxlength="1500" id="bl-notes" placeholder="Which Blueprint? What variables, assets or plugins are needed? Credit any work you adapted."></textarea></label>'+
   '<label>Unreal clipboard text<textarea spellcheck="false" id="bl-text" maxlength="1000000"></textarea></label>'+
   '<p id="bl-inspect" role="status"></p><div class="bl-actions">'+button('pack','Save submission','bl-primary')+button('transfer','Copy nodes')+'</div></section>'+
   '<p class="bl-notice">Share only work you have permission to distribute. Remove personal details and private project paths. Send the file to your teacher for review before class sharing. Check unfamiliar graphs in a spare project before running them.</p>';
 }
 function bindShare(root,copy,notice){
  const names=['title','author','version','notes','text'];
  const el=name=>root.querySelector('#bl-'+name);
  function inspect(){
   const raw=el('text').value.trim();
   let text=raw;
   const whole=raw.startsWith('BPGraph(')&&raw.includes('GraphType=GT_Function');
   if(whole){
    try{
     const i=raw.indexOf('NodesString=');
     text=i>0&&raw.endsWith(')')?JSON.parse(raw.slice(i+12,-1)):'';
     if(typeof text!=='string'||!text.includes('K2Node_FunctionEntry')||!text.includes('K2Node_FunctionResult'))text='';
     text=text.trim();
    }catch{text=''}
   }
   root.querySelector('[data-bl="transfer"]').textContent=whole?'Copy function':'Copy nodes';
   const nodes=[...text.matchAll(/^\s*Begin Object Class=(?:\/Script\/BlueprintGraph\.)?(K2Node_\w+)/gm)];
   const ok=nodes.length&&/^Begin Object Class=/.test(text)&&/End Object$/.test(text)&&
    (text.match(/^\s*Begin Object\b/gm)||[]).length===(text.match(/^\s*End Object\b/gm)||[]).length;
   el('inspect').textContent=ok?nodes.length+' Blueprint nodes detected · '+[...new Set(nodes.map(n=>n[1].slice(7)))].slice(0,10).join(', ')+' · Contents unverified.':'Paste a complete Unreal Blueprint selection to continue.';
   root.querySelectorAll('[data-bl]').forEach(b=>b.disabled=!ok);
   return ok;
  }
  el('text').oninput=inspect;inspect();
  el('file').onchange=async()=>{
   const file=el('file').files[0];if(!file)return;
   names.forEach(n=>el(n).value='');inspect();
   try{
    if(file.size>1000000)throw Error();
    const content=await file.text();
    const pack=file.name.toLowerCase().endsWith('.txt')?{text:content}:JSON.parse(content);
    if(typeof pack.text!=='string'||names.some(n=>pack[n]!=null&&(typeof pack[n]!=='string'||pack[n].length>el(n).maxLength)))throw Error();
    names.forEach(n=>el(n).value=pack[n]||'');inspect();
   }catch{notice('Use a valid Hub submission or Unreal .txt file up to 1 MB.')}
  };
  root.querySelector('[data-bl="pack"]').onclick=()=>{
   if(!inspect())return;
   const pack=Object.fromEntries(names.map(n=>[n,el(n).value.trim()]));
   if(names.some(n=>!pack[n]))return notice('Complete the title, alias, engine version, setup notes and graph first.');
   const json=JSON.stringify(pack,null,2);
   if(new Blob([json]).size>1000000)return notice('Choose fewer nodes to keep the file below 1 MB.');
   download('Blueprint-'+pack.title.replace(/[^a-z0-9-]/gi,'-')+'.json',json);
   notice('Submission prepared. Share the downloaded file through Teams.');
  };
  root.querySelector('[data-bl="transfer"]').onclick=()=>{if(inspect())copy(el('text').value,'Graph copied. Review it in a test project before running.')};
 }
 function bind(parts,epic,searchText){
  const root=document.querySelector('#bl');if(!root)return;
  const msg=root.querySelector('#bl-msg'),manual=root.querySelector('#bl-manual');
  let timer;
  function notice(text){clearTimeout(timer);msg.textContent=text;timer=setTimeout(()=>msg.textContent='',5200)}
  async function copy(text,success){
   manual.hidden=true;if(!text)return;
   try{await navigator.clipboard.writeText(text);notice(success)}
   catch{manual.hidden=false;manual.value=text;manual.focus();manual.select();notice('Clipboard unavailable. Copy the selected text manually.')}
  }
  root.addEventListener('click',e=>{
   const star=e.target.closest('[data-save]');if(!star)return;
   const current=new Set(saved()),id=star.dataset.save;
   if(current.has(id))current.delete(id);else current.add(id);
   try{localStorage.setItem(key,JSON.stringify([...current]))}catch{return notice('This browser could not save favourites.')}
   star.textContent=current.has(id)?'★':'☆';star.setAttribute('aria-pressed',String(current.has(id)));
   notice(current.has(id)?'Added to library favourites on this browser.':'Removed from favourites.');
  });
  if(parts[1]==='ask')return parts[2]==='library'?BlueprintAsk.bind(root,esc,copy):BlueprintDesigner.bind(root,copy);
  if(parts[1]==='doctor')return BlueprintDoctor.bind(root,diagram,copy,esc);
  if(root.querySelector('#snippetSearch'))bindCatalogue(root,epic,searchText,parts[1]==='functions');
  if(root.querySelector('#bl-graph'))bindDetails(root,items.find(x=>x.slug===parts[2]),parts[3],copy,notice);
  if(root.querySelector('#bl-text'))bindShare(root,copy,notice);
 }
 return {key,render,bind,items,url};
})();
