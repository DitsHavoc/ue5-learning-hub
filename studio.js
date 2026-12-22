/* Shared navigation for the learning hub. Keep course progress in the existing stores. */
const Studio = (() => {
 const paths={
 news:'M5 20h14V4H5zM9 8h6M9 12h6M9 16h3',
 resources:'M2 6h8l2 2h10v12H2zM2 11h20',
 snippets:'M2 3h8v6H2zM14 15h8v6h-8zM10 6h6a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h6',
 glossary:'M5 3h14v18H5a2 2 0 0 1 0-4h14M3 19V5a2 2 0 0 1 2-2M9 7h6M9 11h4',
 checks:'M5 4h14v16H5zM8 12l3 3 5-6',
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
 paths:'M7 5h10a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h10 M7 5a2 2 0 1 0-4 0 2 2 0 1 0 4 0 M21 19a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
 learn:'M12 6C9 4 6 4 2 4v15q6-1 10 1 4-2 10-1V4q-6 0-10 2v14',
 build:'M12 2 2.5 7v10l9.5 5 9.5-5V7z M3 7l9 5 9-5M12 12v10M7 5l10 5',
 study:'M2 8l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6M22 8v8',
 level4:'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
 tutorials:'M13 2 4 14h7l-1 8 10-13h-8z',
 projects:'M8 6h8q4 0 5 5l1 6q0 5-6-1H8q-6 6-6 1l1-6q1-5 5-5z M6 11h4M8 9v4M15 12h.2M18 10h.2',
 homework:'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8M8 16h5',
 revision:'M4 10a8 8 0 1 1 1 7M4 4v6h6M9 13l2 2 4-5',
 save:'M6 3h12v18l-6-4-6 4z',close:'M5 5l14 14M19 5 5 19',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 link:'M7 17 17 7M8 7h9v9',arrow:'M4 12h16M14 6l6 6-6 6',
 code:'M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18',
 sound:'M3 10v4M7 6v12M11 3v18M15 7v10M19 5v14M23 10v4',
 camera:'M2 5h13v14H2zM15 10l7-4v12l-7-4',
 keyboard:'M2 5h20v14H2zM6 9h.4M10 9h.4M14 9h.4M18 9h.4M6 12h.4M10 12h.4M14 12h.4M18 12h.4M8 15h8',
 compass:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 8l-3 5-5 3 3-5z',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 up:'M12 20V4M5 11l7-7 7 7'
 };
 const icon=name=>'<svg class="st-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[name]||paths.compass)+'"/></svg>';
 if(!document.getElementById('mainNav'))return {icon};
 document.querySelector(".st-skip").onclick=e=>{e.preventDefault();document.querySelector("main").focus()};
 const quick=[['tutorials','tutorials','Quick tutorials'],['mini-projects','projects','Mini-projects'],['homework','homework','Homework'],['revision','revision','Revision quizzes']];
 const nav=document.querySelector('#mainNav');
 nav.querySelectorAll('a[data-route],a[data-icon]').forEach(a=>a.insertAdjacentHTML('afterbegin',icon(a.dataset.route||a.dataset.icon)));
 nav.querySelector('#referenceHeading').insertAdjacentHTML('beforebegin','<div class="nav-heading">Shortcuts</div>'+quick.map(([url,id,title])=>'<a class="st-short" href="#/'+url+'">'+icon(id)+'<span>'+title+'</span></a>').join(''));
 document.querySelector('.global-search > span').innerHTML=icon('search');
 const btn=document.querySelector('#st-library'),dialog=document.querySelector('#st-dialog');
 btn.innerHTML=icon('save')+'<span>Saved</span>';
 const esc=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const key='ue5hub:reading-list:v1';
 let here;
 function read(){
  try{
   const d=JSON.parse(localStorage.getItem(key));
   const valid=x=>Array.isArray(x)?x.filter(p=>typeof p?.title==='string'&&/^#\/[a-z0-9%_:./-]+$/i.test(p.href)):[];
   return {saved:valid(d?.saved),recent:valid(d?.recent)};
  }catch{return {saved:[],recent:[]}}
 }
 function write(data){
  try{localStorage.setItem(key,JSON.stringify(data));return true}
  catch{return false}
 }
 function show(){
  const {saved,recent}=read();
  const has=saved.some(p=>p.href===here.href);
  const list=(arr,removable)=>arr.map((p,i)=>'<div class="st-item"><a href="'+esc(p.href)+'">'+esc(p.title)+'</a>'+(removable?'<button data-drop="'+i+'" aria-label="Remove '+esc(p.title)+'">'+icon('close')+'</button>':'')+'</div>').join('');
  dialog.innerHTML='<header><h2 id="st-title">Saved &amp; recent</h2><button aria-label="Close" data-close>'+icon('close')+'</button></header><p>On this browser only. Save a link here to find it later.</p>'+
   (here.href==='#/'?'':'<button class="st-toggle">'+(has?'Remove this page from saved':'Save this page')+'</button>')+
   '<h3>Saved pages</h3>'+(list(saved,true)||'<p>Open a lesson or guide, then choose Saved to add it here.</p>')+
   (recent.length?'<h3>Recently opened</h3>'+list(recent,false):'');
  if(!dialog.open)dialog.showModal();
 }
 btn.onclick=show;
 dialog.onclick=e=>{
  if(e.target.closest('a,[data-close]')||e.target===dialog){dialog.close();return}
  const drop=e.target.closest('[data-drop]'),toggle=e.target.closest('.st-toggle');
  if(!drop&&!toggle)return;
  const d=read(),idx=drop?Number(drop.dataset.drop):d.saved.findIndex(p=>p.href===here.href);
  if(idx<0)d.saved.unshift(here);else d.saved.splice(idx,1);
  if(!write(d)){dialog.querySelector('p').textContent='This browser could not save your changes.';return}
  show();(dialog.querySelector(toggle?'.st-toggle':'[data-drop]')||dialog.querySelector('[data-close]')).focus();
 };
 const dock=document.querySelector('#st-dock');
 dock.innerHTML=['home','paths','learn','build','snippets','study','level4'].map(id=>{
  const a=nav.querySelector('[data-route="'+id+'"]');
  return '<a href="'+a.hash+'"'+(id==='snippets'?' aria-label="Blueprint Library"':'')+'>'+icon(id)+'<span>'+(id==='snippets'?'Library':a.querySelector('span').textContent)+'</span></a>';
 }).join('');
 const top=document.querySelector('#st-up');
 top.innerHTML=icon('up');
 top.onclick=()=>{window.scrollTo(0,0);document.getElementById('app').focus({preventScroll:true})};
 const track=()=>top.hidden=window.scrollY<850;
 addEventListener('scroll',track,{passive:true});
 // Keep the original page structure, anchors, assessment data and lesson artwork.
 const art={
  forest:'samples/electric2', city:'samples/city1', canyon:'samples/valley1', lyra:'samples/lyra1',
  film:'samples/meerkat1', motion:'samples/animation', logic:'ue5/current/events-execution-closeup',
  editor:'ue5/current/editor-main-window', node:'ue5/current/function-real'
 };
 const topics={
  programming:'lyra',lesson:'forest',path:'lyra',pathways:'canyon',theory:'motion',
  modeling:'canyon',design:'forest','industry-careers':'city','unreal-designer':'forest',
  'cpp-path':'city','cpp-mission':'city','skill-mission':'logic',sculpt:'canyon',
  homework:'city',revision:'lyra',glossary:'forest',snippets:'logic',blocks:'editor',block:'logic',
  resources:'forest',news:'city',challenges:'motion','chapter-build':'city',tutorials:'forest',
  'tutorial-family':'lyra',tutorial:'canyon','mini-projects':'motion',level4:'city'
 };
 function dressPage(app,parts){
  if(!parts.length)return;
  const [area,item]=parts;
  const h=app.querySelector('h1');
  const header=h?.closest('.page-head,.lh-head,.lesson-hero,.mini-header,.level4-hero,.tutorial-hero,.tutorial-family-hero,.guided-path-hero,.skill-mission-hero,.theory-lesson-hero,.model-lesson-hero,.designer-module-hero,.ud-hero,.career-chapter-hero,.model-foundation-hero,.project-hero,header,section');
  const cover=(el,key)=>el.style.setProperty('--st-art','url("assets/'+art[key]+'.webp")');
  if(header&&!header.closest('.level4-project-head')&&!header.matches('.ux-hub-hero')&&
    (item||!['paths','level4','mini-projects'].includes(area))&&topics[area]){
   const key=area==='lesson'&&item!=='editor'?'lyra':area==='tutorial'&&/camera|cinematic|sequencer|audio/.test(item)?'film':topics[area];
   header.classList.add('st-banner');
   cover(header,key);
  }
  const grids={
   paths:['forest','logic','city','canyon','motion','film'],
   learn:['lyra','motion','forest','canyon','film','logic'],
   build:['forest','motion'],study:['city','lyra'],
   level4:['forest','canyon','city','lyra','film','logic','editor']
  };
  if(!item&&Object.hasOwn(grids,area)){
   const selector='.lh-grid .lh-card,.ux-subject-grid .ux-route-card,.ux-build-grid .ux-route-card,.ux-study-grid .ux-route-card,.level4-choice';
   app.querySelectorAll(selector).forEach((card,i)=>{
    const key=grids[area][i];if(!key)return;
    cover(card,key);card.classList.add('st-photo-card');
   });
  }
  const ref=nav.querySelector('.st-references a[data-route="'+(CSS.escape(area))+'"]');
  if(ref){nav.querySelectorAll('a.active').forEach(a=>a.classList.remove('active'));ref.classList.add('active')}
 }
 function refresh(app,parts,href){
  const subjects=app.querySelector('.st-features');
  if(subjects&&!app.querySelector('.st-reference-grid')){
   const links=[...nav.querySelectorAll('.st-references a:not([aria-hidden=true]):not([hidden])')];
   const cards=links.map(a=>'<a href="'+esc(a.getAttribute('href'))+'">'+icon(a.dataset.route||a.dataset.icon)+'<span>'+esc(a.querySelector('span').textContent)+'</span>'+icon('arrow')+'</a>');
   subjects.closest('section').insertAdjacentHTML('afterend','<section class="st-group"><h2>More &amp; reference</h2><div class="st-quick st-reference-grid">'+cards.join('')+'</div></section>');
  }
  app.dataset.screen=parts.length===1?parts[0]:"";
  if(dialog.open)dialog.close();
  const title=document.title.split(' | UE5')[0];
  here={title,href};
  if(parts.length&&title&&title!=='Home'&&/^#\/[a-z0-9%_:./-]+$/i.test(href)){
   let d=read();d.recent=[here,...d.recent.filter(p=>p.href!==href)].slice(0,7);write(d);
  }
  const active=nav.querySelector('.active')?.hash;
  dock.querySelectorAll('a').forEach(a=>a.hash===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  nav.querySelectorAll('.st-short').forEach(a=>a.classList.toggle('current',a.hash==='#/'+parts[0]));
  dressPage(app,parts);
  const number=Number(document.querySelector('#topDone').textContent);
  document.querySelector('.top-status').style.setProperty('--angle',number*18+'deg');
  const groups=[
   ['.ux-route-icon',['learn','projects','compass','build','study','code']],
   ['.lh-grid article .lh-number',['compass','paths','code','build','projects','study']],
   ['.level4-choice .icon',['compass','level4','build','sound','camera','paths','code']]
  ];
  for(const [selector,names] of groups)app.querySelectorAll(selector).forEach((el,i)=>{
    const hash=el.closest('a')?.hash?.slice(2);
    const id=quick.find(x=>x[0]===hash)?.[1]||names[i];
    el.innerHTML=icon(id);el.setAttribute('aria-hidden','true');el.classList.add('st-symbol');
  });
  const steps=[...app.querySelectorAll('.flow-guide-step')];let jump;
  if(steps.length>1){
    jump=document.createElement('select');jump.className='st-jump';jump.setAttribute('aria-label','Jump to a guide step');
    jump.add(new Option('Jump to a step ('+steps.length+')',''));
    steps.forEach((el,i)=>jump.add(new Option((i+1)+'. '+el.querySelector('h3').textContent,i)));
    jump.onchange=()=>{
     if(!jump.value)return;
     const step=steps[+jump.value];step.tabIndex=-1;step.focus({preventScroll:true});step.scrollIntoView({block:'start'});jump.value='';
    };
    steps[0].parentElement.before(jump);
  }
  Walkthrough.mount(app,parts,steps,jump);
  track();
 }
 return {icon,quick,refresh,key};
})();
