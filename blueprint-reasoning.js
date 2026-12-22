// Analyse only the selected text. A path is a wiring possibility, never a runtime observation.
const BlueprintReasoning=(()=>{
 const input=(n,name)=>n?.pins.find(p=>!p.out&&p.name===name);
 function source(n,name){
  const p=input(n,name);
  if(p?.peers.length===1&&p.peers[0].out)return p.peers[0];
 }
 function literal(n,name){
  const p=input(n,name);
  if(p&&!p.split&&!p.hidden&&!p.links.length&&!p.peers.length&&!p.object)return p.value?.trim();
 }
 function zero(n,name){
  const s=literal(n,name);
  return !!s&&Number(s)===0;
 }
 const branch=n=>n.cls==='K2Node_IfThenElse';
 const line=n=>/^LineTraceSingle(ForObjects|ByProfile)?$/.test(n?.member);
 const side=p=>branch(p.node)&&/^(then|else)$/.test(p.name)?(p.name==='then'?'True':'False'):p.name;
 function inspect(g){
  const incoming=g.nodes.map(()=>[]);
  for(const [p,q] of g.edges)if(p.out&&!q.out&&p.type==='exec'&&q.type==='exec')incoming[q.node.index].push(p);
  const observations=[];
  function add(n,title,detail){observations.push({node:n.index,title,detail,level:'check'})}
  for(const n of g.nodes){
   if(line(n)){
    const start=source(n,'Start'),end=source(n,'End')?.node;
    if(start&&end?.member==='Add_VectorVector'){
     for(const [a,b] of [['A','B'],['B','A']]){
      const scale=source(end,b)?.node;
      if(source(end,a)===start&&/^Multiply_Vector(Float|Double)$/.test(scale?.member)&&zero(scale,'B')){
       add(n,'Trace range is zero','Node '+(scale.index+1)+' multiplies the offset by 0. End resolves to Start. Set a positive range and draw the trace against a wall.');
      }
     }
    }
   }
   if(n.member==='ApplyDamage'){
    if(zero(n,'BaseDamage'))add(n,'Base Damage is zero','The unconnected Base Damage pin is set to 0. Try a positive value and watch Event AnyDamage on the target.');
    const target=source(n,'DamagedActor');
    const hit=target?.node.member==='BreakHitResult'&&target.name==='HitActor'?source(target.node,'Hit'):null;
    const exec=incoming[n.index];
    if(exec.length===1&&branch(exec[0].node)&&hit?.name==='OutHit'&&line(hit.node)){
     const test=source(exec[0].node,'Condition');
     if(test?.name==='ReturnValue'&&line(test.node)){
      if(test.node!==hit.node)add(n,'Two different traces','The branch checks trace '+(test.node.index+1)+' but the target comes from trace '+(hit.node.index+1)+'. If this is one shot, use the same trace for both.');
      else if(exec[0].name==='else')add(n,'Damage follows the miss path','Branch '+(exec[0].node.index+1)+' checks trace '+(hit.node.index+1)+'. Its False wire runs Apply Damage using that trace’s Hit Actor. For damage on hit, connect True instead.');
     }
    }
   }
   if(n.member==='LaunchCharacter'&&/^\(?\s*(X=)?0+(\.0+)?\s*,\s*(Y=)?0+(\.0+)?\s*,\s*(Z=)?0+(\.0+)?\s*\)?$/i.test(literal(n,'LaunchVelocity')))
    add(n,'Launch vector is zero','The launch adds no speed. Check the override flags. For an upward jump, try a positive Z value.');
   if(n.cls==='K2Node_VariableSet'&&n.member){
    const read=source(n,n.member)?.node;
    if(read?.cls==='K2Node_VariableGet'&&read.member===n.member)
     add(n,'Variable copied back','The value comes straight from Get '+n.member+'. Check both targets. If they are the same instance, the value will not change.');
   }
  }
  const targets=g.nodes.filter(n=>!n.root&&n.pins.some(p=>!p.out&&p.type==='exec'));
  // Breadth-first search backwards, with a visited set for loops and merged paths.
  function route(target){
   const next=new Map([[target,null]]);
   for(const node of next.keys()){
    if(node.root){
     const path=[];
     for(let at=node;next.get(at);){
      const {p,to}=next.get(at);
      const condition=branch(at)?source(at,'Condition'):null;
      path.push({node:at.index,via:side(p),condition:condition?[condition.node.index+1,condition.name]:null});
      at=to;
     }
     return path;
    }
    for(const p of incoming[node.index])if(!next.has(p.node))next.set(p.node,{p,to:node});
   }
   return null;
  }
  return {targets,observations,route};
 }
 function advice(n,reached){
  if(!reached)return 'Break on the entry and step along the displayed white wires. At the first skipped step, watch the preceding output or branch condition. If the entry never runs, check the event binding and debug instance.';
  if(n.member==='ApplyDamage')return 'Watch Damaged Actor and Base Damage. If the actor is correct and damage is non-zero, break on Event AnyDamage in that actor. If it fires, watch Health before and after the subtraction.';
  if(line(n))return 'Draw the trace for a duration and watch Return Value and Out Hit. If it passes through a wall, check whether the wall blocks the chosen channel.';
  if(n.member==='LaunchCharacter')return 'Watch the target character and Launch Velocity. Compare the Z speed before and after launch and check for another movement change on the next frame.';
  if(branch(n))return 'Watch Condition at the breakpoint. Follow True and False separately. Check the value supplying Condition before changing the wires.';
  if(n.cls==='K2Node_VariableSet')return 'Watch the value before and after this write. If it changes back, find the next write and check that both use the same instance.';
  return 'Watch the input values on this node. Step over it, then compare the actual output or changed state with what you expected on the same instance.';
 }
 return {inspect,advice};
})();
