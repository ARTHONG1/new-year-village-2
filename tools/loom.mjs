// npm run test:workshop [-- live] · real Chrome, two independent profiles, no socket mocks.
// Use synthetic text only. Don't serialize packets, invitation URLs, storage or letter contents.
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().at(-1)+'/node_modules/')('playwright-core')}}
const live=process.argv[2]==='live',base=live?'https://arthong1.github.io/new-year-village-2/':'http://127.0.0.1:5192/',pouch=live?'https://arthong1.github.io/new-year-pouch/':'http://127.0.0.1:5186/'
const socket=(live?'wss://new-year-village-2-square.banjjak-skdl3965.workers.dev':'ws://127.0.0.1:8787')+'/v3/coast'
const out=process.argv[3]||'.shots/loom/'+(live?'live':'local'),text='새해 복 많이 받아요! 연동검사 7381',to='구름7381',from='해빛7381'
mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const report={live,chrome:browser.version(),steps:[],sockets:0,sent:{},requests:{},issues:[],disclosures:0},r=report
function step(name){r.steps.push(name);console.log(name)}
const snap=(p,id)=>p.screenshot({path:`${out}/${id}.jpg`,type:'jpeg',quality:93})
const touch=new Set(),profiles=new Set()
const act=(p,s)=>touch.has(p)?p.locator(s).tap():p.locator(s).click()
const frames=(p,n=6)=>p.evaluate(async n=>{const h=__homi,t=h.frames+n;while(h.frames<t)await new Promise(requestAnimationFrame)},n)
const pose=p=>p.evaluate(()=>{const {view,walker,p,frames,renderer}=__homi;return {x:p.x,z:p.z,yaw:p.yaw,pitch:p.pitch,heading:view.heading,zoom:walker.zoom,third:view.third,style:view.home.style,frames,mem:{...renderer.info.memory}}})
function compare(a,b){for(const k of ['x','z','pitch','zoom'])assert(Math.abs(a[k]-b[k])<.01,k);for(const k of ['yaw','heading'])assert(Math.abs(Math.atan2(Math.sin(a[k]-b[k]),Math.cos(a[k]-b[k])))<.0175,k);for(const k of ['style','third'])assert.equal(a[k],b[k])}
async function profile(mobile=false){
 const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:810},hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?2:1})
 if(mobile)touch.add(p);profiles.add(p);p.setDefaultTimeout(12500)
 p.on('pageerror',e=>r.issues.push('exception: '+e.name));p.on('console',m=>{if(['error','warning'].includes(m.type()))r.issues.push(m.type()+': '+m.text().split(/[?#]/)[0].slice(0,100))})
 p.on('request',q=>{
  if(!/^https?:/.test(q.url()))return
  const u=new URL(q.url()),name=u.pathname.split('/').at(-1),k=u.href.startsWith(base)?'village':u.href.startsWith(pouch)?'pouch':'other'
  const label=name.startsWith('workshop-')?'workshop':k;r.requests[label]=(r.requests[label]||0)+1
  if(k==='other'||u.hash||u.search||q.method()!=='GET'||[q.url(),q.headers().referer||'',q.postData()||''].some(s=>s.includes('7381')||s.includes('#b')))r.disclosures++
 })
 p.on('websocket',s=>{r.sockets++;if(s.url()!==socket)r.issues.push('unexpected socket');s.on('framesent',e=>{
  try{const [op,...v]=JSON.parse(e.payload);if(op==='t'&&v.length===3&&Array.isArray(v[0])&&v[0].length>=2&&v[0].length<=192&&v[0].length%2===0&&v.flat().every(Number.isFinite)){r.sent.t=(r.sent.t||0)+1;return}if(!Object.hasOwn({hi:4,m:3,g:2,p:0,w:1},op)||v.length!==({hi:4,m:3,g:2,p:0,w:1})[op]||!v.every(Number.isFinite)||(op==='w'&&(!Number.isInteger(v[0])||v[0]<0||v[0]>1352))){r.disclosures++;return}r.sent[op]=(r.sent[op]||0)+1}catch{r.disclosures++}
 })})
 return p
}
async function join(p,i){await act(p,`[data-style="${i}"]`);await p.waitForFunction(()=>__homi.square.canShare&&__homi.view.home.root.visible);await frames(p);return p.evaluate(()=>__homi.square.own)}
async function watch(p,who,id){
 const state=await p.waitForFunction(([who,id])=>{
  const {scene,square,view}=__homi,o=square.others.get(who)
  if(!o||o.worn!==id||o.actor.worn!==id||!o.actor.root.visible||view.home.worn)return false
  const meshes=scene.children.filter(m=>m.isInstancedMesh&&m.name.startsWith('복주머니 · ')&&m.visible&&m.count>0)
  const count=meshes.reduce((sum,m)=>sum+m.count,0),others=[...square.others.values()].filter(v=>v.id!==who&&v.actor.worn).length
  if(id&&(!count||!meshes.some(m=>m.instanceColor&&m.geometry.attributes.floss)))return false
  if(!id&&count>others)return false
  return {count,batches:meshes.length,others}
 },[who,id]);return state.jsonValue()
}
const attached=p=>p.waitForFunction(()=>__homi.square.canShare&&__homi.square.shared>0&&__homi.square.shared===__homi.view.home.worn&&!__homi.square.pending)
const returned=p=>p.waitForFunction(()=>!document.querySelector('#studio').open&&!history.state?.editor&&__homi.renderer.domElement.parentNode===document.body)
async function read(p){await act(p,'#instantRead');await p.locator('#read.shown').waitFor();const content=await p.locator('#spoken').textContent();assert([text,from,to].every(s=>content.includes(s)))}
try{
 const a=await profile();if(!live)await a.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('disabled for fallback test')}}}))
 await a.goto(base);await a.locator('[data-style="0"]').waitFor();assert(!r.sockets&&!r.requests.workshop&&!r.requests.pouch)
 await join(a,1);await frames(a,18);const before=await pose(a);assert(before.third&&before.style===1)
 step('PC · lazy studio, same renderer, silk and letter')
 await act(a,'#shop');await a.locator('#loom #stage canvas').waitFor();await a.locator('#loom #dress.on').waitFor()
 assert(await a.evaluate(()=>document.querySelector('#loom').shadowRoot.querySelector('#stage canvas')===__homi.renderer.domElement))
 await a.locator('#loom #silk button').nth(2).click();await snap(a,'studio');await act(a,'#loom #next')
 for(const [id,value] of Object.entries({to,from,text}))await a.locator('#loom #'+id).fill(value)
 await act(a,'#loom #write button[type=submit]');await a.locator('#loom #done.on').waitFor()
 const link=await a.locator('#loom #link').inputValue();assert(link.startsWith(pouch+'#b')&&link.length>35)
 assert(a.url()===base&&await a.evaluate(()=>!JSON.stringify(history.state).match(/7381|#b/)))
 if(!live){await act(a,'#loom #copy');await a.locator('#loom #link:visible').waitFor();r.manualCopy=true}
 await act(a,'#loom #preview');await read(a);await act(a,'#loom #mine');await a.locator('#loom #done.on').waitFor()
 await act(a,'#loom #edit');assert(await a.locator('#loom #text').inputValue()===text);await a.goBack();await a.locator('#loom #done.on').waitFor()
 assert((await a.locator('#loom #wearNote').innerText()).includes('주변 사람'))
 const b=await profile(true);await b.goto(base);const bid=await join(b,0),who=await a.evaluate(()=>__homi.square.own);assert(who!==bid)
 assert(!r.sent.w);r.unequipped=await watch(b,who,0)
 const t0=performance.now();await act(a,'#loom #wearMade');await returned(a);await attached(a)
 const id=await a.evaluate(()=>__homi.view.home.worn);assert(id>0&&id<=1352);assert(r.sent.w&&!r.requests.pouch&&r.requests.workshop===1)
 r.public=await watch(b,who,id);r.showMs=Math.round(performance.now()-t0);await snap(b,'peer-visible');await frames(a,10)
 const after=await pose(a);compare(before,after);assert(after.frames>before.frames)
 r.restore={position:Math.hypot(after.x-before.x,after.z-before.z),yaw:after.yaw-before.yaw,zoom:after.zoom-before.zoom,sameRenderer:true}
 await act(a,'#minePouch');const sample=await a.locator('#sample').innerText();assert(sample.includes('비단'))
 assert.deepEqual(await a.locator('#actions button').allTextContents(),['복주머니 빼기','계속 걷기']);await snap(a,'attached');await act(a,'#dismiss')
 step('One tap to wear · peer actor + silk/floss batch, no extra privacy setting')
 await act(a,'#shop');await a.locator('#loom #dress.on').waitFor();await watch(b,who,0)
 assert(!await a.locator('#loom #resume').isVisible());await act(a,'#loom #draftShelf summary');await a.locator('#loom #resume').waitFor()
 if(!live){await a.waitForFunction(()=>!__homi.square.ready,null,{timeout:36000});await b.waitForFunction(n=>!__homi.square.others.has(n),who);r.idleRelease=true}
 await act(a,'#loom #leaveShop');await returned(a);await attached(a);await frames(a);compare(after,await pose(a));await watch(b,await a.evaluate(()=>__homi.square.own),id)
 step('Workshop release and re-entry keep intentional attachment')
 await a.reload();await a.waitForFunction(()=>window.__homi?.frames>12);await attached(a);assert.equal(await a.evaluate(()=>__homi.view.home.worn),id)
 const again=await a.evaluate(()=>__homi.square.own);await watch(b,again,id);await act(a,'#minePouch');const t=performance.now();await act(a,'#detach');await a.locator('#minePouch').waitFor({state:'hidden'})
 r.revoked=await watch(b,again,0);r.hideMs=Math.round(performance.now()-t);assert(!await a.evaluate(()=>__homi.view.home.worn));await snap(b,'peer-removed')
 // A previously saved, pre-upgrade private accessory must never be published.
 await a.evaluate(n=>{const key='nyv2:walk:1:'+history.state.walk;const s=JSON.parse(sessionStorage[key]);delete s.attached;s.wear=n;sessionStorage[key]=JSON.stringify(s);addEventListener('pagehide',()=>sessionStorage[key]=JSON.stringify(s))},id)
 const countWear=r.sent.w;await a.reload();await a.waitForFunction(()=>window.__homi?.square.canShare&&__homi.frames>10)
 assert(await a.evaluate(()=>!__homi.view.home.worn&&!__homi.square.shared));assert.equal(countWear,r.sent.w);r.legacySafe=true
 await b.close();await a.close()
 step('Open independent gift, cancel travel, re-read, then carry only swatch')
 const c=await profile(true),count=r.sockets,requests=r.requests.village
 await c.goto(link);await read(c);assert(r.sockets===count&&r.requests.village===requests);await act(c,'#homigot');assert((await c.locator('#sampleLabel').innerText())===sample)
 await act(c,'#cancelTrip');await act(c,'#again');await read(c);await act(c,'#homigot');await snap(c,'gift-swatch');await act(c,'#bring');await c.locator('#carry').waitFor()
 assert(c.url()===base&&await c.evaluate(()=>!document.referrer&&!location.hash));assert.equal(count,r.sockets);assert.equal(await c.locator('#sample').innerText(),sample);await snap(c,'arrival')
 await act(c,'#carry');await join(c,0);await attached(c);assert.equal(await c.evaluate(()=>__homi.view.home.worn),id);await snap(c,'mobile-wear')
 await c.setViewportSize({width:844,height:390});await frames(c);await act(c,'#minePouch');await act(c,'#dismiss');await act(c,'#shop');await c.locator('#loom #dress.on').waitFor();await snap(c,'landscape');await act(c,'#loom #next');await c.locator('#loom #text').fill(text)
 await act(c,'#loom #leaveShop');await returned(c);await attached(c);await act(c,'#shop');await c.locator('#loom #dress.on').waitFor()
 await act(c,'#loom #draftShelf summary');await act(c,'#loom #resume');await c.locator('#loom #dress.on').waitFor();await act(c,'#loom #next');assert.equal(await c.locator('#loom #text').inputValue(),text)
 await act(c,'#loom #leaveShop');await returned(c);await c.goBack();await c.waitForFunction(()=>location.hash.startsWith('#b'));assert(c.url()===link)
 await c.close();step('Mobile rotate / draft boundary OK')
 assert.equal(r.disclosures,0);assert.deepEqual(r.issues,[]);r.passed=true
}catch(e){for(const p of profiles)if(!p.isClosed())await snap(p,'failure-'+[...profiles].indexOf(p)).catch(()=>{});console.error(String(e.stack).replace(/#b[^\s]+/g,'[redacted]').slice(0,1000));process.exitCode=1}
finally{await browser.close();writeFileSync(out+'/results.json',JSON.stringify(r,null,2));console.log(JSON.stringify(r))}
