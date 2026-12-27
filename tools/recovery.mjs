import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
const load=()=>{try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
try{
 const url=process.argv[2]||'http://127.0.0.1:5192/',p=await browser.newPage({viewport:{width:960,height:540}})
 await p.goto(url);await p.waitForFunction(()=>window.__homi?.frames>5)
 const route=await p.evaluate(()=>{
  const {nav}=__homi,points=[[79,-14],[70,-15],[45,-13],[12,-10],[-15,-10],[-196,-10],[1,-14],[53,-35],[41,-53],[70,-46],[90,-57],[104,-77],[146,-77],[170,-65]]
  const result=[]
  for(const [x,z] of points)result.push([x,z,nav.valid(x,z)])
  // Flood fill the actual collision map, not just individual points, at 1 m intervals.
  const queue=[points[0]],seen=new Set();const key=(x,z)=>x*1000+z
  for(let k=0;k<queue.length;k++){
   const [x,z]=queue[k];for(const [a,b] of [[x-1,z],[x+1,z],[x,z-1],[x,z+1]]){
    if(!seen.has(key(a,b))&&nav.valid(a,b)){seen.add(key(a,b));queue.push([a,b])}
   }
  }
  return {count:seen.size,bad:result.filter(([x,z])=>!seen.has(key(x,z)))}
 });console.log('walk',route);assert.equal(route.bad.length,0)
 await p.keyboard.down('w');await p.evaluate(()=>window.dispatchEvent(new Event('blur')));const x=await p.evaluate(()=>__homi.p.x);await p.waitForFunction(t=>__homi.frames>t,await p.evaluate(()=>__homi.frames+12));assert.equal(await p.evaluate(()=>__homi.p.x),x);await p.keyboard.up('w')
 const quality=await p.evaluate(()=>{
  const h=__homi,shapes=[];h.scene.traverse(o=>{if(o.isMesh&&o.geometry){o.geometry.computeBoundingBox();if(!Number.isFinite(o.geometry.boundingBox.max.y))throw Error('invalid geometry: '+o.name);if(o.name)shapes.push(o.name)}})
  return {shapes:shapes.length,shadow:h.renderer.shadowMap.enabled}
 });console.log('render',quality);assert(quality.shadow)
 const f=await p.evaluate(()=>{const h=__homi;window.loss=h.renderer.getContext().getExtension('WEBGL_lose_context');loss.loseContext();return h.frames})
 await p.waitForFunction(()=>document.querySelector('main').textContent.includes('복구'));await p.evaluate(()=>loss.restoreContext());await p.waitForFunction(n=>__homi.frames>n+4&&document.querySelector('main').textContent==='',f)
 console.log('context restored')
 const q=await browser.newPage();await q.addInitScript(()=>{const real=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k.startsWith('webgl')?null:real.call(this,k,...a)}});await q.goto(url);await q.waitForFunction(()=>document.querySelector('main').textContent.includes('WebGL 2'));console.log('WebGL message ok')
}finally{await browser.close()}
