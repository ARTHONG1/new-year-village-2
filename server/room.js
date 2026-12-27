import {navigation} from '../src/plan.js'
import {number,angle,capacity,reach,distance} from '../src/together.js'
import layout from './layout.json' with {type:'json'}

const nav=navigation()
for(const b of layout.blocks)nav.block(...b)
for(const c of layout.rounds)nav.round(...c)
const valid=(x,z)=>Number.isFinite(x)&&Number.isFinite(z)&&nav.valid(x,z)
const pose=(x,z,yaw)=>Number.isFinite(yaw)&&Math.abs(yaw)<=3.142&&valid(x,z)
const view=p=>[p.name,p.style,p.x,p.z,p.yaw]
const emit=(ws,data)=>{try{ws.send(JSON.stringify(data))}catch{ /* closed in flight */ }}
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
 constructor(sockets=[]){
  this.live=new Map();this.recent=new Map()
  for(const ws of sockets){const p=ws.deserializeAttachment();if(p)this.live.set(ws,p)}
 }
 accept(ws,now){
  const p={seen:now,tick:now,credit:16}
  ws.serializeAttachment(p);this.live.set(ws,p);this.sweep(now)
 }
 peers(p){return [...this.live].filter(([,o])=>o.name&&o!==p&&o.room===p.room)}
 leave(ws,now){
  const p=this.live.get(ws);this.live.delete(ws)
  if(!p?.name)return
  if(this.recent.size>=256)this.recent.delete(this.recent.keys().next().value)
  this.recent.set(p.token,{name:p.name,room:p.room,until:now+35000})
  for(const [to] of this.peers(p))emit(to,['-',p.name])
 }
 drop(ws,now,code=1008){
  this.leave(ws,now);try{ws.close(code,'bye')}catch{ /* already closed */ }
 }
 sweep(now){
  for(const [id,r] of this.recent)if(r.until<now)this.recent.delete(id)
  for(const [ws,p] of this.live)if(now-p.seen>(p.name?42000:8000))this.drop(ws,now,4001)
 }
 join(ws,p,packet,now){
  const [,style,x,z,yaw,token]=packet
  if(packet.length!==6||![0,1].includes(style)||!pose(x,z,yaw)||typeof token!=='string'||token.length>36)return this.drop(ws,now)
  this.sweep(now)
  if(!this.live.has(ws))return
  if(token)for(const [other,o] of this.live)if(o.token===token)this.drop(other,now,4002)
  const past=this.recent.get(token);this.recent.delete(token)
  const occupied=new Set(),rooms=[]
  for(const other of this.live.values())if(other.name){
   occupied.add(other.name);rooms[other.room]=(rooms[other.room]||0)+1
  }
  for(const r of this.recent.values())occupied.add(r.name)
  let room=past?.room||1
  if(rooms[room]>=capacity)room=1
  while(rooms[room]>=capacity)room++
  Object.assign(p,{room,style,x,z,yaw,name:past?.name??number(occupied),token:crypto.randomUUID(),last:now,step:2,said:0})
  const peers=this.peers(p)
  spread(p,peers.map(([,o])=>o))
  emit(ws,['s',view(p),peers.map(([,o])=>view(o)),room,p.token])
  for(const [to] of peers)emit(to,['+',view(p)])
 }
 receive(ws,text,now){
  const p=this.live.get(ws)
  if(!p)return
  p.credit=Math.min(16,p.credit+Math.max(0,now-p.tick)*.012)-1;p.tick=now
  if(p.credit<0||typeof text!=='string'||text.length>180)return this.drop(ws,now)
  let packet
  try{packet=JSON.parse(text)}catch{return this.drop(ws,now)}
  if(!Array.isArray(packet))return this.drop(ws,now)
  const [kind,a,b,c]=packet
  if(!p.name){
   if(kind!=='hi'||now-p.seen>8000)return this.drop(ws,now)
   this.join(ws,p,packet,now)
  }else if(kind==='m'&&packet.length===4){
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
  }else if(kind==='g'&&packet.length===3&&[0,1,2].includes(a)&&Number.isInteger(b)){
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
