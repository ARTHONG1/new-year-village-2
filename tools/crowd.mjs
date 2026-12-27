// One rendering client. Check automatic overflow to an isolated layer,
// independently of the number of neighbours visible on this screen.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import {capacity as legacySeats,channel} from '../src/together.js'
import {seats,neighbours,tidePath} from '../src/tide.js'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const repeat=process.argv[2]==='match',dawn=repeat||process.argv[2]==='sunrise'
const base='http://127.0.0.1:5192/',url=repeat&&process.argv[3]==='before'?base+'.shots/optics/baseline/':base
const modern=url===base,dressed=modern&&process.argv[4]==='wear'
const capacity=modern?seats:legacySeats,visible=modern?neighbours:capacity-1
const endpoint='ws://127.0.0.1:8787',ws=endpoint+(modern?tidePath:channel),out=repeat?'.shots/optics/'+process.argv[3]+'/crowd-fixed':'.shots/winter/'+(dawn?'crowd-sunrise':'crowd')
mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const report={chrome:browser.version(),url,ws,renderers:1,clock:dawn?'2027-01-01T07:45:00+09:00':'current',profiles:[]}
const frames=(page,n)=>page.evaluate(async n=>{while(n-->0)await new Promise(requestAnimationFrame)},n)
const pose=page=>page.evaluate(()=>{
 const {camera,sun,view,square}=__homi
 const actors=[...square.others.values()]
 return {lens:camera.fov,eye:camera.position.toArray(),angles:camera.quaternion.toArray(),sun:sun.toArray(),
  third:view.third,home:view.home.root.visible,actors:actors.filter(o=>o.actor.root.visible).length,labels:document.querySelectorAll('#labels div:not([hidden])').length}
})
async function labels(page){
 const boxes=await page.locator('#labels div:visible').evaluateAll(els=>els.map(e=>{const {left,top,right,bottom}=e.getBoundingClientRect();return {left,top,right,bottom}}))
 for(const [i,a] of boxes.entries()){
  assert(a.left>=0&&a.top>=0&&a.right<=page.viewportSize().width&&a.bottom<=page.viewportSize().height)
  for(const b of boxes.slice(i+1))assert(a.left>=b.right||a.right<=b.left||a.top>=b.bottom||a.bottom<=b.top,JSON.stringify({a,b}))
 }
 assert(boxes.length>=2);return boxes.length
}
try{
 for(const [name,width,height] of [['pc',1440,810],...(repeat?[['compact',1366,768]]:[]),['phone',390,844],['wide',844,390]]){
  const mobile=width<1000,page=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile})
  const result={name,width,height,mobileEmulated:mobile,issues:[],requests:[],sockets:0};report.profiles.push(result)
  page.on('console',m=>{if(['warning','error'].includes(m.type()))result.issues.push(m.text().slice(0,1000))})
  page.on('pageerror',e=>result.issues.push(e.message));page.on('request',r=>result.requests.push(r.url()))
  page.on('websocket',s=>{if(s.url()!==ws)result.issues.push('unexpected socket');result.sockets++})
  const snap=id=>page.screenshot({path:`${out}/${name}-${id}.jpg`,quality:95,scale:'css'})
  if(repeat)await page.addInitScript(t=>{window.abTime=t;Date.now=()=>window.abTime},Date.parse(report.clock))
  else if(dawn)await page.clock.setFixedTime(new Date(report.clock))
  await page.goto(url);assert.equal(page.url(),url)
  await page.getByRole('button',{name:'여자',exact:true}).click()
  await page.waitForFunction(()=>__homi.square.ready&&__homi.view.home.root.visible,null,{timeout:8000})
  assert.equal(await page.evaluate(()=>__homi.square.others.size),0,'use a fresh local square')
  await page.keyboard.press('v');await frames(page,6);result.alone=await pose(page);await snap('alone')
  assert.equal(result.alone.lens,height>width?36:21)
  await page.keyboard.press('v');await frames(page,4)
  result.welcome=await page.evaluate(async({ws,capacity,dressed,modern})=>{
   const {square,p,view}=__homi,guests=window.testGuests=[]
   const enter=i=>new Promise((resolve,reject)=>{
    const client=new WebSocket(ws);guests.push(client)
    client.onopen=()=>client.send(JSON.stringify(['hi',i%2,p.x,p.z,view.heading,...(modern?[]:[''])]))
    client.onerror=()=>reject(Error('local WebSocket failed'));client.onclose=()=>reject(Error('closed before welcome'))
    client.onmessage=e=>{const [kind,who,peers,room]=JSON.parse(e.data);if(kind==='s'){if(dressed)client.send(JSON.stringify(['w',i===1?1352:1+(i*79)%1352]));resolve({id:who[0],room,seen:peers.length})}}
   })
   const rows=[]
   for(let i=0;i<capacity-1;i+=(modern?12:1)){
    rows.push(...await Promise.all(Array.from({length:Math.min(modern?12:1,capacity-1-i)},(_,j)=>enter(i+j))))
   }
   rows.push(await enter(capacity-1))
   const next=rows.pop()
   return {room:square.room,distinct:new Set([square.own,...rows.map(r=>r.id)]).size,
    matched:rows.every((r,i)=>r.room===square.room&&r.seen===(modern?0:i+1)&&/^\d{5}$/.test(r.id)),nextRoom:next.room,nextSeen:next.seen}
  },{ws,capacity,dressed,modern})
  if(dressed){
   await page.evaluate(()=>{__homi.view.home.wear(1);__homi.square.publish(1)})
   await page.waitForFunction(n=>__homi.square.shared===1&&[...__homi.square.others.values()].filter(o=>o.actor.worn).length===n,visible,{timeout:7000})
   result.wearingOnScreen=visible+1
  }
  const welcome=result.welcome
  assert(welcome.matched&&welcome.distinct===capacity&&welcome.room!==welcome.nextRoom&&welcome.nextSeen===0)
  await page.waitForFunction(n=>__homi.square.others.size===n,visible,{timeout:4000});await frames(page,18)
  result.group=await page.evaluate(()=>{
   const {square,p,camera,view,nav}=__homi,people=[p,...square.others.values()],eye=camera.position
   const arm=Math.hypot(p.x-eye.x,p.z-eye.z),c=Math.cos(p.yaw),s=Math.sin(p.yaw)
   let min=Infinity,hidden=0,occluded=0
   for(const [i,a] of people.entries()){
    for(const b of people.slice(i+1))min=Math.min(min,Math.hypot(a.x-b.x,a.z-b.z))
    if(i){const dx=a.x-p.x,dz=a.z-p.z,along=dx*c+dz*s
     if(along<0&&along> -arm&&Math.abs(dz*c-dx*s)<.5){if(a.actor.root.visible)occluded++;else hidden++}}
   }
   return {count:people.length,home:view.home.root.visible,minSpacing:+min.toFixed(3),valid:people.every(o=>nav.valid(o.x,o.z)),hidden,occluded,online:document.querySelector('#online').textContent}
  })
  const g=result.group;assert(g.count===visible+1&&g.home&&g.minSpacing>=.96&&g.valid&&g.hidden>=1&&!g.occluded&&(modern?g.online===`주변 ${visible}명`:g.online.includes(capacity+'명')),JSON.stringify(g))
  result.names=await labels(page);await snap('group')
  await page.evaluate(()=>{for(const s of testGuests.slice(0,5))s.send(JSON.stringify(['g',1,0]))})
  await page.locator('#reply').waitFor({state:'visible',timeout:4000});await frames(page,18)
  result.greetingLabels=await labels(page);await snap('greetings')
  await page.keyboard.press('v');await frames(page,5);result.scenery=await pose(page)
  // A live sun moves between the two samples; for the fixed sunrise it must match too.
  assert.deepEqual(result.scenery,{...result.alone,sun:dawn?result.alone.sun:result.scenery.sun})
  assert(!result.scenery.home&&!result.scenery.actors&&!result.scenery.labels)
  await snap('scenery');await page.keyboard.press('v');await frames(page,10)
  // Fixed solar clock only. Identical 396 degree camera path per 240 completed frames.
  if(repeat){
   result.turn=await page.evaluate(async()=>{
    const h=__homi,ms=[],step=()=>new Promise(requestAnimationFrame),yaw=h.p.yaw,time0=Date.now()
    const start=h.frames,t0=performance.now();let prev=t0,calls=0,triangles=0,batches=0,ornaments=0
    for(let i=1;i<=240;i++){
     window.abTime=time0+Math.floor(i*1000/60);h.p.yaw=yaw+1.1*Math.PI*2*i/240
     const n=h.frames;do{await step()}while(h.frames===n)
     const t=performance.now(),r=h.renderer.info.render;ms.push(t-prev);prev=t
     calls=Math.max(calls,r.calls);triangles=Math.max(triangles,r.triangles)
     const pouches=h.scene.children.filter(m=>m.isInstancedMesh&&m.visible&&m.name.startsWith('복주머니 · '))
     batches=Math.max(batches,pouches.length);ornaments=Math.max(ornaments,pouches.reduce((n,m)=>n+m.count,0))
    }
    const frames=h.frames-start,sorted=[...ms].sort((a,b)=>a-b)
    return {frames,batches,ornaments,deg:Math.round((h.p.yaw-yaw)*180/Math.PI),fps:+(frames*1000/(prev-t0)).toFixed(2),p95:+sorted[227].toFixed(2),max:+sorted.at(-1).toFixed(2),over50:ms.filter(x=>x>50).length,calls,triangles,people:h.square.others.size+1,quality:h.quality,intervals:ms.map(x=>+x.toFixed(2))}
   });assert(result.turn.frames===240&&result.turn.deg===396&&result.turn.people===visible+1)
   assert(dressed?result.turn.ornaments>1&&result.turn.batches<=3:result.turn.ornaments===0)
  }
  // The clock shim also affects RAF: report timings only from native Chrome.
  if(!dawn){
   await page.keyboard.down('e')
   result.turn=await page.evaluate(async()=>{
   const h=__homi,step=()=>new Promise(requestAnimationFrame),start=h.p.yaw,ms=[]
   let prev=await step(),calls=0,triangles=0
   for(let i=0;i<240;i++){
    const t=await step(),r=h.renderer.info.render;ms.push(t-prev);prev=t
    calls=Math.max(calls,r.calls);triangles=Math.max(triangles,r.triangles)
   }
   const sum=ms.reduce((a,b)=>a+b,0);ms.sort((a,b)=>a-b)
   return {frames:ms.length,deg:Math.round((h.p.yaw-start)*180/Math.PI),fps:+(ms.length*1000/sum).toFixed(2),p95:+ms[Math.ceil(.95*ms.length)-1].toFixed(2),max:+ms.at(-1).toFixed(2),over50:ms.filter(x=>x>50).length,calls,triangles,people:h.square.others.size+1}
  })
   await page.keyboard.up('e');assert(result.turn.deg>=360&&result.turn.people===visible+1)
  }
  await page.evaluate(()=>testGuests.forEach(s=>s.close()));await page.waitForFunction(()=>__homi.square.others.size===0,null,{timeout:5000})
  assert.equal(result.sockets,capacity+1);assert.deepEqual(result.issues,[]);assert(result.requests.every(r=>r===url||r.startsWith(url+'coast-')||r.startsWith(url+'coast.js?v=')))
  console.log(name,result.welcome,result.group,'labels',result.names,result.greetingLabels,repeat?{...result.turn,intervals:undefined}:result.turn);await page.close()
 }
 report.passed=true
}finally{await browser.close();writeFileSync(out+'/crowd.json',JSON.stringify(report,null,2))}
