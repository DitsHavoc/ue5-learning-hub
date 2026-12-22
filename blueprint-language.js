// Local retrieval. Each row describes a gameplay outcome in several ways.
// IDs only route to existing library records. They never author new clipboard code.
const BlueprintLanguage=(()=>{
 const phrases=new Map(`
line-trace-gun|gun|rifle|instant hit from camera|fire straight ahead|ray gun no projectile|hitscan fps
damage-target|destructible dummy|target disappears after hits|breakable object health
magazine-rifle|rifle rounds|bullets in magazine|run out of ammo|refill bullets with r|empty clip reload|limited shots
grapple|grappling hook|pull myself towards wall|zip to surface
physics-gun|knock objects away|push physics cubes|impulse weapon
melee|close range punch|sword swing|hit with fist
blast|explosion hurts nearby actors|area damage launcher
blink|teleport to aim point|instant teleport forward
air-dash|burst of speed forward|quick dash forward|lunge ahead
slam|ground pound|smash down from air
jump-pad|floor launch upward|bounce pad|springboard trampoline
slide-door|door opens nearby|automatic doorway|walk up door opens
shoot-door|bullet opens gate|shoot lock off door
crumble|bridge breaks under feet|floor collapses
return-portal|portal sends back|teleport home
spikes|spikes damage on contact|sharp floor trap
barrel|exploding barrel|shoot explosive container
mine|landmine|explode when close
player-vitals|health drops on damage|reset on death
hit-recoil|knock player back when hit|push backwards damage
shuttle|platform back and forth|moving walkway platform
lift|call elevator|summon lift
sentry|watch player rotate towards target|look at player
chaser|enemy pursuit|enemy run after player|monster follows
charge-rifle|hold fire for more damage|charge shot release
recall-anchor|mark location teleport back|return to saved position
auto-turret|tower shoots automatically|stationary enemy fires|turret aims at player
slide|slide while running|crouch slide
siphon|steal health|vampire life drain
jetpack|fly while holding button|jet pack thrust
rotor|spinning obstacle|rotating hazard
focus-time|slow everything down|slow motion|bullet time
dash-strike|attack while dashing|lunging strike
fuse-target|explodes after delay|chain explosions
shrink-zone|shrink player|make character tiny
magnet|magnet collect items|coins sucked towards|items fly towards player|attract nearby pickups
escape-clock|escape before timer ends|timed exit
phase-wall|walk through wall temporarily|barrier toggles collision
bouncer|push away on contact|pinball bumper
shoot-switch|shoot to toggle switch|bullet activates button
range-rifle|less damage further away|damage decreases distance|long range weaker
marksman|extra headshot damage|head shot bonus|critical weak spot
kick-rifle|gun pushes shooter backwards|weapon kick
gravity-pull|pull object towards player|gravity weapon
tag-blaster|avoid hitting teammates|disable friendly fire
ricochet-target|reflect damage back|thorns
armour-plate|break armour before health|destructible shield
counter-blast|explode on death|shockwave final hit
parry-window|block at right time|parry attack
pulse-shield|push enemies away|defensive shockwave
charge-jump|hold space jump higher|release charged jump
side-step|dodge sideways|evade left right
air-brake|stop mid air|brake while falling
double-tap|press twice to boost|double tap speed
jump-refund|restore dash on landing|dash once per jump
bounce-landing|bounce on landing|spring shoes
wind-tunnel|wind pushes player|air current tunnel
waypoint-sling|launch towards destination|jump to target point
rescue-net|fall off map return|catch falling player
vault-ray|hop over low wall|climb small obstacle|vault ledge
keyring|spend key to unlock|key opens gate|collect key open door
weight-plate|box on switch|stand on pressure pad|crate activates plate
knock-code|hit door several times|count strikes unlock
timed-pair|shoot twice quickly|two shots unlock
one-way-gate|pass only one direction|one way door
speed-lock|run fast through barrier|speed opens gate
colour-sequence|switches in order|colour puzzle
remote-control|rotate prop remotely|turn distant object
escape-hatch|stay on trigger to open|door opens after waiting
distance-lock|remote door distance|near target unlock
flee|flee|npc flee|enemy retreat|monster retreat|enemy runs away|npc retreats|avoid player
orbit-guard|enemy circles player|orbit target
cone-turret|shoot forward arc|turret restricted angle
ambush|enemy leaps at player|jump scare attack
boomerang|guard returns home|return to post
fear-gaze|move when not looking|freeze when watched|weeping angel
patrol-scan|sweeping search beam|rotating sentry
contact-drone|drone contact damage|drone collision
sniper-nest|aim at last position|delayed sniper shot
guard-zone|defend area|guard radius
ferris|platform moves in circle|ferris wheel
elevator|platform up down|lift moves smoothly|vertical platform
conveyor|moving belt|belt carries player|conveyor belt
crusher|ceiling falls down|crushing trap
pendulum|swinging axe|blade swings
launch-rail|rail platform|shuttle track
pulsing-cover|cover grows and shrinks|pulsating cover
drop-away|floor falls away|platform sinks when stood on
trap-cycle|spikes rise periodically|timed trap
reset-prop|recover lost box|return fallen physics object
coin-gate|coins to unlock exit|pay to open gate
med-pack|first aid kit|pick up health|restore hp pickup
ammo-cache|collect ammunition|ammo pickup box
craft-bridge|wood resource launcher|wood catapult
hazard-tickets|limited lives|only respawn several times
countdown-race|race against clock|timed finish
combo-token|collect quickly for bonus|pickup streak
recharge|battery refills|regenerate energy
heart-decay|hunger decreases|survival food drain
checkpoint-bank|respawn last flag|return to last checkpoint
enhanced-input-action|bind key to action|input mapping context
double-jump|jump again midair|jump once more in air|second jump
sprint|hold shift move faster|run quicker
dash|dash on button press|short speed boost
crouch|duck under ceiling|sneak crouch
line-trace-interact|use object looking at|press e interact
key-pickup|collect key|pick up key
locked-door|locked door needs key|door requires key
pressure-plate|stand on switch|pressure pad
button-lever|pull lever|interact button
collectable|collect coin|pick up items
flashlight|turn torch on off|toggle flashlight
projectile-gun|launch physical bullet|shoot fireball|rocket weapon
player-health|take damage|player hitpoints
enemy-health|kill enemy|enemy dies at zero health
health-pickup|healing item|increase health pickup
ammo-reload|reload from reserve|manage spare ammunition
melee-trace|short range sword hit|melee trace
lives-respawn|restart after death|come back to life
checkpoint|save respawn point|checkpoint flag
score-system|earn points|increase score
countdown-timer|time runs out|count down seconds
win-lose-state|game over screen|victory defeat
spawn-destroy|spawn actor|create object at runtime
basic-hud|widget on screen|add to viewport
health-bar|show hp bar|health meter
score-lives-hud|show points on screen|display lives
crosshair|aiming dot centre screen|reticle
interaction-prompt|show press e text|interact hint
objective-text|quest text|display objective
pause-menu|escape brings up menu|pause game
timeline-door|smooth door animation|door lerp
moving-platform|platform travels between points
damage-zone|acid pool|acid damage|poison water|lava hurts|damage when standing inside|kill volume
random-spawner|spawn random objects|random locations
ai-patrol|guards wander between locations|enemy route waypoints
ai-chase|ai follow player|enemy pathfinding
ai-perception|enemy can see player|detect sight|notice player
ai-attack-range|enemy close enough attack|attack distance
save-checkpoint|remember checkpoint after quit|keep progress after closing game
struct-data-table|item stats spreadsheet|data driven items
gameinstance-state|keep variables changing levels|persist score next map
sound-feedback|play noise on pickup|sound effect on event
niagara-impact|sparks on impact|particles when bullet hits
camera-shake|screen shakes|shake camera on hit
silent-hill-fog|thick mist|horror fog
fn-armour-damage|damage after armour|armour reduction
fn-range-damage|calculate distance damage|range multiplier
fn-shield-overflow|leftover damage through shield
fn-critical-hit|critical chance|crit roll
fn-can-fire|weapon ready check|shot cooldown
fn-rounds-to-load|calculate reload amount
fn-braking-distance|how far to stop
fn-jump-speed|velocity needed jump height
fn-lead-time|predict projectile travel time
fn-stick-response|controller deadzone
fn-sprint-budget|stamina while running
fn-vision-cone|angle field of view
fn-threat-score|choose dangerous target
fn-hearing-limit|can enemy hear
fn-keep-pursuing|when stop chasing
fn-stack-capacity|inventory stack limit
fn-shop-total|total cost buying items|shop price quantity
fn-bar-catchup|smooth health display
fn-crosshair-spread|weapon accuracy cone
fn-combo-score|streak multiplier
fn-level-progress|xp until level up
fn-wave-budget|enemy spawn budget
fn-objective-ready|all objectives complete
fn-perfect-window|perfect timing
fn-block-damage|directional block
fn-revive-health|health after revival
fn-heal-over-time|regain health over time|gradual healing|regenerate health
fn-heat-budget|weapon overheating
fn-blast-falloff|explosion falloff
fn-coyote-jump|jump after leaving ledge|jump after walking off edge
fn-landing-damage|lose health fall|fall high|fall damage|damage from landing
fn-jump-apex|peak jump height
fn-overload-speed|carry weight slowdown
fn-suspicion-meter|alertness builds
fn-can-flank|flanking angle
fn-patrol-wait|patrol idle time
fn-hearing-memory|remember noise duration
fn-craft-ready|enough crafting materials
fn-wallet-limit|maximum money
fn-compass-offset|objective bearing
fn-low-health-vignette|screen red low health
fn-medal-time|race medal threshold
fn-respawn-cost|price of respawning
fn-split-delta|compare lap times
fn-round-over|end round condition
fn-interaction-gate|can interact check
fn-switch-pair|two switches active
fn-hold-progress|hold button progress|hold duration percentage
fn-fog-blend|fog intensity blend
fn-safe-zone|inside circle radius
`.trim().split('\n').map(row=>{const [id,...texts]=row.split('|');return [id,texts]}));
 const replacements=[
  [/\bregen\b/g,'regenerate'],[/\bclip of (\d+)\b/g,'$1 rounds'],[/\bhealth potion\b/g,'health pickup'],[/\bwhat['’]?s\b/g,'what is'],[/\b(?:bad guys?|foes?|undead|mobs?|baddies|hostiles?)\b/g,'enemy'],
  [/\b(?:my guy|my dude|avatar|my hero)\b/g,'player'],[/\b(?:pistol|revolver|handgun|blaster)\b/g,'gun'],
  [/\b(?:hp|hit ?points)\b/g,'health'],[/\bdmg\b/g,'damage'],[/\bcrit\b/g,'critical'],[/\bcalc\b/g,'calculate'],
  [/\bhead ?shots?\b/g,'headshot'],[/\bfire ball\b/g,'fireball'],[/\b(?:mid[- ]?air|while airborne)\b/g,'in air'],
  [/\b(?:slo[- ]?mo|slowmo)\b/g,'slow motion'],[/\b(?:torchlight|flash light)\b/g,'flashlight'],
  [/\b(?:runs?|running|comes?) after (?:me|you|the player)\b/g,'chase'],[/\b(?:runs?|running) away\b/g,'flee'],
  [/\b(?:tap|tapping) (?:on )?(?:the )?(ground|floor|terrain)\b/g,'click $1'],[/\b(?:left|right)click\b/g,s=>s.slice(0,-5)+' click'],
  [/\b(?:realod|reolad|relaod)(ing|s)?\b/g,'reload'],[/\b(?:nav mesh)\b/g,'navmesh'],
  [/\b(?:auto ?save|save point)\b/g,'save checkpoint'],[/\b(?:dies|killed) and (?:leaves|gives)\b/g,'dies and drops'],
  [/\b(?:gives?|leaves?) (?:me )?(?:some )?(coins?|gold|loot) (?:when|on)\b/g,'drops $1 when']
 ];
 const vocab=new Set(('click clicks clicking clock fills launches scared looks stairs going stand standstill plate place could would should there their arrow sound something different triggered spells exact starts count reset chase moves walks close stops keeps shooting remove revive moving rotate visual movement character reload grappling hook flashlight checkpoint weapon sprint interaction interact damage crouch attack shield health inventory visibility cursor player enemy respawn zombie stamina projectile collectable camera navigation variable blueprint apply branch').split(' '));
 for(const texts of phrases.values())for(const word of texts.join(' ').split(' '))vocab.add(word);
 const buckets=new Map();
 for(const w of 'character movement weapon sprint interaction interact reload health armour camera inventory enemy zombie checkpoint stamina projectile grapple grappling hook teleport damage variable apply crouch shield collision blueprint respawn navigation cursor branch ladder flashlight double jump platform collectable pickup stealth turret launch switch timer melee magazine attack'.split(' ')){
  const k=w[0]+w.length;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(w);
 }
 // One insertion, deletion, substitution or adjacent transposition. Leave ties alone.
 function close(a,b){
  if(a===b)return true;
  if(a.length<b.length)return close(b,a);
  let i=0;while(i<b.length&&a[i]===b[i])i++;
  if(a.length!==b.length)return a.slice(i+1)===b.slice(i);
  return a.slice(i+1)===b.slice(i+1)||a[i]===b[i+1]&&b[i]===a[i+1]&&a.slice(i+2)===b.slice(i+2);
 }
 function correct(w){
  if(w.length<5||w.length>20||vocab.has(w)||vocab.has(w.replace(/s$/,''))||vocab.has(w.replace(/(?:ing|ed|es)$/,'')))return w;
  const hits=[];
  for(const length of [w.length,w.length-1,w.length+1])for(const alt of buckets.get(w[0]+length)||[])if(close(w,alt))hits.push(alt);
  return hits.length===1?hits[0]:w;
 }
 function normalise(text){
  let s=text.toLowerCase();
  for(const [pattern,sub] of replacements)s=s.replace(pattern,sub);
  return s.replace(/\b[a-z]{4,}\b/g,w=>w==='hock'&&s.includes('grap')?'hook':correct(w));
 }
 const fillers=new Set('please trying try just need help someone anyone tell explain tutorial show blueprint unreal engine like lets allow let thing something character player how can create want use using without instead does would could should while once very really only already from with into every have this will after about then press again when still which there other that them they their gets kind'.split(' '));
 const stem=w=>w.length<4?w:w.replace(/ies$/,'y').replace(/(?:ing|ed|s)$/,'').replace(/(.)\1$/,'$1').replace(/e$/,'');
 const tokens=(text,words)=>[...new Set(words(text).filter(w=>!fillers.has(w)&&w.length>1&&!/^\d+$/.test(w)).map(stem))];
 let index,weights;
 function prepare(records,words){
  const df=new Map();
  index=new Map(records.map(r=>{
   const docs=[r.x.title,r.id,...(phrases.get(r.id)||[])].map(s=>tokens(s,words)).filter(d=>d.length);
   for(const w of new Set(docs.flat()))df.set(w,(df.get(w)||0)+1);
   return [r,docs];
  }));
  weights=new Map([...df].map(([w,n])=>[w,1+Math.log((records.length+1)/(n+1))]));
 }
 function rank(text,records,words){
  if(!index)prepare(records,words);
  const q=tokens(text,words),scores=new Map(),weight=w=>weights.get(w)||3;
  const total=arr=>arr.reduce((v,w)=>v+weight(w),0);
  const denom=total(q);
  for(const [r,docs] of index){
   let best=0;
   for(const d of docs){
    const shared=d.filter(w=>q.includes(w));
    if(!shared.length)continue;
    const n=total(shared);
    const similarity=n/Math.sqrt(total(d)*denom);
    const support=shared.length>1?1: q.length===1?0.85:0.32;
    best=Math.max(best,similarity*support);
   }
   scores.set(r,best);
  }
  return scores;
 }
  // Compose a counter, trigger and consequence from the student's own objects.
 function counted(raw){
  const q=raw.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  const m=q.match(/\b(\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten) (?:different )?([a-z]{3,24})\b/);
  if(!m||/^(rounds?|seconds?|shots?|bullets?|damage|times?|metres?|meters?|players?|enemies|health|lives|points?)$/.test(m[2]))return;
  const count=Number(m[1])||'zero one two three four five six seven eight nine ten'.split(' ').indexOf(m[1]);
  if(count<1)return;
  const explosion=/\b(explod\w*|blow up|blows up|detonat\w*|burst)\b/.test(q);
  const unlock=/\b(open\w*|unlock\w*)\b/.test(q);
  const win=/\b(win|finish|complete the level)\b/.test(q);
  if([explosion,unlock,win].filter(Boolean).length!==1)return;
  const delivery=/\b(put|insert\w*|feed|place|deposit\w*|go in|go inside|into|drop\w* in)\b/.test(q);
  const collect=/\b(collect\w*|find|gather\w*|pick up|grab\w*|pickup)\b/.test(q);
  if(!delivery&&!collect)return;
  if(/^(?:seconds|minutes|times)$/.test(m[2]))return;
  if(!delivery&&unlock&&m[2]==='coins'&&q.includes('exit')&&HubGraphs.list.find(x=>x.slug==='coin-gate')?.inputs[0].value===count)return; // Existing Coin-powered exit graph already fits.
  const item=m[2],tag='QuestItem_'+item;
  const name=q.match(/\b(?:into|inside|in) (?:a |an |the |my )([a-z]+)\b/)?.[1]||q.match(/\b([a-z]+) (?:that |which |to |should |will )?(?:explode\w*|opens?|unlock\w*|blow\w* up)\b/)?.[1];
  const target=name&&!/^(it|that|should|to|will|and|then|a|the|i|can|they|make|me|when)$/.test(name)?name:unlock?'door':'receiver';
  const owner=delivery?'the '+target:'the player Character';
  const steps=[];
  const add=(title,how,test)=>steps.push({title,how,test});
  add('Set up '+owner,'Create Count (Integer, 0), Required (Integer, '+count+') and Completed (Boolean, false) on '+owner+'. Give each of the '+item+' the Actor Tag '+tag+'. Use one actor per item.','Place '+count+' matching actors and one unrelated prop in the level.');
  add(delivery?'Detect items entering the '+target:'Detect pickups on the player',delivery?'Add a Box Collision inside the '+target+'. This version assumes items can already be moved. Use On Component Begin Overlap from the box.':'Use On Component Begin Overlap on the player capsule. Keep the pickup visible until the count is accepted.',
   'Enable overlap events on both components. Print Other Actor and check it is the item.');
  add('Count each item once','Branch on NOT Completed AND Actor Has Tag (Other Actor, '+tag+'). On True run Add Unique on a CountedItems Actor reference array. Set Count to its Length. Hide the accepted item and disable its collision.','Try an unrelated item, then a matching one twice. Only one should count.');
  add('Check the threshold','After Set Count, branch on Count >= Required. On True set Completed to true before calling a custom event named OnGoalReached.','At '+(count-1)+' items the event should stay silent. At '+count+' it should run once.');
  if(explosion)add('Trigger the explosion','In OnGoalReached get the '+target+' location, spawn a Niagara explosion there and call Apply Radial Damage with your chosen radius and damage. Destroy the '+target+' last. '+(delivery?'':'Keep a reference to the '+target+' on the player. Do not destroy Self.'),'Stand a test target inside and another outside the radius. Check only the close one takes damage.');
  if(unlock)add('Open the exit','Call OpenDoor on '+(delivery&&/^(door|gate)$/.test(target)?'the receiving door':'a stored door reference')+'. Play its Timeline from closed to open.','Check the door stays open when you collect more items.');
  if(win)add('Finish the level','Call your win event from OnGoalReached. Show a win widget and disable further pickups.','Collect one more item and check you still have only one win widget.');
  return {title:'Count '+count+' '+item,steps};
 }
 function clarify(text,ranked){
  const q=text.toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim();
  const groups=[
   [/^(?:.* )?(?:enemy|zombie|ai|npc|monster)s?$/,'What should the enemy do?',['Chase the player','Patrol waypoints','Detect the player','Attack in range']],
   [/^(?:.* )?(?:door|gate)s?$/,'What opens the door?',['A key','A pressure plate','Walking near it','Shooting it']],
   [/^(?:.* )?(?:health|damage)$/,'Which part are you building?',['A health bar','Taking damage','A health pickup','Health over time']],
   [/^(?:.* )?(?:movement|controls)$/,'How should the player move?',['Click to move','Move using WASD','Sprint','Double jump']]
  ];
  const questions=[['Enemy chasing me','An enemy patrol between waypoints','AI perception','AI attack range'],['A door that needs a key','Pressure plate','Automatic sliding door','Shoot a door'],['Health bar','Player takes damage','Health pickup','Regenerate health over time'],['Click to move','WASD movement','Sprint','Double jump']];
  const simple=q.replace(/\b(?:how|can|could|do|you|i|a|an|the|make|give|me|create|build|want|need|add|some|my|system|please|character|player|basic|simple|in|ue5|unreal|engine)\b/g,' ').trim();
  if(simple.split(/\s+/).length===1)for(const [i,[re,title,labels]] of groups.entries())if(re.test(simple))return {title,options:labels.map((label,j)=>({label,query:questions[i][j]}))};
  const top=ranked[0];
  if(!top||top.score>=30||top.fit>=.3||top.matched.length>=2)return;
  const nearby=ranked.filter(r=>r.score>=Math.max(10,top.score-6));
  if(nearby.length&&top.score<20)return {title:'Is one of these what you meant?',options:nearby.map(r=>({label:r.x.title,record:r}))};
 }
 return {normalise,rank,counted,clarify};
})();
