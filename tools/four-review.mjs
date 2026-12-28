// npm run review:four [-- final pc,compact,phone,wide]. Loopback only. All dates and questions are synthetic.
import {session,launch,later,ids,sizes,pose,canary,dawn} from './four-browser.mjs'
import {statSync} from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const [mode='final',filter='']=process.argv.slice(2),out='.shots/four/'+mode,video=mode==='film',offline=mode==='offline',b=await launch()
try{for(const size of Object.keys(sizes)){
 if(filter&&!filter.split(',').includes(size))continue
 const {p,click,room,shot,net,check,exit,save,cdp}=await session(b,size,out,{video,share:size==='pc',url:offline?pathToFileURL('.shots/four/local.html').href:null})
 const rec={entry:{},dims:{},frames:{},startModules:net.modules,events:{}},mobile=sizes[size][0]<900,normal=video||size==='pc'||size==='phone',pilot=mode==='pilot'||offline
 const mark=async k=>rec.events[k]=Math.round(await p.evaluate(()=>performance.now()))
 const action=async sel=>{await p.locator(sel).first().waitFor();await click(sel)}
 const capture=async key=>{await later(p,5);await mark(key);if(!video||key==='card'||key==='map')await shot(key)}
 const skip=async()=>{if(await p.locator('#rSkip').isVisible())await click('#rSkip')}
 const restore=async pos=>{await exit();assert.deepEqual(await p.evaluate(pose),pos)}
 const layout=async name=>{
  rec.dims[name]=await p.evaluate(()=>{const ls=[...document.querySelectorAll('#reading,#rBody,.rPaper,.rRoutes,.rBar,.rPoster')];return ls.map(el=>[el.className||el.id,el.clientWidth,el.scrollWidth,el.clientHeight,el.scrollHeight])})
  for(const [,w,x] of rec.dims[name])assert(x<=w+1,'horizontal clipping '+name)
 }
 const settle=async()=>{await p.locator('#rSkip').waitFor({state:'hidden'});await later(p,3)}
 const sample=async key=>{
  if(pilot||video)return
  rec.frames[key]=await p.evaluate(async()=>{
   const ts=[],rs=window.renderProbe,now=performance.now();rs.take=ts
   while(ts.length<100&&performance.now()-now<12000)await new Promise(requestAnimationFrame)
   rs.take=null;const delta=ts.slice(1).map((t,i)=>t-ts[i]).sort((a,b)=>a-b)
   return {frames:ts.length,ms:Math.round(ts.at(-1)-ts[0]),fps:+((ts.length-1)*1000/(ts.at(-1)-ts[0])).toFixed(2),p95:+delta[Math.ceil(delta.length*.95)-1]?.toFixed(2),max:+delta.at(-1)?.toFixed(2),over50:delta.filter(t=>t>50).length,...rs.shape}
  });assert(rec.frames[key].frames===100)
 }
 try{
  await p.evaluate(()=>{const h=__homi,r=h.renderer,real=r.render,probe=window.renderProbe={};r.render=function(s,c){const ok=s!==h.scene&&s.isScene&&c.isPerspectiveCamera&&!this.getRenderTarget()&&r.domElement.closest('.rGlass');const a=real.call(this,s,c);if(ok){probe.scene=s;probe.camera=c;probe.take?.push(performance.now());probe.shape={width:r.domElement.width,height:r.domElement.height,calls:r.info.render.calls,triangles:r.info.render.triangles}}return a}})
  const origin=await p.evaluate(pose);await capture('enter');if(video)await later(p,45)
  await click('#atlas');await p.waitForSelector('.rChart button');await layout('map');await capture('map')
  if(video){
   // The village pauses on the static map. Show actual focus and hover changes in the recording.
   assert.equal(await p.locator('.rChoices [data-place]').count(),6)
   await later(p,32);await p.locator('.rChoices [data-place=astro]').hover();await later(p,54)
   await mark('map-end')
  }
  if(!video){await click('.rChoices [data-place=sun]');await later(p,7);assert.match(await p.locator('.seaStamp').innerText(),/07:44:58.*07:32/);await capture('sun');await p.goBack();await p.waitForSelector('.rChoices');assert.deepEqual(await p.evaluate(pose),origin)}
  if(!normal)await click('#rMotion')
  for(const id of ids){
   await mark(id+'-start');rec.entry[id]=await room(id);await layout(id);await mark(id+'-first')
   if(id==='tarot'){if(!normal||pilot)await skip();await settle()}
   await later(p,video?40:14);await capture(id+'-inside')
   if(id==='astro'||id==='saju'){
    if(id==='astro'&&!video){await p.fill('#rDate','20230230');await p.selectOption('#rCalendar','leap');await p.check('#rUnknown');await p.selectOption('#rCity','0');await click('#rRead');await p.locator('#rFault').waitFor();await p.uncheck('#rUnknown');await p.selectOption('#rCalendar','solar')}
    await p.fill('#rDate','19960817');await p.fill('#rTime','14:36');await p.selectOption('#rCity','0');await mark(id+'-calculate');await click('#rRead')
    if(pilot)await skip()
    if(!video&&!pilot&&normal)await sample(id+'-motion')
    await p.locator(id==='astro'?'[data-astro-title]':'[data-saju-result]').waitFor()
    if(id==='astro'){
     const box=await p.locator('.rGlass canvas').boundingBox(),x=box.x+box.width*.43,y=box.y+box.height*.4
     if(mobile){for(let j=0;j<=9;j++)await cdp.send('Input.dispatchTouchEvent',{type:j===9?'touchEnd':j?'touchMove':'touchStart',touchPoints:j===9?[]:[{id:2,x:x+j*9,y:y+j*3}]})}
     else{await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+142,y+19,{steps:17});await p.mouse.up()}
     await p.selectOption('[data-astro-pick]','13');assert.equal(await p.locator('[data-astro-sign="2"]').getAttribute('aria-pressed'),'true');await p.selectOption('[data-astro-pick]','1');assert.equal(await p.locator('[data-astro-body="1"]').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('[data-astro-body]').count(),11)
    }else{
     await click('[data-saju-column="0"]');assert(await p.evaluate(()=>[...document.querySelectorAll('.saju-col small')].every(e=>e.getBoundingClientRect().top>=e.parentNode.getBoundingClientRect().top&&e.getBoundingClientRect().bottom<=e.parentNode.getBoundingClientRect().bottom)))
    }
   }else if(id==='yi'){
    if(!video)await p.fill('[data-yi-question]',canary)
    for(let i=1;i<=6;i++){
     await click('[data-yi-throw]')
     if(i===2&&!video&&normal){await later(p,5);await p.goBack();await p.waitForSelector('.rChoices');await room(id);rec.resumed=true}
     if(i===1&&normal)await sample('yi-motion')
     if(pilot||!normal||i>1&&(!video||i<6))await skip()
     await p.locator(`[data-yi-line="${i}"][data-faces]`).waitFor();await later(p,3)
     const good=await p.evaluate(i=>[0,1,2].map(n=>{const q=renderProbe.scene.getObjectByName('yi-coin-'+n).quaternion;return 1-2*(q.x*q.x+q.z*q.z)>0?3:2}).join('')===document.querySelector(`[data-yi-line="${i}"]`).dataset.faces,i)
     assert(good,'rendered coin face mismatch');rec.coinMatches=i*3
     if(i===1&&!video)await capture('yi-coin')
    }
    await p.locator('[data-yi-result]').waitFor()
   }else{
    await click('[data-tarot-topic="0"]');if(!video)await p.fill('[data-tarot-question]',canary)
    for(let i=0;i<3;i++){
     if(!i||video){
      // Project an actual fan instance into CSS pixels, then pick using the game's own raycast.
      const xy=await p.evaluate(i=>{
       const {scene,camera}=renderProbe,fan=scene.children.find(m=>m.isInstancedMesh&&m.count>65&&m.material.map?.image?.width&&m.instanceMatrix.count===78)
       if(!fan)return null
       const box=document.querySelector('.rGlass canvas').getBoundingClientRect(),world=fan.matrix.clone();fan.getMatrixAt(Math.min(fan.count-1,i),world)
       const v=fan.position.clone().setFromMatrixPosition(world).applyMatrix4(fan.matrixWorld).project(camera)
       return [box.left+box.width*(v.x+1)/2,box.top+box.height*(1-v.y)/2]
      },[6,8,3][i]);assert(xy,'card mesh missing');if(mobile)await p.touchscreen.tap(...xy);else await p.mouse.click(...xy)
      rec.raycasts=(rec.raycasts||0)+1
     }else{
      await p.locator('[data-tarot-number]').evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}))},[17,36,62][i]);await click('[data-tarot-pick]')
     }
     if(!i&&normal)await sample('tarot-motion')
     if(pilot||!normal)await skip();await settle()
    }
    await p.locator('[data-tarot-result]').waitFor();assert.equal(new Set(await p.locator('[data-tarot-card] h3').allInnerTexts()).size,3);rec.uniqueCards=3
   }
   await p.locator('.rPaper').evaluate(el=>{el.scrollTop=0});await later(p,23);await layout(id+'-result');await capture(id+'-result');await sample(id)
   if(id==='tarot'){await click('[data-tarot-zoom="0"]');await later(p,40);await capture('tarot-close')}
   if(video)await later(p,74)
   if(id!=='saju'){await restore(origin);if(video)await later(p,16)}
   console.log(size,id,rec.entry[id],rec.frames[id]?.fps??'captured');save(rec)
  }
  assert.equal(await p.evaluate(()=>sharedImages.length),0);await action('#rStatus.ready');await p.locator('#rSave:enabled').waitFor();await layout('card');await capture('card');if(video){await later(p,198);await mark('card-end')}
  if(!video){
   const dest=`${out}/${size}-public.png`,[download]=await Promise.all([p.waitForEvent('download'),click('#rSave')]);await download.saveAs(dest);await click('#rShare');await later(p,4)
   if(size==='pc'){assert.deepEqual(await p.evaluate(()=>sharedImages),[['files',1,'image/png',statSync(dest).size]]);assert((await p.locator('#rMessage').innerText()).includes('취소'))}
   else assert((await p.locator('#rMessage').innerText()).includes('지원되지'))
   rec.share=size==='pc'?'file-only mock cancelled':'fallback';rec.saved=statSync(dest).size
  }
  await restore(origin);await capture('returned');if(video)await later(p,70)
  if(!video){await room('saju');await p.locator('[data-saju-result]').waitFor();await click('[data-saju-reset]');assert.match(await p.innerText('#rStatus'),/3 \/ 4/);await click('#rRead');await skip();await p.locator('#rStatus.ready').waitFor();await click('#rMap');await p.locator('#rClear').waitFor();await click('#rClear');await click('#rClear');await p.waitForSelector('#rClear',{state:'hidden'});await room('astro');assert.equal(await p.inputValue('#rDate'),'');await restore(origin)}
  rec.transfers=await p.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].filter(e=>e.name.startsWith('http')).map(e=>[e.name.split('/').pop(),e.transferSize,e.encodedBodySize]));await check();assert(!net.ws);rec.passed=true
 }catch(e){await shot('failed');console.error('failed',size,await p.evaluate(()=>[document.querySelector('#reading')?.dataset.place,!!document.querySelector('.rError'),!!document.querySelector('#rFault:not([hidden])')]));throw e}
 finally{save(rec);await p.close()}
}}finally{await b.close()}
