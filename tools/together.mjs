// Two clean browser profiles, actually connected over WebSocket. No stub
// multiplayer, overridden origins, clock or hidden participants on the live run.
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {mkdirSync,readdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function load(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().pop()+'/node_modules/')('playwright-core')}}
const [url='http://127.0.0.1:5192/',out='.shots/winter/local',mode='current']=process.argv.slice(2)
const sunrise=mode==='sunrise',offline=url.startsWith('file:')||new URL(url).searchParams.has('solo')
assert(!sunrise||url.startsWith('http://127.0.0.1:'))
mkdirSync(out,{recursive:true})
const browser=await load().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
const site=new URL(url),expected=site.protocol==='https:'?'wss://new-year-village-2-square.banjjak-skdl3965.workers.dev':'ws://127.0.0.1:8787'
// Keep only allow-list outcomes in reports; no raw URLs, frames or errors.
const report={chrome:browser.version(),mode,offline,profiles:[],issues:[],sockets:[],requests:[]}
const snap=async(p,id)=>p.screenshot({path:out+'/'+id+'.jpg',quality:96,scale:'css'})
const frames=(p,n)=>p.evaluate(async n=>{while(n--)await new Promise(requestAnimationFrame)},n)
const state=p=>p.evaluate(()=>{
 const {p,camera,view,square,nav,frames}=__homi
 return {clock:document.querySelector('time').textContent,me:square.own,room:square.room,ready:square.ready,style:view.home.style,third:view.third,visible:view.home.root.visible,pose:{...p},valid:nav.valid(p.x,p.z),fov:camera.fov,arm:view.reach,frames,others:[...square.others.values()].map(o=>({id:o.id,style:o.style,x:o.x,z:o.z,visible:o.actor.root.visible,action:o.actor.action,bubble:o.badge.bubble.innerText,tag:!o.badge.box.hidden})),text:document.querySelector('#online').textContent}
})
async function open(profile,width,height,style){
 const mobile=width<1000,p=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile})
 p.on('console',m=>{if(['warning','error'].includes(m.type()))report.issues.push(m.type())})
 p.on('pageerror',()=>report.issues.push('pageerror'))
 p.on('request',r=>{
  const u=new URL(r.url()),base=new URL('.',site)
  const entry=u.href===site.href.split('#')[0]
  const bundle=u.href.startsWith(base.href)&&/^coast(?:[-.][a-zA-Z0-9_-]+)?\.js(?:\?v=[a-f0-9]+)?$/.test(u.href.slice(base.href.length))
  report.requests.push(entry?'entry':bundle?'coast':'unexpected')
 })
 p.on('websocket',w=>report.sockets.push(w.url()===expected+'/v2/coast'?2:w.url()===expected+'/v1/coast'?1:0))
 if(sunrise)await p.clock.setFixedTime(new Date('2027-01-01T07:45:00+09:00'))
 const prior=report.sockets.length
 await p.goto(url);await p.waitForFunction(()=>window.__homi?.frames>=10||document.querySelector('main').textContent.includes('WebGL'))
 assert.equal(await p.locator('main').innerText(),'');assert.deepEqual(report.issues,[])
 assert.equal(await p.getByRole('button').count(),2);assert.equal(report.sockets.length,prior)
 const rects=await p.evaluate(()=>Array.from(document.querySelectorAll('#pick button span,#pick footer,hgroup'),el=>{const {x,y,right,bottom}=el.getBoundingClientRect();return {x,y,right,bottom}}))
 assert(rects.every(r=>r.x>=0&&r.y>=0&&r.right<=width+.1&&r.bottom<=height+.1))
 const [heading,boy,girl,footer]=rects
 assert(boy.right<girl.x&&boy.bottom<footer.y&&heading.bottom<boy.y,JSON.stringify(rects))
 await snap(p,profile+'-pick')
 const pick=p.getByRole('button',{name:style?'여자':'남자',exact:true})
 if(mobile)await pick.tap();else await pick.click()
 await p.waitForFunction(offline=>__homi.view.home?.root.visible&&__homi.square.own&&(offline||__homi.square.ready),offline,{timeout:15000});await frames(p,8)
 const entry=await state(p);assert(entry.third&&entry.visible&&entry.valid&&entry.style===style&&entry.arm>3.9);assert.match(String(entry.me),/^\d{5}$/)
 assert.equal(entry.ready,!offline);assert.equal(entry.fov,profile==='phone'?64:54)
 const panels=await p.evaluate(()=>['header','#meter','#view','nav'].map(s=>document.querySelector(s).getBoundingClientRect().toJSON()))
 assert(panels.every(r=>r.left>=0&&r.top>=0&&r.right<=width&&r.bottom<=height));assert(panels[0].right<panels[2].x||panels[0].bottom<panels[2].y)
 await snap(p,profile+'-walk');report.profiles.push({profile,width,height,rects,entry,panels});console.log(profile,'entry',entry.me,entry.text,entry.arm)
 return p
}
const bubbles=async p=>{
 const r=await p.locator('#labels div:visible').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().toJSON()))
 assert.equal(r.length,2);const [a,b]=r
 assert(a.right<b.x||b.right<a.x||a.bottom<b.y||b.bottom<a.y,JSON.stringify(r))
 assert(r.every(a=>a.x>=0&&a.y>=0&&a.right<=p.viewportSize().width));return r
}
// Additional local checks use browser-level disconnects. Never put extra
// churn on a public room, and keep the original two-way greeting sequence.
async function resume(p,profile){
 if(offline||!url.startsWith('http://127.0.0.1:'))return
 const initial=await state(p)
 await p.context().setOffline(true)
 await p.waitForFunction(()=>!__homi.square.ready)
 const disconnected=await state(p)
 await p.context().setOffline(false)
 await p.waitForFunction(()=>__homi.square.ready,null,{timeout:6000})
 const restored=await state(p)
 assert(disconnected.third&&restored.third&&restored.valid&&restored.style===initial.style)
 assert.match(String(restored.me),/^\d{5}$/)
 assert(await p.evaluate(()=>!__homi.square.shared&&!__homi.square.pending))
 ;(report.resumes??=[]).push({profile,id:initial.me,offline:!disconnected.ready,restored:restored.me,valid:restored.valid,third:restored.third})
}
const see=(p,name)=>p.waitForFunction(id=>__homi.square.others.has(id),name,{timeout:7000})
const waitForPose=(p,name,pos)=>p.waitForFunction(({id,x,z})=>{const o=__homi.square.others.get(id);return o&&Math.hypot(o.x-x,o.z-z)<.075},{id:name,...pos},{timeout:6000})
try{
 const a=await open('pc',1440,810,0),A=(await state(a)).me
 await a.keyboard.press('v');await a.waitForFunction(()=>!__homi.view.third&&__homi.camera.fov===21&&!__homi.view.home.root.visible);await snap(a,'pc-scenery');await a.keyboard.press('v');await frames(a,2)
 await a.mouse.wheel(0,-230);await frames(a,15);report.zoom=(await state(a)).arm;assert(report.zoom<4);await a.mouse.wheel(0,230);await frames(a,24)
 const b=await open('phone',390,844,1),B=(await state(b)).me
 if(!offline){
  assert.notEqual(A,B);await Promise.all([see(a,B),see(b,A)]);await frames(a,10)
  const aa=await state(a),bb=await state(b);report.joined=[aa,bb]
  assert.equal(aa.room,bb.room);assert.equal(aa.others.find(o=>o.id===B).style,1);assert.equal(bb.others.find(o=>o.id===A).style,0)
  assert(aa.others.find(o=>o.id===B).tag&&bb.others.find(o=>o.id===A).tag)
  assert(Math.hypot(aa.pose.x-bb.pose.x,aa.pose.z-bb.pose.z)>.92)
  await snap(a,'pc-pair');await snap(b,'phone-pair')
  await b.getByRole('button',{name:'풍경 보기'}).tap();await b.waitForFunction(()=>__homi.camera.fov===36&&!__homi.view.third)
  await frames(b,8);const scenery=await state(b);assert.equal(scenery.fov,36);assert(scenery.ready&&!scenery.visible&&scenery.others.every(o=>!o.visible&&!o.tag))
  await snap(b,'phone-scenery');await b.getByRole('button',{name:'3인칭으로 돌아가기'}).tap();await frames(b,3)
  await a.keyboard.press('g');await b.getByRole('button',{name:A+'님께 답인사'}).waitFor({state:'visible',timeout:5000});await frames(b,24)
  const greeting=await state(b);assert.equal(greeting.others.find(o=>o.id===A).action,0);report.greeting=greeting;await snap(b,'phone-greeting')
  await b.getByRole('button',{name:A+'님께 답인사'}).tap();await a.waitForFunction(id=>__homi.square.others.get(id).actor.action===2,B);await frames(a,28)
  report.reply=await state(a);report.labels=await Promise.all([bubbles(a),bubbles(b)])
  await Promise.all([snap(a,'pc-reply'),snap(b,'phone-reply')])
  await a.keyboard.down('s');await frames(a,21);await a.keyboard.up('s');await frames(a,21)
  const posA=(await state(a)).pose;assert(Math.hypot(aa.pose.x-posA.x,aa.pose.z-posA.z)>.52);await waitForPose(b,A,posA)
  const client=await b.context().newCDPSession(b);const touch=(type,points)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y,id])=>({x,y,id}))})
  await touch('touchStart',[[66,756,1]]);await touch('touchStart',[[66,756,1],[305,340,2]])
  await touch('touchMove',[[66,805,1],[230,358,2]]);await frames(b,18);await touch('touchEnd',[]);await frames(b,22)
  const posB=(await state(b)).pose;assert(Math.hypot(bb.pose.x-posB.x,bb.pose.z-posB.z)>.5&&posB.yaw>bb.pose.yaw+.28);await waitForPose(a,B,posB)
  report.moved=await Promise.all([state(a),state(b)]);await Promise.all([snap(a,'pc-moving'),snap(b,'phone-moving')])
  await touch('touchStart',[[158,312,1]]);await touch('touchStart',[[158,312,1],[250,312,2]])
  await touch('touchMove',[[135,312,1],[284,312,2]]);await frames(b,5);await touch('touchEnd',[])
  report.pinch=(await state(b)).arm;assert(report.pinch<bb.arm*.8)
  await b.getByRole('button',{name:'새해 인사',exact:true}).tap();await a.getByRole('button',{name:B+'님께 답인사'}).waitFor({state:'visible',timeout:5000});await frames(a,31)
  report.bow=await state(a);await snap(a,'pc-bow')
  await b.context().setOffline(true);await a.waitForFunction(id=>!__homi.square.others.has(id),B,{timeout:5500});await b.waitForFunction(()=>!__homi.square.ready)
  report.disconnected=await state(b);await b.context().setOffline(false);await b.waitForFunction(()=>__homi.square.ready);const again=(await state(b)).me
  assert.match(String(again),/^\d{5}$/);assert.notEqual(again,A)
  await see(a,again);report.reconnected=await Promise.all([state(a),state(b)])
  assert.equal(report.reconnected[0].others.filter(o=>o.id===again).length,1)
  assert(await b.evaluate(()=>!__homi.square.shared&&!__homi.square.pending))
  await b.close();await a.waitForFunction(id=>!__homi.square.others.has(id),again,{timeout:6000});report.afterLeave=await state(a)
  console.log('two-way movement, wave, reply, bow, disconnect, reconnection and leave OK')
 }else{await b.close();assert.equal(report.sockets.length,0)}
 await resume(a,'pc');await a.close()
 const c=await open('wide',844,390,1);await resume(c,'wide');await c.close()
 if(offline||url.startsWith('http://127.0.0.1:')){
  const d=await open('compact',1366,768,0);await resume(d,'compact');await d.close()
 }
 if(offline)assert.equal(report.sockets.length,0)
 else {
  assert(report.sockets.length>=4&&report.sockets.every(s=>s===2))
 }
 assert(!report.requests.includes('unexpected'));assert.deepEqual(report.issues,[]);report.passed=true
}finally{await browser.close();writeFileSync(out+'/together.json',JSON.stringify(report,null,2))}
