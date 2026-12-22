// Practice is an optional extension of each existing activity. Test fixtures model
// a few specific inputs and outputs. They never read or grade a UE project.
const Practice=(()=>{
 const key='ue5hub:practice:v1';
 // Each rule lists the outputs for the same test inputs. First = original, second = repair.
 const challenges={
 editor:['Space the platforms','Place the side cubes 200 cm either side of the centre along Y.','Left|Centre|Right',
  ['Y = 0 for all','0|0|0'],['Y = index × 200, starting at −1','−200|0|200'],['Y = index × 200, starting at 0','0|200|400'],
  'The centre must stay at zero. The two outside positions need opposite signs.',
  'Place five stepping stones 150 cm apart with the middle at Y = 0. What is the Y value of the outermost stone on the positive side?','300','Count the gaps from the centre. Two gaps of 150 cm give 300 cm.'],
 'actors-components':['Keep the light attached','The beacon starts at X = 0 and the light at X = 25. Keep that offset when the beacon moves.',
  'Beacon X = 100|Beacon X = 0|Beacon X = 300',['Light fixed in level','25|25|25'],['Attach with relative X = 25','125|25|325'],['Attach with relative X = 0','100|0|300'],
  'An attached component keeps its relative offset. Here only the parent moves, with no rotation or scaling.',
  'A torch is attached 30 cm ahead of a cart. Both face positive X. The cart moves to X = 450. What is the new torch X?','480','Add the relative offset to the new parent position. 450 + 30 = 480.'],
 'blueprint-classes':['Name the doors','Three doors share one class. Only the middle door should say Exit.',
  'Middle|Left|Right',['Change class default to Exit','Exit|Exit|Exit'],['Override middle instance','Exit|Door|Door'],['Override left instance','Door|Exit|Door'],
  'With no overrides, all doors inherit the class default. A placed instance can keep its own label.',
  'Six crates inherit the label Loot. You override two to say Ammo, then change the default to Gold. How many now say Gold?','4','Only the four crates without overrides inherit Gold.'],
 events:['Reconnect the print chain','Print A, then B, then C once when play starts. Predict the last message reached.',
  'Start at A|Start at B|Start at C',['A → B, C disconnected','B|B|C'],['A → B → C','C|C|C'],['A → C, B disconnected','C|B|C'],
  'Follow the white execution pins from each starting node. A disconnected node cannot run from the preceding chain.',
  'A pickup runs Add Score → Play Sound → Destroy Actor. The first wire breaks after Add Score. How many of the three actions run?','1','Execution starts at Add Score and stops before Play Sound.'],
 variables:['Apply damage once','Subtract 20 damage from the current Health. All inputs are above 20.',
  'Health 100|Health 60|Health 30',['Set Health to 20','20|20|20'],['Set Health to Health − 20','80|40|10'],['Set Health to Health + 20','120|80|50'],
  'Set stores exactly what you supply. Read the existing Health before subtracting the damage.',
  'A shield starts at 75. Two separate hits remove 12 each. What value should the second Set store?','51','Read the updated shield each time. 75 − 12 − 12 = 51.'],
 branches:['Fix the death check','Print Dead at zero Health or below. Everyone else stays alive.',
  'Health = 0|Health = −10|Health = 100',['Health < 0','Alive|Dead|Alive'],['Health ≤ 0','Dead|Dead|Alive'],['Health = 0','Dead|Alive|Alive'],
  'Test the boundary itself and a value on either side. The less-than-or-equal comparison covers zero and negative values.',
  'A turret switches off at 10 energy or below. Starting at 14, it spends 2 per shot. After how many shots does it first switch off?','2','Check after every shot. 12 is still above 10. The next shot reaches 10.'],
 functions:['Pass the message through','ShowStatus must print whatever each caller supplies.',
  'Door unlocked|Ready|Game over',['Print literal Ready','Ready|Ready|Ready'],['Print Message input','Door unlocked|Ready|Game over'],['Print literal Game over','Game over|Game over|Game over'],
  'A literal never changes between calls. The Message input carries text from the caller.',
  'A pickup calls AddPoints(10), AddPoints(25) and AddPoints(5). Starting at zero, what total should the function produce?','40','Each call uses its own input. Add 10, 25 and 5.'],
 framework:['Keep the difficulty setting','Hard should survive a respawn and a map change but reset to Normal after quitting. Each test starts with Hard.',
  'Change map|Respawn|Restart game',['Store on character','Normal|Normal|Normal'],['Store in GameInstance','Hard|Hard|Normal'],['Save and reload from disk','Hard|Hard|Hard'],
  'The character is replaced on respawn. GameInstance lasts for the running session. A saved file can outlive it.',
  'Your player wants their best time back tomorrow after closing the game. Which Unreal object type would you save to disk?','SaveGame','Save a SaveGame object to a slot and load it next session.'],
 'references-casting':['Choose the target lamp','Each switch should turn on its assigned lamp. An empty reference should do nothing.',
  'Target B|Target A|No target',['Always use Lamp A','A|A|A'],['Validate and use TargetLamp','B|A|None'],['Always use Lamp B','B|B|B'],
  'Check the assigned reference first. Casting cannot choose which placed lamp you meant.',
  'A key references Door C but stands nearest Door A. Which door should it open? Enter the letter.','C','The key uses its assigned reference, Door C.'],
 'interfaces-dispatchers':['Notify every listener','Count how many distinct listeners respond to a single press. Each listener is bound once.',
  '3 listeners|1 listener|0 listeners',['Message first listener only','1|1|0'],['Broadcast OnPressed once','3|1|0'],['Broadcast OnPressed twice','6|2|0'],
  'One broadcast reaches every bound listener. A direct interface call targets one object at a time.',
  'Four lights listen for an alarm. Two unbind, then the alarm broadcasts three times. How many responses occur in total?','6','Two listeners remain. Each responds three times.'],
 collision:['Stop repeat pickups','Award one point on entry, with no more points until the player leaves and enters again.',
  'Stay inside|Enter|Leave',['Every frame inside','1|1|0'],['On Begin Overlap','0|1|0'],['On End Overlap','0|0|1'],
  'Entry is a change from outside to inside. Remaining in the box does not create another entry.',
  'A player enters a healing zone, stays for five seconds, leaves and enters again. Each entry awards 10 HP. How much HP is awarded?','20','There are two entries. Two lots of 10 HP give 20.'],
 traces:['Limit the scanner','Detect only walls blocking Visibility within 1,500 cm directly ahead.',
  'Block at 1,200|Block at 1,800|Ignore at 500',['Trace 1,000 cm','Miss|Miss|Miss'],['Trace 1,500 cm','Hit|Miss|Miss'],['Trace 2,000 cm','Hit|Hit|Miss'],
  'Both the channel response and the distance matter. A trace stops at the first blocking hit in range.',
  'A scanner starts at X = 300 and reaches 800 cm along positive X. What is the X coordinate of its end?','1100','End equals start plus direction times distance. 300 + 800 = 1,100.'],
 timelines:['Open the door smoothly','Rotate from 0° to 90° over one second at constant speed.',
  '0.5 s|0 s|1 s',['Yaw = Alpha × 180','90°|0°|180°'],['Yaw = Alpha × 90','45°|0°|90°'],['Yaw = 90 − Alpha × 90','45°|90°|0°'],
  'Check the start and end as well as halfway. Reversing the endpoints can give the correct midpoint.',
  'A lift rises 400 cm in four seconds at a constant speed. How far has it moved after 1.5 seconds?','150','The lift moves 100 cm each second. Multiply by 1.5.'],
 ui:['Repair the health bar','Set Percent expects a fraction from 0 to 1. MaxHealth is 100. Predict the value sent to the widget.',
  'Health 50|Health 0|Health 100',['Send Health','50|0|100'],['Send Health ÷ MaxHealth','0.5|0|1'],['Send 1 − Health ÷ MaxHealth','0.5|1|0'],
  'Divide the current value by the maximum. A reversed bar can still look right at half health.',
  'A stamina bar has 30 points left out of 120. What decimal should Set Percent receive?','0.25','Divide 30 by 120. A quarter is 0.25.'],
 savegame:['Load the right score','Read the saved score when the slot exists. Start at zero if it is missing.',
  'Saved 250|No slot|Saved 50',['Always create a new object','0|0|0'],['Check slot, then load or initialise','250|0|50'],['Always use the test score','250|250|250'],
  'A fresh object contains defaults. Load the existing slot before reading its stored value.',
  'You save 120 coins, earn 30 more and quit without saving again. How many coins are restored?','120','Only the saved snapshot survives. The extra 30 never reached the slot.'],
 data:['Look up weapon damage','TrainingSword deals 25, HeavySword deals 40 and unknown rows should cause no attack.',
  'HeavySword|TrainingSword|Typo',['Always read TrainingSword','25|25|25'],['Read requested row and check success','40|25|Skip'],['Use 40 for every row','40|40|40'],
  'The row name selects the item. Check Row Found before using the returned damage.',
  'One HeavySword hit and two TrainingSword hits land. With no armour, what is the total damage?','90','Read both damage values. 40 + 25 + 25 = 90.'],
 ai:['Wait before changing target','Start the next patrol only two seconds after a successful move.',
  'Failed move|Success + 1 s|Success + 2 s',['Switch on either result immediately','Switch|Switch|Switch'],['On Success → Delay 2 s','Wait|Wait|Switch'],['On Success immediately','Wait|Switch|Switch'],
  'Use the success output to start a delay. Investigate failed moves before continuing.',
  'A guard reaches a gate at 12 seconds, waits 3 seconds, then walks for 5 seconds. At what time does it reach the next gate?','20','Add the wait and the second walk to the arrival time. 12 + 3 + 5 = 20.'],
 animation:['Stop the idle jitter','On the ground the character should run only above speed 5.',
  'Speed 5|Speed 0|Speed 6',['Speed ≥ 5','Run|Idle|Run'],['Speed > 5','Idle|Idle|Run'],['Speed > 6','Idle|Idle|Idle'],
  'A strict comparison excludes the threshold itself. Check both 5 and 6.',
  'A vehicle enters boost above speed 80. What is the smallest whole-number speed that triggers boost?','81','80 is equal to the threshold. The next whole number is 81.'],
 practice:['Remove duplicate debug output','Each pickup should add its score once and leave no debug text on screen.',
  '1 pickup|2 pickups|0 pickups',['Add and print each time','1 add, 1 print|2 adds, 2 prints|None'],['Keep Add, disconnect Print','1 add|2 adds|None'],['Remove both nodes','None|None|None'],
  'Preserve gameplay when removing diagnostics. Trace the execution wire through the remaining behaviour.',
  'A coin awards five points. After removing the debug print you collect four coins. What score increase proves the logic still runs?','20','Four pickups should still award five points each.'],
 complexity:['Restore the tuned speed','After sprinting, return to the current walk setting even when a designer changes it.',
  'Walk 700|Walk 600|Walk 400',['Restore literal 600','600|600|600'],['Read WalkSpeed','700|600|400'],['Restore literal 700','700|700|700'],
  'A named value lets both parts of the graph use the same setting. Test more than one setting.',
  'A designer changes BaseDamage to 35. A heavy attack reads BaseDamage and doubles it. What damage should it now deal?','70','The attack reads the updated value. 35 doubled is 70.'],
 sprint:['Release sprint correctly','Holding the key sets a 1,000 cm/s speed limit. Releasing it must restore the speed captured at BeginPlay.',
  'Release from 600 base|Release from 450 base|Hold key',['Only set speed on Triggered','1000|1000|1000'],['Completed restores stored default','600|450|1000'],['Completed sets literal 600','600|600|1000'],
  'Completed restores the stored speed limit. A fixed number breaks characters with a different starting speed.',
  'A slow zone sets a new character’s initial speed to 320 before it is captured. What limit should it return to after sprinting?','320','Return to the captured limit of 320 cm/s.']
 };
 // The final check happens in the student's own project.
 const builds={
  editor:'Build a five-stone crossing. Select the middle stone in the Outliner and check Y = 0. In Play, cross it in both directions and adjust one awkward gap.',
  'actors-components':'Attach a warning light to a moving platform. Move the platform to two different positions. The light should keep exactly the same gap above it.',
  'blueprint-classes':'Make three health pickups from one Blueprint. Give just one a different healing amount, then change the shared mesh. Check that all three change appearance but the special pickup keeps its value.',
  events:'Chain a pickup sound, a score message and Destroy Actor. Disconnect the wire after the sound. Predict which effects will disappear, then reconnect and test again.',
  variables:'Give a robot a shield of 75. Trigger damage twice and print the shield after each hit. Check that the second hit uses the remaining shield.',
  branches:'Build a turret that stops firing at 10 energy or below. Test 11, 10 and 9. Only the first test should allow a shot.',
  functions:'Make one AddPoints function and call it from two different pickups. Change one input. Check that the other pickup still gives its original reward.',
  framework:'Save a checkpoint name, close the game and reopen it. Prove that the previous name returns. Test the first run separately with a new slot name.',
  'references-casting':'Place two locked doors. Assign the farther one to a key. Test the key, swap its target and test again. Only the assigned door should open.',
  'interfaces-dispatchers':'Bind two lights to an alarm. Trigger it once, then unbind one light and try again. Check that only the remaining listener responds.',
  collision:'Build a healing zone. Stay inside for five seconds, then step out and back in. Print each award and check that you see exactly two.',
  traces:'Make a scanner that reaches 800 cm. Place one blocking wall just inside its reach and another just beyond it. Test them separately with the debug line visible.',
  timelines:'Animate a lift moving 400 cm in four seconds. Check its position halfway through and at the end. Reverse it to prove it returns to the starting point.',
  ui:'Replace Health with stamina. Set maximum stamina to 120 and try 30, 60 and 120. Check that the bar shows a quarter, half and full.',
  savegame:'Save the number of coins, collect more without saving, then reload. Compare the restored number with the last saved total.',
  data:'Add a new weapon row and use it for two pickups. Edit its damage in the table once. Check that both pickups use the new value and an unknown row fails safely.',
  ai:'Give a guard two patrol points and a three-second pause. Time one stop, then move a target somewhere unreachable and check the failure path.',
  animation:'Set a vehicle’s boost transition to trigger above 80. Watch the state machine at 79, 80 and 81. Only the final test should enter boost.',
  practice:'Collect four coins worth five points each. Remove the debug prints and repeat. Compare the score before and after the clean-up.',
  complexity:'Drive a normal attack and a double-damage attack from one BaseDamage value. Change it twice. Check that the second attack always deals twice as much.',
  sprint:'Try sprinting with two different starting speeds. Release the key each time and print the restored limit. It should match that run’s starting value.'
 };
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const split=s=>s.split('|');
 const mix=items=>items.map(value=>({value,n:Math.random()})).sort((a,b)=>a.n-b.n).map(x=>x.value);
 const names=['Predict','Repair','Apply'];
 function read(){
  try{const d=JSON.parse(localStorage.getItem(key));if(d&&Array.isArray(d.missed)&&d.labs&&typeof d.labs==='object')return d}catch{}
  return {missed:[],labs:{}};
 }
 function write(d){try{localStorage.setItem(key,JSON.stringify(d));return true}catch{return false}}
 function record(q,correct){
  const d=read(),pending=new Set(d.missed);
  if(correct)pending.delete(q);else pending.add(q);
  d.missed=[...pending];write(d);
 }
 function pending(bank){
  const missed=new Set(read().missed);
  return bank.filter(q=>missed.has(q.key));
 }
 function recommendations(bank){
  const missed=pending(bank),labs=read().labs;
  const retry=Object.keys(challenges).filter(id=>labs[id]?.retry);
  if(!retry.length&&!missed.length)return '';
  const topics=[...new Set(missed.map(q=>q.topicTitle))];
  return '<section class="pc-card pc-review"><span class="pc-kicker">Personal practice</span><h2>Worth another go</h2>'+
   (missed.length?'<p>'+missed.length+' missed question'+(missed.length===1?'':'s')+' · '+topics.map(esc).join(' · ')+'</p><button type="button" class="pc-go" data-action="practice-retry">Retry missed questions →</button>':'')+
   (retry.length?'<p>Try these challenges again without a worked answer. A clean run clears the reminder.</p><div class="pc-options">'+retry.map(id=>'<a href="#/'+(id==='sprint'?'tutorial':'lesson')+'/'+id+'/practice">'+esc(challenges[id][0])+' →</a>').join('')+'</div>':'')+
   '<small>Based on your answers in this browser. Correct answers leave the retry list.</small></section>';
 }
 function mount(app,parts){
  const [area,id,view]=parts;
  if(!Object.hasOwn(challenges,id)||area!==(id==='sprint'?'tutorial':'lesson'))return;
  const anchor=app.querySelector(area==='lesson'?'#learn':'#tutorial-start');
  if(!anchor)return;
  const [title,goal,inputs,bad,fix,other,reason,question,answer,solution]=challenges[id];
  const tests=split(inputs),expected=split(fix[1]),original=split(bad[1]);
  const card=document.createElement('section');card.className='pc-card';card.id='practice';
  if(area==='lesson')anchor.after(card);else anchor.before(card);
  const entry=app.querySelector('.lesson-hero .lh-actions,.tutorial-hero .lh-actions');
  const jump=document.createElement('button');jump.type='button';jump.className='button ghost pc-jump';jump.textContent='Try a challenge';
  entry?.append(jump);
  function focus(el){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start',behavior:'instant'})}
  jump.onclick=()=>focus(card);
  const labs=read().labs,stored=labs[id];
  const mastered=Object.values(labs).filter(l=>l?.passed&&!l.retry).length;
  let stage=[0,1,2,3].includes(stored?.stage)?stored.stage:0;
  let retry=!!stored?.retry,miss=!!stored?.miss,less=!!stored?.passed||mastered>=3||!!app.querySelector('.independent');
  let hints=0,passed=!!stored?.passed,temporary=false;
  const actions=mix([bad,fix,other]),answers=mix([...new Set([...original,...expected,...split(other[1])])]);
  const save=()=>{
   const d=read();d.labs[id]={stage,retry,miss,passed};
   temporary=!write(d);
   card.querySelector('.pc-local').textContent=temporary?'This browser could not save your practice.':'Practice only · Saved on this browser';
  };
  const flag=()=>{retry=true;miss=true;save()};
  const button=(text,cls)=>'<button type="button" class="'+cls+'">'+esc(text)+'</button>';
  function draw(move=false){

   card.innerHTML='<div class="pc-head"><span class="pc-kicker">Try it yourself</span><small class="pc-local">'+(temporary?'Storage unavailable':'Practice only · This browser')+'</small></div><h2>'+esc(title)+'</h2>'+
    '<ol class="pc-steps">'+names.map((name,i)=>'<li class="'+(stage>i?'pc-past':stage===i?'pc-now':'')+'" '+(stage===i?'aria-current="step"':'')+'>'+(stage>i?'✓':i+1)+' '+name+'</li>').join('')+'</ol>'+
    '<div class="pc-work"></div><div class="pc-feedback" role="status"></div><div class="pc-hints" aria-live="polite"></div><div class="pc-foot"></div>';
   const work=card.querySelector('.pc-work'),foot=card.querySelector('.pc-foot'),feedback=card.querySelector('.pc-feedback');
   const advance=()=>{
    stage++;hints=0;
    if(stage===3){passed=true;retry=miss;less=true}
    draw(true);save();
   };
   function report(ok,text){
    feedback.className='pc-feedback '+(ok?'pc-good':'pc-try');
    feedback.textContent=text;
   }
   const diagram=(input,rule,out)=>'<div class="pc-diagram"><span>'+esc(input)+'</span><b>'+esc(rule)+'</b><span>'+esc(out)+'</span></div>';
   if(stage===0){
    work.innerHTML='<p>'+esc(goal)+'</p>'+diagram(tests[0],bad[0],'?')+'<h3>What will this setup actually produce?</h3>'+
     (!less?'<p class="pc-cue">Follow the current rule, even if it looks wrong. Choose an output to run it.</p>':'')+
     '<div class="pc-options">'+answers.map(a=>button(a,'pc-pick')).join('')+'</div>';
    work.querySelectorAll('.pc-pick').forEach((b,i)=>b.onclick=()=>{
     const ok=answers[i]===original[0];if(!ok)flag();
     work.querySelector('.pc-diagram span:last-child').textContent=original[0];
     work.querySelectorAll('button').forEach(el=>el.disabled=true);
     b.classList.add(ok?'pc-right':'pc-wrong');
     report(ok,(ok?'Correct. ':'You chose '+answers[i]+'. ')+bad[0]+' gives '+original[0]+' for this input. The target is '+expected[0]+'.');
     foot.innerHTML=button('Repair the rule →','pc-go');foot.firstChild.onclick=advance;foot.firstChild.focus({preventScroll:true});
    });
   }else if(stage===1){
    const branch=id==='branches';
    work.innerHTML='<p>'+esc(goal)+'</p>'+(!less?'<p class="pc-cue">Compare each result with its target. Change the rule, then test all three inputs.</p>':'')+'<label>Change the rule<select class="pc-rule" aria-describedby="pc-selected">'+actions.map((r,i)=>'<option value="'+i+'" '+(r===bad?'selected':'')+'>'+esc(r[0])+'</option>').join('')+'</select></label>'+
     '<small id="pc-selected"></small>'+(branch?'<label>Branch output pins<select class="pc-pins"><option value="normal">True → Dead, False → Alive</option><option value="swap">True → Alive, False → Dead</option></select></label>':'')+
     '<div class="pc-tests"></div>'+button('Run 3 tests','pc-go');
    const select=work.querySelector('select'),run=work.querySelector('button');
    const pins=work.querySelector('.pc-pins');
    function outputs(row){
     if(!branch)return split(row[1]);
     return [0,-10,100].map(health=>{
      const condition=row===bad?health<0:row===fix?health<=0:health===0;
      return condition!==(pins.value==='swap')?'Dead':'Alive';
     });
    }
    function results(row){
     const actual=row?outputs(row):[];
     work.querySelector('#pc-selected').textContent='Selected rule · '+actions[Number(select.value)][0];
     work.querySelector('.pc-tests').innerHTML='<div><b>Input</b><b>Target</b><b>Result</b></div>'+tests.map((t,i)=>'<div><span>'+esc(t)+'</span><span>'+esc(expected[i])+'</span><strong class="'+(!row?'':actual[i]===expected[i]?'pc-pass':'pc-fail')+'">'+(!row?'—':(actual[i]===expected[i]?'✓ ':'✗ ')+esc(actual[i]))+'</strong></div>').join('');
    }
    results(less?null:bad);
    select.onchange=()=>{results(null);feedback.textContent=''};
    if(pins)pins.onchange=select.onchange;
    run.onclick=()=>{
     const row=actions[Number(select.value)],got=outputs(row),fails=tests.filter((t,i)=>got[i]!==expected[i]);
     results(row);
     if(fails.length){flag();report(false,(3-fails.length)+' of 3 passed. Look at '+fails[0]+'. Change the rule and run the tests again.');return}
     report(true,'3 of 3 passed. '+reason);select.disabled=true;if(pins)pins.disabled=true;run.hidden=true;
     foot.innerHTML=button('Try a different situation →','pc-go');foot.firstChild.onclick=advance;foot.firstChild.focus({preventScroll:true});
    };
   }else if(stage===2){
    work.innerHTML='<h3>Use the idea in a new situation</h3><p>'+esc(question)+'</p><label>Your answer<input type="text" autocomplete="off" maxlength="60" placeholder="'+(Number.isFinite(Number(answer))?'Enter a number':'Enter your answer')+'"></label>'+button('Check answer','pc-go');
    const field=work.querySelector('input'),check=work.querySelector('button');
    field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check.click()}};
    check.onclick=()=>{
     const value=field.value.trim();
     if(!value){report(false,'Enter your answer first.');field.focus();return}
     const ok=Number.isFinite(Number(answer))?/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(value.replace(/,(?=\d{3}$)/,''))&&Number(value.replace(',',''))===Number(answer):
      value.toLowerCase().replace(/\s/g,'').replace(/^door/,'').replace(/^u?savegameobject$/,'savegame')===answer.toLowerCase();
     if(ok)advance();
     else{flag();report(false,'Try again. '+transferHint());field.select()}
    };
   }else{
    work.innerHTML='<h3>All three stages complete</h3><p>'+esc(solution)+'</p><p><b>Now in Unreal</b> '+esc(builds[id])+'</p><p class="pc-cue">Capture a screenshot or short clip showing the test and the result.</p>'+
     (retry?'<p>This is on your revision list. Try again without a mistake or worked answer to clear it.</p>':'');
    foot.innerHTML=button('Try again','pc-again')+button(area==='lesson'&&app.querySelector('.independent')?'Open practice brief':'Go to the build','pc-go');
    foot.firstChild.onclick=()=>{miss=false;stage=0;hints=0;draw(true);save()};
    foot.lastChild.onclick=()=>focus(app.querySelector('.independent #game,#guided,#tutorial-start'));
   }
   function transferHint(){
    return {'framework':'Think about what survives closing the game.','references-casting':'Look at the target, not the distance.',ui:'Use current divided by maximum.',timelines:'Find the distance per second.',branches:'Check the equality case.',animation:'The comparison is strict.',savegame:'Which value reached disk?',events:'Trace the connected execution pins.',sprint:'Read the stored starting value.',traces:'Start at the scanner’s position.',collision:'Count entries, not seconds.',ai:'Include the pause.',editor:'Count gaps, not stones.',data:'Use the damage from each item row.','blueprint-classes':'Exclude instances with their own label.','actors-components':'Add the offset to the parent position.','interfaces-dispatchers':'Count the remaining listeners.'}[id]||'Work through one change at a time, using the updated value.';
   }
   if(stage<3){
    const clues=[
     ['Separate the goal from the rule currently running.','Start at '+tests[0]+'. Apply only “'+bad[0]+'”.',bad[0]+' produces '+original[0]+'. '+(original[0]===expected[0]?'This input passes. Look for the failure in the other tests.':'The target is '+expected[0]+'.')],
     ['Look for a test where the result differs from the target.',reason,'Choose “'+fix[0]+'”. '+(id==='branches'?'Connect True to Dead and False to Alive. ':'')+tests.map((v,i)=>v+' → '+expected[i]).join(' · ')],
     ['Identify what changed from the earlier example.',transferHint(),solution]
    ][stage];
    if(stage<2){
     const guidance=document.createElement('button');
     guidance.type='button';guidance.className='pc-guidance';guidance.textContent=less?'Show guidance':'Try without guidance';
     guidance.onclick=()=>{less=!less;draw(true)};
     foot.append(guidance);
    }
    const hint=document.createElement('button');hint.type='button';hint.className='pc-hint';hint.textContent='Stuck? Get a hint';foot.append(hint);
    hint.onclick=()=>{
     const p=document.createElement('p');p.textContent=(hints===2?'Worked answer · ':'Hint '+(hints+1)+' · ')+clues[hints++];
     card.querySelector('.pc-hints').append(p);
     if(hints===3){flag();hint.remove();p.tabIndex=-1;p.focus({preventScroll:true})}else hint.textContent=hints===2?'Show worked answer':'Another hint';
    };
   }
   if(move)focus(card);
  }
  draw();if(view==='practice')requestAnimationFrame(()=>{if(card.isConnected)focus(card)});
 }
 return {key,record,pending,recommendations,mount};
})();
