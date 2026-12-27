import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Neighbourhood} from '../server/near.js'
import {pose,nav} from '../server/room.js'
import layout from '../server/layout.json' with {type:'json'}
// Reference predicate prior to broad-phase indexing. Check registered edges,
// negative coordinates, grid seams and the centre of every collider.
test('the spatial index preserves exact box, circle and camera collisions',()=>{
 const boxes=layout.blocks.map(([x,z,w,d])=>[x,z,w*.5+.32,d*.5+.32])
 const circles=[[0,0,5.55],...layout.rounds.map(([x,z,r])=>[x,z,r+.3])]
 function check(x,z){
  const blocked=boxes.some(([a,b,u,v])=>Math.abs(x-a)<u&&Math.abs(z-b)<v)||circles.some(([a,b,r])=>(x-a)**2+(z-b)**2<r*r)
  assert.equal(nav.sight(x,z,0,0),blocked?0:1)
 }
 for(const [x,z,w,d=w] of [...boxes,...circles])for(const i of [-1,-.999999,0,.999999,1]){
  check(x+w*i,z);check(x,z+d*i)
 }
 for(let x=-216;x<192;x+=8)for(let z=-104;z<=160;z+=8)check(x,z)
})
import {neighbours as K,fuse,radius,sample,stride} from '../src/tide.js'
import {distance,wearLease} from '../src/together.js'
import {start,sunriseView} from '../src/plan.js'
import {events,sunAt} from '../src/solar.js'
const epoch=50000,entry=sunriseView(sunAt(events(Date.parse('2027-01-01T07:32:00+09:00')).rise).yaw)
function guest(r,pos=entry,t=epoch){
 const ws={inbox:[],links:new Map(),serializeAttachment(p){this.p=structuredClone(p)},deserializeAttachment(){return structuredClone(this.p)},
  send(txt){
   assert(txt.length<=4096);const a=JSON.parse(txt);this.inbox.push(a)
   const [k,b,c]=a
   if(k==='r')this.links=new Map(b.map(v=>[v[0],0]))
   if(k==='+')this.links.set(b[0],0)
   if(k==='-')this.links.delete(b)
   if(k==='w'||k==='ws'){assert(this.links.has(b));this.links.set(b,c)}
   if(k==='m'||k==='g')assert(this.links.has(b))
   assert(this.links.size<=K)
  },close(code){this.closed=code},post(data,ms=t){r.receive(ws,JSON.stringify(data),ms)}}
 r.accept(ws,t);ws.post(['hi',0,pos.x,pos.z,pos.yaw??0]);return ws
}
function verify(r){
 for(const a of r.index.values()){
  assert.equal(a.p.room,1);assert.equal(a.p.version,2);assert(!('token' in a.p));assert(a.edges.size<=K)
  assert.equal(a.edges.size,a.ws.links.size);assert(a.edges.size>0)
  for(const b of a.edges){
   assert(b.edges.has(a));assert.equal(a.ws.links.get(b.p.name),b.p.worn);assert(distance(a.p,b.p)<=radius)
  }
 }
}
test('full dawn layer; stable IDs, spacing, mutual bounds, safety fuse and old 24-seat boundaries bridged',()=>{
 const r=new Neighbourhood(),all=Array.from({length:fuse},()=>guest(r))
 assert.equal(r.index.size,fuse);assert.equal(new Set(all.map(a=>a.p.name)).size,fuse)
 assert.equal(guest(r).closed,1013);assert.equal(r.live.size,fuse)
 for(const [i,a] of all.entries()){
  assert(pose(a.p.x,a.p.z,a.p.yaw));for(let j=0;j<i;j++)assert(distance(a.p,all[j].p)>=.96)
 }
 assert([...all[24].links.keys()].some(id=>all.slice(0,24).some(ws=>ws.p.name===id)))
 verify(r);const reached=new Set(),next=[r.index.get(all[0].p.name)]
 for(const a of next)if(!reached.has(a)){reached.add(a);next.push(...a.edges)}
 assert.equal(reached.size,fuse)
 const a=all[24],b=all.find(ws=>a.links.has(ws.p.name)&&all.indexOf(ws)<24)
 a.post(['w',1352],51000);assert.equal(b.links.get(a.p.name),1352)
 b.post(['g',0,0],51100);assert.deepEqual(a.inbox.at(-1),['g',b.p.name,0]);a.post(['g',2,b.p.name],51200)
 assert.deepEqual(b.inbox.at(-1),['g',a.p.name,2]);a.post(['w',0],51300);assert.equal(b.links.get(a.p.name),0)
 const leaving=a.p.name;r.leave(a,51400);assert(!b.links.has(leaving));assert(!a.p)
 const fresh=guest(r,entry,51500);assert.equal(fresh.p.worn,0);verify(r)
})
test('walk in and out: reciprocal discovery, live ornament, withdrawal, no distant greetings',()=>{
 const r=new Neighbourhood(),a=guest(r,{x:78,z:-21}),b=guest(r,{x:78,z:21})
 assert.equal(a.links.size,0);a.post(['w',241],50100)
 for(let i=1;i<=32;i++)b.post(['m',78,21-i,0],50200+400*i)
 assert.equal(b.links.get(a.p.name),241);a.post(['g',0,0],63500);assert.deepEqual(b.inbox.at(-1),['g',a.p.name,0])
 b.post(['g',2,a.p.name],63600);assert.deepEqual(a.inbox.at(-1),['g',b.p.name,2])
 for(let i=1;i<=32;i++)b.post(['m',78,-11+i,0],63600+400*i)
 assert.equal(a.links.size,0);assert.equal(b.links.size,0);assert.equal(b.p.from,undefined)
 const n=b.inbox.length;a.post(['g',1,0],77000);a.post(['w',0],77100);assert.equal(b.inbox.length,n)
})
test('restore graph, lease expiry, hibernated private session and validation',()=>{
 const r=new Neighbourhood(),a=guest(r),b=guest(r);a.post(['w',1352],50500)
 const h=new Neighbourhood([a,b],51500);verify(h);assert.equal(b.links.get(a.p.name),1352)
 for(const s of [a,b])h.receive(s,'["p"]',80000)
 const w=new Neighbourhood([a,b],50500+wearLease+1);verify(w);assert.equal(b.links.get(a.p.name),0)
 w.receive(a,'["m",20,1,0]',97000);assert.equal(a.inbox.at(-1)[0],'c')
 w.receive(a,'["w",10,"letter"]',97100);assert.equal(a.closed,1008);assert.equal(b.links.size,0)
 const c=guest(w,{x:-6,z:0},98000),d=guest(w,{x:6,z:0},98000);c.post(['g',1,0],98100)
 assert(!d.inbox.some(([k])=>k==='g'));assert.equal(c.p.worn,0)
})
test('no idle movement; phone and Shift keep each segment within 3.5 m even at 10 fps',()=>{
 for(const speed of [0,2.85,3.9,6])for(const fps of [10,30,60]){
  const a={x:0,z:0,px:0,pz:0,yaw:0,at:-stride};let count=0
  for(let frame=1;frame<=60*fps;frame++){
   const t=1000*frame/fps,x=speed*frame/fps
   if(sample(a,t,x,0,0)){assert(x-a.x<=3.5);a.x=x;a.at=t;count++}
  }
  if(!speed)assert.equal(count,0);else assert(count>0&&count<134)
 }
})
test('busy path: real walked distance, no chord through an obstacle, renewal and strict numeric shape',()=>{
 const r=new Neighbourhood(),a=guest(r,{x:78,z:-20}),b=guest(r,{x:78,z:-18})
 a.post(['w',241],50200);a.post(['t',[78,-17,78,-14,78,-11,78,-8],.2,241],60000)
 assert.equal(a.p.z,-8);assert.deepEqual(a.inbox.filter(([tag])=>tag==='wa').at(-1),['wa',241]);assert.equal(a.p.until,60000+wearLease)
 assert(b.inbox.some(([k,id,x,z])=>k==='m'&&z===-8&&id===a.p.name))
 a.post(['t',[78,-7,78,0],.2,0],60050);assert.equal(a.p.z,-8);assert.equal(a.inbox.at(-1)[0],'c')
 a.post(['t',[78,-7,78,-4,78,-1,78,2],.2,0],60100);assert.equal(a.p.z,-8)
 a.post(['t',[78,-6,'bad',0],.2,0],72000);assert.equal(a.closed,1008)
 const c=guest(r,{x:-6,z:0},73000);c.post(['t',[-3,0,0,0,3,0,6,0],0,0],76000);assert.equal(c.p.x,-6)
 for(const pkt of [['t',[],1,0],['t',[78,8],1,2],['t',[78,8],1,0,1],['t',[78],1,0],['t',Array(194).fill(0),0,0]]){
  const d=guest(r,{x:78,z:8},77000);d.post(pkt,77100);assert.equal(d.closed,1008)
 }
})

test('a long attendance barrier cannot extend a lease; independent 20 s renewals keep the walk valid',()=>{
 for(const timely of [false,true]){
  const r=new Neighbourhood(),a=guest(r),b=guest(r),{x,z}=a.p
  a.post(['w',241],51000)
  for(const t of [71000,91000]){
   a.post(timely?['w',241]:['p'],t);b.post(['p'],t)
  }
  a.post(['t',[x,z+.1],0,241],97000)
  if(timely){
   assert.equal(r.live.size,2);assert.equal(a.p.until,97000+wearLease)
   assert.equal(b.links.get(a.p.name),241);assert.deepEqual(a.inbox.at(-1),['wa',241])
  }else{assert.equal(a.closed,1008);assert.equal(b.links.size,0)}
 }
})
test('a corrected trail still acknowledges its valid renewal',()=>{
 const r=new Neighbourhood(),a=guest(r),b=guest(r);a.post(['w',1],51000)
 const {x,z}=a.p;a.post(['t',[x+30,z],0,1],71000)
 assert.deepEqual(a.inbox.slice(-2),[['c',x,z],['wa',1]])
 assert.equal(a.p.until,71000+wearLease);assert.equal(b.links.get(a.p.name),1)
})
