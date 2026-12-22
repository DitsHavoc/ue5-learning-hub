// Graph definitions drive both the preview and the UE clipboard serialiser.
// Only the fixed operations below can be generated. Input fields accept finite numbers or booleans.
const HubGraphs=(()=>{
 const ops={};
 function op(token,name,label,pins,signature,fn){
  ops[token]={name,label,pins:pins.split(' '),signature,fn};
 }
 for(const [token,name,fn] of [
  ['+','Add',(a,b)=>a+b],['-','Subtract',(a,b)=>a-b],['*','Multiply',(a,b)=>a*b],
  ['/','Divide',(a,b)=>{if(!b)throw Error('Use a non-zero divisor.');return a/b}],
  ['<','Less',(a,b)=>a<b],['>','Greater',(a,b)=>a>b],['<=','LessEqual',(a,b)=>a<=b],
  ['>=','GreaterEqual',(a,b)=>a>=b],['==','EqualEqual',(a,b)=>a===b],['!=','NotEqual',(a,b)=>a!==b]
 ])op(token,name+'_DoubleDouble',name.replace('EqualEqual','Equal')+'  '+token,'A B','nn'+('+-*/'.includes(token)?'n':'b'),fn);
 op('and','BooleanAND','AND','A B','bbb',(a,b)=>a&&b);
 op('or','BooleanOR','OR','A B','bbb',(a,b)=>a||b);
 op('xor','BooleanXOR','XOR','A B','bbb',(a,b)=>a!==b);
 op('not','Not_PreBool','NOT','A','bb',a=>!a);
 op('min','FMin','Min','A B','nnn',Math.min);
 op('max','FMax','Max','A B','nnn',Math.max);
 op('abs','Abs','Absolute','A','nn',Math.abs);
 op('square','Square','Square','A','nn',a=>a*a);
 op('sin','DegSin','Sin (degrees)','A','nn',a=>Math.sin(a*Math.PI/180));
 op('hypot','Hypotenuse','Hypotenuse','Width Height','nnn',Math.hypot);
 op('clamp','FClamp','Clamp','Value Min Max','nnnn',(v,l,h)=>{if(l>h)throw Error('Minimum must not exceed maximum.');return Math.min(h,Math.max(l,v))});
 op('lerp','Lerp','Lerp','A B Alpha','nnnn',(a,b,t)=>a+(b-a)*t);
 op('map','MapRangeClamped','Map Range Clamped','Value InRangeA InRangeB OutRangeA OutRangeB','nnnnnn',(x,a,b,c,d)=>{
  if(a===b)throw Error('Choose two different input bounds.');
  return c+(d-c)*Math.min(1,Math.max(0,(x-a)/(b-a)));
 });
 op('sqrt','Sqrt','Square root','A','nn',Math.sqrt);
 op('pick','SelectFloat','Select','A B bPickA','nnbn',(a,b,useA)=>useA?a:b);
 const list=[];let group;
 for(const line of window.HUB_BLUEPRINTS.trim().split('\n')){
  if(line.startsWith('#')){group=line.slice(1);continue}
  const [title,fields,rule,description,yes,no]=line.split('|');
  const inputs=fields.split(',').map(pair=>{
   const [label,raw]=pair.split(':');return {label,value:JSON.parse(raw)};
  });
  const actor=rule.startsWith('@'),kind=actor?'Action':yes?'Branch':'Calculation';
  const target=['@jump','@launch','@boost'].includes(rule)?'Character':'Actor';
  const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  list.push({title,slug,description,inputs,rule,group,yes,no,kind,target,actor});
 }
 list.unshift(...window.HUB_MECHANICS,...window.HUB_FUNCTIONS);
 const valueString=x=>typeof x==='boolean'?(x?'true':'false'):String(x);
 const fmt=x=>typeof x==='number'?String(+x.toFixed(5)):valueString(x);
 function build(item,values=item.inputs.map(f=>f.value),bodyOnly=false){
  const whole=item.fn&&!bodyOnly;
  if(values.length!==item.inputs.length||item.inputs.some((f,i)=>typeof f.value!==typeof values[i]||
    typeof f.value==='number'&&(!Number.isFinite(values[i])||Math.abs(values[i])>1e9)))throw Error('Enter a valid value in every field (up to one billion).');
  const nodes=[],edges=[];
  const literal=(value,label)=>({value,label,type:typeof value==='boolean'?'b':'n'});
  const args=values.map((v,i)=>literal(v,item.inputs[i].label));
  function node(label,name,owner='KismetMathLibrary',pure=true){
   const cls=name?'K2Node_CallFunction':'K2Node_IfThenElse';
   const n={label,name,owner,pure,cls,id:cls+'_'+nodes.length,pins:[],depth:0};
   nodes.push(n);return n;
  }
  function pin(n,name,type,out=false,value,hidden=false){
   const p={name,type,out,value,hidden,node:n,links:[]};n.pins.push(p);return p;
  }
  function link(from,to){
   if(!from.out||to.out||(from.type!==to.type&&!(from.type.startsWith('@')&&to.type.startsWith('@'))))throw Error('Pin mismatch');
   from.links.push(to);to.links.push(from);
   to.node.depth=Math.max(to.node.depth,from.node.depth+1);
   edges.push([from,to]);
  }
  function feed(n,name,arg){
   const p=pin(n,name,arg.type,false,arg.pin?undefined:arg.value);
   if(arg.pin)link(arg.pin,p);
   else p.label=arg.label;
  }
  let entry='',result,tail;
  function impure(label,name,owner='KismetSystemLibrary',from=tail){
   const n=node(label,name,owner,false),exec=pin(n,'execute','exec');
   if(from)link(from,exec);else entry=label;
   tail=pin(n,'then','exec',true);
   return n;
  }
  function print(text,from){
   const n=impure('Print String','PrintString','KismetSystemLibrary',from);
   pin(n,'WorldContextObject','object',false,undefined,true);
   feed(n,'InString',typeof text==='string'?{type:'string',value:text}:text);
   pin(n,'bPrintToScreen','b',false,true,true);
   pin(n,'bPrintToLog','b',false,true,true);
   pin(n,'TextColor','LinearColor',false,'(R=0.050000,G=0.850000,B=0.650000,A=1.000000)',true);
   pin(n,'Duration','float',false,3,true);
   pin(n,'Key','name',false,'None',true);
  }
  if(item.full){
   // A value is either a literal or an output pin. Every executable chain starts at an event.
   const [a,b,c,d]=values,id=item.slug,actor='Actor',math='KismetMathLibrary',game='GameplayStatics',sys='KismetSystemLibrary';
   const object=type=>'@'+type;
   function input(n,name,type,v,hidden=false){
    const p=pin(n,name,type,false,undefined,hidden);
    if(v?.node){
     if(v.type!==type&&!(v.type.startsWith('@')&&type.startsWith('@')))throw Error(id+' '+name+' has wrong type');
     link(v,p);
    }else p.value=v;
    return p;
   }
   const out=(n,type,name='ReturnValue',hidden=false)=>pin(n,name,type,true,undefined,hidden);
   const world=n=>input(n,'WorldContextObject','@Object',undefined,true);
   function special(label,cls,property){
    const n=node(label,null,null,false);
    n.cls='K2Node_'+cls;n.id=n.cls+'_'+(nodes.length-1);n.property=property;
    return n;
   }
   function event(name,label,owner=actor){
    const n=special(label,'Event','EventReference=(MemberParent="/Script/CoreUObject.Class\'/Script/Engine.'+owner+'\'",MemberName="'+name+'")\r\n   bOverrideFunction=True');
    tail=out(n,'exec','then');return n;
   }
   function key(name){
    const n=special(name,'InputKey','InputKey='+name+'\r\n   bConsumeInput=False');
    tail=out(n,'exec','Pressed');tail.label='Pressed';const release=out(n,'exec','Released',true);out(n,'Key','Key',true);return release;
   }
   function branch(test){
    const n=impure('Branch',null,null);
    input(n,'Condition','b',test);out(n,'exec','else');
   }
   function fn(name,owner,type,params=[],label=name){
    const n=node(label,name,owner);
    for(const args of params)input(n,...args);
    return out(n,type);
   }
   function calc(name,x,y,ret='n',type='n',label=name){
    return fn(name,math,ret,[['A',type,x],['B',type,y]],label);
   }
   const plus=(x,y)=>calc('Add_VectorVector',x,y,'Vector','Vector','Add vectors');
   const times=(x,y)=>fn('Multiply_VectorFloat',math,'Vector',[['A','Vector',x],['B','n',y]],'Scale vector');
   const direction=(x,y)=>fn('GetDirectionUnitVector',math,'Vector',[['From','Vector',x],['To','Vector',y]],'Direction');
   const dbl=x=>fn('Conv_FloatToDouble',math,'n',[['InFloat','float',x]],'To double');
   const valid=x=>branch(fn('IsValid',sys,'b',[['Object','@Object',x]],'Is valid'));
   const loc=x=>fn('K2_GetActorLocation',actor,'Vector',x?[['self','@Actor',x]]:[],'Actor location');
   const facing=x=>fn('K2_GetActorRotation',actor,'Rotator',x?[['self','@Actor',x]]:[],'Actor rotation');
   const forward=()=>fn('GetActorForwardVector',actor,'Vector',[],'Forward vector');
   const self=()=>{const p=out(special("Self","Self",""),"@Actor","self");p.self=true;return p};
   function player(type='Character'){
    return fn('GetPlayer'+type,game,object(type==='CameraManager'?'PlayerCameraManager':type==='Controller'?'PlayerController':type),
     [['WorldContextObject','@Object',undefined,true],['PlayerIndex','int',0]],'Player '+type);
   }
   function variable(v){
    const [name,kind]=item.variable,type={Integer:'int',Float:'n',Boolean:'b',Vector:'Vector'}[kind],get=v===undefined;
    const n=special((get?'Get ':'Set ')+name,get?'VariableGet':'VariableSet','VariableReference=(MemberName="'+name+'",bSelfContext=True)');
    input(n,'self','@Object',undefined,true).self=true;
    if(get){n.pure=true;return out(n,type,name)}
    input(n,'execute','exec',tail);tail=out(n,'exec','then');input(n,name,type,v);
    return out(n,type,'Output_Get');
   }
   function wait(seconds){
    if(seconds<0)throw Error('Use a positive delay.');
    const n=impure('Delay','Delay');world(n);input(n,'Duration','float',seconds);input(n,'LatentInfo','LatentActionInfo',undefined,true);
   }
   function collision(v){input(impure('Set collision','SetActorEnableCollision',actor),'bNewActorEnableCollision','b',v)}
   function hide(v){input(impure('Set hidden','SetActorHiddenInGame',actor),'bNewHidden','b',v)}
   function destroy(){impure('Destroy actor','K2_DestroyActor',actor)}
   function move(delta,sweep=false){
    const n=impure('World offset','K2_AddActorWorldOffset',actor);
    input(n,'DeltaLocation','Vector',delta);input(n,'bSweep','b',sweep);out(n,'HitResult','SweepHitResult',true);input(n,'bTeleport','b',false,true);
   }
   function launch(v,target,xy=true){
    const n=impure('Launch Character','LaunchCharacter','Character');
    if(target)input(n,'self','@Character',target);
    input(n,'LaunchVelocity','Vector',v);input(n,'bXYOverride','b',xy);input(n,'bZOverride','b',true);
   }
   function teleport(v,target){
    const rot=facing(target),n=impure('Teleport','K2_TeleportTo',actor);
    if(target)input(n,'self','@Actor',target);
    input(n,'DestLocation','Vector',v);input(n,'DestRotation','Rotator',rot);out(n,'b');
   }
   function overlap(end=false){
    const n=event(end?'ReceiveActorEndOverlap':'ReceiveActorBeginOverlap',end?'End overlap':'Begin overlap');
    const other=out(n,'@Actor','OtherActor'),p=player();
    branch(calc('EqualEqual_ObjectObject',other,p,'b','@Object','Is Player 0?'));return p;
   }
   function damaged(){
    const n=event('ReceiveAnyDamage','Any damage');
    const damage=out(n,'float','Damage');
    out(n,'@DamageType','DamageType',true);out(n,'@Controller','InstigatedBy',true);
    return [damage,out(n,'@Actor','DamageCauser')];
   }
   function damage(target,amount){
    const pc=player('Controller'),source=self(),n=impure('Apply damage','ApplyDamage',game);
    input(n,'DamagedActor','@Actor',target);input(n,'BaseDamage','float',amount);
    input(n,'EventInstigator','@Controller',pc);input(n,'DamageCauser','@Actor',source);
    input(n,'DamageTypeClass','class',undefined,true);return out(n,'float');
   }
   function blast(origin,radius,amount){
    const pc=player('Controller'),source=self(),n=impure('Radial damage','ApplyRadialDamage',game);
    world(n);input(n,'BaseDamage','float',amount);input(n,'Origin','Vector',origin).ref=true;
    input(n,'DamageRadius','float',radius);input(n,'DamageTypeClass','class',undefined,true);
    input(n,'IgnoreActors','actors',undefined,true);input(n,'DamageCauser','@Actor',source);
    input(n,'InstigatedByController','@Controller',pc);input(n,'bDoFullDamage','b',true);
    input(n,'DamagePreventionChannel','ECollisionChannel','ECC_Visibility',true);out(n,'b');
   }
   const asFloat=v=>fn('Conv_DoubleToFloat',math,'float',[['InDouble','n',v]],'To float');
   const distance=p=>dbl(fn('GetDistanceTo',actor,'float',[['OtherActor','@Actor',p]],'Distance to player'));
   const size=p=>fn('GetActorScale3D',actor,'Vector',p?[['self','@Actor',p]]:[],'Current scale');
   function scale(v,p){
    const n=impure('Set scale','SetActorScale3D',actor);
    if(p)input(n,'self','@Actor',p);input(n,'NewScale3D','Vector',v);
   }
   function rotate(yaw){
    const rot=fn('MakeRotator',math,'Rotator',[['Roll','float',0],['Pitch','float',0],['Yaw','float',yaw]],'Yaw rotation');
    const n=impure('Rotate locally','K2_AddActorLocalRotation',actor);
    input(n,'DeltaRotation','Rotator',rot);input(n,'bSweep','b',false);out(n,'HitResult','SweepHitResult',true);input(n,'bTeleport','b',false,true);
   }
   function trace(amount,victim){
    const melee=id==='melee';
    let start,dir;
    if(victim)start=loc();
    else if(melee){start=loc();dir=forward()}
    else{
     const camera=player('CameraManager');
     const atCamera=[['self','@PlayerCameraManager',camera]];
     start=fn('GetCameraLocation','PlayerCameraManager','Vector',atCamera,'Camera location');
     const rot=fn('GetCameraRotation','PlayerCameraManager','Rotator',atCamera,'Camera rotation');
     dir=fn('GetForwardVector',math,'Vector',[['InRot','Rotator',rot]],'Aim direction');
    }
    const end=victim?loc(victim):plus(start,times(dir,a));
    const n=impure(melee?'Sphere trace':'Line trace',melee?'SphereTraceSingle':'LineTraceSingle',sys);
    world(n);input(n,'Start','Vector',start);input(n,'End','Vector',end);
    if(melee)input(n,'Radius','float',b);
    input(n,'TraceChannel','ETraceTypeQuery','TraceTypeQuery1');input(n,'bTraceComplex','b',false,true);
    input(n,'ActorsToIgnore','actors',undefined,true);input(n,'DrawDebugType','EDrawDebugTrace','ForDuration');
    const hit=out(n,'HitResult','OutHit');input(n,'bIgnoreSelf','b',true);
    input(n,'TraceColor','LinearColor','(R=1,G=0,B=0,A=1)',true);
    input(n,'TraceHitColor','LinearColor','(R=0,G=1,B=0,A=1)',true);input(n,'DrawTime','float',0.4,true);
    branch(out(n,'b'));
    const br=node('Break hit result','BreakHitResult',game);
    input(br,'Hit','HitResult',hit).ref=true;
    const fields={};
    for(const [name,t] of Object.entries({bBlockingHit:'b',bInitialOverlap:'b',Time:'float',Distance:'float',Location:'Vector',ImpactPoint:'Vector',Normal:'Vector',ImpactNormal:'Vector',PhysMat:'@PhysicalMaterial',HitActor:'@Actor',HitComponent:'@PrimitiveComponent',HitBoneName:'name',BoneName:'name',HitItem:'int',ElementIndex:'int',FaceIndex:'int',TraceStart:'Vector',TraceEnd:'Vector'})){
     fields[name]=out(br,t,name,true);
    }
    const use=name=>{fields[name].hidden=false;return fields[name]};
    if(id==='physics-gun'){
     const impulse=times(dir,b),push=impure('Apply impulse','AddImpulseAtLocation','PrimitiveComponent');
     input(push,'self','@PrimitiveComponent',use('HitComponent'));input(push,'Impulse','Vector',impulse);
     input(push,'Location','Vector',use('ImpactPoint'));input(push,'BoneName','name',use('HitBoneName'));
    }else if(id==='grapple')launch(times(direction(loc(),use('ImpactPoint')),b));
    else if(id==='blast')blast(use('ImpactPoint'),b,c);
    else if(id==='blink')teleport(plus(use('ImpactPoint'),times(use('ImpactNormal'),b)));
    else{
     const hitActor=use('HitActor');
     if(victim)branch(calc('EqualEqual_ObjectObject',hitActor,victim,'b','@Object','Hit player?'));
     const dealt=damage(hitActor,amount??(melee?c:b));
     if(id==='siphon'){
      const gain=calc('Multiply_DoubleDouble',dbl(dealt),c,'n','n','Drain');
      variable(calc('FMin',calc('Add_DoubleDouble',variable(),gain,'n','n','Restore health'),d,'n','n','Health cap'));
     }
    }
   }
   const vec=(...v)=>v.join(',');
   const tick=()=>out(event('ReceiveTick','Event Tick'),'float','DeltaSeconds');
   function guard(){
    branch(fn('Not_PreBool',math,'b',[['A','b',variable()]],'Not busy'));variable(true);
   }
   if(id==='magazine-rifle'&&(!Number.isInteger(c)||c<1))throw Error('Use a positive whole magazine size.');
   if(id==='shuttle'&&b<=0)throw Error('Period must be positive.');
   if(id==='player-vitals'&&a<=0)throw Error('Reset health must be positive.');
   switch(id){
    case 'charge-rifle':{
     if(d<=0)throw Error('Use a positive charge time.');
     const release=key('LeftMouseButton'),clock=()=>fn('GetTimeSeconds',game,'n',[['WorldContextObject','@Object',undefined,true]]);
     variable(clock());tail=release;
     const held=calc('Subtract_DoubleDouble',clock(),variable(),'n','n','Held time');
     const power=fn('MapRangeClamped',math,'n',[['Value','n',held],['InRangeA','n',0],['InRangeB','n',d],['OutRangeA','n',b],['OutRangeB','n',c]],'Charge damage');
     trace(asFloat(power));break;
    }
    case 'recall-anchor':
     event('ReceiveBeginPlay','BeginPlay');variable(loc());key('Z');variable(loc());key('X');teleport(plus(variable(),vec(0,0,a)));break;
    case 'auto-turret':{
     if(c<=0)throw Error('Use a positive shot interval.');
     tick();wait(c);const p=player();valid(p);
     branch(calc('LessEqual_DoubleDouble',distance(p),a,'b','n','Within range?'));trace(b,p);break;
    }
    case 'slide':{
     const crouch=on=>input(impure(on?'Crouch':'Stand up',on?'Crouch':'UnCrouch','Character'),'bClientSimulation','b',false,true);
     key('C');guard();crouch(true);launch(times(forward(),a));wait(b);crouch(false);wait(c);variable(false);break;
    }
    case 'siphon':
     if(c<0||c>1||d<=0)throw Error('Use a fraction from 0 to 1 and positive maximum health.');
     key('LeftMouseButton');trace();break;
    case 'jetpack':{
     const release=key('J');variable(true);tail=release;variable(false);
     tick();branch(variable());launch(vec(0,0,a),null,false);break;
    }
    case 'rotor':{
     const dt=dbl(tick());rotate(asFloat(calc('Multiply_DoubleDouble',dt,a,'n','n','Turn this frame')));
     damage(overlap(),b);break;
    }
    case 'focus-time':{
     if(a<0.01||a>1)throw Error('Use a time scale between 0.01 and 1.');
     const rate=v=>{const n=impure('Set time scale','SetGlobalTimeDilation',game);world(n);input(n,'TimeDilation','float',v)};
     const release=key('B');variable(dbl(fn('GetGlobalTimeDilation',game,'float',[['WorldContextObject','@Object',undefined,true]])));
     rate(a);tail=release;rate(asFloat(variable()));break;
    }
    case 'dash-strike':{
     key('G');variable(true);launch(times(forward(),a));wait(b);variable(false);
     const other=out(event('ReceiveActorBeginOverlap','Begin overlap'),'@Actor','OtherActor');
     branch(variable());variable(false);damage(other,c);break;
    }
    case 'fuse-target':
     damaged();guard();collision(false);scale(times(size(),d));wait(a);blast(loc(),b,c);destroy();break;
    case 'shrink-zone':{
     if(a<=0||a>1)throw Error('Use a scale above 0 and up to 1.');
     const p=overlap();variable(size(p));scale(times(variable(),a),p);const leaving=overlap(true);scale(variable(),leaving);break;
    }
    case 'magnet':{
     if(a<=c||c<0||b<=0)throw Error('Range must exceed collection distance. Use positive speed and non-negative collection distance.');
     const dt=dbl(tick()),p=player();valid(p);
     const dist=distance(p);
     branch(calc('LessEqual_DoubleDouble',dist,a,'b','n','In range?'));
     const step=calc('FMin',dist,calc('Multiply_DoubleDouble',dt,b,'n','n','Frame travel'),'n','n','Limit travel');
     move(times(direction(loc(),loc(p)),step));
     branch(calc('LessEqual_DoubleDouble',distance(p),c,'b','n','Collected?'));destroy();break;
    }
    case 'escape-clock':
     event('ReceiveBeginPlay','BeginPlay');wait(a);branch(fn('Not_PreBool',math,'b',[['A','b',variable()]],'Still inside?'));
     blast(loc(),b,c);destroy();overlap();variable(true);break;
    case 'phase-wall':{
     if(a<=0||b<=0)throw Error('Both phases need a positive duration.');
     tick();const time=fn('GetTimeSeconds',game,'n',[['WorldContextObject','@Object',undefined,true]]);
     const phase=calc('Percent_FloatFloat',time,a+b,'n','n','Cycle time');
     const open=calc('GreaterEqual_DoubleDouble',phase,a,'b','n','Open?');
     branch(calc('NotEqual_BoolBool',open,variable(),'b','b','State changed?'));variable(open);
     hide(variable());collision(fn('Not_PreBool',math,'b',[['A','b',variable()]],'Solid?'));break;
    }
    case 'bouncer':{
     const p=overlap();launch(plus(times(direction(loc(),loc(p)),a),vec(0,0,b)),p);break;
    }
    case 'shoot-switch':{
     damaged();variable(fn('Not_PreBool',math,'b',[['A','b',variable()]],'Toggle'));
     rotate(asFloat(fn('SelectFloat',math,'n',[['A','n',a],['B','n',-a],['bPickA','b',variable()]],'Pick rotation')));break;
    }

    case 'line-trace-gun':case 'physics-gun':case 'grapple':case 'melee':case 'blink':case 'blast':
     key(({grapple:'RightMouseButton',melee:'F',blink:'Q',blast:'MiddleMouseButton'})[id]||'LeftMouseButton');trace();break;
    case 'magazine-rifle':
     key('LeftMouseButton');branch(calc('Greater_IntInt',variable(),0,'b','int','Has ammo?'));
     variable(calc('Subtract_IntInt',variable(),1,'int','int','Spend round'));trace();
     key('R');variable(c);break;
    case 'damage-target':case 'player-vitals':{
     const [amount]=damaged(),remaining=variable(calc('Subtract_DoubleDouble',variable(),dbl(amount),'n','n','Health − damage'));
     branch(calc('LessEqual_DoubleDouble',remaining,id==='damage-target'?a:0,'b','n','Health depleted?'));
     if(id==='damage-target')destroy();else{variable(a);teleport(vec(b,c,d))}break;
    }
    case 'air-dash':key('E');branch(variable());variable(false);launch(times(forward(),a));wait(b);variable(true);break;
    case 'slam':key('V');variable(true);launch(vec(0,0,-a));
     out(event('OnLanded','Landed','Character'),'HitResult','Hit',true).ref=true;
     branch(variable());variable(false);blast(loc(),b,c);break;
    case 'jump-pad':launch(vec(a,b,c),overlap());break;
    case 'slide-door':overlap();move(vec(0,0,a));overlap(true);move(vec(0,0,-a));break;
    case 'lift':case 'shoot-door':
     if(id==='lift')overlap();else damaged();
     guard();move(vec(0,0,a));wait(b);move(vec(0,0,-a));variable(false);break;
    case 'crumble':overlap();wait(a);collision(false);hide(true);wait(b);hide(false);collision(true);break;
    case 'return-portal':teleport(vec(a,b,c),overlap());break;
    case 'spikes':{const p=overlap();launch(vec(0,0,b),p);damage(p,a);break}
    case 'barrel':damaged();collision(false);blast(loc(),a,b);destroy();break;
    case 'mine':overlap();collision(false);wait(a);blast(loc(),b,c);destroy();break;
    case 'hit-recoil':{
     const [,source]=damaged();valid(source);launch(plus(times(direction(loc(source),loc()),a),vec(0,0,b)));break;
    }
    case 'shuttle':{
     tick();
     const clock=name=>fn(name,game,'n',[['WorldContextObject','@Object',undefined,true]]);
     const t=clock('GetTimeSeconds'),previous=calc('Subtract_DoubleDouble',t,clock('GetWorldDeltaSeconds'),'n','n','Previous time');
     const wave=v=>fn('DegSin',math,'n',[['A','n',calc('Multiply_DoubleDouble',v,360/b,'n','n','Phase')]],'Sine (degrees)');
     const delta=calc('Subtract_DoubleDouble',wave(t),wave(previous),'n','n','Frame difference');
     move(times(vec(a,0,0),delta));break;
    }
    case 'sentry':case 'chaser':{
     const dt=tick(),p=player();valid(p);
     const dist=dbl(fn('GetDistanceTo',actor,'float',[['OtherActor','@Actor',p]],'Distance to player'));
     const chase=id==='chaser';
     branch(calc(chase?'Greater_DoubleDouble':'Less_DoubleDouble',dist,chase?b:a,'b','n',chase?'Outside stop range?':'Inside range?'));
     const from=loc(),to=loc(p);
     if(chase)move(times(direction(from,to),calc('Multiply_DoubleDouble',dbl(dt),a,'n','n','Frame travel')),true);
     else{
      const rot=fn('FindLookAtRotation',math,'Rotator',[['Start','Vector',from],['Target','Vector',to]],'Look at player');
      const n=impure('Face player','K2_SetActorRotation',actor);input(n,'NewRotation','Rotator',rot);input(n,'bTeleportPhysics','b',false);out(n,'b');
     }
     break;
    }
    default:throw Error(id);
   }
   for(const n of nodes)for(const p of n.pins)if(p.name==='Released'&&p.links.length){p.hidden=false;p.label='Released'}
   entry=nodes[0].label;
   const starts=nodes.filter(n=>['K2Node_InputKey','K2Node_Event'].includes(n.cls));
   result=starts.flatMap(start=>start.pins.filter(p=>p.out&&p.type==='exec'&&p.links.length).map(p=>{
    const actions=[start.label+(p.label?' '+p.label:'')];
    for(let n=p.links[0].node;n;n=n.pins.find(p=>p.out&&p.type==='exec'&&p.links.length)?.links[0].node)actions.push(n.label);
    return actions.join(' → ');
   })).join('  •  ');
  }else if(item.actor){
   const [a,b,c]=values;
   function delay(sec){
    if(sec<0)throw Error('Delay must be zero or more seconds.');
    const n=impure('Delay','Delay');tail.label='Completed';
    pin(n,'WorldContextObject','object',false,undefined,true);
    pin(n,'Duration','float',false,sec);
    pin(n,'LatentInfo','LatentActionInfo',false,undefined,true);
   }
   function hide(v){pin(impure('Set Actor Hidden','SetActorHiddenInGame','Actor'),'bNewHidden','b',false,v)}
   function collision(v){pin(impure('Set Collision','SetActorEnableCollision','Actor'),'bNewActorEnableCollision','b',false,v)}
   const vec=(x,y,z)=>x+','+y+','+z;
   function offset(kind,delta){
    const rotate=kind==='LocalRotation',n=impure(rotate?'Add Local Rotation':kind==='WorldOffset'?'Add World Offset':'Add Local Offset','K2_AddActor'+kind,'Actor');
    pin(n,rotate?'DeltaRotation':'DeltaLocation',rotate?'Rotator':'Vector',false,delta);
    pin(n,'bSweep','b',false,false);pin(n,'SweepHitResult','HitResult',true,undefined,true);
    pin(n,'bTeleport','b',false,false);
   }
   switch(item.rule){
    case '@jump':case '@boost':case '@launch':{
     const n=impure('Launch Character','LaunchCharacter','Character');
     pin(n,'LaunchVelocity','Vector',false,item.rule==='@jump'?vec(0,0,a):vec(a,b,c));
     pin(n,'bXYOverride','b',false,item.rule==='@launch');pin(n,'bZOverride','b',false,item.rule!=='@boost');break;
    }
    case '@door':offset('LocalRotation',vec(0,a,0));delay(b);offset('LocalRotation',vec(0,-a,0));break;
    case '@lift':offset('WorldOffset',vec(0,0,a));delay(b);offset('WorldOffset',vec(0,0,-a));break;
    case '@respawn':collision(false);hide(true);delay(a);hide(false);collision(true);break;
    case '@collision':collision(a);break;
    case '@turn':offset('LocalRotation',vec(a,b,c));break;
    case '@local':offset('LocalOffset',vec(a,b,c));break;
    case '@world':offset('WorldOffset',vec(a,b,c));break;
    case '@blink':hide(true);delay(a);hide(false);break;
    case '@hide':hide(a);break;
    case '@wait':print('Level complete');delay(a);print('Start next level');break;
    case '@debug':delay(a);print('Reached delayed marker');break;
    case '@orient':{
     const n=impure('Set Actor Rotation','K2_SetActorRotation','Actor');
     pin(n,'NewRotation','Rotator',false,vec(a,b,c));pin(n,'bTeleportPhysics','b',false,false);pin(n,'ReturnValue','b',true);break;
    }
    default:throw Error('Unknown action');
   }
   result=nodes.map(n=>n.label).join(' → ');
  }else{
   // Whole-function paste is a BPGraph. The optional canvas fallback uses literal nodes.
   function boundary(start){
    const n=node(start?item.name:'Return Node',null,null);
    n.cls=start?'K2Node_FunctionEntry':'K2Node_FunctionResult';
    n.id=n.cls+'_0';
    n.boundary=start?'entry':'return';
    n.property=(start?'ExtraFlags=469893120\r\n   ':'')+'FunctionReference=(MemberName="'+item.name+'")\r\n   bIsEditable=True';
    return n;
   }
   if(whole){
    const start=boundary(true);
    tail=pin(start,'then','exec',true);
    for(const arg of args)arg.pin=pin(start,arg.label,arg.type,true,arg.value);
   }else if(item.fn)for(const arg of args){
    const n=node(arg.label,arg.type==='b'?'MakeLiteralBool':'MakeLiteralDouble','KismetSystemLibrary');
    n.comment='Input '+arg.label;
    pin(n,'Value',arg.type,false,arg.value);
    arg.pin=pin(n,'ReturnValue',arg.type,true);
   }
   const stack=[];
   for(const t of item.rule.split(' ')){
    if(/^[a-e]$/.test(t)){stack.push(args[t.charCodeAt(0)-97]);continue}
    if(Number.isFinite(Number(t))){stack.push(literal(Number(t)));continue}
    const op=ops[t],xs=stack.splice(-op.pins.length);
    if(xs.map(x=>x.type).join('')!==op.signature.slice(0,-1))throw Error(item.title+' invalid inputs');
    const n=node(op.label,op.name);
    xs.forEach((x,i)=>feed(n,op.pins[i],x));
    const type=op.signature.at(-1),value=op.fn(...xs.map(x=>x.value));
    if(type==='n'&&!Number.isFinite(value))throw Error('Choose smaller inputs.');
    stack.push({type,value,pin:pin(n,'ReturnValue',type,true)});
   }
   if(stack.length!==1)throw Error(item.title+' invalid expression');
   const x=stack[0];
   if(item.fn){
    if(whole){
     const end=boundary(false);
     link(tail,pin(end,'execute','exec'));
     link(x.pin,pin(end,item.output,x.type));
    }else{
     x.pin.node.comment='Return '+item.output;
     x.pin.label=item.output;
    }
    entry=item.name;result=fmt(x.value);
   }else if(x.type==='b'){
    const n=impure('Branch',null,null);
    feed(n,'Condition',x);const yes=tail,no=pin(n,'else','exec',true);
    print(item.yes,yes);print(item.no,no);result=x.value?item.yes:item.no;
   }else{
    const n=node('To String (Float)','Conv_DoubleToString','KismetStringLibrary');
    feed(n,'InDouble',x);print({type:'string',pin:pin(n,'ReturnValue','string',true)});
    result=fmt(x.value);
   }
  }
  const layers=[];
  for(const n of nodes){
   const layer=layers[n.depth]??=[];n.x=n.depth*368;n.y=(layer.length+(whole&&!n.boundary?1:0))*352;
   layer.push(n);
  }
  return {nodes,edges,entry,result,functionName:whole?item.name:null,returnType:item.fn?nodes.at(-1).pins.at(-1).type:null};
 }
 const guid=()=>crypto.randomUUID().replaceAll('-','').toUpperCase();
 function clipboard(graph){
  const ids=new Map();
  for(const n of graph.nodes)for(const p of n.pins)ids.set(p,guid());
  const quote=v=>'"'+String(v).replaceAll('\\','\\\\').replaceAll('"','\\"')+'"';
  const obj=(path,name)=>'"/Script/CoreUObject.'+name+'\''+path+'\'"';
  const classRef=name=>obj('/Script/Engine.'+name,'Class');
  function pinText(p){
   const t=p.type,struct=['Vector','Rotator','LinearColor','LatentActionInfo','HitResult'].includes(t);
   const cat=t.startsWith('@')||t==='actors'?'object':t.startsWith('E')?'byte':t==='Key'?'struct':struct?'struct':({n:'real',b:'bool',float:'real'})[t]||t;
   const props=['PinId='+ids.get(p),'PinName='+quote(p.name)];
   if(p.out)props.push('Direction="EGPD_Output"');
   props.push('PinType.PinCategory='+quote(cat));
   if(cat==='real')props.push('PinType.PinSubCategory='+quote(t==='n'?'double':'float'));
   if(struct)props.push('PinType.PinSubCategoryObject='+obj((['LatentActionInfo','HitResult'].includes(t)?'/Script/Engine.':'/Script/CoreUObject.')+t,'ScriptStruct'));
   if(t==='object')props.push('PinType.PinSubCategoryObject='+obj('/Script/CoreUObject.Object','Class'));
   if(p.self)props.push('PinType.PinSubCategory="self"');
   else if(t.startsWith('@'))props.push('PinType.PinSubCategoryObject='+obj((t==='@Object'?'/Script/CoreUObject.':t==='@PhysicalMaterial'?'/Script/PhysicsCore.':'/Script/Engine.')+t.slice(1),'Class'));
   if(t==='Key')props.push('PinType.PinSubCategoryObject='+obj('/Script/InputCore.Key','ScriptStruct'));
   if(t==='actors')props.push('PinType.PinSubCategoryObject='+classRef('Actor'),'PinType.ContainerType=Array','PinType.bIsReference=True','PinType.bIsConst=True','bDefaultValueIsIgnored=True');
   if(t==='class')props.push('PinType.PinSubCategoryObject='+classRef('DamageType'));
   if(t.startsWith('E'))props.push('PinType.PinSubCategoryObject='+obj('/Script/Engine.'+t,'Enum'));
   if(p.ref)props.push('PinType.bIsReference=True','PinType.bIsConst=True');
   if(p.value!==undefined)props.push('DefaultValue='+quote(valueString(p.value)));
   if(p.hidden)props.push('bHidden=True');
   if(p.links.length)props.push('LinkedTo=('+p.links.map(q=>q.node.id+' '+ids.get(q)+',').join('')+')');
   return '   CustomProperties Pin ('+props.join(',')+',)';
  }
  function declaration(p){
   const type=p.type==='b'?'PinCategory="bool"':'PinCategory="real",PinSubCategory="double"';
   const direction=p.out?'EGPD_Output':'EGPD_Input';
   const value=p.value??(p.type==='b'?false:0);
   return '   CustomProperties UserDefinedPin (PinName='+quote(p.name)+',PinType=('+type+'),DesiredPinDirection='+direction+',PinDefaultValue='+quote(valueString(value))+')';
  }
  const text=graph.nodes.map(n=>{
   const rows=['Begin Object Class=/Script/BlueprintGraph.'+n.cls+' Name="'+n.id+'"'];
   if(n.comment)rows.push('   NodeComment='+quote(n.comment),'   bCommentBubbleVisible=True');
   if(n.property)rows.push('   '+n.property);
   if(n.name){
    const explicit=n.pins.some(p=>p.name==='self');
    const self=!explicit&&['Actor','Character'].includes(n.owner);
    if(n.pure)rows.push('   bDefaultsToPureFunc=True');
    rows.push('   FunctionReference=('+(self?'bSelfContext=True':'MemberParent='+classRef(n.owner))+',MemberName="'+n.name+'")');
    const type=self?'PinType.PinSubCategory="self"':'PinType.PinSubCategoryObject='+classRef(n.owner)+',DefaultObject="/Script/Engine.Default__'+n.owner+'"';
    rows.push('   NodePosX='+n.x,'   NodePosY='+n.y,'   NodeGuid='+guid());
    if(!explicit)rows.push('   CustomProperties Pin (PinId='+guid()+',PinName="self",PinType.PinCategory="object",'+type+',bHidden=True,)');
   }else rows.push('   NodePosX='+n.x,'   NodePosY='+n.y,'   NodeGuid='+guid());
   const params=n.boundary?n.pins.filter(p=>p.type!=='exec').map(declaration):[];
   return [...rows,...n.pins.map(pinText),...params,'End Object'].join('\r\n');
  }).join('\r\n')+'\r\n';
  if(!graph.functionName)return text;
  return 'BPGraph(GraphName='+quote(graph.functionName)+',GraphType=GT_Function,OriginalBlueprint=None,NodesString='+JSON.stringify(text)+')';
 }
 return {list,build,clipboard,fmt};
})();
