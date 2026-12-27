// Rendering comparison: one foreground browser and 199 local WS test clients.
// 2027-01-01 at 07:32 KST; same seated spectator and camera path in both builds.
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {join,close,local,when,fence,metrics,round,now} from './peers.mjs'
import {pose} from '../server/room.js'
const bin=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
const {chromium}=createRequire(bin+readdirSync(bin).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')
const out='.shots/surge/'+(process.argv[2]||'render')
assert(/^\.shots\/surge\/[a-zA-Z0-9_-]+$/.test(out));mkdirSync(out)
const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const r={machine:'local',clock:new Date(when).toISOString(),browser:browser.version(),clients:200,renderers:1,profiles:[],errors:[]}
const frames=(p,n)=>p.evaluate(async n=>{const f=__homi.frames;while(__homi.frames-f<n)await new Promise(requestAnimationFrame)},n)
async function run(name,w,h,lab){
 const mobile=w<1000,mode=lab?'v3':'v2',key=name+'-'+mode
 const p=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile}),clients=[]
 const result={name,mode,w,h,mobile,sockets:0,moves:0,corrections:0,batches:0,otherRequests:0};r.profiles.push(result)
 const snapshot=t=>p.screenshot({path:`${out}/${key}-${t}.jpg`,type:'jpeg',quality:88,scale:'css'})
 p.on('websocket',s=>{
  result.sockets++;if(s.url()!==`ws://127.0.0.1:8787/${mode}/coast`)r.errors.push(key+':socket')
  s.on('framesent',({payload})=>{if(['m','t'].includes(JSON.parse(payload)[0]))result.moves++})
  s.on('framereceived',({payload})=>{const tag=JSON.parse(payload)[0];if(tag==='c')result.corrections++;if(tag==='batch')result.batches++})
 })
 p.on('request',q=>{if(!q.url().startsWith(local))result.otherRequests++})
 p.on('console',m=>{if(['warning','error'].includes(m.type()))r.errors.push(key+':'+m.type())});p.on('pageerror',()=>r.errors.push(key+':pageerror'))
 try{
  await p.addInitScript(t=>{window.testTime=t;Date.now=()=>window.testTime;const mark=()=>{if(document.body?.classList.contains('ready'))window.firstControl=performance.now();else requestAnimationFrame(mark)};requestAnimationFrame(mark)},when)
  await p.goto(local+(lab?'':'.shots/surge/legacy/'));await p.waitForFunction(()=>window.firstControl>0)
  result.readyMs=round(await p.evaluate(()=>firstControl));assert(!result.sockets)
  const button=p.getByRole('button',{name:'여자',exact:true});if(mobile)await button.tap();else await button.click()
  await p.waitForFunction(()=>__homi.square.ready&&__homi.view.home.root.visible)
  result.spawn=await p.evaluate(()=>[__homi.p.x,__homi.p.z,__homi.p.yaw]);await frames(p,24)
  assert.equal(await p.evaluate(()=>__homi.square.others.size),0)
  await join(lab,199,clients,1);for(const s of clients)s.send('w',1+s.i%1352)
  await fence(clients);await fence(clients)
  // Joining a dense group can take >1s; wait for the coalesced count, not
  // a post-join global broadcast to every observer on every single join.
  if(lab){
   // All sockets have finished joining above. Confirm placement with
   // acknowledgements rather than waiting for an arbitrary global timer.
   assert(clients.every(s=>s.room===clients[0].room))
   assert.equal(await p.evaluate(()=>__homi.square.room),clients[0].room)
  }
  await p.waitForFunction(()=>{const m=__homi.square.others;return m.size>=8&&[...m.values()].every(a=>a.actor.worn)})
  await frames(p,20)
  const g=await p.evaluate(()=>{const h=__homi;return {visiblePeers:h.square.others.size,ui:document.getElementById('online').textContent,clock:document.querySelector('time').textContent,events:document.querySelector('header span').textContent,third:h.view.third,actual:h.view.home.root.visible}})
  assert(g.third&&g.actual&&g.clock.includes('07:32')&&g.events.includes('07:32'));assert(lab?g.visiblePeers<=16&&g.ui===`주변 ${g.visiblePeers}명`:g.visiblePeers===23)
  Object.assign(result,g);await snapshot('start')
  const values=await p.evaluate(async()=>{
   const h=__homi,ms=[],step=()=>new Promise(requestAnimationFrame),yaw=h.p.yaw,tc=Date.now()
   await step();const n=h.frames,t0=performance.now();let prev=t0,peakActors=0
   for(let i=1;i<=240;i++){
    window.testTime=tc+Math.floor(i*1000/60);h.p.yaw=yaw+1.1*Math.PI*2*i/240
    const f=h.frames;do{await step()}while(f===h.frames)
    const t=performance.now();ms.push(t-prev);prev=t
    const shown=[...h.square.others.values()].filter(v=>v.actor.root.visible).length;peakActors=Math.max(peakActors,shown)
   }
   return {ms,frames:h.frames-n,fps:(h.frames-n)*1000/(prev-t0),peakActors,quality:h.quality,mem:h.renderer.info.memory.geometries}
  })
  result.turn={frames:values.frames,fps:round(values.fps),timingMs:metrics(values.ms),over50:values.ms.filter(m=>m>50).length,actors:values.peakActors,quality:values.quality,geometries:values.mem}
  assert.equal(values.frames,240);assert(values.peakActors>0)
  await p.keyboard.down('s');await frames(p,23);await p.keyboard.up('s');await frames(p,30)
  const [x,z]=await p.evaluate(()=>[__homi.p.x,__homi.p.z]);result.walk=round(Math.hypot(x-result.spawn[0],z-result.spawn[1]))
  assert(result.walk>.35&&result.moves>0);assert(!result.corrections&&result.sockets===1&&!result.otherRequests)
  await snapshot('walk')
  if(lab){
   // Separate from the stationary comparison. Observe actual batched
   // position updates in Chrome, not merely at the socket test harness.
   const t0=now();for(const s of clients)if(pose(s.x-.16,s.z,0))s.send('m',s.x-.16,s.z,0)
   await fence(clients)
   await p.waitForFunction(()=>[...__homi.square.others.values()].some(o=>o.received>0),null,{timeout:6000})
   await frames(p,20)
   result.batchedPeers=await p.evaluate(()=>[...__homi.square.others.values()].filter(o=>o.received>0&&Math.hypot(o.x-o.to.x,o.z-o.to.z)<.01).length)
   result.settledProbeMs=round(now()-t0)
   assert(result.batches>0&&result.batchedPeers>0&&result.sockets===1&&await p.evaluate(()=>__homi.square.ready))
  }
  console.log(key,JSON.stringify(result.turn),result.walk,result.ui,'batches',result.batches)
 }finally{await p.close();await close(clients)}
}
try{
 for(const [i,[name,w,h]] of [['pc',1440,810],['compact',1366,768],['phone',390,844],['wide',844,390]].entries()){
  for(const lab of (i%2?[true,false]:[false,true]))await run(name,w,h,lab)
 }
 assert.deepEqual(r.errors,[]);r.passed=true
}finally{writeFileSync(out+'/summary.json',JSON.stringify(r,null,2));await browser.close()}
