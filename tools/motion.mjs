// Sample the running WebGL surface after the scene renderer. The clock advances
// by one specified animation interval, independent of the cost of pixel readback.
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const [id='final',mode='test',url='http://127.0.0.1:5192/']=process.argv.slice(2)
const out='.shots/sunrise/'+id;mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const data=[]
try{for(const [name,width,height] of [['pc',1440,810],['phone',390,844],['wide',844,390]]){
 const mobile=name!=='pc';if(mobile&&mode==='film')break
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile}),issues=[],requests=[]
 page.on('pageerror',e=>issues.push(e.message));page.on('console',m=>{if(['warning','error'].includes(m.type()))issues.push(m.text())});page.on('request',r=>requests.push(r.url()))
 // Fixed only in this browser test. The public site always reads its clock.
 await page.clock.setFixedTime(new Date('2027-01-01T07:47:00+09:00'))
 await page.goto(url);await page.waitForFunction(()=>window.__homi?.frames>15)
 if(await page.locator('#pick').count()){
  await page.getByRole('button',{name:'남자'}).click()
  await page.getByRole('button',{name:'풍경 보기'}).click()
  await page.waitForFunction(()=>__homi.view.active&&__homi.view.third===false&&Math.abs(__homi.camera.fov-(innerWidth<innerHeight?36:21))<.01)
 }
 if(mode==='film'){
  mkdirSync(out+'/frames',{recursive:true});await page.waitForFunction(()=>+getComputedStyle(document.querySelector('small')).opacity===0)
  for(let i=0;i<240;i++){
   await page.evaluate(t=>{__homi.review(21,t);return new Promise(ok=>requestAnimationFrame(()=>ok()))},i/24)
   await page.screenshot({path:`${out}/frames/${String(i).padStart(3,'0')}.jpg`,quality:96,scale:'css'})
  }
  assert(!issues.length,issues.join(';'));await page.close();continue
 }
 const result=await page.evaluate(async ({mobile,width,height})=>{
  const h=__homi,{renderer:r,camera,scene}=h,gl=r.getContext(),fps=mobile?30:60
  const stamp=()=>new Promise(ok=>requestAnimationFrame(()=>ok())),lens=camera.fov
  const project=()=>{const v=camera.position.clone().add(h.sun).project(camera);return [Math.round((v.x+1)*width*.5),Math.round((1-v.y)*height*.5)]}
  h.review(lens,4);await stamp();await stamp()
  const sun4=project(),objects=[]
  scene.traverse(o=>{if(o.geometry&&o.visible){const g=o.geometry;objects.push([o.name||o.material.type,(g.index?.count??g.attributes.position.count)/3*(o.count??1)])}})
  objects.sort((a,b)=>b[1]-a[1]);const tests={}
  const w=r.domElement.width,b=r.domElement.height
  // Read every patch together in the scene callback. A separate RAF can land
  // after composition on mobile, when WebGL is allowed to clear its buffer.
  const capture=regions=>new Promise((resolve,reject)=>{
   const original=scene.onAfterRender
   scene.onAfterRender=function(...args){
    original.apply(this,args);scene.onAfterRender=original
    try{
     if(w!==gl.drawingBufferWidth||b!==gl.drawingBufferHeight)throw Error('resolution changed; rerun after stabilisation')
     for(const q of regions)gl.readPixels(...q.bb,gl.RGBA,gl.UNSIGNED_BYTE,q.rgba)
     resolve()
    }catch(e){reject(e)}
   }
  })
  const sample=async (kind,boxes,fov)=>{
   let previous=[],older=[];const reports=[]
   const regions=boxes.map(([label,x,y,w0,h0])=>{const bb=[Math.round(x*w),Math.round((1-y-h0)*b),Math.round(w0*w),Math.round(h0*b)];return {label,bb,rgba:new Uint8Array(bb[2]*bb[3]*4),count:0,changed:0,mod:0,hist:new Uint32Array(256),flash:0,sums:[]}})
   for(let i=0;i<48;i++){
    h.review(fov,4+i/fps);await capture(regions)
    const next=[]
    for(const [j,q] of regions.entries()){
     const n=q.bb[2]*q.bb[3],rgba=q.rgba,luma=new Uint8Array(n)
     let sum=0
     for(let k=0;k<n;k++){
      const y=(rgba[k*4]*54+rgba[k*4+1]*183+rgba[k*4+2]*19)>>8;luma[k]=y;sum+=y
      if(i){const d=y-previous[j][k];q.count++;q.mod+=Math.abs(d);q.hist[Math.abs(d)]++;if(Math.abs(d)>60)q.changed++
       if(i>1&&Math.abs(d)>80&&Math.abs(y-older[j][k])<22)q.flash++}
     }
     if(!sum)throw Error(`blank ${q.label} frame ${i}`)
     q.sums.push(sum/n);next.push(luma)
    }
    older=previous;previous=next
   }
   for(const q of regions){let total=0,p99=0;while(total<q.count*.99)total+=q.hist[p99++]
    reports.push({zone:q.label,readPixels:q.bb,meanDelta:+(q.mod/q.count).toFixed(3),p99:p99-1,maxAverageSwing:+(Math.max(...q.sums)-Math.min(...q.sums)).toFixed(2),changedOver60Percent:+(q.changed*100/q.count).toFixed(3),oneFramePulsePercent:+(100*q.flash/q.count).toFixed(3)})}
   tests[kind]=reports
  }
  const horizon=.5+.018/(2*Math.tan(lens*Math.PI/360))
  await sample('hand',[['sky',.08,.12,.21,.08],['distant',.02,horizon+.012,.16,.03],['mid',.04,horizon+.075,.13,.074],['gold',sun4[0]/width-.14,lens===36?.684:.835,.28,.128]],lens)
  const bird=scene.children.find(o=>o.isSkinnedMesh),positions=[]
  for(const t of [4,6.65,10.5,19.5,95,360]){h.review(lens,t);await stamp();positions.push([t,project(),bird?.position.toArray()])}
  Object.assign(h.p,{x:80.6,z:-12,yaw:.38,pitch:-.35});h.review(lens===36?64:54,4);await stamp();await stamp()
  await sample('shore',[['breakers',.23,.41,.41,.18]],lens===36?64:54)
  return {fps,lens,sun4,positions,tests,objects:objects.slice(0,12),webglError:gl.getError()}
 },{mobile,width,height})
 assert(result.tests.hand[0].maxAverageSwing<1,'sky flicker at fixed time');assert(result.tests.hand[1].oneFramePulsePercent<.1,'distant water pulse');assert(result.tests.hand[1].meanDelta>.01);assert(result.tests.shore[0].meanDelta>.1);assert.equal(result.webglError,0);assert(!issues.length,issues.join(';'));assert(requests.every(u=>u.startsWith(url.split('?')[0])))
 console.log(name,result.sun4,result.tests.hand.map(q=>[q.zone,q.meanDelta,q.p99,q.maxAverageSwing,q.oneFramePulsePercent]),result.tests.shore[0].meanDelta)
 data.push({name,...result,issues,requests});await page.close()
}}finally{await browser.close();if(mode!=='film')writeFileSync(out+'/motion.json',JSON.stringify(data,null,2))}
