// Exercise the mounted UI, not just the calendar API; all inputs are fictitious.
import {session,launch,later,pose,canary} from './four-browser.mjs'
import assert from 'node:assert/strict'
const b=await launch(),size=process.argv[2]||'phone',out='.shots/four/boundary'
try{
 const {p,check,room,click,shot,exit,save}=await session(b,size,out),initial=await p.evaluate(pose),rec={}
 const wait=s=>p.locator(s).first().waitFor(),status=async n=>assert.match(await p.innerText('#rStatus'),new RegExp(n+' / 4'))
 const birth=async(date,time,kind='solar')=>{
  await p.selectOption('#rCalendar',kind);await p.fill('#rDate',date);await p.setChecked('#rUnknown',!time);if(time)await p.fill('#rTime',time);await p.selectOption('#rCity','0');await click('#rRead')
 }
 try{
  await click('#atlas');await p.check('#rMotion');await room('saju')
  if(size==='phone'){
   await p.focus('#rDate');await p.setViewportSize({width:390,height:437});await later(p,5);await p.locator('#rDate').scrollIntoViewIfNeeded();const f=await p.locator('#rDate').boundingBox();assert(f.y>=0&&f.y+f.height<=437);await p.setViewportSize({width:390,height:844});rec.resizeWithFocus=true
  }
  for(const [date,err] of [['19880508',/없던 시각/],['19881009',/두 번/],['20230229',/날짜|범위|없는|달력/]]){await birth(date,'02:30');await wait('#rFault');assert.match(await p.innerText('#rFault'),err)}
  rec.rejected=3
  for(const [time,match] of [['17:22','癸卯乙丑戊戌辛酉'],['17:27','····戊戌辛酉'],['17:32','甲辰丙寅戊戌辛酉'],['','····戊戌··']]){
   await birth('20240204',time);await wait('[data-saju-result]');await status(1);assert.equal((await p.locator('.saju-col strong').allTextContents()).join(''),match)
   await click('[data-saju-reset]');await status(0)
  }
  rec.pillars=4;await birth('20230201','13:00','leap');await wait('[data-saju-result]');assert.match(await p.textContent('[data-saju-note]'),/2023-03-22/);rec.leap=true
  await click('#rMap');await room('astro');await p.selectOption('#rCity','manual');await p.fill('#rLat','37.5665');await p.fill('#rLon','126.978');await p.fill('#rZone','Invalid/Zone');await click('#rRead');await wait('#rFault');await p.fill('#rZone','Asia/Seoul');await p.check('#rUnknown');await click('#rRead');await wait('[data-astro-title]');await status(2)
  assert.equal(await p.locator('[data-astro-body]').count(),10);await click('[data-astro-retake]');await status(1);rec.ascendantOmitted=true
  await p.keyboard.press('Escape');await wait('.rChoices');await room('tarot');rec.spreads=[]
  for(let i=0;i<6;i++){
   await click(`[data-tarot-topic="${i}"]`);await p.fill('[data-tarot-question]',canary)
   const n=i===5?1:3
   for(let j=0;j<n;j++){
    await click('[data-tarot-pick]');await later(p,3)
    if(i===1&&j===0){await p.goBack();await wait('.rChoices');await room('tarot');rec.resume=true}
   }
   await wait('[data-tarot-result]');await status(2);assert.equal(new Set(await p.locator('[data-tarot-card] h3').allInnerTexts()).size,n);rec.spreads.push(n)
   await click('[data-tarot-reset]');await status(1)
  }
  await click('#rMap');await room('yi');for(let i=1;i<=6;i++){await click('[data-yi-throw]');await wait(`[data-yi-line="${i}"][data-faces]`)}await status(2);await click('[data-yi-reset]');await status(1);rec.resets=4
  await exit();assert.deepEqual(await p.evaluate(pose),initial);await check();rec.passed=true;console.log(rec)
 }catch(e){await shot('failed');throw e}finally{save(rec)}
}finally{await b.close()}
