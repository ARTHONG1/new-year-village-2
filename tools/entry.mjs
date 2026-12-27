// Deliberately drive input the moment the live first frame enables selection.
// An extra synthetic stress case, separate from the normal click/tap timings.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const out='.shots/optics/'+(process.argv[2]||'after'),url='http://127.0.0.1:5192/?solo'
mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const report={chrome:browser.version(),synthetic:true,issues:[],profiles:[]}
const {blocks,rounds}=JSON.parse(readFileSync('server/layout.json'))
try{
 for(const [name,width,height] of [['pc',1440,810],['compact',1366,768],['phone',390,844],['wide',844,390]]){
  const mobile=width<1000,p=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile})
  p.on('pageerror',e=>report.issues.push(e.message));p.on('console',m=>{if(['warning','error'].includes(m.type()))report.issues.push(m.text().slice(-500))});p.on('websocket',s=>report.issues.push(s.url()))
  await p.addInitScript(({obstacles,t})=>{
   Date.now=()=>t;window.samples=[]
   const keys=(type)=>{for(const code of ['KeyS','KeyE'])window.dispatchEvent(new KeyboardEvent(type,{code}))}
   const obs=new MutationObserver(()=>{
    if(!document.body?.classList.contains('ready'))return
    obs.disconnect()
    const h=window.__homi,initial={...h.p},invalid=()=>obstacles.filter(([x,z])=>h.nav.valid(x,z)).length
    const open=invalid();let last=performance.now()
    function record(){
     const now=performance.now(),{x,z,yaw}=h.p,renderer=h.renderer,info=renderer.info
     samples.push({frame:h.frames,ms:+(now-last).toFixed(1),programs:info.programs.length,calls:info.render.calls,drawn:info.render.triangles,shapes:info.memory.geometries,complete:h.complete,open:h.frames===1?open:undefined,valid:h.nav.valid(x,z),active:h.view.active,third:h.view.third,moved:Math.hypot(x-initial.x,z-initial.z),turned:yaw-initial.yaw})
     last=now
     if(h.frames===6)keys('keyup')
     if(h.frames<36)requestAnimationFrame(record)
     else window.finished={open:invalid(),error:renderer.getContext().getError()}
    }
    record();document.querySelector('[data-style="1"]').click();keys('keydown')
   });obs.observe(document,{subtree:true,attributes:true,attributeFilter:['class']})
  },{obstacles:[...blocks,...rounds],t:Date.parse('2027-01-01T07:44:58+09:00')})
  await p.goto(url);await p.waitForFunction(()=>window.finished)
  const {samples,finished}=await p.evaluate(()=>({samples,finished}));const first=samples[0],walk=samples.find(s=>s.moved>.001&&s.turned>.001),complete=samples.find(s=>s.complete)
  const result={name,width,height,obstacles:blocks.length+rounds.length,first,walk,complete,finished,samples};report.profiles.push(result)
  console.log(name,'frame / ms / programs / draws',samples.slice(0,14).map(s=>[s.frame,s.ms,s.programs,s.calls].join('/')).join(' '))
  assert(first.frame===1&&!first.complete&&first.open===0&&!finished.open&&!finished.error)
  assert(walk.active&&walk.third&&walk.frame<complete.frame&&samples.every(s=>s.valid&&s.drawn>10000))
  await p.close()
 }
 assert.deepEqual(report.issues,[]);report.passed=true
}finally{await browser.close();writeFileSync(out+'/entry.json',JSON.stringify(report,null,2))}
