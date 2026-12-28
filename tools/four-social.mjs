// Two independent Chrome instances. No connection to a public room, no real user data or outgoing shares.
import {launch,session,later,pose,canary} from './four-browser.mjs'
import assert from 'node:assert/strict'
import {wearRenew} from '../src/together.js'
const prolonged=process.argv[2]==='prolonged',out='.shots/four/'+(prolonged?'prolonged':'social'),pair=await Promise.all([launch(),launch()])
const rec={};let a,b
try{
 a=await session(pair[0],'pc',out,{solo:false});b=await session(pair[1],'phone',out,{solo:false,style:1})
 const p=a.p,q=b.p
 const joined=async r=>{await r.waitForFunction(()=>__homi.square.canShare);return r.evaluate(()=>__homi.square.own)}
 let A=await joined(p),B=await joined(q);assert.notEqual(A,B)
 const attached=()=>p.waitForFunction(()=>__homi.square.shared>0&&__homi.square.shared===__homi.view.home.worn&&!__homi.square.pending)
 const peer=async([x,z,,,,,wear])=>{await q.waitForFunction(([id,x,z,w])=>{const o=__homi.square.others.get(id);return o&&Math.hypot(o.x-x,o.z-z)<.075&&o.actor.worn===w&&o.worn===w&&o.actor.root.visible},[A,x,z,wear])}
 const returned=()=>p.waitForFunction(()=>!document.querySelector('#studio').open&&!history.state?.editor&&__homi.renderer.domElement.parentNode===document.body)
 const dress=()=>p.locator('#loom #dress.on').waitFor()
 await p.waitForFunction(id=>__homi.square.others.get(id)?.style===1,B);await peer(await p.evaluate(pose))
 const from=await p.evaluate(pose);await p.keyboard.down('w');await later(p,28);await p.keyboard.up('w');await later(p,36)
 const stop=await p.evaluate(pose);assert(Math.hypot(stop[0]-from[0],stop[1]-from[1])>.25);await peer(stop);rec.walk=true
 await p.keyboard.press('g');await q.getByRole('button',{name:A+'님께 답인사'}).tap();await p.waitForFunction(id=>__homi.square.others.get(id).actor.action===2,B);rec.wave=true
 await a.click('#atlas');await a.click('.rChoices [data-place=gift]');await dress();await p.locator('#loom #silk button').nth(2).click();await a.click('#loom #next')
 const message='한 걸음씩 새해 산책을 해요'
 for(const [k,v] of Object.entries({to:'아침',from:'산책',text:message}))await p.locator('#loom #'+k).fill(v)
 await a.click('#loom #write button[type=submit]');await p.locator('#loom #done.on').waitFor();const slot=await p.evaluate(()=>history.state.editor.slot);assert(slot)
 assert((await p.locator('#loom #link').inputValue()).startsWith('http://127.0.0.1:5186/#b'))
 await a.click('#loom #wearMade');await returned();await attached();await later(p,26);const origin=await p.evaluate(pose);assert(origin[6]>0);await peer(origin);rec.worn=true
 await a.click('#atlas');await a.click('#rMotion');await a.room('yi');await p.fill('[data-yi-question]',canary);await a.click('[data-yi-throw]');await p.waitForSelector('[data-yi-line="1"][data-faces]')
 const start=await p.evaluate(()=>performance.now()),count=a.net.sent.w
 await b.click('#wave');await p.waitForFunction(id=>__homi.square.others.get(id)?.actor.action===0,B);rec.waveInRoom=true
 await q.waitForFunction(([id,w])=>__homi.square.others.get(id)?.worn===w,[A,origin[6]])
 await p.waitForFunction(([t,renew])=>performance.now()-t>renew+1200,[start,wearRenew],{timeout:wearRenew+7500})
 await peer(origin);assert(a.net.sent.w>count);rec.renewed=true
 assert.deepEqual(await p.evaluate(pose),origin)
 const old=A
 const dropped=performance.now()
 await p.context().setOffline(true);await p.waitForFunction(()=>!__homi.square.ready);rec.offline=true
 if(prolonged){
  // A lost close frame may require the 42s stale check on a subsequent heartbeat.
  await q.waitForFunction(id=>!__homi.square.others.has(id),old,{timeout:75000})
  assert.equal(await p.evaluate(()=>navigator.onLine),false)
  rec.removedWhileOfflineMs=Math.round(performance.now()-dropped)
 }
 // Let Chrome resume network traffic, including any pending close frame, before checking the observer.
 await p.context().setOffline(false);A=await joined(p);await attached();await peer(origin)
 if(old!==A)await q.waitForFunction(id=>!__homi.square.others.has(id),old)
 await q.waitForFunction(()=>__homi.square.others.size===1);rec.singlePeer=true
 assert.equal(await p.locator('[data-yi-line][data-faces]').count(),1);assert.equal(await p.inputValue('[data-yi-question]'),canary)
 await a.exit();assert.deepEqual(await p.evaluate(pose),origin);rec.rejoinedInRoom=true
 await a.room('saju');await p.fill('#rDate','19960817');await p.fill('#rTime','14:36');await p.selectOption('#rCity','0');await a.click('#rRead');await p.waitForSelector('[data-saju-result]');await peer(origin)
 await a.click('[data-saju-gift]');await dress();assert.equal(await p.locator('#loom #simple-0').inputValue(),'3');assert.notEqual(await p.evaluate(()=>history.state.editor.slot),slot);rec.silk=true
 await a.click('#loom #draftShelf summary');await p.locator('#loom #drafts').selectOption(slot);await a.click('#loom #resume');await a.click('#loom #next');assert.equal(await p.locator('#loom #text').inputValue(),message);rec.intact=true
 await a.click('#loom #leaveShop');await returned();await attached();await peer(origin);assert.deepEqual(await p.evaluate(pose),origin);rec.restored=true
 await Promise.all([a.check(),b.check()]);rec.passed=true
}finally{
 console.log(JSON.stringify({rec,sender:a?.net,peer:b?.net}));a?.save(rec);b?.save(rec);await Promise.all(pair.map(v=>v.close()))
}
