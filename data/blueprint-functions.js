// Inputs, postfix body, return name and one independent test case per pure function.
// The same expression drives the browser calculation, clipboard nodes and native library.
window.HUB_FUNCTIONS=(()=>{
 const list=[];
 function add(name,title,fields,rule,output,description,test,expected){
  const inputs=fields.split(',').map(field=>{
   const [label,v]=field.split(':');return {label,value:JSON.parse(v)};
  });
  list.push({name,title,inputs,rule,output,description,test,expected,group,slug:'fn-'+name.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()).slice(1),kind:'Function',fn:true,target:'Function'});
 }
 let group='Combat and health';
 add('ArmourDamage','Damage after armour','Damage:80,Armour:100,Penetration:40','a 0 max 100 * 100 b c 0 max - 0 max + /','FinalDamage','Ignore a flat amount of armour, then apply diminishing damage reduction. Use before Apply Damage.',[60,50,80],60);
 add('RangeDamage','Weapon damage falloff','BaseDamage:100,Distance:1500,FullRange:1000,FadeLength:1000,MinimumFraction:0.2','a 0 max 1 e 0 1 clamp b c - d 1 max / 0 1 clamp lerp *','Damage','Keep full damage up to the first range, then fade to a fraction over the next stretch. Distances are in cm.',[80,3000,1000,1000,0.25],20);
 add('ShieldOverflow','Damage past a shield','Incoming:75,Shield:30,BypassFraction:0.2','a 0 max c 0 1 clamp * a 0 max 1 c 0 1 clamp - * b 0 max - 0 max +','HealthLoss','Send bypass damage straight to health and absorb the rest up to the remaining shield.',[100,200,0.3],30);
 add('CriticalHit','Critical hit damage','Damage:30,Multiplier:2,Roll:0.1,Chance:0.25','a 0 max b 1 max * a 0 max c d 0 1 clamp < pick','DamageDealt','Pass in a random roll from 0 up to 1. A roll strictly below the chance triggers a critical hit.',[20,3,0.4,0.4],20);
 add('CanFire','Can fire weapon','Ammo:3,Reloading:false,Now:5,LastShot:4,Interval:0.3','a 0 > b not and c d - e 0 max >= and','CanShoot','Gate a shot on ammo, reload state and elapsed seconds. Use game time for both timestamps.',[1,false,5,4.9,0.2],false);
 add('RoundsToLoad','Rounds to reload','InMagazine:4,Capacity:12,Reserve:5','b a 0 max - 0 max c 0 max min','Rounds','Transfer only what fits and what the player owns. Use whole rounds and subtract the result from reserve.',[8,12,30],4);
 group='Movement';
 add('BrakingDistance','Stopping distance','Speed:600,Deceleration:900,ReactionTime:0.15','a abs c 0 max * a square 2 b 1 max * / +','Distance','Estimate reaction travel plus constant braking distance in cm. Deceleration has a minimum of 1 cm/s².',[400,800,0.25],200);
 add('JumpSpeed','Jump launch speed','Height:200,GravityZ:-980','2 a 0 max * b abs * sqrt','LaunchSpeed','Calculate the vertical launch speed for an apex in cm under constant gravity. Include gravity scale in GravityZ.',[50,-100],100);
 add('LeadTime','Aim lead time','Distance:1500,ProjectileSpeed:3000,MaxLead:0.8','a 0 max b 1 max / 0 c 0 max clamp','Seconds','Estimate flight time to the current range. Multiply by target velocity for a first approximation of the lead offset.',[3000,1000,1],1);
 add('StickResponse','Analogue stick response','Axis:-0.6,DeadZone:0.2,Sensitivity:1','a abs b 0 0.99 clamp - 1 b 0 0.99 clamp - / 0 1 clamp c 0 max * -1 1 a 0 < pick *','AdjustedAxis','Remove the centre dead zone and rescale the remaining travel while preserving direction.',[0.1,0.2,1],0);
 add('SprintBudget','Sprint time remaining','Stamina:65,DrainRate:12,Reserve:5','a c 0 max - 0 max b 0.001 max /','Seconds','Keep stamina in reserve for a dodge. Supply a positive cost per second.',[5,10,10],0);
 group='AI and detection';
 add('VisionCone','Inside vision cone','FacingDot:0.8,Threshold:0.65,Distance:600,Range:900,ClearSight:true','a b >= c d <= and e and','Detected','Use the dot product of normalised forward and target directions. Combine the angle test with range and line of sight.',[0.9,0.5,200,400,false],false);
 add('ThreatScore','Target priority','Distance:300,Range:1000,RecentDamage:20,DamageWeight:2','1 a b 1 max / 0 1 clamp - 100 * c 0 max d * +','Priority','Compare nearby enemies using proximity points and weighted damage. Choose the highest score.',[1200,1000,10,3],30);
 add('HearingLimit','Hearing through cover','Radius:1400,Loudness:0.8,Occluded:true,WallFactor:0.35','a 0 max b 0 max * d 0 1 clamp 1 c pick *','AudibleRange','Reduce hearing range behind cover. Compare the result against distance to the sound.',[500,1,false,0.4],500);
 add('KeepPursuing','Pursuit hysteresis','Distance:1100,StartRange:900,StopRange:1300,AlreadyChasing:true','a b c max b d pick <=','ShouldChase','Use a wider exit radius once a chase starts so enemies do not switch state at every small movement.',[1100,900,1300,false],false);
 group='HUD and inventory';
 add('StackCapacity','Available item space','Slots:4,StackSize:20,Owned:61,Offered:30','a 0 max b 0 max * c 0 max - 0 max d 0 max min','Accepted','Return how many offered items fit in slots reserved for this item type. Use whole item counts.',[2,5,10,3],0);
 add('ShopTotal','Discounted shop total','Price:40,Quantity:3,Discount:0.25,Tax:0.1','a 0 max b 0 max * 1 c 0 1 clamp - * 1 d 0 max + *','Total','Calculate the total after a discount and sales tax. Use fractions for rates and round once at checkout.',[50,2,1,0.2],0);
 add('BarCatchup','Trailing health bar','Displayed:0.9,Target:0.3,Speed:0.5,Delta:0.1','a b a - c 0 max d 0 max * -1 * c 0 max d 0 max * clamp + 0 1 clamp','NextFraction','Move a delayed HUD bar by a limited amount per frame. Feed the result back into Displayed.',[0.4,0.41,1,0.2],0.41);
 add('CrosshairSpread','Crosshair spread','Base:4,Speed:300,TopSpeed:600,MovingExtra:10,Aiming:true','a b c 1 max / 0 1 clamp d * + 0.5 1 e pick * 0 max','Pixels','Expand the reticle with movement and halve its size while aiming.',[5,600,600,10,false],15);
 group='Game systems';
 add('ComboScore','Combo score','BasePoints:100,Chain:5,BonusStep:0.25,MaxMultiplier:3','a 0 max 1 b 1 - 0 max c 0 max * + d 1 max min *','Points','Start the chain at one. Increase the reward on consecutive hits up to the multiplier cap.',[100,20,0.5,4],400);
 add('LevelProgress','Progress to next level','TotalXP:725,LevelStart:500,NextLevel:1000','a b - c b - 1 max / 0 1 clamp','Fraction','Turn cumulative XP into a 0 to 1 progress value using the thresholds for this level.',[1500,500,1000],1);
 add('WaveBudget','Enemy wave budget','Wave:5,Initial:10,PerWave:3,Players:2,ExtraPerPlayer:0.5','b a 1 - 0 max c * + 1 d 1 - 0 max e * + * 0 max','Budget','Calculate spawn points for the current wave and party size. Spend points on different enemy costs.',[1,10,3,1,0.5],10);
 add('ObjectiveReady','Objective unlock','Collected:4,Required:4,Enemies:0,Override:false','a b >= c 0 <= and d or','Unlocked','Open an exit once items are collected and enemies are cleared. Allow a scripted override.',[0,5,3,true],true);
 add('PerfectWindow','Perfect timing window','PressTime:9.96,BeatTime:10,Latency:0,Tolerance:0.08','a c - b - abs d 0 max <=','Perfect','Subtract measured input latency before checking how close the button press was to the beat. Use seconds.',[1.2,1,0.05,0.1],false);
 group='Combat and health';
 add('BlockDamage','Directional guard','Incoming:70,FacingDot:0.8,Blocking:true,Reduction:0.75,MinDot:0.5','a 0 max 1 d 0 1 clamp - 1 c b e >= and pick *','Taken','Subtract a fraction only when the attacker is inside the defended arc.',[80,-1,true,0.5,0],80);
 add('ReviveHealth','Revive health floor','MaxHealth:150,Fraction:0.25,Minimum:50','a 0 max b 0 1 clamp * c max 0 a 0 max clamp','Restored','Return a safe revive value even when minimum health exceeds the character cap.',[30,0.2,40],30);
 add('HealOverTime','Healing over time','Health:45,Cap:100,PerSecond:20,Delta:0.1,Poisoned:false','a 0 c 0 max d 0 max * e pick + 0 b 0 max clamp','NextHealth','Regenerate using frame time. Poison suspends regeneration.',[98,100,10,1,false],100);
 add('HeatBudget','Weapon heat after firing','Heat:45,ShotCost:18,Cooling:9,Elapsed:2,Fired:true','a c 0 max d 0 max * - 0 max b 0 max 0 e pick + 0 100 clamp','NextHeat','Cool the barrel before adding heat for a shot. Use a 0 to 100 gauge.',[10,8,5,3,true],8);
 add('BlastFalloff','Explosion damage by radius','Distance:250,Inner:100,Outer:500,Peak:120','d 0 max 1 a b - c b - 1 max / 0 1 clamp - *','Damage','Apply full damage inside the inner radius and reduce it to zero at the outer edge.',[300,100,500,120],60);
 group='Movement';
 add('CoyoteJump','Late jump allowance','Grounded:false,Now:12.05,LastGrounded:12,Grace:0.12,Spent:false','a b c >= b c - d 0 max <= and or e not and','Allowed','Permit a short jump window after leaving a ledge. Reset Spent on landing.',[false,3,2,0.2,false],false);
 add('LandingDamage','Safe fall threshold','DownSpeed:1250,SafeSpeed:850,DamagePer100:5,Cap:100','a b 0 max - 0 max 100 / c 0 max * d 0 max min','Damage','Pass positive downward speed captured before landing. Charge only for speed over the safe limit.',[750,800,10,100],0);
 add('JumpApex','Time to jump apex','LaunchZ:600,GravityZ:-980,GravityScale:1','a 0 max b abs c abs * 0.001 max /','Seconds','Estimate time to peak under constant non-zero gravity.',[800,-1000,2],0.4);
 add('OverloadSpeed','Encumbrance penalty','WalkSpeed:600,Weight:125,Capacity:100,FloorFraction:0.25','a 0 max 1 b c - c 1 max / - d 0 1 clamp 1 clamp *','AdjustedSpeed','Reduce speed above capacity and preserve a minimum walking pace.',[600,250,100,0.25],150);
 group='AI and detection';
 add('SuspicionMeter','Suspicion build and decay','Suspicion:0.2,Visible:true,Gain:0.6,Decay:0.2,Delta:0.5','a c 0 max d 0 max -1 * b pick e 0 max * + 0 1 clamp','NextSuspicion','Increase alertness during visual contact and let it fade in cover.',[0.2,false,1,0.5,1],0);
 add('CanFlank','Flank opportunity','Distance:600,NearLimit:350,FarLimit:1200,AllyEngaged:true,Exposed:false','a b >= a c <= and d and e not and','Flank','Require an occupied target, a concealed route and a suitable approach distance.',[600,350,1200,true,true],false);
 add('PatrolWait','Patrol pause by alertness','CalmSeconds:5,AlertSeconds:1,Alertness:0.75,Variation:0.4','a b c 0 1 clamp lerp d + 0 max','Seconds','Blend between calm and alert waits and add a signed time variation.',[4,0,0.5,-1],1);
 add('HearingMemory','Investigate recent noise','Now:25,HeardAt:22,Memory:5,AlreadyChecked:false','a b >= a b - c 0 max <= and d not and','Investigate','Reject future timestamps, expired noises and already checked locations.',[20,25,10,false],false);
 group='HUD and inventory';
 add('CraftReady','Recipe availability','Owned:10,CostPerItem:3,Quantity:3,AtBench:true','b 0 > c 0 > and a b c * >= and d and','CanCraft','Check a single ingredient recipe at a crafting bench. Use whole item counts.',[8,3,3,true],false);
 add('WalletLimit','Purchase balance','Balance:250,UnitPrice:75,Quantity:2,Fee:5','a b 0 max c 0 max * d 0 max + -','Remainder','A negative balance indicates how much more currency the player needs.',[10,7,2,1],-5);
 add('CompassOffset','Compass marker position','AngleDelta:-30,HalfFov:45,Width:500','a b 0.001 max / -1 1 clamp c 0 max * 0.5 *','OffsetX','Use a signed angle delta in degrees to position a marker relative to the centre of a ribbon.',[90,45,400],200);
 add('LowHealthVignette','Low health vignette','Health:18,Maximum:100,StartFraction:0.4,Strength:0.8','1 a b c 0 1 clamp * 0.001 max / 0 1 clamp - d 0 1 clamp *','Opacity','Fade a damage overlay in below the chosen health threshold.',[25,100,0.5,1],0.5);
 group='Game systems';
 add('MedalTime','Time trial medal','Seconds:55,Gold:45,Silver:60,Bronze:90','3 2 1 0 a d <= pick a c <= pick a b <= pick','Rank','Return 3 for gold, 2 for silver, 1 for bronze and 0 otherwise. Order time limits fastest first.',[60,40,60,90],2);
 add('RespawnCost','Escalating respawn cost','BaseCost:50,Deaths:3,Step:20,Ceiling:150','a b 0 max c * + 0 d 0 max clamp','Cost','Increase the cost per death while keeping it affordable with a ceiling.',[50,8,20,150],150);
 add('SplitDelta','Race split comparison','StartTime:12,Now:55,PersonalBest:45','b a - 0 max c -','Difference','Return signed seconds against a personal best. Negative means ahead.',[5,30,20],5);
 add('RoundOver','End a timed match','SecondsLeft:5,Score:10,Goal:10,Tied:false,Overtime:true','b c >= a 0 <= d e and not and or','Finished','A score win always ends play. A tie at time runs on when overtime is enabled.',[0,4,10,true,true],false);
 group='Interaction and puzzles';
 add('InteractionGate','Interaction permission','Distance:175,Reach:200,Visible:true,Busy:false,Locked:false','a b <= c and d not and e not and','CanUse','Check range, visibility and lock state before showing an interaction prompt.',[200,200,true,false,false],true);
 add('SwitchPair','Exactly one switch','Left:true,Right:false,Powered:true','a b not and b a not and or c and','Open','Power a door only when exactly one plate is down and the circuit is live.',[true,true,true],false);
 add('HoldProgress','Hold to interact','Elapsed:0.5,Delta:0.2,Duration:1.5,Held:true,InRange:true','a b 0 max + c 0.001 max / 0 1 clamp 0 d e and pick','Fraction','Calculate progress from elapsed seconds and reset the display on release or lost range.',[1,0.5,2,true,true],0.75);
 group='World and effects';
 add('FogBlend','Fog by altitude','Altitude:250,FloorHeight:100,FadeHeight:500,Density:0.04','1 a b - c 1 max / 0 1 clamp - d 0 max *','FogDensity','Fade fog above a valley floor over the specified height in cm.',[350,100,500,0.08],0.04);
 add('SafeZone','Circular safe zone','OffsetX:300,OffsetY:400,ZoneRadius:550,PlayerRadius:35','a square b square + c d 0 max - 0 max square <= c d 0 max >= and','Inside','Use horizontal offsets from the centre. The whole player capsule must fit.',[3,4,6,1],true);
 const uses={
  ArmourDamage:['damage-target','Feed incoming Damage into this function and subtract FinalDamage from Health.'],
  RangeDamage:['line-trace-gun','Expand Break Hit Result. Send Distance into the function and wire Damage to Base Damage on Apply Damage.'],
  ShieldOverflow:['player-vitals','Take Incoming from Any Damage. Subtract HealthLoss from Health and update your shield separately.'],
  CriticalHit:['charge-rifle','Send the charged damage into Damage and supply a new random roll on each shot. Use DamageDealt for Apply Damage.'],
  CanFire:['magazine-rifle','Use CanShoot as the firing branch condition. Record LastShot whenever you spend a round.'],
  RoundsToLoad:['magazine-rifle','On R, store Rounds once. Add it to Ammo and subtract it from a new Reserve variable instead of refilling for free.'],
  BrakingDistance:['chaser','Use Distance to start slowing down before the hazard reaches the player.'],
  JumpSpeed:['jump-pad','Connect LaunchSpeed to Z on a Make Vector node and use that vector for Launch Velocity.'],
  LeadTime:['auto-turret','For a projectile variant, multiply player velocity by Seconds and add the offset to the player location.'],
  VisionCone:['auto-turret','Combine the visibility hit with facing and range checks before Apply Damage.'],
  KeepPursuing:['chaser','Store ShouldChase in a Boolean for the next tick. Gate pursuit with that result before checking stopping distance.'],
  BarCatchup:['player-vitals','Divide Health by maximum health for Target. Store NextFraction in the HUD each frame.'],
  CrosshairSpread:['line-trace-gun','Use Pixels to space your HUD reticle pieces. This only changes the display.'],
  PerfectWindow:['charge-rifle','Compare the release time with the expected full charge time. Use Perfect to grant a damage bonus.']
 };
 for(const f of list)if(uses[f.name])f.use=uses[f.name];
 return list;
})();
