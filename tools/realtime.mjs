// node tools/realtime.mjs [URL] [output directory]
// The only clock override is Playwright's isolated browser clock. Read back
// actual WebGL pixels after rendering; projection alone doesn't prove visibility.
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {sunAt,events,eventLabel,kst,DEG,DAY} from '../src/solar.js'
import {sunriseView} from '../src/plan.js'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const [url='http://127.0.0.1:5192/',out='.shots/realtime/local']=process.argv.slice(2)
mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const year=events(Date.parse('2027-01-01')),summer=events(Date.parse('2027-06-21'))
const report={url,chrome:browser.version(),real:{},profiles:[],issues:[],requests:[]}
const profiles=[['pc',1440,810,'America/Los_Angeles'],['phone',390,844,'Asia/Seoul'],['wide',844,390,'Europe/London']]
function monitor(p){
 p.on('console',m=>{if(['error','warning'].includes(m.type()))report.issues.push(m.text().slice(0,1800))})
 p.on('pageerror',e=>report.issues.push(e.message));p.on('requestfailed',r=>report.issues.push(r.url()))
 p.on('request',r=>report.requests.push(r.url()))
}
async function enter(p){
 await p.goto(url);await p.waitForFunction(()=>window.__homi?.frames>8||document.querySelector('main').textContent.includes('WebGL'))
 if(await p.locator('#pick').isVisible()){
  await p.getByRole('button',{name:'남자'}).click()
  await p.getByRole('button',{name:'풍경 보기'}).click()
  await p.waitForFunction(()=>__homi.view.active&&__homi.view.third===false&&Math.abs(__homi.camera.fov-(innerWidth<innerHeight?36:21))<.01)
 }
 assert.equal(await p.locator('main').innerText(),'');assert.deepEqual(report.issues,[])
 assert.match(await p.locator('header').innerText(),/^호미곶/)
 assert.match(await p.locator('header').getAttribute('aria-label'),/호미곶 해맞이광장.*한국 표준시/)
 assert.match(await p.locator('meta[name="description"]').getAttribute('content'),/호미곶 해맞이광장.*KST/)
}
async function sample(p,id,ms){
 if(ms!==undefined){await p.clock.setFixedTime(ms);await p.waitForFunction(t=>__homi.wallTime===t,ms)}
 const row=await p.evaluate(async()=>{
  const h=__homi,r=h.renderer,gl=r.getContext()
  for(let i=0;i<2;i++)await new Promise(requestAnimationFrame)
  // Capture within the render callback, before presentation can invalidate
  // the default buffer. Nothing is changed in the normal application.
  return new Promise((resolve,reject)=>{
   const previous=h.scene.onAfterRender
   h.scene.onAfterRender=function(...args){
    previous.apply(this,args);h.scene.onAfterRender=previous
    try{resolve(readFrame())}catch(e){reject(e)}
   }
  })
  function readFrame(){
  const w=gl.drawingBufferWidth,b=gl.drawingBufferHeight
  const key=h.scene.children.find(o=>o.isDirectionalLight),sky=h.scene.getObjectByName('Dawn sky'),sea=h.scene.getObjectByName('East Sea')
  const look=h.camera.position.clone().add(h.sun).project(h.camera),x=Math.round(w*(look.x+1)/2),y=Math.round(b*(look.y+1)/2)
  const diskRadius=.004655*b/(2*Math.tan(h.camera.fov*Math.PI/360)),rim=Math.ceil(diskRadius+2)
  function stats(x,y,width,height,step=1){
   const data=new Uint8Array(width*height*4);gl.readPixels(x,y,width,height,gl.RGBA,gl.UNSIGNED_BYTE,data)
   let n=0,luma=0,high=0,bright=0,blue=0,red=0,green=0,white=0
   for(let j=0;j<height;j+=step)for(let i=0;i<width;i+=step){
    const k=(j*width+i)*4,a=data[k],c=data[k+1],d=data[k+2],l=.2126*a+.7152*c+.0722*d
    n++;luma+=l;high=Math.max(high,l);red+=a;green+=c;blue+=d
    if(a>248&&c>205)bright++;if(d>166&&a>248&&c>226)white++
   }
   return {n,luma:+(luma/n).toFixed(1),high:+high.toFixed(1),rgb:[red,green,blue].map(a=>Math.round(a/n)),bright,white}
  }
  const panel=document.querySelector('header'),rect=panel.getBoundingClientRect()
  const skyColor=stats(0,Math.floor(b*.78),w,Math.floor(b*.18),7),waterColor=stats(0,Math.floor(b*.12),w,Math.floor(b*.13),7)
  const sunColor=look.z<1&&x>rim&&x+rim<w&&y>rim&&y+rim<b?stats(x-rim,y-rim,2*rim+1,2*rim+1):null
  // A bright aureole can fill the whole sample. Measure blue-channel
  // contrast inside the disc relative to the surrounding amber glow.
  if(sunColor&&diskRadius>=4){
   const n=Math.floor(diskRadius*.48),pad=Math.ceil(diskRadius*1.6)
   if(x>pad+n&&x+pad+n<w){
    const core=stats(x-n,y-n,2*n+1,2*n+1).rgb[2]
    const rimBlue=side=>stats(x+side*pad-n,y-n,2*n+1,2*n+1).rgb[2]
    sunColor.coreContrast=core-(rimBlue(-1)+rimBlue(1))*.5
   }
  }
  return {now:h.wallTime,clock:panel.querySelector('time').innerText,labels:panel.querySelector('span').innerText,
   fits:rect.left>=0&&rect.right<=innerWidth&&rect.bottom<innerHeight*.2,pose:{...h.p},valid:h.nav.valid(h.p.x,h.p.z),fov:h.camera.fov,
   sun:h.sun.toArray(),project:[x,b-y,diskRadius],size:[w,b],sunColor,skyColor,waterColor,
   cycle:sky.material.uniforms.skyCycle.value.toArray(),rgb:key.color.toArray(),
   same:h.sun===sky.material.uniforms.sunlight.value&&h.sun===sea.material.uniforms.sunlight.value&&key.color.equals(sky.material.uniforms.solarRGB.value),
   direction:key.position.clone().sub(key.target.position).normalize().dot(h.sun),direct:key.intensity,exposure:r.toneMappingExposure,
   phase:sea.material.uniforms.seconds.value,probe:h.scene.environment.pmremVersion,shadow:!!key.shadow.map,gl:gl.getError()}
  }
 })
 const {rise,set}=events(row.now),s=sunAt(row.now)
 assert.equal(row.clock,kst(row.now,true));assert.equal(row.labels,`일출 ${eventLabel(rise)} · 일몰 ${eventLabel(set)}`)
 assert(row.fits&&row.valid&&row.same&&row.shadow&&row.direction>.9999999&&row.gl===0,JSON.stringify(row))
 assert(Math.hypot(row.sun[0]-s.x,row.sun[1]-s.y,row.sun[2]-s.z)<1e-9)
 assert.equal(row.phase,(row.now%2400000)/1000)
 assert.equal(row.cycle[0],row.now%DAY/DAY)
 assert(Math.hypot(row.cycle[1]-Math.cos(s.sidereal),row.cycle[2]-Math.sin(s.sidereal))<1e-9)
 if(ms!==undefined)assert.equal(ms,row.now)
 if(id)await p.screenshot({path:`${out}/${id}.jpg`,type:'jpeg',quality:96,scale:'css'})
 return {...row,azimuth:+((450+s.yaw/DEG)%360).toFixed(4),apparent:+(s.apparent/DEG).toFixed(5)}
}
try{
 // Real run first, no Date stub. RAF timings are independent of wall time.
 const live=await browser.newPage({viewport:{width:1440,height:810},timezoneId:'Asia/Seoul'});monitor(live);await enter(live)
 const elapsed=await live.evaluate(async()=>{
  const stamp=()=>new Promise(requestAnimationFrame),h=__homi,a=await stamp(),t=h.wallTime,s=h.sun.clone()
  let b=a;while(b-a<3100)b=await stamp()
  return {rafMs:+(b-a).toFixed(2),utcMs:h.wallTime-t,lagMs:Date.now()-h.wallTime,movedRadians:s.angleTo(h.sun)}
 })
 assert(Math.abs(elapsed.rafMs-elapsed.utcMs)<110&&elapsed.lagMs<150&&elapsed.movedRadians>.00016&&elapsed.movedRadians<.00032)
 await live.waitForFunction(()=>+getComputedStyle(document.querySelector('small')).opacity<.01)
 report.real={elapsed,entry:await sample(live,'actual')}
 const before=report.real.entry;await live.reload();await live.waitForFunction(()=>window.__homi?.frames>5)
 assert(await live.evaluate(()=>__homi.view.active&&!__homi.view.third),'restore the selected character and scenery view on reload')
 const after=await sample(live);assert(after.now>before.now&&after.now-before.now<30000);report.real.reload=after
 console.log('Real',before.clock,before.labels,elapsed);await live.close()
 for(const [name,width,height,timezoneId] of profiles){
  const mobile=name!=='pc',p=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,hasTouch:mobile,isMobile:mobile,timezoneId})
  monitor(p);const measurements={},profile={name,width,height,timezoneId,mobileEmulated:mobile,measurements};report.profiles.push(profile)
  await p.clock.setFixedTime(year.rise-1800000);await enter(p)
  const save=async(id,ms)=>{const r=await sample(p,`${name}-${id}`,ms);measurements[id]=r;return r}
  // Unlike the planar unit test this includes actual building/rail/lamp obstacles.
  const entries=Array.from({length:366},(_,i)=>sunriseView(sunAt(events(Date.UTC(2028,0,1)+i*DAY).rise).yaw))
  profile.validArrivals=await p.evaluate(points=>points.filter(({x,z})=>__homi.nav.valid(x,z)).length,entries)
  assert.equal(profile.validArrivals,entries.length)
  const dawn=await save('dawn',year.rise-1800000)
  assert.equal(dawn.fov,name==='phone'?36:21)
  const early=await save('before',year.rise-30000),first=await save('limb',year.rise+45000),half=await save('half',year.rise+110000),full=await save('full',year.rise+240000)
  const morning=await save('morning',year.rise+12*60000),late=await save('late',year.rise+25*60000)
  console.log(name,'disc pixels', [early,first,half,full,morning,late].map(r=>[r.clock,r.sunColor?.bright,r.sunColor?.white,r.sunColor?.high]))
  assert.equal(early.direct,0);assert(first.direct>0&&half.direct>first.direct&&full.direct>half.direct)
  assert(early.sunColor&&first.sunColor&&half.sunColor&&full.sunColor&&morning.sunColor&&late.sunColor)
  assert.equal(early.sunColor.white,0)
  assert(first.sunColor.white>0&&half.sunColor.white>first.sunColor.white&&full.sunColor.white>half.sunColor.white,'first contact must resolve into a growing disc')
  assert(full.sunColor.white>.63*Math.PI*full.project[2]**2)
  for(const row of [full,morning,late])assert(row.sunColor.coreContrast>24,JSON.stringify(row.sunColor))
  assert.deepEqual(late.pose,dawn.pose)
  // Jump just the wall clock; this is distinct from a real tab switch.
  // The scene must resync without moving the camera or awaiting a probe timer.
  const noon=await save('noon',Date.parse('2027-01-01T12:27:00+09:00'))
  assert(noon.direct>5&&noon.sun[1]>.47&&noon.probe>late.probe);assert.deepEqual(noon.pose,late.pose)
  const west=async yaw=>p.evaluate(y=>{__homi.p.yaw=y},yaw)
  // A network seat change or test pose alone must never open the lens.
  // Start the turn with real input, then align the sunset sample precisely.
  await p.keyboard.down('e')
  await p.waitForFunction(y=>__homi.p.yaw>y+.04,dawn.pose.yaw,{timeout:3000})
  await p.keyboard.up('e')
  await west(sunAt(year.set-600000).yaw);await p.waitForFunction(f=>Math.abs(__homi.camera.fov-f)<1e-7,name==='phone'?64:54)
  const evening=await save('evening',year.set-600000),dusk=await save('dusk',year.set+300000)
  assert(evening.sun[0]<0&&evening.direct>0&&dusk.direct===0)
  await west(Math.PI);const square=await save('night-square',year.set+100*60000)
  await west(dawn.pose.yaw);const night=await save('night',year.day+86399000),next=await save('midnight',year.day+86400000)
  assert.equal(next.clock,'00:00:00');assert.notEqual(night.labels,next.labels);assert.equal(night.direct,0);assert.deepEqual(night.pose,next.pose)
  assert(night.skyColor.luma<noon.skyColor.luma*.42&&night.skyColor.luma>11&&night.waterColor.luma<noon.waterColor.luma*.61&&night.waterColor.luma>10&&square.waterColor.luma>15)
  // WebGL lost at night, recovered in daylight. Do not wait for a timer or
  // rely on the normal slow environment refresh cadence.
  const f=await p.evaluate(()=>{const h=__homi;window.loss=h.renderer.getContext().getExtension('WEBGL_lose_context');loss.loseContext();return h.frames})
  await p.waitForFunction(()=>document.querySelector('main').textContent.includes('복구'))
  await p.clock.setFixedTime(year.rise+300000);await p.evaluate(()=>loss.restoreContext())
  await p.waitForFunction(n=>__homi.frames>n+4&&document.querySelector('main').textContent==='',f)
  const restored=await save('restored',year.rise+300000);assert(restored.direct>0&&restored.probe>next.probe);assert.deepEqual(restored.pose,next.pose)
  // Cold entry (not re-aimed in JS) at first light on the opposite solstice.
  await p.close()
  const fresh=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,hasTouch:mobile,isMobile:mobile,timezoneId})
  monitor(fresh);await fresh.clock.setFixedTime(summer.rise+240000);await enter(fresh)
  const june=measurements.summer=await sample(fresh,`${name}-summer`,summer.rise+240000);assert(june.sunColor?.white>Math.PI*june.project[2]**2*.63&&june.sunColor.coreContrast>24)
  assert(june.sun[2]<0&&full.sun[2]>0&&june.pose.z>20)
  console.log(name,'sky/water, day vs night',noon.skyColor.rgb,noon.waterColor.rgb,night.skyColor.rgb,night.waterColor.rgb,'summer disc',june.sunColor.white,'contrast',june.sunColor.coreContrast)
  await fresh.close()
 }
 // The local calendar and DST may differ. The sky, ocean phase and light must not.
 const [reference,...others]=report.profiles
 for(const [id,a] of Object.entries(reference.measurements))for(const profile of others){
  const b=profile.measurements[id]
  for(const key of ['now','clock','labels','sun','cycle','rgb','phase','direct','exposure']){
   assert.deepEqual(b[key],a[key],`${profile.timezoneId} ${id} ${key}`)
  }
 }
 assert(report.requests.every(r=>r===url||r.startsWith(new URL('./coast-',url).href)),JSON.stringify(report.requests));assert.deepEqual(report.issues,[])
 report.passed=true
}finally{await browser.close();writeFileSync(`${out}/realtime.json`,JSON.stringify(report,null,2))}
