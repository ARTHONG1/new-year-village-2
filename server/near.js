import {Square,view,emit,nav,pose} from './room.js'
import {number,wearId,angle} from '../src/together.js'
import {neighbours as K,radius as R,fuse,maxPoints} from '../src/tide.js'

// Each edge is mutual. A local wave and its reply therefore use the same
// identity set as the two screens. No object-wide broadcast of positions.
// A 6 m/s runner may cover ~2.9 m between two packets. Avoid
// replacing a rig for every staggered arrival of a neighbour's step.
const replacementGap=3.2
const cell=6, key=(x,z)=>x*4096+z, bin=v=>Math.floor(v/cell)
const tile=p=>key(bin(p.x),bin(p.z)), sq=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2
const spots=[]
for(let row=0;row<36;row++)for(let j=-39;j<=39;j++){
 const dx=-1.18*row,dz=1.15*j
 if(row||j)spots.push({dx,dz,rank:row*row*1.38+j*j})
}
spots.sort((a,b)=>a.rank-b.rank)
function costume(to,p,now){
 if(p.worn&&p.until>now)emit(to,['ws',p.name,p.worn,Math.ceil((p.until-now)/1000)])
}
export class Neighbourhood extends Square {
 constructor(sockets=[],now=Date.now(),layer=1){
  super(sockets,now,fuse)
  this.layer=layer;this.maxFrame=4096
  this.tiles=new Map();this.index=new Map();this.announced=0;this.nextCount=0
  // Deliberately keep the social graph out of socket attachments. On wake,
  // rebuild before accepting a movement; replace, don't append, old views.
  for(const [ws,p] of this.live){
   if(p.version!==2||p.name&&(this.index.has(p.name)||p.room!==1)){this.drop(ws,now);continue}
   if(p.name)this.track(ws,p)
  }
  for(const a of this.index.values())this.choose(a,now,true)
  for(const a of this.index.values()){
   this.cleanInvite(a)
   emit(a.ws,['r',Array.from(a.edges,b=>view(b.p)),this.index.size])
   for(const b of a.edges)costume(a.ws,b.p,now)
  }
  this.announced=this.index.size
 }
 accept(ws,now){super.accept(ws,now,2)}
 peers(p){return Array.from(this.index?.get(p.name)?.edges||[],b=>[b.ws,b.p])}
 track(ws,p){
  const a={ws,p,edges:new Set(),key:null,check:0,ax:p.x,az:p.z}
  this.index.set(p.name,a);this.place(a);return a
 }
 clearCell(a){
  const group=this.tiles.get(a.key);if(!group)return
  group.delete(a);if(!group.size)this.tiles.delete(a.key)
 }
 place(a){
  const k=tile(a.p);if(a.key===k)return
  this.clearCell(a);a.key=k
  if(!this.tiles.has(k))this.tiles.set(k,new Set())
  this.tiles.get(k).add(a)
 }
 occupied(x,z){
  for(let i=bin(x-.98);i<=bin(x+.98);i++)for(let j=bin(z-.98);j<=bin(z+.98);j++){
   const group=this.tiles.get(key(i,j));if(!group)continue
   for(const b of group)if((x-b.p.x)**2+(z-b.p.z)**2<.96**2)return true
  }
  return false
 }
 scatter(x,z,yaw){
  if(!this.occupied(x,z))return {x,z}
  for(const d of spots){
   const u=x+d.dx,v=z+d.dz
   if(!this.occupied(u,v)&&pose(u,v,yaw)&&nav.sight(x,z,d.dx,d.dz)===1)return {x:u,z:v}
  }
  return null
 }
 cleanInvite(a){
  const p=a.p
  if(p.from&&!a.edges.has(this.index.get(p.from))){delete p.from;delete p.invited;a.ws.serializeAttachment(p)}
 }
 disconnect(a,b,quiet){
  for(const [u,v] of [[a,b],[b,a]]){
   u.edges.delete(v);this.cleanInvite(u)
   if(!quiet)emit(u.ws,['-',v.p.name])
  }
 }
 // The replacement must be meaningfully nearer at BOTH ends. Without a
 // margin a large crowd standing a step apart churns rigs on every frame.
 slot(a,gap){
  if(a.edges.size<K)return null
  let worst=null,d=gap+replacementGap
  for(const b of a.edges){const delta=sq(a.p,b.p);if(delta>d*d){d=Math.sqrt(delta);worst=b}}
  return worst||false
 }
 choose(a,now,quiet=false){
  const p=a.p;a.ax=p.x;a.az=p.z;a.check=now+1000
  for(const b of a.edges)if(sq(p,b.p)>R*R)this.disconnect(a,b,quiet)
  // No candidate farther away than this can ever replace the worst edge.
  // Bound the candidate sort *before* inspecting a dense arrival cluster.
  let limit=(R-1)**2
  if(a.edges.size>=K){
   let worst=0
   for(const b of a.edges)worst=Math.max(worst,sq(p,b.p))
   if(worst<=replacementGap**2)return
   limit=(Math.sqrt(worst)-replacementGap)**2
  }
  const queue=[],x=bin(p.x),z=bin(p.z)
  for(let ring=0;ring<=Math.ceil(R/cell);ring++){
   for(let i=-ring;i<=ring;i++)for(let j=-ring;j<=ring;j++){
    if(Math.max(Math.abs(i),Math.abs(j))!==ring)continue
    const group=this.tiles.get(key(x+i,z+j));if(!group)continue
    for(const b of group){
     if(b===a||a.edges.has(b))continue
     const d=sq(p,b.p);if(d<=limit)queue.push([b,d])
    }
   }
   if((ring*cell)**2>limit||ring>=1&&queue.length>=K*2)break
  }
  queue.sort((l,r)=>l[1]-r[1])
  for(const [b,d] of queue){
   const gap=Math.sqrt(d),dropA=this.slot(a,gap);if(dropA===false)break
   const dropB=this.slot(b,gap);if(dropB===false)continue
   if(dropA)this.disconnect(a,dropA,quiet)
   if(dropB)this.disconnect(b,dropB,quiet)
   a.edges.add(b);b.edges.add(a)
   if(!quiet)for(const [u,v] of [[a,b],[b,a]]){
    emit(u.ws,['+',view(v.p)]);costume(u.ws,v.p,now)
   }
  }
 }
 // Counts are informational, never a room selector. Coalesce join storms;
 // a quiet square converges on the next application heartbeat, no timer.
 count(now){
  if(this.index.size===this.announced||now<this.nextCount)return
  this.announced=this.index.size;this.nextCount=now+1000
  const text=JSON.stringify(['n',this.announced])
  for(const a of this.index.values())try{a.ws.send(text)}catch{}
 }
 join(ws,p,data,now){
  const [,style,x,z,yaw]=data
  if(data.length!==5||![0,1].includes(style)||!pose(x,z,yaw))return this.drop(ws,now)
  const spot=this.scatter(x,z,yaw);// A narrow pier can have fewer free spots than a layer. Never strand an arrival.
  // Actors do not collide with each other; keep a safe origin as a last resort.
  Object.assign(p,spot||{x,z},{name:number(this.index),room:1,style,yaw,last:now,step:2,said:0})
  const a=this.track(ws,p)
  emit(ws,['s',view(p),[],this.layer]);emit(ws,['cap',1]);emit(ws,['n',this.index.size]);this.choose(a,now)
 }
 leave(ws,now){
  const a=this.index?.get(this.live.get(ws)?.name)
  super.leave(ws,now);if(!a||a.ws!==ws)return
  this.clearCell(a);this.index.delete(a.p.name)
  for(const b of a.edges){b.edges.delete(a);b.check=0}
  this.count(now)
 }
 // A busy layer receives a walk as a polyline in ONE envelope, not a
 // teleport or N independent messages. Validate every chord and the whole
 // speed budget before changing any state. Only the last pose fans out.
 trail(ws,p,packet,now){
  const [,path,yaw,renew]=packet
  if(packet.length!==4||!Array.isArray(path)||path.length<2||path.length>maxPoints*2||path.length%2||
     !Number.isFinite(yaw)||Math.abs(yaw)>3.142||!wearId(renew)||renew&&renew!==p.worn)return this.drop(ws,now)
  // A corrected step still renews the current ornament. A lost renewal ACK
  // would turn a routine position correction into an unintended reconnect.
  const correct=()=>{
   emit(ws,['c',p.x,p.z])
   if(renew){this.wear(p,renew,now);emit(ws,['wa',p.worn])}
  }
  let {x,z}=p,budget=Math.min(132,p.step+Math.max(0,now-p.last)*.00635)
  for(let i=0;i<path.length;i+=2){
   const u=path[i],v=path[i+1]
   if(!Number.isFinite(u)||!Number.isFinite(v))return this.drop(ws,now)
   const d=Math.hypot(u-x,v-z)
   if(d>3.5||d>budget||!pose(u,v,yaw))return correct()
   for(let f=.2;f<d-.08;f+=.2)if(!nav.valid(x+(u-x)*f/d,z+(v-z)*f/d))return correct()
   budget-=d;x=u;z=v
  }
  Object.assign(p,{x,z,yaw:angle(yaw),last:now,step:Math.min(3.5,budget)})
  const text=JSON.stringify(['m',p.name,x,z,p.yaw])
  for(const b of this.index.get(p.name).edges)try{b.ws.send(text)}catch{}
  if(renew){this.wear(p,renew,now);emit(ws,['wa',p.worn])}
  else if(ws.ack)ws.ack()
  else emit(ws,['p'])
 }
 receive(ws,text,now){
  const p=this.live.get(ws);if(!p)return
  if(typeof text==='string'&&text.length>180&&!text.startsWith('["t",'))return this.drop(ws,now)
  const x=p.x,z=p.z
  // Keep v2 packet validation, credit, validated movement segment, line of
  // sight, reply window, acknowledgements and public accessory lease rules.
  super.receive(ws,text,now)
  const a=this.index.get(p.name)
  if(!a||a.ws!==ws)return
  if(x!==undefined&&(x!==p.x||z!==p.z)){
   this.place(a)
   if(now>=a.check||Math.hypot(p.x-a.ax,p.z-a.az)>=1.0||[...a.edges].some(b=>sq(p,b.p)>R*R))this.choose(a,now)
  }else if(now>=a.check&&a.edges.size<K)this.choose(a,now)
  this.count(now)
 }
}
