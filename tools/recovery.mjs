import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {readdirSync,writeFileSync,mkdirSync} from 'node:fs'
import {dirname} from 'node:path'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
const load=()=>{try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
try{
 const url=process.argv[2]||'http://127.0.0.1:5192/',p=await browser.newPage({viewport:{width:960,height:540}})
 const issues=[],requests=[]
 p.on('pageerror',e=>issues.push(e.message));p.on('console',m=>{if(['error','warning'].includes(m.type()))issues.push(m.text())});p.on('request',r=>requests.push(r.url()))
 await p.goto(url);await p.waitForFunction(()=>window.__homi?.frames>5)
 if(await p.locator('#pick').count()){
  await p.getByRole('button',{name:'남자'}).click()
  await p.waitForFunction(()=>__homi.view.active&&__homi.view.third===true&&Math.abs(__homi.camera.fov-(innerWidth<innerHeight?64:54))<.01)
 }
 const route=await p.evaluate(()=>{
  const {nav}=__homi,points=[[79,-14],[70,-15],[45,-13],[12,-10],[-15,-10],[-196,-10],[1,-14],[53,-35],[41,-53],[70,-46],[90,-57],[104,-77],[146,-77],[170,-65]]
  const result=[]
  for(const [x,z] of points)result.push([x,z,nav.valid(x,z)])
  // Flood fill the actual collision map, not just individual points, at 1 m intervals.
  const pos={...__homi.p},entry=[Math.round(pos.x),Math.round(pos.z)]
  nav.move(pos,entry[0]-pos.x,entry[1]-pos.z)
  if(Math.hypot(pos.x-entry[0],pos.z-entry[1])>.001)throw Error('Start not connected to grid')
  const queue=[entry],key=(x,z)=>x*1000+z,seen=new Map([[key(...entry),-1]])
  for(let k=0;k<queue.length;k++){
   const [x,z]=queue[k];for(const [a,b] of [[x-1,z],[x+1,z],[x,z-1],[x,z+1]]){
    if(seen.has(key(a,b))||!nav.valid(a,b))continue
    // A thin rail or trunk can hide between two otherwise valid grid nodes.
    if(!nav.valid((a+x)*.5,(b+z)*.5))continue
    seen.set(key(a,b),k);queue.push([a,b])
   }
  }
  // Replay each route through the same substepping / sliding routine as input.
  const paths=result.map(([x,z,valid])=>{
   const steps=[],p={...pos};let i=seen.get(key(x,z))
   while(i>=0){steps.push(queue[i]);i=seen.get(key(...queue[i]))}
   if(!valid||!steps.length)return {x,z,ok:false}
   for(const [a,b] of steps.reverse().concat([[x,z]])){
    nav.move(p,a-p.x,b-p.z)
    if(Math.hypot(a-p.x,b-p.z)>.001)return {x,z,ok:false,blockedAt:[a,b]}
   }
   return {x,z,ok:true,metres:steps.length}
  })
  return {from:entry,points:points.length,count:seen.size,paths,bad:paths.filter(r=>!r.ok)}
 });console.log('walk',route);assert.equal(route.bad.length,0)
 await p.keyboard.down('w');await p.evaluate(()=>window.dispatchEvent(new Event('blur')));const x=await p.evaluate(()=>__homi.p.x);await p.waitForFunction(t=>__homi.frames>t,await p.evaluate(()=>__homi.frames+12));assert.equal(await p.evaluate(()=>__homi.p.x),x);await p.keyboard.up('w')
 const quality=await p.evaluate(()=>{
  const h=__homi,shapes=[];h.scene.traverse(o=>{if(o.isMesh&&o.geometry){o.geometry.computeBoundingBox();if(!Number.isFinite(o.geometry.boundingBox.max.y))throw Error('invalid geometry: '+o.name);if(o.name)shapes.push(o.name)}})
  return {shapes:shapes.length,shadow:h.renderer.shadowMap.enabled}
 });console.log('render',quality);assert(quality.shadow)
 const f=await p.evaluate(()=>{const h=__homi;window.loss=h.renderer.getContext().getExtension('WEBGL_lose_context');loss.loseContext();return h.frames})
 await p.waitForFunction(()=>document.querySelector('main').textContent.includes('복구'));await p.evaluate(()=>loss.restoreContext());await p.waitForFunction(n=>__homi.frames>n+4&&document.querySelector('main').textContent==='',f)
 const restored=await p.evaluate(()=>{const h=__homi,g=h.renderer.getContext();return {lost:g.isContextLost(),error:g.getError(),triangles:h.renderer.info.render.triangles,env:h.scene.environment?.isCubeTexture,shadow:h.renderer.shadowMap.enabled}})
 assert(restored.shadow)
 console.log('context restored',restored,{issues,requests});assert(!restored.lost&&!restored.error&&restored.triangles>10000&&restored.env);assert.equal(issues.length,0);assert(requests.every(x=>x.startsWith(url.split('?')[0])))
 const q=await browser.newPage();await q.addInitScript(()=>{const real=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k.startsWith('webgl')?null:real.call(this,k,...a)}});await q.goto(url);await q.waitForFunction(()=>document.querySelector('main').textContent.includes('WebGL 2'));console.log('WebGL message ok')
 if(process.argv[3]){
  mkdirSync(dirname(process.argv[3]),{recursive:true})
  writeFileSync(process.argv[3],JSON.stringify({route,quality,restored,issues,requests,unsupported:await q.locator('main').innerText()},null,2))
 }
}finally{await browser.close()}
