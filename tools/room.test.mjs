import assert from 'node:assert/strict'
import test from 'node:test'
import {Square} from '../server/room.js'
import worker from '../server/worker.js'
import {distance,capacity,channel} from '../src/together.js'
import {start} from '../src/plan.js'
function guest(square,{token='',style=0,x=start.x,z=start.z,now=50000}={}){
 const ws={packets:[],serializeAttachment(a){this.data=structuredClone(a)},deserializeAttachment(){return structuredClone(this.data)},send(s){this.packets.push(JSON.parse(s))},close(code){this.closed=code},post(a,t=now+500){square.receive(ws,JSON.stringify(a),t)}}
 square.accept(ws,now);ws.post(['hi',style,x,z,start.yaw,token],now)
 return ws
}

test('numbers are unique, with non-overlapping positions and a hard room boundary',()=>{
 const r=new Square(),all=Array.from({length:capacity+1},(_,i)=>guest(r,{style:i%2})),names=new Set()
 for(const [i,ws] of all.entries()){
  const [,me,peers,room,token]=ws.packets[0]
  assert.match(String(me[0]),/^\d{5}$/);assert(!names.has(me[0]));names.add(me[0]);assert.equal(me[1],i%2)
  assert.equal(room,1+Math.floor(i/capacity));assert.equal(peers.length,i%capacity)
  for(const [, ,x,z] of peers)assert(distance({x,z},ws.data)>=.96)
  assert(!all.some(o=>o!==ws&&JSON.stringify(o.packets).includes(token)))
 }
 const last=all.at(-1);all[0].post(['g',0,0]);assert.equal(last.packets.length,1)
})
test('handoff preserves number, excludes old socket, hibernation restores peers',()=>{
 const r=new Square(),a=guest(r),b=guest(r),a2=guest(r,{token:a.data.token})
 assert.equal(a2.data.name,a.data.name);assert.equal(a.closed,4002);assert.equal(r.live.size,2)
 r.leave(a,50100);assert.equal(r.live.size,2);assert.equal(b.packets.at(-1)[0],'+')
 const h=new Square([b,a2]);h.receive(a2,JSON.stringify(['m',a2.data.x-.2,a2.data.z,.7]),50400)
 assert.equal(b.packets.at(-1)[0],'m');assert.equal(b.packets.at(-1)[1],a2.data.name)
 h.leave(a2,51000);assert.deepEqual(b.packets.at(-1),['-',a2.data.name]);assert.equal(h.live.size,1)
 assert.equal(guest(h,{now:51000,token:a2.data.token}).data.name,a.data.name)
 h.sweep(100000);assert.equal(h.live.size,0)
})
test('wave, bow and directed reply require actual neighbors and cooldown',()=>{
 const r=new Square(),a=guest(r),b=guest(r),c=guest(r,{x:25,z:0}),d=guest(r)
 b.post(['g',2,a.data.name]);assert.notEqual(a.packets.at(-1)[0],'g')
 a.post(['g',1,0]);assert.deepEqual(b.packets.at(-1),['g',a.data.name,1]);assert.notEqual(c.packets.at(-1)[0],'g')
 a.post(['g',0,0]);assert.equal(b.packets.at(-1)[2],1)
 b.post(['g',2,a.data.name]);assert.deepEqual(a.packets.at(-1),['g',b.data.name,2]);assert.equal(d.packets.at(-1)[1],a.data.name)
 const late=guest(r,{now:51000}),count=a.packets.length
 b.post(['g',2,a.data.name],52600);late.post(['g',2,a.data.name],52600);d.post(['g',2,a.data.name],60200);assert.equal(a.packets.length,count)
})
test('greetings do not travel through the base of the land sculpture',()=>{
 const r=new Square(),a=guest(r,{x:-6,z:0}),b=guest(r,{x:6,z:0})
 assert.equal(distance(a.data,b.data),12);a.post(['g',0,0]);assert.equal(b.packets.length,1)
})
test('120 guests stay in five independent squares, including after a restart',()=>{
 const r=new Square(),users=Array.from({length:120},()=>guest(r))
 const h=new Square(users);assert.equal(h.live.size,120)
 assert.equal(new Set(users.map(u=>u.data.name)).size,120)
 for(const u of users)assert.equal(h.peers(h.live.get(u)).length,23)
 const count=users.map(u=>u.packets.length)
 h.receive(users[48],'["g",0,0]',51000)
 for(const [i,u] of users.entries())assert.equal(u.packets.length-count[i],+(i>48&&i<72))
})
test('reject invalid pose/style, teleport, unrecognized fields, spam and oversized frames',()=>{
 const r=new Square();assert(guest(r,{x:0,z:0}).closed);assert(guest(r,{style:2}).closed)
 const a=guest(r);a.post(['m',30,0,.99]);assert.equal(a.packets.at(-1)[0],'c');assert.equal(a.data.x,start.x)
 a.post(['m',83,-20.1,.1]);assert.equal(a.packets.at(-1)[0],'c');assert.equal(a.data.x,start.x)
 a.post(['g',0,'hello']);assert(a.closed)
 const b=guest(r);r.receive(b,'x'.repeat(181),50300);assert(b.closed)
 const c=guest(r);for(let i=0;i<22;i++)c.post(['p']);assert(c.closed)
})
test('server limits origin, path and WebSocket upgrade',()=>{
 for(const [host,origin,path,status] of [['app.example','http://localhost:5192',channel,403],['app.example','https://arthong1.github.io',channel,426],['127.0.0.1','http://localhost:5192',channel,426],['app.example','https://arthong1.github.io','/legacy',404]]){
  assert.equal(worker.fetch(new Request(`https://${host}${path}`,{headers:{Origin:origin}}),{}).status,status)
 }
})
