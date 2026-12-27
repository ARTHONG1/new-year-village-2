// Capture the same walkable viewpoints, on this build or a preserved pre-change site.
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const [id='review',mode='all',url='http://127.0.0.1:5192/']=process.argv.slice(2)
const out='.shots/sunrise/'+id;mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const data=[]
try{for(const [profile,w,h] of [['pc',1440,810],['phone',390,844],['wide',844,390]]){
 const mobile=profile!=='pc';if(mode==='fast'&&mobile)break
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile}),errors=[],requests=[]
 page.on('console',m=>{if(['error','warning'].includes(m.type())){console.log(m.text().slice(0,2400));errors.push(m.text().slice(0,300))}});page.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});page.on('request',r=>requests.push(r.url()))
 const base=Date.parse('2027-01-01T07:47:00+09:00')
 await page.clock.setFixedTime(new Date(base))
 await page.goto(url);await page.waitForFunction(()=>window.__homi?.frames>=8||document.querySelector('main').innerText.includes('WebGL'))
 if(await page.locator('#pick').count()){
  await page.getByRole('button',{name:'남자'}).click()
  await page.getByRole('button',{name:'풍경 보기'}).click()
  await page.waitForFunction(()=>__homi.view.active&&__homi.view.third===false&&Math.abs(__homi.camera.fov-(innerWidth<innerHeight?36:21))<.01)
 }
 assert.equal(await page.locator('main').innerText(),'');assert(!errors.length)
 const frames=n=>page.evaluate(n=>new Promise(resolve=>{function next(){if(--n<=0)resolve();else requestAnimationFrame(next)}requestAnimationFrame(next)}),n)
 const save=async(name,pose,fov,at=4)=>{
  await page.clock.setFixedTime(new Date(base+at*1000))
  let report=await page.evaluate(({pose,fov,at})=>{let h=__homi;h.walker.clear();if(pose){const [x,z,yaw,pitch]=pose;Object.assign(h.p,{x,z,yaw,pitch})}if(h.review)h.review(fov,at);else if(fov){h.camera.fov=fov;h.camera.updateProjectionMatrix()}return h.nav.valid(h.p.x,h.p.z)},{pose,fov,at});assert(report,`Invalid pose: ${name}`)
  await frames(5);await page.screenshot({path:`${out}/${profile}-${name}.jpg`,quality:97,scale:'css'})
  return page.evaluate(()=>{let h=__homi;return {position:{...h.p},fov:h.camera.fov,sun:h.sun?.toArray(),size:[h.renderer.domElement.width,h.renderer.domElement.height],draws:h.renderer.info.render.calls,tris:h.renderer.info.render.triangles}})
 }
 const v={};await frames(6);if(mode==='all')await page.waitForFunction(()=>+getComputedStyle(document.querySelector('small')).opacity<.01)
 v.first=await save('first');console.log(profile,v.first)
 const lens=profile==='phone'?36:21,walk=profile==='phone'?64:54
 v.focus=await save('focus',[78.8,-20.16,.499,.018],lens);v.wave=await save('wave',null,lens,4.5)
 if(mode!=='fast')v.study=await save('study',[78.8,-13.6,.461,.018],lens)
 if(mode==='all'){
  v.water=await save('water',[80.6,-12,.38,-.35],walk);v.reverse=await save('reverse',[78.8,-20.16,Math.PI+.02,.02],walk)
  v.square=await save('square',[-14,-2,.13,.113],walk);v.tower=await save('tower',[57,-33,-2.06,.27],walk)
  v.deck=await save('deck',[114,-77,.07,-.052],walk);v.reef=await save('reef',[169,-64,2.35,-.14],walk)
  if(!mobile){for(const [name,p] of [['paving',[-9,2,-.2,-.54]],['window',[43,-54,-1.72,.18]],['timber',[145,-76,.55,-.47]],['side',[90,-57,.99,-.015]],['trees',[30,-28,-1.6,.23]]])v[name]=await save(name,p,walk)}
 }
 if(id!=='before'){for(const t of [6.65,10.5,18,95,360])v['time'+t]=await save('time'+t,[78.8,-20.16,.499,.018],lens,t)}
 assert(!errors.length);assert(!requests.some(x=>!x.startsWith(url.split('?')[0])));data.push({profile,requests,errors,v});await page.close()
}}finally{await browser.close();writeFileSync(out+'/views.json',JSON.stringify(data,null,2))}
