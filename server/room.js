import {navigation} from '../src/plan.js'
import {number,angle,capacity,maxSockets,reach,distance,displayNumber,wearId,wearInterval,wearLease} from '../src/together.js'
import layout from './layout.json' with {type:'json'}

const nav=navigation()
for(const b of layout.blocks)nav.block(...b)
for(const c of layout.rounds)nav.round(...c)
const valid=(x,z)=>Number.isFinite(x)&&Number.isFinite(z)&&nav.valid(x,z)
const pose=(x,z,yaw)=>Number.isFinite(yaw)&&Math.abs(yaw)<=3.142&&valid(x,z)
export const view=p=>[p.name,p.style,p.x,p.z,p.yaw]
export {pose,nav}
export const emit=(ws,data)=>{try{ws.send(JSON.stringify(data))}catch{ /* closed in flight */ }}
function spread(p,others){
 if(!others.some(o=>distance(p,o)<.96))return
 // A line looking east, then staggered rows behind it. No move across a wall.
 const c=Math.cos(p.yaw),s=Math.sin(p.yaw)
 for(let row=0;row<=6;row++)for(const col of [1,-1,0,2,-2,3,-3,4,-4]){
  const dx=-1.35*c*row-1.08*s*col,dz=-1.35*s*row+1.08*c*col,x=p.x+dx,z=p.z+dz
  if(!valid(x,z)||others.some(o=>distance({x,z},o)<.96))continue
  if(nav.sight(p.x,p.z,dx,dz)<1)continue
  p.x=x;p.z=z;return
 }
}

