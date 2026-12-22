// Regenerate the downloadable UE source from the same postfix expressions used in the graphs.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
global.window=global;
require('../data/blueprint-functions.js');
const cpp=v=>typeof v==='boolean'?'bool':'double';
const file=path.join(__dirname,'../HubGameplayFunctions.h');
function body(f){
 const stack=[];
 for(const token of f.rule.split(' ')){
  if(/^[a-e]$/.test(token)){stack.push(f.inputs[token.charCodeAt(0)-97].label);continue}
  if(Number.isFinite(+token)){stack.push(Number.isInteger(+token)?token+'.0':token);continue}
  const binary={and:'&&',or:'||'}[token]||token;
  if(['+','-','*','/','<=','>=','<','>','==','!=','&&','||'].includes(binary)){
   const [a,b]=stack.splice(-2);stack.push('('+a+' '+binary+' '+b+')');continue;
  }
  if(token==='not'){stack.push('(!'+stack.pop()+')');continue}
  if(token==='pick'){const [a,b,c]=stack.splice(-3);stack.push('('+c+' ? '+a+' : '+b+')');continue}
  const [op,count]=({max:['Max',2],min:['Min',2],abs:['Abs',1],square:['Square',1],sqrt:['Sqrt',1],clamp:['Clamp',3],lerp:['Lerp',3]})[token];
  stack.push('FMath::'+op+'('+stack.splice(-count).join(', ')+')');
 }
 assert.equal(stack.length,1);return stack[0];
}
const lines=['#pragma once','','#include "CoreMinimal.h"','#include "Kismet/BlueprintFunctionLibrary.h"','#include "HubGameplayFunctions.generated.h"','','// UE5 Learning Hub. Place in your project source module, then rebuild the Editor target.','UCLASS()','class UHubGameplayFunctions : public UBlueprintFunctionLibrary','{','    GENERATED_BODY()','','public:'];
for(const f of HUB_FUNCTIONS){
 const category='UE5 Hub|'+f.group;
 lines.push('    /** '+f.description+' */','    UFUNCTION(BlueprintPure, Category="'+category+'", meta=(DisplayName="'+f.title+'"))',
 '    static '+cpp(f.expected)+' '+f.name+'('+f.inputs.map(x=>cpp(x.value)+' '+x.label).join(', ')+')','    {','        return '+body(f)+';','    }','');
}
lines.push('};','');
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(file,'utf8'),lines.join('\n'));
else fs.writeFileSync(file,lines.join('\n'));
