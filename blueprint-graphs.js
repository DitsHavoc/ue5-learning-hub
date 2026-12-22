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
 const valueString=x=>typeof x==='boolean'?(x?'true':'false'):String(x);
 const fmt=x=>typeof x==='number'?String(+x.toFixed(5)):valueString(x);
 function build(item,values=item.inputs.map(f=>f.value)){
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
   if(!from.out||to.out||from.type!==to.type)throw Error('Pin mismatch');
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
  if(item.actor){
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
   if(x.type==='b'){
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
   const layer=layers[n.depth]??=[];n.x=n.depth*368;n.y=layer.length*352;
   layer.push(n);
  }
  return {nodes,edges,entry,result};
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
   const cat=struct?'struct':({n:'real',b:'bool',float:'real'})[t]||t;
   const props=['PinId='+ids.get(p),'PinName='+quote(p.name)];
   if(p.out)props.push('Direction="EGPD_Output"');
   props.push('PinType.PinCategory='+quote(cat));
   if(cat==='real')props.push('PinType.PinSubCategory='+quote(t==='n'?'double':'float'));
   if(struct)props.push('PinType.PinSubCategoryObject='+obj((['LatentActionInfo','HitResult'].includes(t)?'/Script/Engine.':'/Script/CoreUObject.')+t,'ScriptStruct'));
   if(t==='object')props.push('PinType.PinSubCategoryObject='+obj('/Script/CoreUObject.Object','Class'));
   if(p.value!==undefined)props.push('DefaultValue='+quote(valueString(p.value)));
   if(p.hidden)props.push('bHidden=True');
   if(p.links.length)props.push('LinkedTo=('+p.links.map(q=>q.node.id+' '+ids.get(q)+',').join('')+')');
   return '   CustomProperties Pin ('+props.join(',')+',)';
  }
  return graph.nodes.map(n=>{
   const rows=['Begin Object Class=/Script/BlueprintGraph.'+n.cls+' Name="'+n.id+'"'];
   if(n.name){
    const self=['Actor','Character'].includes(n.owner);
    if(n.pure)rows.push('   bDefaultsToPureFunc=True');
    rows.push('   FunctionReference=('+(self?'bSelfContext=True':'MemberParent='+classRef(n.owner))+',MemberName="'+n.name+'")');
    const type=self?'PinType.PinSubCategory="self"':'PinType.PinSubCategoryObject='+classRef(n.owner)+',DefaultObject="/Script/Engine.Default__'+n.owner+'"';
    rows.push('   NodePosX='+n.x,'   NodePosY='+n.y,'   NodeGuid='+guid(),
     '   CustomProperties Pin (PinId='+guid()+',PinName="self",PinType.PinCategory="object",'+type+',bHidden=True,)');
   }else rows.push('   NodePosX='+n.x,'   NodePosY='+n.y,'   NodeGuid='+guid());
   return [...rows,...n.pins.map(pinText),'End Object'].join('\r\n');
  }).join('\r\n')+'\r\n';
 }
 return {list,build,clipboard,fmt};
})();
