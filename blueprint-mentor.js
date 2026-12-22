// Local retrieval from the existing building blocks, library graphs and Quick Tutorials.
const BlueprintMentor=(()=>{
 const data=window.UE5_BUILDING_BLOCK_DATA;
 const labels={K2Node_FunctionEntry:'Function Entry',K2Node_FunctionResult:'Return Node',K2Node_InputKey:'Keyboard / mouse input',K2Node_VariableGet:'Get variable',K2Node_VariableSet:'Set variable',
  LineTraceSingle:'Line Trace By Channel',SphereTraceSingle:'Sphere Trace By Channel',VSize:'Vector Length',FClamp:'Clamp (Float)',FMin:'Min (Float)',FMax:'Max (Float)',Not_PreBool:'NOT Boolean'};
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 let rows;
 function index(){
  if(rows)return rows;
  const map=new Map();
  for(const x of HubGraphs.list){
   const g=BlueprintDoctor.parse(HubGraphs.clipboard(HubGraphs.build(x)));
   for(const n of g.nodes){
    const id=['K2Node_Event','K2Node_CallFunction'].includes(n.cls)?n.member:n.cls;
    if(map.has(id))continue;
    const title=labels[id]||n.label.replace(/^Receive /,'Event ').replace(/^K2 /,'');
    const body=data.nodeHelp[id]||data.operationHelp[id.split('_')[0]];
    const names=[title,id,n.label.replace(/^Receive /,''),title.replace(/ By Channel$/,'')];
    if(/^K2Node_(Variable|Input|Function)/.test(id))names[2]=title;
    map.set(id,{id,title,body,names:names.map(norm),example:x.title,url:'#/snippets/hub/'+x.slug,
     pins:n.pins.filter(p=>!p.hidden).map(p=>({out:p.out,name:p.name,type:p.type==='n'?'number':p.type==='b'?'boolean':p.type}))});
   }
  }
  rows=[...map.values(),...data.blocks.map(b=>({id:b.id,title:b.title,body:b.remember,names:[b.title,...b.aliases].map(norm),url:'#/block/'+b.id,check:b.check,use:b.useWhen,source:b.visual?.sourceUrl}))];
  return rows;
 }
 function lookup(s){
  const q=norm(s).replace(/ in (?:unreal engine|unreal|ue5)$/,'').replace(/^(?:(?:what does|what is|what are|how does|how do i use|tell me about|explain|define|show me|the|a|an|ue5|blueprint) )+/,'').replace(/ (?:node )?(?:do|work|mean|node|pins|in unreal|in ue5)$/,'').replace(/ node$/,'');
  if(!q)return [];
  return index().map(r=>{
   const score=Math.max(...r.names.map(n=>n===q?100:n.replaceAll(' ','')===q.replaceAll(' ','')?90:n.startsWith(q)?60:n.includes(q)?40:q.length>3&&(' '+q+' ').includes(' '+n+' ')&&n.length>=5?30:0));
   return {r,score};
  }).filter(t=>t.score).sort((a,b)=>b.score-a.score).map(t=>t.r);
 }
 function card(r,esc){
  const pins=out=>r.pins.filter(p=>p.out===out).map(p=>'<span>'+esc(p.name)+' · '+esc(p.type)+'</span>').join('')||'None shown';
  return '<article class="bm-entry"><h3>'+esc(r.title)+'</h3><p>'+esc(r.body)+'</p>'+
   (r.pins?'<small>Pins from '+esc(r.example)+' · other configurations may differ</small><div class="bm-pins"><div><b>Inputs</b>'+pins(false)+'</div><div><b>Outputs</b>'+pins(true)+'</div></div>':
    '<p>'+esc(r.use)+'</p><p><b>Check</b> · '+esc(r.check)+'</p>')+
   '<a href="'+r.url+'">'+(r.pins?'See it in '+esc(r.example):'Open the guide')+' →</a>'+
   (/^https:\/\/dev\.epicgames\.com\//.test(r.source)?' · <a href="'+esc(r.source)+'" target="_blank" rel="noopener noreferrer">Epic reference ↗</a>':'')+'</article>';
 }
 const library=`<details class="bl-board" id="bm-dict"><summary>Node dictionary &amp; Unreal knowledge base</summary>
 <label for="bm-search">Search nodes and concepts</label><input type="search" id="bm-search" maxlength="100" placeholder="Try Branch, NavMesh or Apply Damage">
 <small id="bm-count" role="status"></small><div id="bm-list"></div></details>`;
 function bind(root,esc){
  const box=root.querySelector('#bm-dict'),field=root.querySelector('#bm-search'),list=root.querySelector('#bm-list');
  function draw(){
   const all=field.value.trim()?lookup(field.value):[...index()].sort((a,b)=>a.title.localeCompare(b.title));
   root.querySelector('#bm-count').textContent=all.length+' entries · '+index().filter(r=>r.pins).length+' node types and calls · '+data.blocks.length+' concepts in total';
   list.innerHTML=all.map((r,i)=>'<details><summary>'+esc(r.title)+' · '+(r.pins?'Node':'Concept')+'</summary></details>').join('')||'<p>No match. Try a shorter name.</p>';
   [...list.children].forEach((d,i)=>d.ontoggle=()=>{if(d.open&&d.childElementCount===1)d.insertAdjacentHTML('beforeend',card(all[i],esc))});
  }
  field.oninput=draw;
  box.ontoggle=()=>{if(box.open&&!list.children.length)draw()};
 }
 // Each step names an existing lesson and the specific hand-off to test.
 const stages={
  hear:['ai-perception','Remember a sound','Adapt the perception guide for hearing. Report a noise at the player’s location when they make a sound. Store the successful stimulus location as LastHeardLocation on the enemy controller.','Make a noise and move silently. The remembered point should stay where the noise happened.'],
  investigate:['ai-chase','Investigate the last sound','Send the possessed enemy to LastHeardLocation on the NavMesh. Use the stored location instead of tracking the player actor. On arrival return to patrol unless a new stimulus takes priority.','Make a sound behind the enemy and move away. It should investigate the old position.'],
  light:['flashlight','Detect the torch beam','While the torch is on, trace from it along its forward direction. For this first version only the enemy directly hit by the beam counts as lit. Clear the previous target when the beam moves away.','Switch off, turn away and try a wall between the torch and enemy. Each should clear the lit state.'],
  retreat:['ai-chase','Give retreat priority','While lit, cancel pursuit and choose a reachable point away from the player. Move there instead of issuing a second chase command. Resume investigation when the light clears.','Shine the torch during a chase. The enemy should retreat and stop following the old move request.'],
  sight:['ai-perception','Detect the player','In the AI Controller, use sight to set TargetActor to the sensed player. Clear it on loss of sight.','Walk into view, then hide. Watch the target change.'],
  chase:['ai-chase','Chase the current target','Use a possessed enemy Character on a NavMesh. Pass a valid TargetActor to AI Move To. Stop movement when the target is lost.','Place a wall between the two characters. Check the route around it.'],
  attack:['ai-attack-range','Attack within reach','Check target validity and distance. Stop chasing inside AttackRange and call Apply Damage on the player. Gate repeat attacks with a cooldown.','Stand just inside and outside the range. Check one hit per cooldown.'],
  hurt:['player-health','Update player health','On the player, subtract Event AnyDamage’s Damage from Health and clamp to 0–MaxHealth. Keep health on the player, separate from enemy health.','Watch player Health before and after one hit.'],
  weapon:['line-trace-gun','Send damage to the enemy','Trace from the player camera. On a blocking hit, feed the Hit Actor to Apply Damage.','Fire at a wall and then at the enemy. Check which actor receives damage.'],
  ammo:['ammo-reload','Gate the firing input','Before the trace, require AmmoInMag above zero. Spend one round per shot. On reload, transfer only available reserve rounds.','Empty the magazine, attempt another shot, then reload.'],
  death:['enemy-health','Handle enemy death once','In the enemy, subtract incoming damage from its own Health. At zero set IsDead, stop attacks and call Die once. Leave Destroy Actor until the end of Die.','Send a lethal hit and check Die runs exactly once.'],
  drop:['spawn-destroy','Spawn the reward before destroying the enemy','Create BP_Coin with a mesh and overlap sphere. In Die, pass the enemy location with a small upward offset to Spawn Actor From Class. Choose BP_Coin, check the return value, then destroy the enemy.','Defeat one enemy. Check there is one coin and the enemy is gone.'],
  collect:['collectable','Collect the coin once','On BP_Coin overlap, check Other Actor is the player. Guard against a second overlap, increment Coins on that player, then destroy the coin.','Walk through the coin twice. Coins should go up by one in total.'],
  score:['score-system','Award points','Call AddScore on your score owner once per successful action. Keep one total and avoid awarding again on UI refresh.','Complete the action twice and check the total.'],
  hud:['score-lives-hud','Show the changing total','Create the HUD once. Pass the new total to the widget after the gameplay value changes.','Compare the displayed number with the stored value.'],
  bar:['health-bar','Refresh the health bar','Pass the player’s current and maximum health to the HUD. Use Health divided by a positive MaxHealth as the bar percentage.','Check full, half and empty values.'],
  pickup:['health-pickup','Restore health','On player overlap add the pickup amount, clamp to MaxHealth and update the same Health value used by damage.','Collect it near maximum health. Check the cap.'],
  key:['key-pickup','Give the player a key','On player overlap set HasKey on the player before removing the pickup.','Watch HasKey change once.'],
  interact:['line-trace-interact','Identify the door','Bind Interact to E and trace from the camera. Send the interaction only to the door you hit.','Face away and press E. Nothing should open.'],
  lock:['locked-door','Check access','Read HasKey from the interacting player. On True call OpenDoor. If this key is single-use, clear it only after access succeeds.','Try before and after collecting the key.'],
  door:['timeline-door','Animate the door','In OpenDoor play a Timeline. Feed its alpha to a Lerp between saved closed and open transforms.','Trigger twice. The door should finish in the same open position.'],
  respawn:['checkpoint','Keep a return point','On checkpoint overlap store the respawn transform outside the pawn if it will be replaced.','Move past two checkpoints and inspect the latest transform.'],
  lives:['lives-respawn','Respawn the player','Use the stored checkpoint transform when available, otherwise the player start. Reset health for the new life.','Die before and after a checkpoint and compare spawn locations.'],
  save:['save-checkpoint','Persist the checkpoint','Save the checkpoint information to a slot. Load it before choosing a spawn position, handling a missing save.','Restart Play and check the saved location.']
 };
 function compose(question,includeSimple=false){
  const q=norm(question),ids=[];
  const has=re=>re.test(q);
  const enemy=has(/\b(zombies?|enem(?:y|ies)|monsters?|guards?|npc|ai|bots?)\b/);
  const drop=has(/\b(drops?|dropping|loot|spawn[\w]*)\b/)&&has(/\b(coins?|gold|money|loot)\b/);
  const chase=enemy&&has(/\b(chas\w*|follow\w*|pursu\w*|hunt\w*)\b/);
  const attack=enemy&&!has(/\b(no|without|never|don t|doesn t) (?:any )?attack\w*\b/)&&has(/\b(attacks?|attacking|hits? me|damages? me|hurts? me|bites?)\b/);
  const gun=has(/\b(gun|rifle|shoot\w*|hitscan)\b/)&&!has(/projectile|rocket/);
  const bar=has(/\b(health ?bar|hp bar)\b/);
  const coins=has(/\b(coins?|gold|money|collectables?)\b/);
  const add=(flag,...names)=>{if(flag)ids.push(...names)};
  const hearing=enemy&&has(/\b(sound\w*|noise\w*|hear|hears|hearing)\b/);
  const torch=enemy&&has(/torch|flashlight/)&&has(/flee|retreat|run away|scare/);
  add(hearing,'hear','investigate');
  const visualChase=chase&&(!hearing||has(/\b(sight|sees?|vision)\b/)&&!has(/instead of sight|without sight|sound only/));
  add(visualChase||attack&&!hearing,'sight');add(visualChase,'chase');
  add(attack,'attack','hurt');add(torch,'light','retreat');
  add(gun&&has(/reload|magazine/)&&enemy,'ammo');add(gun&&enemy&&!attack,'weapon');
  add(drop||enemy&&has(/\b(die\w*|death|kill\w*|damage|health)\b/),'death');
  add(drop,'drop');add(coins||drop,'collect');
  add(has(/\b(score|points)\b/),'score');
  add((coins||ids.includes('score'))&&has(/hud|screen|display|counter|widget/),'hud');
  add(has(/heal(?:th)? (pickup|pack)|medkit/),'pickup');
  add(bar&&!attack&&!enemy&&has(/damage|hurt/),'hurt');add(bar&&!enemy,'bar');
  if(has(/\b(door|gate)\b/)){
   const key=has(/\bkeys?\b/);
   add(key,'key');add(has(/press e|interact/),'interact');add(key,'lock');add(has(/smooth|animate|timeline|slide|sliding/),'door');
  }
  if(has(/checkpoint/)){
   add(true,'respawn');add(has(/respawn|lives|die/),'lives');add(has(/sav\w*|load|restart/),'save');
  }
  if(!includeSimple&&(ids.length<2||['key,lock','sight,chase'].includes(ids.join(','))))return [];
  return describe(ids);
 }
 // Edits affect the current answer only. Rebuild dependencies in the same order as a fresh plan.
 const edits=[
  [/\b(sound|hearing|noise|hear\w*)\b/,['hear','investigate']],
  [/\b(sight|vision|visual|see\w*)\b/,['sight','chase']],
  [/\b(attack\w*|bite\w*|melee)\b/,['attack','hurt']],
  [/\b(coins?|loot|gold|money)\b/,['drop','collect']],
  [/\b(torch|flashlight|retreat|flee\w*)\b/,['light','retreat']],
  [/\b(score|points)\b/,['score']],
  [/\b(hud|counter|display)\b/,['hud']],
  [/\b(health ?bar|hp bar)\b/,['bar']],
  [/\b(health pickup|medkit)\b/,['pickup']],
  [/\b(key|lock|keys)\b/,['key','lock']],
  [/\b(press e|interact\w*)\b/,['interact']],
  [/\b(smooth|slid\w*|timeline|animat\w*)\b/,['door']],
  [/\b(save\w*|persist\w*)\b/,['save']],
  [/\b(respawn\w*|lives)\b/,['lives']]
 ];
 function describe(ids){
  return [...new Set(ids)].map(id=>{
   const [guide,title,how,test]=stages[id];
   if(id==='attack'&&ids.includes('hear')&&!ids.includes('sight'))return {id,guide,title,how:'At the last sound location, check for the player inside AttackRange using an overlap. Validate Other Actor before applying damage. Use a cooldown. A sound location alone is not a damage target.',test};
   return {id,guide,title,how,test};
  });
 }
 function revise(previous,text){
  const set=new Set(previous.map(s=>s.id)),had=ids=>ids.some(id=>set.has(id));
  const enemy=had(['sight','chase','hear','attack','death','retreat']);
  const allowed=new Set(['score','hud','collect','pickup','bar']);
  if(enemy)for(const id of ['hear','sight','attack','drop','light'])allowed.add(id);
  if(had(['key','lock','door','interact']))for(const id of ['key','interact','door'])allowed.add(id);
  if(set.has('respawn'))for(const id of ['save','lives'])allowed.add(id);
  const clauses=text.toLowerCase().replace(/instead of /g,',remove ').replace(/\b(?:and|but|then)\b/g,',').split(/[,;.]/);
  let remove=false;
  for(const part of clauses){
   const q=norm(part);
   if(!q)continue;
   if(/\b(remove|delete|disable|stop|no|without|lose|don t|not|take out|get rid of)\b/.test(q))remove=true;
   else if(/\b(add|give|include|enable|bring back|use|make|put)\b/.test(q))remove=false;
   let found=false;
   for(const [re,ids] of edits){
    if(!re.test(q))continue;
    let group=ids;
    if(ids[0]==='drop'&&!enemy)group=['collect'];
    if(!allowed.has(group[0]))continue;
    found=true;
    if(!remove&&/\b(instead|only|switch|replace|rather)\b/.test(q)){
     if(group[0]==='hear'){set.delete('sight');set.delete('chase')}
     if(group[0]==='sight'){set.delete('hear');set.delete('investigate')}
    }
    for(const id of group)if(remove)set.delete(id);else set.add(id);
   }
   if(!found&&!/^(please|also|instead)$/.test(q))return null;
  }
  if(set.has('drop'))set.add('death');
  if(set.has('hud')&&!had(['collect','score']))set.delete('hud');
  if(set.has('attack')&&!had(['hear','sight']))return null;
  if(set.has('bar')&&!had(['hurt','pickup']))set.add('hurt');
  if(!set.size||set.size===previous.length&&previous.every(s=>set.has(s.id)))return null;
  const order=['hear','investigate','sight','chase','attack','hurt','light','retreat','ammo','weapon','death','drop','collect','score','hud','pickup','bar','key','interact','lock','door','respawn','lives','save'];
  return describe(order.filter(id=>set.has(id)));
 }
 // Separate the view, control gesture and requested action before matching examples.
 // Assign each button to its own action before choosing defaults.
 function movementRules(text){
  const q=text.toLowerCase().replace(/[-–]/g,' ').replace(/\s+/g,' ');
  let move='',cancel='',sprintButton='';
  const label=s=>/right|rmb/.test(s)?'Right Mouse Button':'Left Mouse Button';
  const opposite=s=>s==='Right Mouse Button'?'Left Mouse Button':'Right Mouse Button';
  const stop=/\b(cancel\w*|stop[s]?|abort\w*|interrupt\w*)\b/;
  for(const clause of q.split(/[,.;]|\b(?:and|but|while|then|where|with)\b/)){
   const matches=[...clause.matchAll(/\b(?:right|left)(?: mouse)?(?: button| click\w*)?|\b[lr]mb\b/g)];
   matches.forEach((m,i)=>{
    const fragment=clause.slice(m.index,matches[i+1]?.index);
    const action=fragment.match(/\b(cancel\w*|stop[s]?|abort\w*|interrupt\w*|move\w*|walk\w*|sprint\w*)\b/)?.[0];
    const key=label(m[0]);
    if(stop.test(action||clause.slice(0,m.index)))cancel=key;
    else if(/sprint/.test(action)&&/double/.test(clause))sprintButton=key;
    else move=key;
   });
  }
  const double=/\b(?:double|2x) ?(?:left |right |mouse )?(?:click\w*|tap\w*)|click\w* twice/.test(q);
  const sprint=/\bsprint\w*|\brun(?:ning)?\b/.test(q)&&!/\b(?:no|without|remove) sprint/.test(q);
  const stamina=/\b(?:stamina|energy)\b/.test(q)&&!/\b(?:no|without|remove) (?:stamina|energy)/.test(q);
  if(!move)move=sprintButton||(cancel?opposite(cancel):'Left Mouse Button');
  if(!cancel&&/\b(?:cancel|abort)\w* (?:the )?(?:move\w*|path)\b/.test(q))cancel=opposite(move);
  if(/\b(?:remove|no|without) (?:the )?cancel/.test(q))cancel='';
  const number=(re,base)=>{const v=Number([...q.matchAll(re)].at(-1)?.[1]);return v>0&&Number.isFinite(v)?v:base};
  const drain=number(/(?:drain\w*|lose\w*|cost\w*|use\w*)\s+(\d+(?:\.\d+)?)(?: stamina| energy)?/g,10);
  const window=number(/(?:within|window(?: of)?|threshold(?: of)?)\s+(\d+(?:\.\d+)?)\s*(?:s|second)/g,0.3);
  return {move,cancel,sprint,stamina,double,drain,window,conflict:move===cancel||!!sprintButton&&sprintButton!==move};
 }
 function addMovementRules(r,parts,add){
  const {move,cancel,sprint,stamina,double,drain,window}=r;
  const useSprint=sprint&&double;
  if(useSprint){
   add('Store sprint state in BP_ClickController',
    'Create LastClickTime (Float = −1), LastGoal (Vector), bSprinting (Boolean = false), WalkSpeed (Float = 450), SprintSpeed (Float = 850) and StillTime (Float = 0). '+(stamina?'Add Stamina (Float = 100) and DrainPerSecond (Float = '+drain+'). ':'')+
    'In the controller use Get Controlled Pawn → Cast To Character → Get Character Movement as the target of Set Max Walk Speed. Create a custom event EndSprint that clears bSprinting, sets StillTime to 0 and restores WalkSpeed. Skip the speed write if the pawn is invalid.',
    'Use your own walking speed if it differs. EndSprint must not cancel the path.');
   add('Decide whether the click starts a sprint',
    'On Branch True, save Impact Point as Goal (Vector) and Get Game Time in Seconds as Now (Float). Before changing LastClickTime, set bDouble (Boolean) to LastClickTime ≥ 0 AND Now − LastClickTime ≤ '+window+' AND Distance (Vector) between Goal and LastGoal ≤ 80 cm. Set LastGoal to Goal and use Select Float to store −1 for a double or Now for a single in LastClickTime. '+
    'Set bSprinting to bDouble'+(stamina?' AND Stamina > 0':'')+'. Reset StillTime to 0. Feed bSprinting into Select Float, True = SprintSpeed and False = WalkSpeed, then Set Max Walk Speed.',
    'A single '+move+' press walks. Double-click the same spot to sprint. Two fast clicks far apart are separate walks.');
   add('Update the sprint while moving',
    'Event Tick → Branch on bSprinting. On True get the controlled Character’s Get Velocity → Vector Length XY. Below 5 cm/s add Delta Seconds to StillTime and call EndSprint after 0.2 s at rest. Otherwise set StillTime to 0.'+
    (stamina?' Only on this moving path set Stamina = Max(0, Stamina − DrainPerSecond × Delta Seconds). When Stamina ≤ 0 call EndSprint. Keep the existing destination.':''),
    (stamina?'One second of sprinting costs '+drain+' stamina. Walking and standing still cost nothing. At zero, walk the rest of the way. ':'')+'After arrival check that Max Walk Speed returns to WalkSpeed.');
  }
  if(cancel)add('Cancel the current move',
   cancel+' → Pressed → Stop Movement (Target = Self, the PlayerController). '+(useSprint?'Set LastClickTime to −1 and call EndSprint. ':'')+'Keep this event separate from the cursor trace. It needs no floor hit.',
   'Start a long move, then press '+cancel+' over empty sky. The character should stop'+(useSprint?' and the next single click should walk':'')+'.');
  return useSprint;
 }
 function movement(text){
  const q=norm(text);
  const overhead=/\b(top ?down|isometric|overhead|bird s eye|birds eye|from above|diablo|baldur s gate)\b/.test(q);
  const walk=/\b(mov(?:e|es|ing|ement)|walk\w*|run\w*|go(?:es)?|travel\w*|pathfind\w*|navigate|destination)\b/.test(q);
  const mouse=/\b(click\w*|mouse|cursor|lmb|rmb)\b/.test(q);
  const keys=/\b(wasd|w a s d|keyboard|arrow keys)\b/.test(q);
  const fire=/\b(shoot\w*|fire|aim\w*|gun|rifle|weapon|bullet\w*)\b/.test(q);
  const target=/\b(ground|floor|terrain|location|position|destination|where|spot)\b/.test(q);
  const point=/\bpoint (?:and |n )?click\b/.test(q);
  const path=/\b(click\w* (?:to |and )?(?:move|walk|run)|point (?:and |n )?click|where(?:ver)? i click)\b/.test(q);
  const other=/\b(camera pan|pan camera|moving platform|move objects?|interact\w*|open|inventory|drag|zoom|rotate|rotation|spawn|teleport|pickup|menu)\b/.test(q);
  const clickMove=mouse&&(path||walk&&!fire||target&&!fire&&overhead);
  const multi=/\b(rts|squad|units|select\w* units?|multiple characters)\b/.test(q);
  if(!multi&&!overhead&&!keys&&!clickMove&&!point&&!(mouse&&fire&&/\b(cursor|towards? (?:the )?mouse)\b/.test(q)))return;
  if(other&&!path)return;
  if(/\b(enem\w*|zombies?|monsters?)\b/.test(q)&&!path&&!keys&&!fire)return;
  if(multi&&mouse)return {mode:'units',title:'Click to command selected units',summary:'Use the Top Down Strategy variant for a working multi-unit example. For a custom build, keep selection and movement separate.',parts:[
   {title:'Select units',how:'In the PlayerController store the selected pawns in an array. On left click, use Get Hit Result Under Cursor by Channel and add the hit friendly unit.',test:'Print the selected array length.'},
   {title:'Issue a destination',how:'On right click, check the ground hit and pass its Impact Point to the AI controller of each selected pawn. Give each unit a nearby walkable destination so they do not all crowd one point.',test:'Check that only selected units move and that the destinations lie on the NavMesh.'}
  ]};
  if((!clickMove&&!keys&&!fire)||(keys&&clickMove)||(fire&&clickMove&&!keys))
   return {clarify:'What should the controls do?',options:['Click to move','Move with WASD','Aim and shoot at the cursor']};
  const rules=movementRules(text);
  const mode=keys?'keys':fire?'aim':'walk';
  const button=mode==='walk'?rules.move:(/\b(right (?:mouse|click)|rmb)\b/.test(q)?'Right Mouse Button':'Left Mouse Button');
  const title=(overhead?'Top-down · ':'')+({keys:'Keyboard movement',aim:'Aim at the cursor',walk:'Click to move'})[mode];
  const parts=[];
  const add=(name,body,test)=>parts.push({title:name,how:body,test});
  if(overhead)add('Set the camera above the player','In your Character Blueprint attach a Camera to a Spring Arm. Start with a 1,200 cm arm, pitch −60° and yaw 0°. Use absolute rotation on the arm and turn off Use Pawn Control Rotation. For a straight overhead view try −90°.','Turn the character. The camera should follow without turning with it.');
  if(mode==='walk'){
   add('Make the ground walkable','Place a Nav Mesh Bounds Volume around the floor and the player start. In the level viewport press P. The green area must connect the start and destination. Set the floor collision to block Visibility.','Place a solid obstacle in the middle. Green space should run around it.');
   add('Choose the active controller','Create BP_ClickController from PlayerController. In the active GameMode set Player Controller Class to BP_ClickController and Default Pawn Class to your Character. Check World Settings for an override. Use one Player Start.','In the controller Event Graph connect Event BeginPlay to Set Show Mouse Cursor with the box ticked. Play and check the pointer appears.');
  }
  if(keys){
   add('Map four directions','In the player Character, create a digital Input Action for each direction. Map them to W, A, S and D in the active Input Mapping Context. Add that context once to the local player’s Enhanced Input subsystem.','Print a different letter from each Triggered output. Hold W to check it repeats.');
   add('Drive Character Movement','Connect each Triggered pin to Add Movement Input on Self. With camera yaw 0°, use World Direction (1,0,0) for W and S and (0,1,0) for D and A. Scale Value is 1 for W and D, −1 for S and A.','Hold W then D. The character should move up then right on screen. If you rotate the camera, use its yaw for these directions.');
  }
  if(!keys||fire){
   add('Read the cursor on a press','In the active PlayerController Event Graph use '+button+' → Pressed. For Enhanced Input, use Started on a digital action mapped to that button instead. Show the mouse cursor on BeginPlay.','Print “Pressed” once. If it repeats, check for duplicate input handlers.');
   add('Check what the cursor hit','Add Get Hit Result Under Cursor by Channel on Self. Set Trace Channel to Visibility. Connect Pressed to the execution input of a Branch. Wire Return Value to Condition and Hit Result to Break Hit Result. Leave False unconnected.','From True print Impact Point. Clicking different floor tiles should give different coordinates. If you hit scenery, check which objects block the trace.');
  }
  if(mode==='walk'){
   const sprint=addMovementRules(rules,parts,add);
   add('Move your possessed Character',(sprint?'After Set Max Walk Speed on the valid click path, connect execution to Simple Move to Location. Connect the saved Goal to Goal. ':'Connect Branch True to Simple Move to Location. Connect Impact Point from Break Hit Result to Goal. ')+ 'Wire Self (the PlayerController) to Controller.','Click beyond the obstacle. The character should go around it, stop, then change destination on a second click.');
   add('Face the direction of travel','In the Character turn off Use Controller Rotation Yaw. In Character Movement enable Orient Rotation to Movement and try a Rotation Rate Z of 540.','If the pointer works but the character stands still, check Get Controlled Pawn, the green navigation area and whether another movement command is cancelling the path.');
  }
  if(fire){
   add('Aim from the character','Use a possessed Character and show the cursor in its controller. From the successful hit, take Impact Point and replace Z with the muzzle height for flat aiming. Feed muzzle world location and that point to Find Look at Rotation.','Draw a debug line from the muzzle to the aim point. Check all four directions.');
   add('Fire along the aim direction','On Branch True use Line Trace By Channel from the muzzle to the aim point, ignoring the firing character. Break the weapon hit separately. On a blocking hit connect its Hit Actor to Apply Damage.','Place a wall between the character and the target. The wall should intercept the shot even if the cursor sees the target.');
  }
  if(mode==='walk'&&rules.conflict)return {mode,rules,clarify:'These button assignments overlap. Which layout do you want?',options:['Left click to move and right click to cancel','Right click to move and left click to cancel']};
  return {title,mode,parts,button,rules,summary:mode==='walk'?button+' sets a destination.'+(rules.sprint&&rules.double?' Double-click to sprint'+(rules.stamina?' while stamina lasts':'')+'.':'')+(rules.cancel?' '+rules.cancel+' cancels movement.':''):keys?'Use held inputs to move in screen directions.':'Read the cursor for aim, then trace from the weapon to check what the shot actually hits.'};
 }
 function controls(plan,esc){
  if(plan.clarify)return '<section class="bl-board"><h2>'+esc(plan.clarify)+'</h2><div class="bl-actions">'+plan.options.map(t=>'<button class="bl-btn" data-control="'+esc(t)+'">'+esc(t)+'</button>').join('')+'</div></section>';
  return '<section class="bl-board bm-plan"><span class="eyebrow">Blueprint setup · Single player</span><h2>'+esc(plan.title)+'</h2><p>'+esc(plan.summary)+'</p>'+
   (plan.mode==='walk'?'<p><strong>Starting fresh?</strong> Choose Games → Top Down and use the base template. Press Play and click the floor. It already supports movement. Use the steps below for an existing project, or to rebuild it yourself.</p>':'')+
   '<button id="bm-copy" class="bl-btn">Copy build plan</button><ol>'+plan.parts.map(s=>'<li><h3>'+esc(s.title)+'</h3><p>'+esc(s.how)+'</p><p><b>Check</b> · '+esc(s.test)+'</p></li>').join('')+'</ol>'+
   '<small>Manual setup · Verify in your UE project.</small><p><a target="_blank" rel="noopener noreferrer" href="https://dev.epicgames.com/documentation/unreal-engine/top-down-template-in-unreal-engine">Epic · Top Down template ↗</a>'+
   (plan.mode==='walk'?' · <a href="#/block/navmesh">NavMesh help</a> · <a target="_blank" rel="noopener noreferrer" href="https://dev.epicgames.com/documentation/unreal-engine/BlueprintAPI/AI/Navigation/SimpleMovetoLocation">Simple Move to Location ↗</a>':'')+'</p></section>';
 }
 function find(question){
  const query=norm(question).replace(/^what s /,'what is ');
  if(!/^(what (is|are|does)|how (does|do i use)|explain|define|tell me about|show me the)\b/.test(query)&&!query.endsWith(' node')&&query.split(' ').length>4)return;
  if(/^(what is|explain|how does) (the |a )?(game|blueprint|node)$/.test(query))return;
  const hit=lookup(query)[0];
  if(hit&&(hit.names.includes(query)||/^(what |how does |how do i use |explain |define |tell me |show me the )/.test(query)||query.endsWith(' node')))return hit;
 }
 function render(steps,ref,esc){
  if(ref)return '<section class="bl-board"><span class="eyebrow">Knowledge base</span>'+card(ref,esc)+'</section>';
  if(!steps.length)return '';
  return '<section class="bl-board bm-plan"><span class="eyebrow">Suggested build order</span><h2>'+steps.length+' steps to try</h2><p>Build and test one part at a time. These guides need connecting in your project. The links teach individual skills. Changes such as custom rewards or new AI states must be built by hand.</p><ol>'+
   steps.map(s=>'<li><h3>'+esc(s.title)+'</h3><p>'+esc(s.how)+'</p><p><b>Test</b> · '+esc(s.test)+'</p><a href="#/tutorial/'+s.guide+'">Open guide →</a></li>').join('')+'</ol></section>';
 }
 return {library,bind,index,lookup,find,compose,revise,render,movement,controls};
})();
