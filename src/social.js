import * as T from 'three'
import {actor} from './avatar.js'
import {channel,greetings,number,angle,distance,reach} from './together.js'

const host='wss://new-year-village-2-square.banjjak-skdl3965.workers.dev'
const local=['127.0.0.1','localhost'].includes(location.hostname)
const endpoint=location.protocol==='file:'||new URLSearchParams(location.search).has('solo')?null:
 local?'ws://127.0.0.1:8787'+channel:location.origin==='https://arthong1.github.io'?host+channel:null
const get=id=>document.getElementById(id)
const point=new T.Vector3()
function badge(name){
 const box=document.createElement('div'),label=document.createElement('b'),bubble=document.createElement('span')
 box.append(bubble,label);box.hidden=true
 if(name)label.textContent=name;else box.className='self'
 get('labels').append(box)
 let until=0,half=0,height=0
 return {box,bubble,show(kind,now){bubble.textContent=greetings[kind];until=now+4200;half=0},
  draw(camera,p,now,visible,placed){
   if(now>=until&&bubble.textContent){bubble.textContent='';half=0}
   if(!visible||(!name&&now>=until)){box.hidden=true;return}
   point.set(p.x,1.62,p.z).project(camera)
   if(Math.abs(point.z)>=1||Math.abs(point.x)>1||Math.abs(point.y)>1){box.hidden=true;return}
   // Measure only on a change of wording. Favor nearby names and stack a
   // reply above, rather than across, the first speaker on a narrow screen.
   if(!half){box.hidden=false;half=box.offsetWidth*.5+5;height=box.offsetHeight+5}
   const x=T.MathUtils.clamp((1+point.x)*innerWidth*.5,half,innerWidth-half),base=(1-point.y)*innerHeight*.5
   let y=base
   for(const r of placed)if(Math.abs(x-r.x)<half+r.half&&y>r.top&&y-height<r.bottom)y=r.top
   const limit=now<until?112:12
   box.hidden=base-y>limit||y-height<5||y>innerHeight-20
   if(box.hidden)return
   const top=y-height
   // Maintain descending top order so a label can only move up the stack.
   let i=placed.length;while(i&&placed[i-1].top<top)i--
   placed.splice(i,0,{x,half,top,bottom:y})
   box.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`
  }
 }
}
export function social(scene,walker,view,low){
 const p=walker.p,others=new Map(),online=get('online'),name=get('name'),me=badge(),reply=get('reply'),wave=get('wave'),bow=get('bow')
 let socket,style,token='',room,ready=false,last,opened,pong,next=0,wait=900,own,invitation,expiration=0,allowed=0
 const clock=()=>performance.now()
 function status(){
  online.className=ready?'live':''
  online.textContent=ready?`${room}광장 · ${others.size+1}명`:!endpoint?'혼자 걷기':socket?'연결 중':'혼자 걷기 · 재연결 중'
  name.textContent=own||'·····'
 }
 function remove(id){
  const o=others.get(id);if(!o)return
  if(invitation===id)reply.hidden=true
  o.actor.remove();o.badge.box.remove();others.delete(id)
 }
 function add([id,style,x,z,yaw]){
  if(id===own||others.has(id))return
  others.set(id,{id,style,x,z,yaw,to:{x,z,yaw},actor:actor(scene,style,1),badge:badge(id),visible:true})
 }
 function send(a){if(socket?.readyState===1)socket.send(JSON.stringify(a))}
 function disconnected(){
  const ws=socket;socket=null;ready=false
  if(ws){ws.onopen=ws.onclose=ws.onmessage=null;ws.close()}
  for(const id of others.keys())remove(id)
  next=clock()+wait*(1+.28*Math.random());wait=Math.min(wait*1.9,25000)
  own??=number();status()
 }
 function connect(){
  if(!endpoint||socket||style==null||document.hidden||!navigator.onLine)return
  opened=clock()
  try{socket=new WebSocket(endpoint)}catch{disconnected();return}
  status();let join
  socket.onopen=()=>{join={x:p.x,z:p.z,yaw:view.heading};send(['hi',style,p.x,p.z,join.yaw,token])}
  socket.onclose=disconnected
  socket.onmessage=e=>{
   const [kind,a,b,c,d]=JSON.parse(e.data),now=clock()
   if(kind==='s'){
    ready=true;own=a[0];token=d;room=c;wait=900;pong=now
    // Apply a server-assigned side step once, preserving movement during RTT.
    const dx=p.x-join.x,dz=p.z-join.z
    p.x=a[2];p.z=a[3];walker.nav.move(p,dx,dz)
    last={x:a[2],z:a[3],yaw:a[4],at:now,ping:now}
    b.forEach(add);status()
   }else if(kind==='p')pong=now
   else if(kind==='c'){p.x=a;p.z=b;last.x=a;last.z=b}
   else if(kind==='+'){add(a);status()}
   else if(kind==='-'){remove(a);status()}
   else if(others.has(a)){
    const o=others.get(a)
    if(kind==='m')o.to={x:b,z:c,yaw:d}
    if(kind==='g'){
     o.actor.say(b,now/1000);o.badge.show(b,now)
     if(b!==2){
      invitation=a;expiration=now+7400
      reply.textContent=`${a}님께 답인사`;reply.hidden=false
     }
    }
   }
  }
 }
 function act(kind,target=0){
  const now=clock();if(style==null||now<allowed||kind===2&&(reply.hidden||now>=expiration))return
  allowed=now+2050;view.home.say(kind,now/1000);me.show(kind,now)
  if(ready)send(['g',kind,target]);if(kind===2)reply.hidden=true
 }
 wave.onclick=()=>act(0);bow.onclick=()=>act(1);reply.onclick=()=>act(2,invitation)
 addEventListener('keydown',e=>{
  if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||style==null)return
  if(e.code==='KeyG')act(0)
  if(e.code==='KeyH')act(1)
  if(e.code==='KeyV')view.toggle.click()
 })
 function leave(){if(socket)disconnected()}
 function resume(){next=0;if(style!=null&&!socket)connect()}
 addEventListener('pagehide',leave);addEventListener('pageshow',resume)
 addEventListener('offline',leave);addEventListener('online',resume)
 document.addEventListener('visibilitychange',()=>document.hidden?leave():resume())
 function enter(i){
  if(style!=null)return
  style=i;view.enter(i)
  if(!endpoint||!navigator.onLine)own=number()
  status();connect()
 }
 const clip=new T.Matrix4(),frustum=new T.Frustum(),bounds=new T.Sphere(new T.Vector3(),1.08)
 function tick(camera,sun,dt,now,quality=1){
  if(style==null)return
  if(endpoint){
   if(!socket&&now>=next)connect()
   if(socket&&now-(ready?pong:opened)>(ready?33000:9200))disconnected()
   if(ready){
    if(now-last.at>=(others.size>=12?200:127)&&(distance(p,last)>.004||Math.abs(angle(view.heading-last.yaw))>.016)){
     send(['m',p.x,p.z,view.heading]);Object.assign(last,{at:now,x:p.x,z:p.z,yaw:view.heading})
    }
    if(now-last.ping>14000){last.ping=now;send(['p'])}
   }
  }
  const busy=now<allowed
  if(busy!==wave.disabled)wave.disabled=bow.disabled=reply.disabled=busy
  if(!reply.hidden&&(now>=expiration||!others.has(invitation)||distance(others.get(invitation),p)>reach))reply.hidden=true
  const placed=[],pos=camera.position
  me.draw(camera,p,now,view.home.root.visible,placed)
  const arm=Math.hypot(p.x-pos.x,p.z-pos.z),c=Math.cos(p.yaw),s=Math.sin(p.yaw)
  // Cull the whole rig before displacing clothing, testing line of sight
  // and transforming its individual limbs. Never cull network updates.
  if(others.size)frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  let budget=Math.max(1,Math.round((low?3:others.size>10?4:6)*quality))
  const ordered=[...others.values()].sort((a,b)=>distance(a,p)-distance(b,p))
  for(const o of ordered){
   const dx=o.to.x-o.x,dz=o.to.z-o.z,k=1-Math.exp(-15*dt),step=k*Math.hypot(dx,dz)
   o.x+=dx*k;o.z+=dz*k;o.yaw+=k*angle(o.to.yaw-o.yaw)
   // Don't let a walker in a closer row fill the camera or hide your own
   // character. The scenery switch clears all people locally, never the room.
   const d=distance(o,pos),along=(o.x-p.x)*c+(o.z-p.z)*s,across=(o.z-p.z)*c-(o.x-p.x)*s
   const blocking=along<.12&&along> -arm&&Math.abs(across)<.56
   bounds.center.set(o.x,.78,o.z)
   const show=view.third&&!blocking&&d<=(low?52:90)&&d>.63&&frustum.intersectsSphere(bounds)
   if(show){
    const near=d<(o.actor.level?15:13)*quality
    const tier=near&&budget-->0?(!low&&d<(o.actor.level===2?5.75:5.1)*quality?2:1):0
    o.actor.detail(tier);o.actor.draw(o.x,o.z,o.yaw,dt,now/1000,step,sun,o.id%29)
   }else o.actor.hide()
   if(show&&d<19&&(now-o.checked>220||!o.checked)){
    o.visible=walker.nav.sight(pos.x,pos.z,o.x-pos.x,o.z-pos.z)===1;o.checked=now
   }
   o.badge.draw(camera,o,now,show&&d<19&&o.visible,placed)
  }
 }
 return {enter,tick,others,get own(){return own},get ready(){return ready},get room(){return room}}
}
