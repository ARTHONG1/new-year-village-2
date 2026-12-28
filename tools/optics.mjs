// Local, same-path A/B. Only Date.now is overridden for the sun and waves.
// performance.now, WebGL, RAF and the app's own completed-frame counter stay native.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readdirSync,mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {gzipSync} from 'node:zlib'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function api(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().at(-1)+'/node_modules/')('playwright-core')}}
const [folder='after',site='.',mode='all',filter='']=process.argv.slice(2)
const url=new URL((site==='.'?'':site+'/')+'?solo','http://127.0.0.1:5192/').href
assert.equal(new URL(url).origin,'http://127.0.0.1:5192')
const out='.shots/optics/'+folder;mkdirSync(out,{recursive:true})
const browser=await api().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const entry=readFileSync(site+'/index.html','utf8').match(/src="\.\/(coast(?:-[a-f0-9]+)?\.js)/)[1]
// With splitting, count every static import, never the optional room modules.
const initial=new Set(['index.html',entry])
for(const name of initial)if(name.endsWith('.js')){
 const code=readFileSync(site+'/'+name,'utf8')
 for(const match of code.matchAll(/\b(?:from|import)\s*"\.\/(coast-[A-Z0-9]+\.js)"/g))initial.add(match[1])
}
const bytes=[...initial].map(file=>{const b=readFileSync(site+'/'+file);return {file,uncompressed:b.length,gzip9:gzipSync(b,{level:9}).length}})
const time=s=>+new Date('2027-01-01T'+s+'+09:00'),dawn=time('07:44:58'),day=time('12:25:30'),night=time('20:10:00')
const report={url,version:browser.version(),bytes,mode,profiles:[]}
function write(){writeFileSync(out+'/profiles.json',JSON.stringify(report,null,2))}
const wait=(p,n)=>p.evaluate(async n=>{const h=__homi,t=h.frames+n;while(h.frames<t)await new Promise(requestAnimationFrame)},n)
async function measure(p){
 const start=await p.evaluate(()=>({p:{...__homi.p},time:performance.now()}))
 await p.keyboard.down('KeyS');await p.waitForFunction(x=>Math.abs(__homi.p.x-x)>.002,start.p.x)
 const firstWalk=await p.evaluate(()=>performance.now());await p.keyboard.up('KeyS')
 await wait(p,30)
 const result=await p.evaluate(async()=>{
  const h=__homi,r=h.renderer,gl=r.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info'),stamp=()=>new Promise(requestAnimationFrame)
  const bytes=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].filter(e=>e.name.startsWith('http')).map(e=>[e.name,e.transferSize,e.encodedBodySize,e.decodedBodySize]);const init={ready:window.menuMs,picked:window.clickMs,third:window.enteredMs,complete:window.sceneryMs,startupFrames:window.startupFrames,gpu:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),bytes}
  h.walker.clear();Object.assign(h.p,{x:69,z:-17,yaw:.49,pitch:0});for(let i=0;i<14;i++)await stamp()
  const times=[],calls=[],tris=[],sizes=new Set(),poses=[];const first=h.frames,t0=performance.now();let t=t0,distance=0,prev={...h.p}
  for(let i=1;i<=300;i++){
   // Integrate a 2.8m/s circular walk on the real collision map, identical arc per rendered frame.
   window.testDate=window.baseDate+Math.floor(i*1000/60);h.p.yaw=.49+i*.0275;h.p.pitch=.105*Math.sin(i*.0314)
   h.nav.move(h.p,2.8/60*Math.cos(h.p.yaw),2.8/60*Math.sin(h.p.yaw));const n=h.frames
   do{await stamp()}while(h.frames===n)
   const now=performance.now();times.push(+(now-t).toFixed(2));t=now
   distance+=Math.hypot(h.p.x-prev.x,h.p.z-prev.z);prev={...h.p};if(i%30===0)poses.push([h.wallTime,h.p.x,h.p.z,h.p.yaw,h.p.pitch])
   sizes.add([r.domElement.width,r.domElement.height].join('x'));calls.push(r.info.render.calls);tris.push(r.info.render.triangles)
  }
  const sorted=[...times].sort((a,b)=>a-b),drawn=h.frames-first
  return {init,drawn,elapsed:t-t0,fps:+(1000*drawn/(t-t0)).toFixed(2),p95:sorted[284],max:sorted.at(-1),over33:times.filter(x=>x>33.4).length,over50:times.filter(x=>x>50).length,maxCalls:Math.max(...calls),maxTriangles:Math.max(...tris),sizes:[...sizes],distance,poses,times,webgl:gl.getError()}
 });result.init.firstWalk=firstWalk;result.init.firstInput=start.time
 assert.equal(result.drawn,300);assert.equal(result.webgl,0);assert(result.distance>13.8);assert(result.init.complete>0);return result
}
try{
 for(const [id,width,height] of [['pc',1440,810],['compact',1366,768],['phone',390,844],['wide',844,390]]){
  if(filter&&!filter.split(',').includes(id))continue
  const mobile=height>width||width<900,rec={id,width,height,mobile,errors:[],requests:[],views:{}};report.profiles.push(rec)
  const open=async()=>{
   const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile})
   p.on('console',m=>{if(['warning','error'].includes(m.type())){if(rec.errors.length<3)console.log(m.text().slice(-1800));rec.errors.push(m.text().slice(-2500))}});p.on('pageerror',e=>{if(rec.errors.length<3)console.log(e.message);rec.errors.push(e.message)})
   p.on('request',r=>rec.requests.push(r.url()));p.on('websocket',s=>rec.errors.push(s.url()))
   await p.addInitScript(base=>{
    window.baseDate=window.testDate=base;Date.now=()=>window.testDate
    window.startupFrames=[]
    let last
    function tick(){
     if(window.__homi?.frames){
      const now=performance.now();if(last)startupFrames.push(+(now-last).toFixed(2));last=now
      if(!window.sceneryMs&&(__homi.complete??true))window.sceneryMs=now
     }
     if(startupFrames.length<30)requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
    new MutationObserver(()=>{if(document.body?.classList.contains('ready')&&!window.menuMs)window.menuMs=performance.now()}).observe(document,{subtree:true,attributes:true,attributeFilter:['class']})
    addEventListener('click',e=>{if(e.target.closest('[data-style]')){window.clickMs=performance.now();const f=__homi.frames;function entered(){if(__homi.frames<=f||!__homi.view.active)requestAnimationFrame(entered);else window.enteredMs=performance.now()}requestAnimationFrame(entered)}},true)
   },dawn)
   await p.goto(url);return p
  }
  const choose=async p=>{const b=p.getByRole('button',{name:'남자'});if(mobile)await b.tap();else await b.click();await p.waitForFunction(()=>window.enteredMs>0)}
  if(mode!=='views'){
   const p=await open();await choose(p);rec.motion=await measure(p);const {times,poses,...short}=rec.motion;console.log(id,JSON.stringify(short))
   if(mobile){
    const session=await p.context().newCDPSession(p),touch=(type,pts)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([id,x,y])=>({id,x,y}))})
    const prev=await p.evaluate(()=>({...__homi.p})),x=width*.7,y=height*.4
    await touch('touchStart',[[1,66,height-85]]);await touch('touchStart',[[1,66,height-85],[2,x,y]]);await touch('touchMove',[[1,66,height-127],[2,x-68,y-10]]);await wait(p,15);await touch('touchEnd',[])
    const next=await p.evaluate(()=>({...__homi.p}));rec.touch={metres:Math.hypot(prev.x-next.x,prev.z-next.z),yaw:next.yaw-prev.yaw};assert(rec.touch.yaw>.1&&rec.touch.metres>.14)
    await p.setViewportSize({width:height,height:width});await wait(p,8);rec.flipped=await p.evaluate(()=>[innerWidth,innerHeight,__homi.camera.aspect,__homi.view.third]);assert(rec.flipped[3]&&Math.abs(rec.flipped[2]-height/width)<.01)
   }
   await p.close();write()
  }
  if(mode!=='perf'){
   const p=await open();await p.waitForFunction(()=>window.__homi?.frames>=30&&(__homi.complete??true))
   const lens=id==='phone'?36:21,walk=id==='phone'?64:54
   async function shot(name,ms,pose,fov){
    const data=await p.evaluate(async({ms,pose,fov})=>{
     window.testDate=ms;const h=__homi;h.walker.clear();if(pose){const [x,z,yaw,pitch]=pose;Object.assign(h.p,{x,z,yaw,pitch})}h.review(fov)
     for(let i=0;i<8;i++)await new Promise(requestAnimationFrame)
     return {valid:h.nav.valid(h.p.x,h.p.z),pose:{...h.p},eye:h.camera.position.toArray(),fov:h.camera.fov,ms:h.wallTime,sun:h.sun.toArray(),size:[h.renderer.domElement.width,h.renderer.domElement.height],draws:h.renderer.info.render.calls,triangles:h.renderer.info.render.triangles}
    },{ms,pose,fov});assert(data.valid,name);assert.equal(data.ms,ms);rec.views[name]=data
    await p.screenshot({path:`${out}/${id}-${name}.jpg`,quality:97,scale:'css'})
   }
   await shot('pick',dawn);await choose(p);await wait(p,20);await shot('enter',dawn)
   await p.getByRole('button',{name:'풍경 보기'}).click();await shot('sunrise',dawn)
   await shot('fingers',dawn,[78.8,-20.16,.499,.018],lens);await shot('surf',dawn,[80.6,-12,.38,-.42],walk)
   await shot('day',day,[78.8,-20.16,.499,.018],lens);await shot('reverse',day,[78.8,-20.16,Math.PI+.02,.02],walk)
   for(const [name,pose] of [['bronze',[-9,2,-.2,.19]],['paving',[-9,2,-.2,-.67]],['tower',[57,-33,-2.06,.27]],['window',[43,-54,-1.72,.18]],['deck',[114,-77,.07,-.052]],['wood',[145,-76,.55,-.58]],['reef',[169,-64,2.35,-.22]],['pines',[30,-28,-1.6,.23]]])await shot(name,day,pose,walk)
   await shot('dusk',time('17:05:00'),[78.8,-20.16,Math.PI-.5,.02],walk);await shot('night',night,[78.8,-20.16,.499,.018],walk);await shot('lanterns',night,[57,-33,-2.06,.27],walk)
   await p.close();console.log(id,Object.keys(rec.views).length,'scenes')
  }
  assert.deepEqual(rec.errors,[]);assert(rec.requests.every(u=>u===url||u.startsWith(new URL('./coast-',url).href)||u.startsWith(new URL('./coast.js?v=',url).href)));write()
 }
 report.passed=true
}finally{write();await browser.close()}
