#!/usr/bin/env node
// Disposable browser contexts only. No student accounts, remote writes or submissions.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');
const origin='https://hub.test/';
async function test(browser,width){
  const page=await browser.newPage({viewport:{width,height:820},reducedMotion:'reduce'});
  const errors=[];
  page.setDefaultTimeout(7000);
  page.on('pageerror',err=>errors.push(err.message));
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(url.origin+'/'!==origin)return route.abort();
    const file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));
    if(!file.startsWith(root+path.sep))return route.abort();
    return route.fulfill({path:file}).catch(()=>route.abort());
  });
  const get=s=>page.locator(s);
  const go=async id=>{
    const url=origin+'#/'+(id==='sprint'?'tutorial':'lesson')+'/'+id+'/practice';
    await page.goto(url);
    await get('#practice').waitFor();
    await page.waitForFunction(()=>document.activeElement.id==='practice');
  };
  const checkWidth=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url());
  const stage=async n=>assert.equal(await get('.pc-past').count(),n);
  const advance=()=>get('.pc-foot .pc-go').click();
  const challenge=async(id,prediction,repair,response)=>{
    await stage(0);
    await checkWidth();
    await get('.pc-options').getByText(prediction,{exact:true}).click();
    await get('.pc-good').waitFor();
    await advance();
    await stage(1);
    const rule=get('.pc-rule');
    await rule.selectOption({label:repair});
    await get('.pc-work .pc-go').click();
    await get('.pc-good').waitFor();
    assert.equal(await get('.pc-pass').count(),3,id);
    await checkWidth();
    await advance();
    await stage(2);
    await get('.pc-work input').fill(response);
    await get('.pc-work .pc-go').click();
    await stage(3);
    assert.match(await get('.pc-work').innerText(),/Now in Unreal/);
    assert.doesNotMatch(await get('.pc-work').innerText(),/undefined/);
    await checkWidth();
  };
  await page.goto(origin+'#/lesson/branches');
  await get('.pc-jump').click();
  await get('.pc-guidance').click();
  assert.equal(await get('.pc-cue').count(),0);
  await get('.pc-guidance').click();
  assert.equal(await get('.pc-cue').count(),1);
  await go('branches');
  await get('.pc-options').getByText('Dead',{exact:true}).click();
  await get('.pc-try').waitFor();
  await advance();
  await page.reload();
  await get('.pc-rule').waitFor();
  await stage(1);
  await get('.pc-rule').selectOption({label:'Health ≤ 0'});
  await get('.pc-pins').selectOption('swap');
  await get('.pc-work .pc-go').click();
  assert.equal(await get('.pc-fail').count(),3);
  for(let n=1;n<=3;n++){
    await get('.pc-hint').click();
    assert.equal(await get('.pc-hints p').count(),n);
  }
  await get('.pc-pins').selectOption('normal');
  await get('.pc-work .pc-go').click();
  await advance();
  await get('.pc-work input').fill('3');
  await get('.pc-work .pc-go').click();
  await get('.pc-try').waitFor();
  await get('.pc-work input').fill('2');
  await get('.pc-work input').press('Enter');
  await stage(3);
  await get('#check .quiz-option[data-q="0"][data-o="1"]').click();
  await page.goto(origin+'#/revision');
  await get('.pc-review').waitFor();
  assert.equal(await get('.pc-review a').count(),1);
  await get('[data-action="practice-retry"]').click();
  await get('.revision-answer-form input[value="0"]').check();
  await get('.revision-answer-form button[type="submit"]').click();
  await get('[data-action="revision-restart"]').waitFor();
  assert.equal(await get('[data-action="practice-retry"]').count(),0);
  await get('.pc-review a').click();
  await get('.pc-again').click();
  assert.equal(await get('.pc-cue').count(),0);
  await challenge('branches','Alive','Health ≤ 0','2');
  await page.goto(origin+'#/revision');
  await get('[data-action="revision-restart"]').click();
  await get('#revisionFocusedForm').waitFor({state:'attached'});
  assert.equal(await get('.pc-review').count(),0);
  const cases=[
   ['editor','0','Y = index × 200, starting at −1','300'],
   ['actors-components','25','Attach with relative X = 25','480'],
   ['blueprint-classes','Exit','Override middle instance','4'],
   ['events','B','A → B → C','1'],
   ['variables','20','Set Health to Health − 20','51'],
   ['functions','Ready','Print Message input','40'],
   ['framework','Normal','Store in GameInstance','Save Game'],
   ['references-casting','A','Validate and use TargetLamp','Door C'],
   ['interfaces-dispatchers','1','Broadcast OnPressed once','6'],
   ['collision','1','On Begin Overlap','20'],
   ['traces','Miss','Trace 1,500 cm','1,100'],
   ['timelines','90°','Yaw = Alpha × 90','150'],
   ['ui','50','Send Health ÷ MaxHealth','0.25'],
   ['savegame','0','Check slot, then load or initialise','120'],
   ['data','25','Read requested row and check success','90'],
   ['ai','Switch','On Success → Delay 2 s','20'],
   ['animation','Run','Speed > 5','81'],
   ['practice','1 add, 1 print','Keep Add, disconnect Print','20'],
   ['complexity','600','Read WalkSpeed','70'],
   ['sprint','1000','Completed restores stored default','320']
  ];
  for(const row of cases){
    await go(row[0]);
    if(row[0]==='sprint')assert.equal(await get('.pc-cue').count(),0);
    await challenge(...row);
  }
  assert.equal(await get('#topDone').textContent(),'0');
  assert.deepEqual(errors,[]);
  console.log('PASS',width,'21 challenges, hints, saved progress, pin swap, quiz and clean retry');
  await page.close();
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  try{for(const width of [1366,320])await test(browser,width)}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
