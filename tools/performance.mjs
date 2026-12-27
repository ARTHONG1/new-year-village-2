// Real browser timing samples. A touch profile is not a physical phone.
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const url=process.argv[2]||'http://127.0.0.1:5192/',out='.shots/sunrise/'+(process.argv[3]||'benchmark')
mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const reports=[]
try{for(const [name,width,height] of [['pc',1440,810],['phone',390,844],['wide',844,390]]){
 const mobile=name!=='pc',errors=[],requests=[]
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile})
 page.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text().slice(0,1000))});page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()))
 await page.goto(url);await page.waitForFunction(()=>window.__homi?.frames>25)
 if(await page.locator('#pick').count()){
  await page.getByRole('button',{name:'남자'}).click()
  await page.waitForFunction(()=>__homi.view.active&&__homi.view.third===true&&Math.abs(__homi.camera.fov-(innerWidth<innerHeight?64:54))<.01)
 }
 const init=await page.evaluate(()=>{const h=__homi,g=h.renderer.getContext(),ext=g.getExtension('WEBGL_debug_renderer_info');return {renderer:ext&&g.getParameter(ext.UNMASKED_RENDERER_WEBGL),fov:h.camera.fov,quality:h.quality,readyMs:Math.round(performance.now()),p:{...h.p},webgl:g.getParameter(g.VERSION),credit:document.querySelector('a').innerText}})
 const bench=async(n,walking=false)=>page.evaluate(async ({n,walking})=>{
  const h=__homi,r=h.renderer,frames=[],stats=[],stamp=()=>new Promise(requestAnimationFrame)
  if(walking){h.walker.clear();Object.assign(h.p,{x:69,z:-17,yaw:.49,pitch:0});await stamp();await stamp()}
  await stamp();let previous=performance.now(),start=previous,last={...h.p},dist=0,hold=0,worst=0
  const drive=(code,type)=>window.dispatchEvent(new KeyboardEvent(type,{code}))
  if(walking){drive('KeyW','keydown');drive('KeyE','keydown')}
  for(let j=0;j<n;j++){
   await stamp();const now=performance.now(),ms=now-previous;previous=now;frames.push(+ms.toFixed(2));dist+=Math.hypot(h.p.x-last.x,h.p.z-last.z);last={...h.p}
   if(ms>33.4){hold++;worst=Math.max(hold,worst)}else hold=0
   stats.push({ms:+(now-start).toFixed(2),yaw:+h.p.yaw.toFixed(3),scale:h.quality,size:r.domElement.width+'x'+r.domElement.height,calls:r.info.render.calls,tris:r.info.render.triangles})
  }
  if(walking){drive('KeyW','keyup');drive('KeyE','keyup');h.walker.clear()}
  const sorted=[...frames].sort((a,b)=>a-b),tail=sorted.at(-1),count=ms=>frames.filter(f=>f>ms).length
  return {timing:{n,fps:+(n*1000/(previous-start)).toFixed(2),median:sorted[n>>1],p95:sorted[Math.floor(n*.95)],p99:sorted[Math.floor(n*.99)],max:tail,over33:count(33.4),over50:count(50),worstConsecutive:worst,deg:+((last.yaw-stats[0].yaw)*180/Math.PI).toFixed(1),dist:+dist.toFixed(2),size:[...new Set(stats.map(s=>s.size))],maxDraws:Math.max(...stats.map(s=>s.calls)),maxTriangles:Math.max(...stats.map(s=>s.tris))},frames,stats}
 },{n,walking})
 const still=await bench(120)
 const frame=async()=>page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>ok({p:{...__homi.p},fov:__homi.camera.fov}))))
 const transition=[await frame()]
 if(mobile){
  const client=await page.context().newCDPSession(page),x=width*.78,y=height*.41
  const touch=(type,points)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y,id])=>({x,y,id}))})
  await touch('touchStart',[[68,height-88,1]]);await touch('touchStart',[[68,height-88,1],[x,y,2]])
  await touch('touchMove',[[68,height-131,1],[x-64,y-11,2]]);transition.push(await frame());for(let j=0;j<10;j++)await frame();transition.push(await frame());await touch('touchEnd',[])
 }else{
  await page.keyboard.down('ArrowUp');await page.keyboard.down('KeyE');transition.push(await frame());for(let j=0;j<10;j++)await frame();transition.push(await frame());await page.keyboard.up('ArrowUp');await page.keyboard.up('KeyE')
 }
 await page.waitForFunction(expected=>Math.abs(__homi.camera.fov-expected)<.01,name==='phone'?64:54,{timeout:3500});transition.push(await frame())
 const entry=transition[0],mid=transition[2],end=transition[3]
 assert.equal(entry.fov,name==='phone'?64:54);assert.equal(mid.fov,end.fov);assert(mid.p.yaw>entry.p.yaw+.02&&Math.hypot(mid.p.x-entry.p.x,mid.p.z-entry.p.z)>.12)
 const rotate=await bench(300,true)
 assert(rotate.timing.deg>=360&&rotate.timing.dist>5);assert.equal(errors.length,0,errors.join('\n'));assert(requests.every(x=>x.startsWith(url.split('?')[0])))
 const result={name,width,height,mobileEmulated:mobile,browser:browser.version(),init,still,transition,rotate,requests,errors};reports.push(result)
 console.log(name,init.renderer,transition.map(x=>+x.fov.toFixed(2)),{still:still.timing,moving:rotate.timing});await page.close()
}}finally{await browser.close();writeFileSync(out+'/timings.json',JSON.stringify(reports,null,2))}
