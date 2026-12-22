// Lazy, local inference. Only the fixed runtime and model URLs are fetched.
// wllama runs llama.cpp in a dedicated worker. No prompt is sent to a server.
const BlueprintInference=(()=>{
 const cdn='https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/';
 const url='https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF/resolve/f86cb2c1fa58255f8052cc32aeede1b7482d4361/qwen2.5-coder-1.5b-instruct-q4_k_m.gguf';
 const bytes=1117320768;
 let engine;
 async function release(){
  const old=engine;engine=null;
  try{await old?.exit()}catch{}
 }
 async function load(signal,progress){
  if(engine)return;
  const res=await fetch(cdn+'index.js',{signal,credentials:'omit',integrity:'sha384-Gt9OdIzKT3fWa8iVFJXzPBLdUtdTPMf3qbHhxrJAG9xZPBfp5kLfRktln9MXCMwQ'});
  if(!res.ok)throw Error('runtime');
  const moduleURL=URL.createObjectURL(new Blob([await res.arrayBuffer()],{type:'text/javascript'}));
  let runtime;
  try{
   const {Wllama}=await import(moduleURL);
   runtime=new Wllama({default:cdn+'wasm/wllama.wasm'},{suppressNativeLog:true});
   runtime.setCompat('default');
  }finally{URL.revokeObjectURL(moduleURL)}
  const estimate=await navigator.storage?.estimate?.().catch(()=>null);
  const room=estimate&&estimate.quota-estimate.usage>bytes*1.3;
  const params={n_ctx:3072,n_threads:1,n_batch:128};
  try{
   progress('Loading model…');
   if(room){
    await runtime.loadModelFromUrl(url,{...params,signal,progressCallback:({loaded})=>progress('Loading model · '+Math.min(100,Math.floor(100*loaded/bytes))+'%')});
   }else{
    progress('Loading 1.1 GB for this session. Keep this page open…');
    const response=await fetch(url,{signal,credentials:'omit'});
    if(!response.ok)throw Error('model');
    const blob=await response.blob();
    if(blob.size!==bytes)throw Error('incomplete');
    signal.throwIfAborted();
    await runtime.loadModel([blob],params);
   }
   signal.throwIfAborted();engine=runtime;
  }catch(e){try{await runtime.exit()}catch{}throw e}
 }
 async function generate(messages,signal,progress,write){
  await load(signal,progress);
  signal.throwIfAborted();
  progress('Designing the logic locally. This can take several minutes…');
  const stream=await engine.createChatCompletion({messages,stream:true,max_tokens:580,temperature:0.15,abortSignal:signal});
  let answer='',cut=false;
  for await(const part of stream){
   signal.throwIfAborted();
   if(part.choices?.[0]?.finish_reason==='length')cut=true;
   const text=part.choices?.[0]?.delta?.content;
   if(text){answer+=text;write(answer)}
  }
  return cut&&answer?answer+'\n\nDraft cut short. Ask for a shorter version before building.':answer;
 }
 return {generate,release,ready:()=>!!engine};
})();