// Socket attachments, not a user database. The table survives hibernation via
// the attached state; recently disconnected seats are best effort, RAM only.
export class Square {
 constructor(sockets=[],now,limit=maxSockets){
  this.limit=limit;this.maxFrame=180
  this.live=new Map();this.recent=new Map()
  this.nextExpiry=Infinity;this.cooldown=new WeakMap()
  for(const ws of sockets){
   const p=ws.deserializeAttachment();if(p==null)continue
   if(typeof p!=='object'||Array.isArray(p)){this.drop(ws,now);continue}
   // Sockets attached before the upgrade are v1. Never infer the version
   // from a hello, and never elevate an old attachment to a publisher.
   if(p.version===undefined)p.version=1
   if(![1,2].includes(p.version)||!Number.isFinite(p.seen)||!Number.isFinite(p.tick)||
      !Number.isFinite(p.credit)||p.credit<0||p.credit>16||
      (p.name!=null&&(!displayNumber(p.name)||![0,1].includes(p.style)||!pose(p.x,p.z,p.yaw)||
       !Number.isInteger(p.room)||p.room<1||p.room>Math.ceil(maxSockets/capacity)))){
    this.drop(ws,now);continue
   }
   if(p.version===2){
    if('token' in p||!wearId(p.worn)||!Number.isSafeInteger(p.until)||
       (now!==undefined&&p.until>now+wearLease)||
       (p.worn?(!p.name||p.until<=p.seen||p.until>p.seen+wearLease):p.until!==0)){
     delete p.token;p.worn=0;p.until=0;ws.serializeAttachment(p)
    }
    if(p.worn){
     this.nextExpiry=Math.min(this.nextExpiry,p.until)
     this.cooldown.set(p,p.until-wearLease+wearInterval)
    }
   }
   this.live.set(ws,p)
  }
  if(now!==undefined)this.sweep(now)
 }
 accept(ws,now,version=1){
  if(version!==1&&version!==2)return this.drop(ws,now)
  if(this.live.size>=this.limit){
   this.sweep(now)
   if(this.live.size>=this.limit)return this.drop(ws,now,1013)
  }
  const p={version,seen:now,tick:now,credit:16}
  if(version===2){p.worn=0;p.until=0}
  ws.serializeAttachment(p);this.live.set(ws,p);this.sweep(now)
 }
 peers(p){return [...this.live].filter(([,o])=>o.name&&o!==p&&o.room===p.room)}
 leave(ws,now){
  const p=this.live.get(ws);this.live.delete(ws)
  if(!p?.name)return
  if(p.version===1){
   if(this.recent.size>=256)this.recent.delete(this.recent.keys().next().value)
   this.recent.set(p.token,{name:p.name,room:p.room,until:now+35000})
  }else{
   try{ws.serializeAttachment(null)}catch{ /* closed sockets have no attachment */ }
  }
  for(const [to,o] of this.peers(p)){
   if(o.from===p.name){delete o.from;delete o.invited;to.serializeAttachment(o)}
   emit(to,['-',p.name])
  }
 }
 drop(ws,now,code=1008){
  this.leave(ws,now);try{ws.close(code,'bye')}catch{ /* already closed */ }
 }
 sweep(now){
  for(const [id,r] of this.recent)if(r.until<now)this.recent.delete(id)
  for(const [ws,p] of this.live)if(now-p.seen>(p.name?42000:8000))this.drop(ws,now,4001)
  if(now>=this.nextExpiry)this.expire(now)
 }
 // Nothing wakes the object just to expire wear. Only scan when a deadline
 // passes; withdrawn or renewed leases can leave an early (harmless) bound.
 expire(now){
  this.nextExpiry=Infinity
  for(const [ws,p] of this.live)if(p.version===2&&p.worn){
   if(p.until>now)this.nextExpiry=Math.min(this.nextExpiry,p.until)
   else{this.wear(p,0,now);ws.serializeAttachment(p)}
  }
 }
 wear(p,id,now){
  // Throttle positive fan-out, even across a quick withdraw/re-publish.
  // A zero must always get through. The client coalesces further choices.
  if(id){
   if(now<(this.cooldown.get(p)??0))return
   this.cooldown.set(p,now+wearInterval)
   this.nextExpiry=Math.min(this.nextExpiry,now+wearLease)
  }else if(!p.worn)return
  p.worn=id;p.until=id?now+wearLease:0
  const text=JSON.stringify(['w',p.name,id])
  for(const [to,o] of this.peers(p))if(o.version===2)try{to.send(text)}catch{}
 }
 join(ws,p,packet,now){
  const [,style,x,z,yaw,token]=packet,legacy=p.version===1
  if(![0,1].includes(style)||!pose(x,z,yaw)||
     (legacy?packet.length!==6||typeof token!=='string'||token.length>36:packet.length!==5))return this.drop(ws,now)
  this.sweep(now)
  if(!this.live.has(ws))return
  let past
  if(legacy){
   if(token)for(const [other,o] of this.live)if(o.version===1&&o.token===token)this.drop(other,now,4002)
   past=this.recent.get(token);this.recent.delete(token)
   p.token=crypto.randomUUID()
  }
  const occupied=new Set(),rooms=[]
  for(const other of this.live.values())if(other.name){
   occupied.add(other.name);rooms[other.room]=(rooms[other.room]||0)+1
  }
  for(const r of this.recent.values())occupied.add(r.name)
  let room=past?.room||1
  if(rooms[room]>=capacity)room=1
  while(rooms[room]>=capacity)room++
  Object.assign(p,{room,style,x,z,yaw,name:past?.name??number(occupied),last:now,step:2,said:0})
  const peers=this.peers(p)
  spread(p,peers.map(([,o])=>o))
  const welcome=['s',view(p),peers.map(([,o])=>view(o)),room]
  if(legacy)welcome.push(p.token)
  emit(ws,welcome)
  if(!legacy){
   emit(ws,['cap',1])
   for(const [,o] of peers)if(o.version===2&&o.worn&&o.until>now){
    emit(ws,['ws',o.name,o.worn,Math.ceil((o.until-now)/1000)])
   }
  }
  for(const [to] of peers)emit(to,['+',view(p)])
 }
 receive(ws,text,now){
  if(now>=this.nextExpiry)this.sweep(now)
  const p=this.live.get(ws)
  if(!p)return
  if(p.name&&now-p.seen>42000)return this.drop(ws,now,4001)
  p.credit=Math.min(16,p.credit+Math.max(0,now-p.tick)*.012)-1;p.tick=now
  if(p.credit<0||typeof text!=='string'||text.length>this.maxFrame)return this.drop(ws,now)
  let packet
  try{packet=JSON.parse(text)}catch{return this.drop(ws,now)}
  if(!Array.isArray(packet))return this.drop(ws,now)
  const [kind,a,b,c]=packet
  if(!p.name){
   if(kind!=='hi'||now-p.seen>8000)return this.drop(ws,now)
   this.join(ws,p,packet,now)
  }else if(kind==='w'&&p.version===2&&packet.length===2&&wearId(a)){
   this.wear(p,a,now)
   p.seen=now;ws.serializeAttachment(p)
   return emit(ws,['wa',p.worn])
  }else if(kind==='m'&&packet.length===4&&Number.isFinite(a)&&Number.isFinite(b)&&Number.isFinite(c)){
   const d=pose(a,b,c)?Math.hypot(a-p.x,b-p.z):Infinity
   const budget=Math.min(3.5,p.step+Math.max(0,now-p.last)*.00635)
   // Check intermediate points on a delayed frame, not just its destination.
   let ok=d<=budget
   for(let f=.25;ok&&f<d-.15;f+=.25)ok=valid(p.x+(a-p.x)*f/d,p.z+(b-p.z)*f/d)
   if(!ok)emit(ws,['c',p.x,p.z])
   else{
    Object.assign(p,{x:a,z:b,yaw:angle(c),step:budget-d,last:now})
    for(const [to] of this.peers(p))emit(to,['m',p.name,a,b,p.yaw])
   }
  }else if(kind==='t'&&this.trail){
   this.trail(ws,p,packet,now)
  }else if(kind==='g'&&packet.length===3&&[0,1,2].includes(a)&&(a===2?displayNumber(b)&&b!==p.name:b===0)){
   if(now-p.said>=1800){
    const near=this.peers(p).filter(([,o])=>distance(p,o)<=reach&&nav.sight(p.x,p.z,o.x-p.x,o.z-p.z)===1)
    // Only an actual recipient can answer the latest invitation, and only
    // once. A late joiner, a new socket or a player behind a wall cannot.
    if(a===2){
     const target=near.find(([,o])=>o.name===b)
     if(target&&p.from===b&&now-p.invited<=8500){
      p.said=now;delete p.from;emit(target[0],['g',p.name,2])
     }
    }else{
     p.said=now
     for(const [to,o] of near){
      o.from=p.name;o.invited=now;to.serializeAttachment(o)
      emit(to,['g',p.name,a])
     }
    }
   }
  }else if(kind==='p'&&packet.length===1){this.sweep(now);emit(ws,['p'])}
  else return this.drop(ws,now)
  if(this.live.has(ws)){p.seen=now;ws.serializeAttachment(p)}
 }
}
