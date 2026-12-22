// The generator has no path to the catalogue matcher or tutorial renderer.
const BlueprintDesigner=(()=>{
 const html=`<section id="bd">
 <form id="bd-form" class="bl-board">
 <label for="bd-brief">What do you want to build?</label>
 <textarea id="bd-brief" rows="4" maxlength="1500" required spellcheck="false" autocomplete="off" placeholder="A mirror glows green only while I walk backwards towards it holding the red crystal."></textarea>
 <div class="bl-actions"><button class="bl-btn bl-primary" id="bd-run" disabled>Generate logic</button><button type="button" class="bl-btn" id="bd-clear">Start over</button></div>
 <small id="bd-mode">Checking local AI support…</small>
 <section id="bd-consent" hidden>
 <b>Download the local AI model?</b>
 <p>Qwen2.5 Coder 1.5B needs about 1.1 GB of downloads and several GB of free memory. It may run slowly or fail on phones. The browser may cache it or download it again later.</p>
 <p>Model files come from Hugging Face and the runtime from jsDelivr. Your prompt stays on this device. Use an approved device and Wi-Fi.</p>
 <div class="bl-actions"><button id="bd-accept" type="button" class="bl-btn bl-primary">Download and generate</button><button type="button" class="bl-btn" id="bd-cancel">Cancel</button></div></section>
 </form>
 <div id="bd-progress"><span id="bd-status" role="status"></span><button id="bd-stop" class="bl-btn" hidden>Stop</button></div>
 <article id="bd-card" class="bl-board" hidden>
 <span class="eyebrow">AI draft · Test in Unreal</span>
 <h2 id="bd-title"></h2>
 <aside id="bd-warning" hidden><strong>Check this draft before building</strong><p id="bd-missing"></p><button type="button" class="bl-btn" id="bd-repair">Ask for a correction</button></aside>
 <div id="bd-output"></div>
 <aside id="bd-notes" hidden></aside>
 <small>Design guidance only. Check node names and compile in a spare project.</small>
 <button class="bl-btn" id="bd-copy" hidden>Copy instructions</button>
 <form id="bd-follow" hidden><label for="bd-change">Change the logic or ask a question</label>
 <textarea rows="2" maxlength="600" id="bd-change" placeholder="What if the crystal is dropped halfway through?" required spellcheck="false"></textarea>
 <button class="bl-btn bl-primary">Update answer</button></form></article>
 </section>`;
 const options={expectedInputs:[{type:'text',languages:['en']}],expectedOutputs:[{type:'text',languages:['en']}]};
 // Search only for atomic operations. No completed solutions or source links are supplied.
 function evidence(text){
  const words=s=>s.toLowerCase().match(/[a-z]{4,}/g)||[];
  const terms=new Set(words(text));
  const rows=BlueprintMentor.index().filter(r=>r.pins&&r.body);
  const facts=[];
  if(/backward|backs? towards|approach|facing|behind/i.test(text))facts.push('Use the moving character’s Get Velocity and Get Actor Forward Vector. Dot Product < 0 means moving backwards. Velocity dot (destination position minus character position) > 0 means approaching the destination.');
  if(/holding|carrying|equipped/i.test(text))facts.push('Read the held item from the player inventory or a Boolean set on pickup and cleared on drop.');
  if(/click|cursor/i.test(text))facts.push('PlayerController Self owns Get Hit Result Under Cursor by Channel (Visibility). Branch on Boolean Return Value. Hit Result is a struct. Break Hit Result gives an Impact Point vector. Neither can be null. For player movement use Show Mouse Cursor on BeginPlay, a mouse Pressed event, Branch True to Simple Move to Location (Controller = Self, Goal = Impact Point), and a NavMesh. No camera manager.');
  if(/second|timer|cooldown/i.test(text))facts.push('Set Timer by Event takes Time and Looping. Save the handle to Clear and Invalidate Timer by Handle.');
  return facts.concat(rows.map(r=>{
   const title=words(r.title),desc=words(r.body);
   const score=[...terms].reduce((n,w)=>n+(title.includes(w)?4:desc.includes(w)?1:0),0);
   return {r,score};
  }).filter(x=>x.score>=4).sort((a,b)=>b.score-a.score).slice(0,4).map(({r})=>
   r.title+' — '+r.body+' Pins: '+r.pins.map(p=>p.name).slice(0,8).join(', ')));
 }
 const system='You are an Unreal Engine 5 Blueprint designer. Solve the exact gameplay problem from first principles. Your reader is a beginner. Use plain English and Unreal visual scripting terms. No C++, source code, links or tutorials. Never claim you ran Unreal. Distinguish custom events and variables from built-in nodes.';
 const spec='Extract a concise implementation brief. Identify the actor, inputs, conditions, state transitions, outputs, reset or failure behaviour and useful Unreal node names. Capture every constraint. No tutorial. Under 90 words.';
 function request(brief,change,previous,analysis){
  const notes=evidence(brief+' '+change+' '+analysis);
  return [change?'Revise the design to honour the latest change. Preserve all other requirements.':'Design this new mechanic.',
   'Original request: '+brief,previous&&'Earlier design: '+previous.slice(0,3000),change&&'Latest change: '+change,
   analysis&&'Working notes, check against the request: '+analysis,
   notes.length?'Possibly useful node facts (ignore unrelated ones): '+notes.join('\n'):'',
   'Start with the solution. Name the owning Blueprint and setup. List necessary variables with their types and initial values. Give numbered event and node connections with exact conditions, both branch outcomes, updates and resets. Include one success test and one failure test. If there is a critical ambiguity ask one precise question. Under 300 words.'].filter(Boolean).join('\n\n');
 }
 // A lexical check can flag omissions. It cannot validate the generated logic.
 function gaps(brief,answer){
  const logic=answer.split(/^\s*[#* ]*(?:play ?test|tests?|test cases?|test scenarios?)\b/im)[0].toLowerCase();
  const missing=[];
  for(const n of new Set(brief.match(/\b\d+(?:\.\d+)?\b/g)||[])){
   if(!(logic.match(/\b\d+(?:\.\d+)?\b/g)||[]).includes(n))missing.push(n);
  }
  const item=brief.match(/\b(?:holding|carrying|equipped with|has equipped)\s+[^.,!?;\n]{1,60}/i);
  if(item&&!/hold|held|carr|inventory|equipp|hasitem|has[_ ]/.test(logic))missing.push(item[0]);
  if(/\bbackwards?\b/i.test(brief)&&!/backward|dot product|\.dot/.test(logic))missing.push('backwards movement');
  if(/\bonly (?:if|while|when)\b/i.test(brief)&&!/else|false|reset|otherwise|revert|disable/.test(logic))missing.push('what happens when the condition stops being true');
  return missing.slice(0,5);
 }
 // Check data types and event wiring independently of the model's prose.
 function inspect(answer,plan){
  const issues=[];
  const text=answer.replace(/[*_`]/g,'').toLowerCase();
  const flat=text.replace(/\s/g,'');
  const trace=flat.includes('gethitresultundercursor');
  if(trace&&/cameramanager.{0,15}gethitresultundercursor/.test(flat))
   issues.push('The cursor trace belongs to the Player Controller.');
  if(/playercontroller\(actor\)|playercontroller:actor\b/.test(flat))
   issues.push('Use a Player Controller reference for controller functions.');
  if(/(?:hitresult|impactpoint|goallocation)(?:is(?:not)?|[!=]=)null/.test(flat))
   issues.push('A Hit Result is a struct and Impact Point is a vector. Branch on the Boolean Return Value instead.');
  if(/getplayercameramanager\(playercontroller\)/.test(flat))
   issues.push('Get Player Camera Manager expects a player index.');
  let depth=0;
  for(const line of text.split('\n')){
   const statement=line.replace(/^\s*(?:[-•]|\d+[.)])?\s*/,'');
   if(/^if\b.*\bthen\s*$/.test(statement))depth++;
   if(/^(else|end ?if)\s*$/.test(statement)){
    if(!depth){issues.push('An ELSE or END IF has no matching IF.');break}
    if(statement.startsWith('end'))depth--;
   }
  }
  if(plan){
   if(!/pressed|started|on(?:left|right|mouse)?click|click(?:event|input)/.test(flat))
    issues.push('Start the movement from a click event.');
   if(!flat.includes('goal')||!flat.includes('self')||!flat.includes('visibility')||!flat.includes('false'))
    issues.push('Wire Self to Controller and Impact Point to Goal. Trace Visibility and leave False disconnected.');
   if(!trace||!flat.includes('bychannel')||!flat.includes('breakhitresult')||!flat.includes('impactpoint')||
     !flat.includes('simplemovetolocation')||!flat.includes('returnvalue')||!flat.includes('branch')||
     !flat.includes('navmesh')||!flat.includes('playercontroller')||!flat.includes('showmousecursor'))
    issues.push('The cursor, hit check, navigation or movement wiring is incomplete.');
  }
  return issues;
 }
 function walkPlan(brief,change){
  const task=brief+' '+change;
  if(/\b(multiplayer|multi-player|replicat\w*|network\w*|touch|mobile)\b/i.test(task))return;
  const plan=BlueprintMentor.movement(task);
  if(plan?.mode!=='walk')return;
  if(/\b(left|lmb)\b/i.test(change)&&plan.button==='Right Mouse Button')
   return BlueprintMentor.movement(brief.replace(/right|rmb/gi,'left')+' '+change);
  return plan;
 }
 function review(brief,change,answer){
  const plan=walkPlan(brief,change);
  const issues=inspect(answer,plan);
  if(!issues.length)return answer;
  if(!plan)return '## Check the draft before using it\n'+issues.join('\n')+'\n\n## Unverified model output\n'+answer;
  // Keep rejected instructions out of the clipboard and the next model turn.
  return ['## Corrected single-player movement wiring',
   'The draft failed a wiring check. This covers the click-to-move part only. Check any extra rules separately.',
   'Use the Player Controller Event Graph. No custom variables are needed for a single click.',
   ...plan.parts.map((p,i)=>'## '+(i+1)+'. '+p.title+'\n'+p.how+'\nCheck — '+p.test),
   '## Test a miss','Click empty sky. The False pin should issue no new movement command.'].join('\n\n');
 }
 function bind(root,copy){
  const el=id=>root.querySelector('#bd-'+id);
  const input=el('brief'),out=el('output'),card=el('card'),follow=el('follow');
  let references=[];
  let mode='checking',job=null,previous='',original='',lastQuestion='';
  const available=()=>root.isConnected;
  function ready(){
   el('run').disabled=mode==='checking'||mode==='none'||!!job;
   el('run').textContent=mode==='setup'&&!BlueprintInference.ready()?'Set up local AI':'Generate logic';
   el('mode').textContent=mode==='checking'?'Checking local AI…':mode==='none'?'This browser cannot run local AI. Library search is available separately.':
    mode==='setup'?(BlueprintInference.ready()?'Qwen2.5 Coder · on device':'Experimental local model · 1.1 GB · best on a computer'):
    mode==='available'?'Browser AI · on device':'Browser AI · your browser may need a large model download';
  }
  async function detect(){
   let status;
   try{status=await window.LanguageModel?.availability(options)}catch{}
   if(!available())return;
   mode=['available','downloadable','downloading'].includes(status)?status:typeof WebAssembly==='object'&&typeof Worker==='function'?'setup':'none';
   ready();
  }
  detect();
  function busy(value){
   input.readOnly=value;el('change').readOnly=value;
   el('stop').hidden=!value;el('copy').hidden=value||!previous;
   follow.hidden=value||!previous;ready();
  }
  function stop(){
   job?.abort();job=null;
   el('consent').hidden=true;
   render(previous);card.hidden=!previous;
   busy(false);
  }
  function reset(){
   original=previous=lastQuestion='';stop();el('change').value='';el('status').textContent='';el('title').textContent='';
  }
  function render(answer){
   const missing=answer?gaps(lastQuestion||original,answer):[];
   el('warning').hidden=!missing.length;
   el('missing').textContent='I could not find an explicit check for '+missing.join(', ')+'. The wording may differ.';
   el('repair').onclick=()=>{
    el('change').value='Revise the event logic. Explicitly implement '+missing.join(', ')+'. Keep the other rules and show the failure path.';
    el('change').focus();
   };
   const notes=el('notes');
   notes.replaceChildren();notes.hidden=!answer||!references.length;
   if(!notes.hidden){
    const heading=document.createElement('h3');heading.textContent='Node details to check';notes.append(heading);
    for(const fact of references){
     const p=document.createElement('p');p.textContent=fact;notes.append(p);
    }
   }
   out.replaceChildren();
   for(const line of answer.split('\n')){
    if(!line.trim()||line.trim().startsWith('```'))continue;
    const heading=/^#{1,5} |^\*\*[^*]+\*\*:?$/.test(line);
    const block=document.createElement(heading?'h3':'p');
    block.textContent=line.replace(/^#{1,5} /,'').replaceAll('**','').replaceAll('`','');
    out.append(block);
   }
  }
  async function generate(change=''){
   if(job||!input.value.trim()||mode==='none'||mode==='checking')return;
   const brief=input.value.trim();
   if(mode!=='setup'&&mode!=='available'&&!confirm('The browser may download several GB for local AI. Continue?'))return;
   const run=job=new AbortController(),signal=run.signal,active=()=>job===run&&available();
   const status=s=>{if(active())el('status').textContent=s};
   const plan=walkPlan(brief,change);
   const show=s=>{if(active()){
    if(plan){status('Checking movement instructions locally… '+s.length+' characters generated');return}
    out.textContent=s;card.hidden=false;
   }};
   let session;
   el('consent').hidden=true;
   el('warning').hidden=el('notes').hidden=true;el('title').textContent=change||brief;out.textContent='';card.hidden=true;busy(true);
   status('Reading your request…');
   el('progress').scrollIntoView({block:'nearest'});
   const context=lastQuestion?lastQuestion+'\n'+previous:previous;
   try{
    let answer;
    if(mode==='setup'){
     const facts=evidence(brief+' '+change).slice(0,3).join('\n');
     const messages=[{role:'system',content:'Write concise Unreal Engine 5 Blueprint pseudocode. Use named events, explicit IF conditions joined by AND or OR, THEN actions and ELSE resets. Bind roles to actual objects in the task. Include every rule. No imports or classes.'},
      {role:'user',content:[context&&'Previous solution: '+context.slice(0,1700),facts&&'Node hints: '+facts,'Task: '+brief,change&&'Revision: '+change,'List every condition first. Give the Blueprint name and typed variables, then the event logic in pseudocode using every condition, then one test.'].filter(Boolean).join('\n')}];
     answer=await BlueprintInference.generate(messages,signal,status,show);
    }else{
     session=await window.LanguageModel.create({...options,signal,initialPrompts:[{role:'system',content:system}]});
     if(!active())return;
     mode='available';
     const analysis=await session.prompt(spec+'\n'+brief+'\n'+context.slice(0,1600)+'\n'+change,{signal});
     if(!active())return;
     status('Checking node details and writing the solution…');
     answer=await session.prompt(request(brief,change,context,analysis.slice(0,800)),{signal});
    }
    if(!active())return;
    if(!answer?.trim())throw Error('empty');
    if(session&&plan){
     const problems=inspect(answer,plan);
     if(problems.length){
      status('Revising the draft against the node connections…');
      try{
       const revised=await session.prompt(['Rewrite the whole answer. Keep every custom requirement and the latest input choice.',brief,change,...problems,...plan.parts.map(p=>p.how)].join('\n'),{signal});
       if(revised?.trim())answer=revised;
      }catch{ /* The local wiring check still runs if the revision fails. */ }
      if(!active())return;
     }
    }
    answer=review(brief,change,answer);
    references=evidence([brief,change,answer].join(' ')).slice(0,4);
    previous=answer.trim();original=brief;lastQuestion=change;
    render(previous);el('change').value='';card.hidden=false;
    status('');card.scrollIntoView({block:'start'});
   }catch(e){
    if(!active())return;
    status(mode==='setup'?'Local AI could not finish. Check device memory, storage and network access. No library answer was substituted.':'The browser model could not answer. Try a shorter question or check model access.');
    card.hidden=!previous;el('title').textContent=lastQuestion||original;render(previous);
   }finally{
    session?.destroy();
    if(job===run){job=null;busy(false)}
   }
  }
  el('form').onsubmit=e=>{
   e.preventDefault();
   if(!input.value.trim()||job)return;
   if(mode==='setup'&&!BlueprintInference.ready()){
    el('consent').hidden=false;el('accept').focus();return;
   }
   generate();
  };
  el('accept').onclick=()=>generate();
  el('cancel').onclick=()=>{el('consent').hidden=true;input.focus()};
  el('stop').onclick=()=>{stop();el('title').textContent=lastQuestion||original;el('status').textContent='Stopped.'};
  el('clear').onclick=()=>{input.value='';reset();input.focus()};
  input.oninput=reset;
  follow.onsubmit=e=>{e.preventDefault();const s=el('change').value.trim();if(s)generate(s)};
  el('copy').onclick=()=>copy(previous,'Instructions copied.');
  window.addEventListener('hashchange',()=>{stop();BlueprintInference.release()},{once:true});
  return stop;
 }
 return {html,bind,gaps,inspect,review};
})();
