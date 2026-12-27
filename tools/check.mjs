// Usage: node tools/check.mjs [production URL]. Requires local Playwright + Chrome.
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function chromiumTool(){
 try{return createRequire(import.meta.url)('playwright-core').chromium}
 catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core').chromium}
}
const browser=await chromiumTool().launch({headless:true,channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const url=process.argv[2]||'http://127.0.0.1:5192/',dir='.shots/'+(process.argv[3]||(url.startsWith('https:')?'live':'local'))+'/'
mkdirSync(dir,{recursive:true})
const report=[]
try{for(const mobile of [false,true]){
 const profile=mobile?'phone':'pc',opts=mobile?{isMobile:true,hasTouch:true,deviceScaleFactor:3,viewport:{width:390,height:844}}:{viewport:{width:1440,height:810}}
 const page=await browser.newPage(opts),issues=[],requests=[]
 page.on('pageerror',e=>{issues.push(e.message);console.log('ERROR',e.message.slice(0,480))})
 page.on('request',r=>requests.push(r.url()))
 page.on('console',m=>{if(['error','warning'].includes(m.type())){const text=m.text();if(issues.length<3)console.log(text.slice(0,1000));issues.push(text.slice(0,130))}})
 await page.goto(url,{waitUntil:'domcontentloaded'})
 await page.waitForFunction(()=>document.body.classList.contains('ready')||document.querySelector('main').textContent.includes('WebGL'))
 if(await page.locator('#pick').count()){
  await page.getByRole('button',{name:'남자'}).click()
  await page.waitForFunction(()=>__homi.view.active&&__homi.view.third===true&&Math.abs(__homi.camera.fov-(innerWidth<innerHeight?64:54))<.01)
 }
 assert.equal(await page.locator('main').textContent(),'')
 const pose=()=>page.evaluate(()=>({...__homi.p}))
 const frames=n=>page.evaluate(n=>new Promise(r=>{function next(){if(--n<=0)r();else requestAnimationFrame(next)}requestAnimationFrame(next)}),n)
 const snap=async name=>{await frames(3);await page.screenshot({path:dir+name+'.jpg',quality:94,scale:'css'})}
 const view=async(x,z,yaw,pitch)=>{assert(await page.evaluate(p=>{const h=__homi;h.walker.clear();Object.assign(h.p,p);return h.nav.valid(p.x,p.z)},{x,z,yaw,pitch}),`blocked: ${x} ${z}`)}
 const perf=async(n)=>page.evaluate(async n=>{
  const h=__homi,r=h.renderer,t=[],draws=[],tris=[],start=performance.now();let last=start
  for(let j=0;j<n;j++){await new Promise(requestAnimationFrame);let now=performance.now();t.push(now-last);last=now;draws.push(r.info.render.calls);tris.push(r.info.render.triangles)}
  t.sort((a,b)=>a-b);return {fps:+(n*1000/(last-start)).toFixed(1),median:+t[n>>1].toFixed(2),p95:+t[Math.floor(n*.95)].toFixed(2),calls:Math.max(...draws),triangles:Math.max(...tris),size:[r.domElement.width,r.domElement.height]}
 },n)
 const start=await pose();await frames(24);const still=await perf(100);console.log(profile,'start',still);await page.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector('small')).opacity)<.01);await snap(profile)
 if(!mobile){await frames(20);await snap('waves');await view(80,-20.5,.5,.006);await snap('alignment');await view(start.x,start.z,start.yaw,start.pitch)}
 if(!mobile){
  await page.mouse.move(1000,360);await page.mouse.down();await page.mouse.move(180,280,{steps:8});await page.mouse.up()
  assert((await pose()).yaw-start.yaw>1.6)
  await page.keyboard.down('KeyE');await page.waitForFunction(yaw=>__homi.p.yaw-yaw>2*Math.PI,start.yaw);await page.keyboard.up('KeyE');assert((await pose()).yaw-start.yaw>Math.PI*2)
  await view(39,0,Math.PI,.03);await page.keyboard.down('ArrowUp');await frames(15);await page.keyboard.up('ArrowUp');assert((await pose()).x<38.8)
 }else{
  const client=await page.context().newCDPSession(page);const touch=(type,points)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y,id])=>({x,y,id}))})
  await touch('touchStart',[[66,756,1]]);await touch('touchStart',[[66,756,1],[305,340,2]])
  await touch('touchMove',[[66,706,1],[126,370,2]]);await frames(25);await touch('touchEnd',[])
  let moved=await pose();console.log('touch',moved);assert(Math.hypot(moved.x-start.x,moved.z-start.z)>.35&&moved.yaw>start.yaw+.75&&moved.pitch>start.pitch)
  for(let k=0;k<4;k++){await touch('touchStart',[[344,250,1]]);await touch('touchMove',[[54,250,1]]);await touch('touchEnd',[])}
  assert((await pose()).yaw-start.yaw>2*Math.PI)
 }
 await view(-38,0,0,.02);await page.keyboard.down('KeyW');let walking=await perf(90);await page.keyboard.up('KeyW');assert((await pose()).x> -37)
 if(mobile){await page.setViewportSize({width:844,height:390});await frames(5);assert(Math.abs(await page.evaluate(()=>__homi.camera.aspect)-844/390)<.01);await snap('landscape')}
 else {
  for(const [id,x,z,a,b] of [['square',-14,-2,.13,.113],['west',14,3,Math.PI+.185,.105],['tower',57,-33,-2.06,.27],['deck',114,-77,.07,-.052],['rocks',169,-64,2.35,-.038],['coast',80,4,-.22,-.01],['hall',-166,-9,Math.PI,.1]]){await view(x,z,a,b);await snap(id)}
  await view(104,-77,0,0);await page.keyboard.down('Shift');await page.keyboard.down('w');await page.waitForFunction(()=>__homi.p.x>142);await page.keyboard.up('w');await page.keyboard.up('Shift');await frames(15);assert((await pose()).x>142)
 }
 assert(!requests.some(x=>!x.startsWith(url.split('?')[0])),JSON.stringify(requests));assert.equal(issues.length,0,issues.slice(0,3).join(';'))
 report.push({profile,opts,still,walking,issues,requests});console.log(profile,'walk',walking);await page.close()
}}finally{await browser.close();writeFileSync(dir+'metrics.json',JSON.stringify(report,null,2))}
