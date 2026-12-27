import * as T from 'three'
import {sample,stride,neighbours,fuse,tidePath,maxPace,maxPoints,burst} from './tide.js'
import {actor} from './avatar.js'
import {greetings,number,angle,distance,reach,
 displayNumber,wearId,wearLease,wearRenew,wearInterval} from './together.js'

function server(){
 if(location.protocol==='file:'||new URLSearchParams(location.search).has('solo'))return null
 if(['127.0.0.1','localhost'].includes(location.hostname))return 'ws://127.0.0.1:8787'
 if(location.origin==='https://arthong1.github.io')return 'wss://new-year-village-2-square.banjjak-skdl3965.workers.dev'
 return null
}
const crafting=()=>document.body.classList.contains('crafting')
const modal=()=>crafting()||document.body.classList.contains('choosing')
const clock=()=>performance.now()
const heading=yaw=>Number.isFinite(yaw)&&Math.abs(yaw)<=3.142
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
 const endpoint=server(),valid=(x,z)=>Number.isFinite(x)&&Number.isFinite(z)&&walker.nav.valid(x,z)
 let total=1,socket,style,room,ready=false,last,opened,pong,next=0,wait=900,own,invitation,expiration=0,allowed=0
 let pace=0,credits=burst,refill=0,pauseUntil=0,capable=false,away=false,workshop=false,workshopUntil=Infinity
 // Lease and acknowledgements belong only to this live connection. A single
 // in-flight nonzero request, with a priority zero as an ordering barrier.
 let wanted=0,shared=0,waiting=null,ackBy=Infinity,renewAt=0,sendAfter=0,leaseUntil=Infinity
 const ackTimeout=()=>Math.max(2000,Math.min(8000,pace))
 let deadline=Infinity,timer
 const foreground=()=>!away&&!document.hidden&&navigator.onLine
 const connected=()=>ready&&socket?.readyState===1&&capable
 const canShare=()=>connected()&&foreground()&&!crafting()
 function status(){
  online.className=ready?'live':''
  online.textContent=ready?(others.size?`주변 ${others.size}명`:'호미곶'):!endpoint||clock()<pauseUntil?'혼자 걷기':socket?'연결 중':'혼자 걷기 · 재연결 중'
  name.textContent=own||'·····'
 }
 function dress(o,id,until=0){
  o.until=until
  if(o.worn!==id){o.worn=id;o.actor.wear(id)}
 }
 function remove(id){
  const o=others.get(id);if(!o)return
  if(invitation===id)reply.hidden=true
  const reschedule=o.until===deadline
  dress(o,0);o.actor.remove();o.badge.box.remove();others.delete(id)
  if(reschedule&&socket)expire(clock())
 }
 function validView(v){
  return Array.isArray(v)&&v.length===5&&displayNumber(v[0])&&(v[1]===0||v[1]===1)&&valid(v[2],v[3])&&heading(v[4])
 }
 function add([id,style,x,z,yaw]){
  if(id===own||others.has(id)||others.size>=neighbours)return
  others.set(id,{id,style,x,z,yaw,to:{x,z,yaw},actor:actor(scene,style,1),badge:badge(id),visible:true,worn:0,until:0})
 }
 function send(packet){
  if(socket?.readyState===1){
   try{socket.send(JSON.stringify(packet));return true}catch{ /* close below */ }
  }
  disconnected();return false
 }
 function disconnected(failed=false){
  // Keep cached v1/v2 clients on the legacy server, but never send an
  // overloaded v3 crowd back to that single allocator.
  total=1;pace=0;credits=burst;refill=0
  const ws=socket;socket=null;ready=capable=false;room=undefined
  clearTimeout(timer);deadline=ackBy=leaseUntil=Infinity;waiting=null
  wanted=shared=renewAt=sendAfter=expiration=0;invitation=undefined;reply.hidden=true
  if(ws){ws.onopen=ws.onclose=ws.onerror=ws.onmessage=null;ws.close(1000)}
  for(const id of others.keys())remove(id)
  next=clock()+wait*(1+.28*Math.random());wait=Math.min(wait*1.9,failed?120000:25000)
  own??=number();status()
 }
 // One nearest-deadline alarm, independent of visibility culling, the render
 // rate and the host's foreground workshop heartbeat. No per-actor timers.
 function expire(now){
  clearTimeout(timer)
  deadline=Math.min(ackBy,leaseUntil,workshopUntil)
  if(now>=deadline)return disconnected()
  for(const o of others.values())if(o.worn){
   if(now>=o.until)dress(o,0)
   else deadline=Math.min(deadline,o.until)
  }
  if(deadline<Infinity)timer=setTimeout(()=>expire(clock()),Math.max(1,Math.ceil(deadline-clock())))
 }
 function request(id,now){
  if(id)renewAt=now+wearRenew
  else{
   leaseUntil=Infinity
   if(waiting>0)sendAfter=Infinity
  }
  waiting=id;ackBy=now+(id?ackTimeout():2000)
  if(!send(['w',id]))return false
  last.ping=now
  expire(now);return true
 }
 function flush(now){
  if(wanted&&waiting===null&&now>=sendAfter&&(!shared||now>=renewAt)&&canShare())return request(wanted,now)
  return true
 }
 function publish(id){
  if(!wearId(id)||!connected()||(id&&!canShare()))return false
  if(id===wanted)return true
  const now=clock();wanted=id
  // Supersede even a publish whose ACK hasn't arrived. Wait for the zero
  // before sending the last new choice, including a quick A → B → A.
  if(shared||waiting>0){shared=0;return request(0,now)}
  return flush(now)
 }
 function acknowledge(id,now){
  if(id!==waiting||now>=ackBy)return
  pong=now
  waiting=null;ackBy=Infinity
  // Space changes from the ACK, not the outbound timestamp: variable RTT
  // must not squeeze two positive updates into one server-side interval.
  if(id||sendAfter===Infinity)sendAfter=now+wearInterval
  if(id&&wanted===id){shared=id;leaseUntil=renewAt-wearRenew+wearLease}
  expire(now);flush(now)
 }
 function target(o,x,z,yaw,now){
  const span=Math.hypot(x-o.x,z-o.z)
  // Never slide a sparse update through a building or sprint an avatar
  // across the screen. A distant discontinuity gets a fresh pose.
  if(span>6||span>1&&walker.nav.sight(o.x,o.z,x-o.x,z-o.z)<1){o.x=x;o.z=z;o.glide=0}
  else o.glide=Math.min(stride,Math.max(160,now-(o.received??now)))
  o.received=now
  o.to={x,z,yaw}
 }
 function connect(){
  if(!endpoint||socket||style==null||!foreground()||crafting()||clock()<pauseUntil)return
  opened=clock()
  try{socket=new WebSocket(endpoint+tidePath)}catch{disconnected(true);return}
  const ws=socket;let join
  status()
  ws.onopen=()=>{
   if(ws!==socket)return
   const {x,z}=p,yaw=view.heading
   if(!foreground()||crafting()||!valid(x,z)||!heading(yaw))return disconnected()
   join={x,z}
   send(['hi',style,x,z,yaw])
  }
  ws.onerror=()=>{if(ws===socket)disconnected(true)}
  ws.onclose=e=>{
   if(ws!==socket)return
   if(e?.code===4012)pauseUntil=clock()+1000*(Math.min(86400,Math.max(1,Number(e.reason)||60))+Math.random()*45)
   disconnected(true)
  }
  ws.onmessage=({data})=>{
   if(ws!==socket)return
   if(!foreground())return leave()
   if(typeof data!=='string'||data.length>4096)return disconnected(true)
   let packet
   try{packet=JSON.parse(data)}catch{return disconnected(true)}
   if(!Array.isArray(packet))return disconnected(true)
   const [kind,a,b,c]=packet,now=clock(),n=packet.length
   if(now>=deadline)expire(now)
   if(ws!==socket)return
   if(kind==='s'){
    if(ready||!join||n!==4||!validView(a)||a[1]!==style||
       !Array.isArray(b)||b.length>neighbours||!b.every(validView)||new Set([a[0],...b.map(v=>v[0])]).size!==b.length+1||
       !Number.isSafeInteger(c)||c<1)return disconnected(true)
    ready=true;own=a[0];room=c;wait=900;pong=now
    // Apply a server-assigned side step once, preserving movement during RTT.
    const dx=p.x-join.x,dz=p.z-join.z
    p.x=a[2];p.z=a[3];walker.nav.move(p,dx,dz)
    last={x:a[2],z:a[3],px:a[2],pz:a[3],yaw:a[4],changed:now,at:now-stride,ping:now,trail:[],sent:now}
    b.forEach(add);status()
   }else if(!ready)return
   else if(kind==='pace'&&n===2&&Number.isInteger(a)&&a>=0&&a<=maxPace){pace=a;refill=now}
   else if(kind==='n'&&n===2&&Number.isInteger(a)&&a>=1&&a<=fuse){total=a;status()}
   else if(kind==='batch'){
    // At most one pose and one ornament per neighbour. Validate the entire
    // batch before applying any part; never treat an ornament as a pose.
    if(n!==2||!Array.isArray(a)||a.length<2||a.length>neighbours*2||
       !a.every(v=>Array.isArray(v)&&displayNumber(v[1])&&(
        v.length===5&&v[0]==='m'&&valid(v[2],v[3])&&heading(v[4])||
        v.length===3&&v[0]==='w'&&wearId(v[2])))||
       new Set(a.map(v=>v[0]+v[1])).size!==a.length)return disconnected()
    for(const [kind,id,x,z,yaw] of a){
     const o=others.get(id);if(!o)continue
     if(kind==='m')target(o,x,z,yaw,now)
     else if(connected())dress(o,x,x?now+wearLease:0)
    }
    if(now+wearLease<deadline&&a.some(v=>v[0]==='w'&&v[2]))expire(now)
   }
   else if(kind==='r'){
    if(n!==3||!Array.isArray(a)||a.length>neighbours||!a.every(validView)||
       new Set([own,...a.map(v=>v[0])]).size!==a.length+1||!Number.isInteger(b)||b<=a.length||b>fuse)return disconnected()
    const keep=new Set(a.map(v=>v[0]))
    for(const [id,o] of others)if(!keep.has(id))remove(id);else dress(o,0)
    for(const v of a){add(v);others.get(v[0]).to={x:v[2],z:v[3],yaw:v[4]}}
    total=b;status()
   }
   else if(kind==='cap'&&n===2){
    if(a===1)capable=true
    else if(capable)disconnected()
   }else if(kind==='wa'&&connected()&&n===2&&wearId(a))acknowledge(a,now)
   else if(kind==='p'&&n===1)pong=now
   else if(kind==='c'&&n===3&&valid(a,b)){p.x=a;p.z=b;last.x=a;last.z=b;last.trail.length=0;last.sent=now;pong=now}
   else if(kind==='+'&&n===2&&validView(a)){add(a);status()}
   else if(kind==='-'&&n===2&&others.has(a)){remove(a);status()}
   else if(others.has(a)){
    const o=others.get(a)
    if(kind==='m'&&n===5&&heading(packet[4])&&valid(b,c))target(o,b,c,packet[4],now)
    else if(kind==='g'&&n===3&&[0,1,2].includes(b)&&!crafting()){
     o.actor.say(b,now/1000);o.badge.show(b,now)
     if(b!==2){
      invitation=a;expiration=now+7400
      reply.textContent=`${a}님께 답인사`;reply.hidden=false
     }
    }else if(connected()&&wearId(b)&&((kind==='w'&&n===3)||
      (kind==='ws'&&n===4&&b>0&&Number.isInteger(c)&&c>=1&&c<=wearLease/1000))){
     dress(o,b,b?now+(kind==='ws'?c*1000:wearLease):0)
     if(o.until<deadline)expire(now)
    }
   }
  }
 }
 function act(kind,target=0){
  const now=clock();if(style==null||modal()||now<allowed||kind===2&&(reply.hidden||now>=expiration))return
  allowed=now+2050;view.home.say(kind,now/1000);me.show(kind,now)
  if(ready){walk(now,true);if(ready)send(['g',kind,target])}
  if(kind===2)reply.hidden=true
 }
 wave.onclick=()=>act(0);bow.onclick=()=>act(1);reply.onclick=()=>act(2,invitation)
 addEventListener('keydown',e=>{
  if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||style==null||modal())return
  if(e.code==='KeyG')act(0)
  if(e.code==='KeyH')act(1)
  if(e.code==='KeyV')view.toggle.click()
 })
 function leave(){
  if(!socket)return
  if(connected()&&(waiting>0||shared))publish(0)
  if(socket)disconnected()
 }
 function resume(){next=0;if(style!=null&&!socket)connect()}
 addEventListener('pagehide',()=>{away=true;leave()});addEventListener('pageshow',()=>{away=false;resume()})
 addEventListener('offline',leave);addEventListener('online',resume)
 document.addEventListener('visibilitychange',()=>document.hidden?leave():resume())
 function enter(i){
  if(style!=null||(i!==0&&i!==1))return
  style=i;view.enter(i)
  if(!endpoint||!navigator.onLine)own=number()
  status();connect()
 }
 function maintain(now){
  if(style==null||!endpoint)return
  if(!foreground())return leave()
  if(now>=deadline)expire(now)
  const paused=crafting()
  if(paused!==workshop){
   workshop=paused;workshopUntil=paused?now+30000:Infinity
   if(paused){
    if(ready)walk(now,true)
    reply.hidden=true;expiration=0
    if(socket&&!ready)return disconnected()
    if(wanted)publish(0)
   }else next=0
   if(socket)expire(now)
  }
  if(!paused){
   if(!socket&&now>=next)connect()
   if(socket&&now-(ready?pong:opened)>(ready?33000:9200))return disconnected(true)
   if(ready&&pace&&!waiting&&!paused&&wanted&&now>=renewAt&&last.trail.length)walk(now,true)
   flush(now)
  }
  if(ready&&now-last.ping>=(pace?25000:14000)){last.ping=now;send(['p'])}
 }
 // The first few changes are sent immediately. At high attendance a
 // replenishing budget batches intermediate chords while still allowing
 // touch/keyboard input, camera, lighting and the local walk at frame rate.
 function walk(now,force){
  const {x,z}=p,yaw=view.heading,trail=last.trail
  if(!heading(yaw))return
  const changed=sample(last,now,x,z,yaw)
  if(changed||force&&(distance(p,last)>.004||Math.abs(angle(yaw-last.yaw))>.016)){
   if(!valid(x,z))return
   // Keep precision next to walls. Round only if still on valid ground.
   let u=+x.toFixed(4),v=+z.toFixed(4)
   if(!valid(u,v)){u=x;v=z}
   trail.push(u,v);Object.assign(last,{at:now,x:u,z:v,yaw})
  }
  if(!trail.length)return
  if(ready&&socket.bufferedAmount>8192){if(trail.length>=maxPoints*2)disconnected(true);return}
  if(pace){
   credits=Math.min(burst,credits+(now-refill)/pace);refill=now
   if(!force&&trail.length<maxPoints*2&&credits<1&&now-last.sent<maxPace)return
   credits=Math.max(0,credits-1)
  }
  if(!pace&&trail.length===2)send(['m',trail[0],trail[1],+last.yaw.toFixed(4)])
  else{
   // Ride the same message as the walk when the accessory needs renewal.
   // Never renew early on a burst: a long pacing interval isn't a reason
   // to keep pushing an unchanged ornament to every neighbour.
   // When steady transmissions are 14.5–19s apart, carry the lease on
   // that step instead of sending a second frame a few seconds later.
   const lead=pace>=14000&&credits<1?wearRenew-pace+500:500
   const renew=shared&&shared===wanted&&waiting===null&&now>=sendAfter&&now>=renewAt-lead?shared:0
   if(renew){renewAt=now+wearRenew;waiting=renew;ackBy=now+ackTimeout();expire(now)}
   last.ping=now;send(['t',trail,+last.yaw.toFixed(4),renew])
  }
  last.sent=now;trail.length=0
 }
 const clip=new T.Matrix4(),frustum=new T.Frustum(),bounds=new T.Sphere(new T.Vector3(),1.08)
 function tick(camera,sun,dt,now,quality=1){
  if(style==null)return
  maintain(now)
  if(workshop)return
  if(ready)walk(now,false)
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
   const dx=o.to.x-o.x,dz=o.to.z-o.z,k=o.glide>0?Math.min(1,dt*1000/o.glide):1-Math.exp(-15*dt),step=k*Math.hypot(dx,dz)
   if(o.glide>0)o.glide-=dt*1000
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
 return {enter,tick,others,maintain,publish,get own(){return own},get ready(){return ready},get room(){return room},get population(){return total},get pace(){return pace},
  get canShare(){return canShare()},get shared(){return shared},get pending(){return wanted!==0&&(!shared||waiting!==null)},
  get withdrawing(){return waiting===0}}
}
