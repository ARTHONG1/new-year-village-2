// Local only: deliberate load failure, blocked storage, wishes, repeatable return to walking.
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().at(-1)+'/node_modules/')('playwright-core')}}
const out='.shots/loom/recovery',url='http://127.0.0.1:5192/?solo',r={issues:[],sockets:0,cycles:[],wishes:[]}
mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const open=async(opt={})=>{
 const p=await browser.newPage({viewport:{width:1366,height:768},...opt});p.setDefaultTimeout(10000)
 p.on('websocket',()=>r.sockets++);p.on('pageerror',e=>r.issues.push(e.name+': '+e.message.slice(0,80)))
 p.on('console',m=>{if(['warning','error'].includes(m.type())&&!/net::ERR_FAILED/.test(m.text()))r.issues.push(m.text().slice(0,100))})
 return p
}
const realFrames=(p,n=6)=>p.evaluate(async n=>{const h=__homi,t=h.frames+n;while(h.frames<t)await new Promise(requestAnimationFrame)},n)
const returned=async p=>{await p.waitForFunction(()=>!history.state?.editor&&!document.querySelector('#studio').open&&__homi.renderer.domElement.parentElement===document.body);await realFrames(p)}
const shot=(p,label)=>p.screenshot({path:`${out}/${label}.jpg`,type:'jpeg',quality:90})
const at=async(p,x,z,yaw=0)=>{assert(await p.evaluate(([x,z,yaw])=>{const {p,nav}=__homi;if(!nav.valid(x,z))return false;Object.assign(p,{x,z,yaw});return true},[x,z,yaw]));await realFrames(p,12)}
try{
 const p=await open();await p.route('**/workshop-*.js',t=>t.abort('failed'),{times:1})
 await p.goto(url+'#h1.wrong');await p.click('#ignore');assert.equal(p.url(),url);await p.click('[data-style="0"]');await realFrames(p,28)
 await at(p,23.95,42,Math.PI/2);await shot(p,'plaque');await p.click('#nearby');await p.locator('#retry').waitFor();await p.click('#retry');await p.locator('#loom #dress.on').waitFor();r.retry=true
 await p.click('#loom #next');await p.fill('#loom #text','초안 검증');await p.reload();await p.locator('#loom #write.on').waitFor();assert.equal(await p.inputValue('#loom #text'),'초안 검증')
 await p.click('#loom #leaveShop');await p.click('#continueWriting');await p.click('#loom #leaveShop');await p.click('#actions #keep');await returned(p);await realFrames(p,24)
 const cdp=await p.context().newCDPSession(p)
 async function memory(){
  await cdp.send('HeapProfiler.collectGarbage');const {usedSize}=await cdp.send('Runtime.getHeapUsage'),{jsEventListeners}=await cdp.send('Memory.getDOMCounters')
  return {...await p.evaluate(()=>{const h=__homi;return {...h.renderer.info.memory,programs:h.renderer.info.programs.length,x:h.p.x,z:h.p.z,lag:Date.now()-h.wallTime,gl:h.renderer.getContext().getError()}}),heap:usedSize,jsEventListeners}
 }
 for(let i=0;i<=10;i++){
  let start=performance.now();await p.click('#shop');await p.locator('#loom #resume').waitFor();const openMs=Math.round(performance.now()-start)
  await p.click('#loom #resume');assert.equal(await p.inputValue('#loom #text'),'초안 검증');await p.click('#loom #write button[type=submit]');await p.click('#loom #redo');await p.locator('#loom #dress.on').waitFor()
  await p.click('#loom #leaveShop');start=performance.now();await p.click('#actions #keep');await returned(p);const backMs=Math.round(performance.now()-start)
  const m=await memory();assert(m.gl===0&&Math.abs(m.x-23.95)<.01&&Math.abs(m.z-42)<.01);r.cycles.push({...m,openMs,backMs});console.log(i,m.textures,m.geometries,m.programs,m.jsEventListeners,m.heap,openMs,backMs)
 }
 const first=r.cycles[0],last=r.cycles.at(-1);r.heapChange=last.heap-first.heap
 await p.keyboard.down('s');await p.waitForFunction(()=>Math.abs(__homi.p.z-42)>.2);await p.keyboard.up('s');await realFrames(p,26)
 for(const k of [2,5,10]){
  if(k===10)await p.emulateMedia({reducedMotion:'reduce'})
  await at(p,...(k===5?[78.8,1.8]:[8,0]));await p.click('#wish');await p.click('#wish'+k);await p.click('#wishNow')
  if(k!==10){await realFrames(p,24);await shot(p,'wish-'+k);if(k===2)await p.click('#skipWish')}
  await p.locator('#wishGift').waitFor();assert(await p.evaluate(()=>Math.abs(Date.now()-__homi.wallTime)<300));r.wishes.push(k)
  if(k===10){await p.click('#wishGift');await p.locator('#loom #dress.on').waitFor();await p.click('#loom #next');assert.equal(await p.inputValue('#loom #text'),'');await p.click('#loom #leaveShop');await p.click('#actions #keep');await returned(p)}else await p.click('#walkOn')
 }
 await p.close();const q=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 await q.addInitScript(()=>Object.defineProperty(window,'sessionStorage',{get(){throw Error('disabled')}}));await q.goto(url+'#h1.221z');await q.tap('#skipWear');await q.tap('[data-style="1"]');await realFrames(q,10)
 await q.tap('#shop');await q.tap('#loom #next');await q.fill('#loom #text','기기에 저장할 수 없음');await q.locator('#loom #draftWarning:visible').waitFor();await q.tap('#loom #leaveShop');assert((await q.innerText('#giftNote')).includes('사라질'));await q.tap('#actions #keep');await returned(q);r.blockedStorage=true;await q.close()
 const f=await open();await f.goto(pathToFileURL('.shots/sunrise/호미곶_일출_검토.html').href);await f.click('[data-style="0"]');await f.click('#shop');await f.locator('#loom #dress.on').waitFor();await f.click('#loom #leaveShop');await f.click('#actions #keep');await returned(f);r.offline=true;await f.close()
 assert.equal(r.sockets,0);assert.deepEqual(r.issues,[]);assert.equal(last.textures,first.textures);assert.equal(last.geometries,first.geometries);assert(r.heapChange<8*1024**2);r.passed=true
}finally{await browser.close();writeFileSync(out+'/report.json',JSON.stringify(r,null,2));console.log('heap delta',r.heapChange,'wishes',r.wishes,'issues',r.issues)}
