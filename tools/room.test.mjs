import assert from 'node:assert/strict'
import test from 'node:test'
import {Square} from '../server/room.js'
import worker,{Coast} from '../server/worker.js'
import {distance,capacity,channel,channelV2,maxSockets,wearLease,wearId} from '../src/together.js'
import {Scene,PerspectiveCamera} from 'three'
import {social} from '../src/social.js'
import {navigation,start} from '../src/plan.js'
function attach(square,version=1,now=50000){
 const ws={packets:[],serializeAttachment(a){this.data=structuredClone(a)},deserializeAttachment(){return structuredClone(this.data)},send(s){this.packets.push(JSON.parse(s))},close(code){this.closed=code},post(a,t=now+500){square.receive(ws,JSON.stringify(a),t)}}
 square.accept(ws,now,version);return ws
}
function guest(square,{token='',style=0,x=start.x,z=start.z,now=50000,version=1}={}){
 const ws=attach(square,version,now),hello=['hi',style,x,z,start.yaw]
 if(version===1)hello.push(token)
 ws.post(hello,now);return ws
}
const modern=(square,now)=>guest(square,{version:2,now})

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


test('both upgrades use one allocator; path selects version, not a client field',()=>{
 const origin='https://arthong1.github.io',headers={Origin:origin,Upgrade:'websocket'}
 const req=(path,h=headers)=>new Request('https://app.example'+path,{headers:h})
 const routed=[]
 const env={SQUARE:{getByName(name){return {fetch(r){routed.push([name,new URL(r.url).pathname])}}}}}
 for(const path of [channel,channelV2]){
  worker.fetch(req(path),env)
  assert.equal(worker.fetch(req(path+'?version=2'),env).status,404)
  assert.equal(worker.fetch(req(path+'/'),env).status,404)
  assert.equal(worker.fetch(req(path,{Origin:origin}),env).status,426)
  assert.equal(worker.fetch(req(path,{...headers,Origin:'https://unrelated.example'}),env).status,403)
 }
 assert.deepEqual(routed,[['homigot-v1','/v1/coast'],['homigot-v1','/v2/coast']])
 const coast=new Coast({getWebSockets:()=>[]}),now=Date.now()
 for(let i=0;i<maxSockets;i++)attach(coast.square,1+i%2,now)
 assert.equal(coast.fetch(req(channelV2)).status,503)
 assert.equal(coast.fetch(req(channel)).status,503)
})

test('v2 has no credential or recent entry; v1 and v2 still move and greet together',()=>{
 const r=new Square(),a=modern(r),b=guest(r),id=a.data.name
 assert.equal(a.packets[0].length,4);assert.deepEqual(a.packets[1],['cap',1])
 assert.equal(b.packets[0].length,5);assert.equal(b.packets[0][2][0].length,5)
 assert.equal(a.data.room,b.data.room);assert(!('token' in a.data))
 assert.deepEqual(a.packets.at(-1),['+',b.packets[0][1]])
 a.post(['w',354]);assert.deepEqual(a.packets.at(-1),['wa',354]);assert.equal(b.packets.length,1)
 a.post(['m',start.x-.25,start.z,.3]);assert.equal(b.packets.at(-1)[0],'m');assert.equal(b.packets.at(-1).length,5)
 a.post(['m',0,0,0]);assert.deepEqual(a.packets.at(-1),['c',start.x-.25,start.z])
 b.post(['g',1,0]);assert.deepEqual(a.packets.at(-1),['g',b.data.name,1])
 a.post(['g',2,b.data.name]);assert.deepEqual(b.packets.at(-1),['g',id,2])
 r.leave(a,51000);assert.deepEqual(b.packets.at(-1),['-',id]);assert.equal(r.recent.size,0)
 r.leave(b,51000);assert.equal(r.recent.size,1)
})

test('same-room v2 fan-out, ordered withdrawal and late snapshots at capacity',()=>{
 const r=new Square(),a=modern(r),id=a.data.name
 a.post(['w',1352]);const legacy=guest(r,{now:51000})
 const peers=Array.from({length:capacity-2},()=>modern(r,52000)),far=modern(r,52000)
 for(const peer of peers){
  assert.deepEqual(peer.packets[2],['ws',id,1352,44]);assert(peer.packets[0][2].every(v=>v.length===5))
 }
 assert.equal(far.data.room,2);assert.equal(far.packets.length,2)
 const order=[]
 for(const ws of [a,...peers]){
  const send=ws.send.bind(ws)
  ws.send=text=>{send(text);order.push(ws.packets.at(-1))}
 }
 a.post(['w',0],52000)
 assert.equal(order.length,peers.length+1);assert.deepEqual(order.pop(),['wa',0])
 for(const packet of order)assert.deepEqual(packet,['w',id,0])
 assert.equal(a.data.worn,0);assert.equal(a.data.until,0)
 a.post(['w',1],53000);assert.deepEqual(peers[0].packets.at(-1),['w',id,1])
 assert(legacy.packets.every(([kind])=>kind==='s'||kind==='+'));assert.equal(far.packets.length,2)
 r.leave(a,54000);assert.deepEqual(peers[0].packets.at(-1),['-',id])
 assert.equal(modern(r,54000).packets.length,2)
})

test('renewals survive hibernation, pings do not extend wear, next event expires it',()=>{
 const r=new Square(),a=modern(r),b=modern(r),old=guest(r),id=a.data.name
 delete old.data.version // hibernated before v2 existed
 a.post(['w',354],51000);assert.equal(a.data.until,96000)
 a.post(['w',354],71000);assert.equal(a.data.until,116000);assert.equal(wearLease,45000)
 const h=new Square([a,b,old],72000)
 assert.equal(h.live.get(old).version,1);assert(!('token' in h.live.get(a)))
 const c=modern(h,74000);assert.deepEqual(c.packets[2],['ws',id,354,42])
 for(const ws of [a,b,old,c])h.receive(ws,'["p"]',90000)
 assert.deepEqual(modern(h,115999).packets[2],['ws',id,354,1])
 h.receive(b,JSON.stringify(['m',b.data.x,b.data.z,0]),116000)
 assert.deepEqual(b.packets.at(-1),['w',id,0]);assert.equal(a.data.worn,0)
 assert.equal(modern(h,116000).packets.length,2)
 assert(old.packets.every(([k])=>!['w','ws','wa','cap'].includes(k)))
})

test('invalid or expired attached wear is not restored',()=>{
 for(const fields of [{worn:'1'},{worn:1353},{worn:0},{until:1e12},{until:NaN},{token:'unused'},
    {seen:95000,until:140000},{until:81000}]){
  const a=modern(new Square());a.post(['w',1],51000);a.post(['p'],80000);Object.assign(a.data,fields)
  const h=new Square([a],81000)
  assert.equal(modern(h,81000).packets.length,2);assert.equal(a.data.worn,0);assert(!('token' in a.data))
 }
 for(const data of ['bad',[],{version:null},{version:3},{room:0},{name:1234},{style:2},{x:Infinity}]){
  const a=modern(new Square());a.data=typeof data!=='object'||Array.isArray(data)?data:{...a.data,...data}
  assert.equal(new Square([a],51000).live.size,0);assert.equal(a.closed,1008)
 }
})

test('all 1,352 ids, positive fan-out limit, immediate withdrawal and total rate limit',()=>{
 const r=new Square(),a=modern(r),b=modern(r),id=a.data.name
 for(let n=1;n<=1352;n++){
  const now=50000+n*1000
  if(n%20===0)b.post(['p'],now)
  a.post(['w',n],now);assert.deepEqual(b.packets.at(-1),['w',id,n]);assert.deepEqual(a.packets.at(-1),['wa',n])
 }
 const now=1402001,count=b.packets.length
 a.post(['w',1],now);assert.equal(b.packets.length,count);assert.equal(a.data.worn,1352)
 a.post(['w',0],now);assert.deepEqual(b.packets.at(-1),['w',id,0]);assert.deepEqual(a.packets.at(-1),['wa',0])
 a.post(['w',1],now);assert.equal(b.packets.length,count+1)
 for(let n=0;n<20;n++)a.post(['w',n],now+1000)
 assert.equal(a.closed,1008);assert.deepEqual(b.packets.at(-1),['-',id]);assert.equal(r.recent.size,0)
})

const invalidWear=[-1,1353,1.5,Infinity,NaN,null,'354',true,{},[354],{silk:2,mark:21,tint:1}]
test('reject wrong path hellos, pre-join wear, private data, extra fields and spoofed ids',()=>{
 const r=new Square(),hi=['hi',0,start.x,start.z,start.yaw]
 for(const [version,packet] of [[1,hi],[2,[...hi,'']],[2,[...hi,'private']],[2,['w',1]],[2,['hi',0,start.x,start.z,4]]]){
  const ws=attach(r,version);ws.post(packet);assert.equal(ws.closed,1008);assert.equal(ws.packets.length,0)
 }
 const legacy=guest(r);legacy.post(['w',354]);assert.equal(legacy.closed,1008)
 const observer=modern(r)
 for(const v of invalidWear)assert.equal(wearId(v),false)
 for(const pkt of [...invalidWear.map(v=>['w',v]),['w'],['w',12345,354],['w',354,'private'],['wa',354],['ws',12345,354,10],['g',1,1],['g',2,0],['m',0,'private',0],['p','private'],['ic'],hi]){
  const ws=modern(r),id=ws.data.name,n=observer.packets.length
  ws.post(pkt);assert.equal(ws.closed,1008);assert.deepEqual(observer.packets.slice(n),[['-',id]])
 }
 const binary=modern(r);r.receive(binary,new ArrayBuffer(1),51000);assert.equal(binary.closed,1008)
})

// The real social entry point, without rendering or opening a network port.
// The clock and one-shot alarms can advance independently of tick/maintain.
const self=[12345,0,start.x,start.z,start.yaw],peer=[54321,1,77,-20,.2]
function client(t,url='http://127.0.0.1:5192/?unused=private#h1.221z'){
 const sockets=[],events={},alarms=new Map(),calls=[]
 let now=0,serial=0
 const element=()=>({append(){},remove(){},hidden:true,style:{}})
 const ui=Object.fromEntries(['online','name','labels','wave','bow','reply'].map(k=>[k,element()]))
 const body={classList:{contains:key=>key==='crafting'?body.paused:key==='choosing'&&body.choosing}},on=(key,fn)=>{events[key]=fn}
 const doc={body,createElement:element,getElementById:key=>ui[key],addEventListener:on,hidden:false}
 class Socket {
  constructor(url){this.url=url;this.readyState=0;this.packets=[];sockets.push(this)}
  open(){this.readyState=1;this.onopen()}
  send(text){this.packets.push(JSON.parse(text))}
  message(packet){this.onmessage({data:JSON.stringify(packet)})}
  close(){this.readyState=3}
 }
 const mocks={location:new URL(url),document:doc,addEventListener:on,WebSocket:Socket,navigator:{onLine:true},
  performance:{now:()=>now},clearTimeout:id=>alarms.delete(id),
  setTimeout(fn,delay){alarms.set(++serial,{fn,at:now+delay});return serial}}
 for(const [key,value] of Object.entries(mocks)){
  const prior=Object.getOwnPropertyDescriptor(globalThis,key)
  Object.defineProperty(globalThis,key,{value,configurable:true})
  t.after(()=>{if(prior)Object.defineProperty(globalThis,key,prior);else delete globalThis[key]})
 }
 const walker={p:{...start},nav:navigation()},view={enter(){},heading:start.yaw,toggle:{click:()=>calls.push('view')},
  home:{root:{visible:false},say:id=>calls.push(id),wear:()=>assert.fail('social changed local wear')}}
 const s=social(new Scene(),walker,view,false)
 assert.equal(sockets.length,0);assert.equal(s.canShare,false);s.enter(0)
 return {s,sockets,doc,events,ui,walker,alarms,calls,
  welcome(peers=[]){const ws=sockets.at(-1);ws.open();ws.message(['s',self,peers,1]);ws.message(['cap',1]);return ws},
  at(time){now=time;s.maintain(time)},
  alarm(time){now=time;for(const [id,a] of [...alarms])if(a.at<=time){alarms.delete(id);a.fn()}},
  tick(time){now=time;s.tick(new PerspectiveCamera(),null,.016,now)}
 }
}

test('client and Square round trip: late snapshot, consent, renewal, revoke and private rejoin',t=>{
 const c=client(t),{s,sockets}=c,r=new Square(),b=modern(r),legacy=guest(r)
 b.post(['w',1],50000)
 const ws=sockets[0],a=attach(r,2),up=()=>{
  for(const pkt of ws.packets.splice(0))a.post(pkt,50000+performance.now())
 }
 const down=()=>{for(const pkt of a.packets.splice(0))ws.message(pkt)}
 ws.open();up();ws.message(a.packets.shift())
 const remote=s.others.get(b.data.name);down()
 assert(s.canShare);assert.equal(s.own,a.data.name);assert.equal(s.shared,0)
 assert.equal(remote.worn,1);assert.equal(remote.actor.worn,1)
 assert(s.publish(354));up();assert.deepEqual(b.packets.at(-1),['w',s.own,354]);assert(!s.shared)
 c.at(400);down();assert.equal(s.shared,354)
 c.at(20000);up();down();assert.equal(a.data.until,115000);assert.equal(s.shared,354)
 assert(s.publish(0));up();assert.deepEqual(b.packets.at(-1),['w',s.own,0]);assert(s.withdrawing)
 down();assert(!s.withdrawing);assert(!s.shared);assert(!a.data.worn)
 b.post(['w',0],70000);down();assert.equal(remote.worn,0);assert.equal(remote.actor.worn,0)
 c.at(21000);s.publish(1352);up();down();assert.equal(s.shared,1352)
 c.doc.hidden=true;c.events.visibilitychange();up();assert.equal(a.data.worn,0);assert(!s.shared)
 r.leave(a,71000);assert(!r.recent.size);assert(!s.others.size)
 c.doc.hidden=false;c.events.visibilitychange();const fresh=sockets.at(-1),next=attach(r,2,71000)
 fresh.open();next.post(fresh.packets[0],71000);for(const pkt of next.packets)fresh.message(pkt)
 assert(s.ready);assert(s.canShare);assert(!s.shared);assert(!s.pending);assert(!next.data.worn)
 assert(legacy.packets.every(([k])=>!['cap','w','wa','ws'].includes(k)))
})

test('client sends no wear without capability and consent; ACK, renewal and revoke are ordered',t=>{
 const c=client(t),{s,sockets}=c,ws=sockets[0]
 assert.equal(ws.url,'ws://127.0.0.1:8787/v3/coast');ws.open()
 assert.deepEqual(ws.packets,[['hi',0,start.x,start.z,start.yaw]])
 ws.message(['cap',1]);ws.message(['s',self,[],1]);assert(s.ready);assert(!s.canShare);assert(!s.publish(354))
 ws.message(['cap',1,'private']);assert(!s.canShare);ws.message(['cap',1]);assert(s.canShare)
 for(const n of invalidWear)assert.equal(s.publish(n),false)
 assert.equal(ws.packets.length,1);assert(s.publish(354));assert.deepEqual(ws.packets.at(-1),['w',354])
 for(const packet of [['wa',1],['wa','354'],['wa',354,1],['wa',0]])ws.message(packet)
 assert(s.pending);assert.equal(s.shared,0);ws.message(['wa',354]);assert.equal(s.shared,354);assert(!s.pending)
 c.at(19999);ws.message(['p']);assert.equal(ws.packets.filter(p=>p[0]==='w').length,1)
 c.at(20000);assert.deepEqual(ws.packets.at(-1),['w',354]);assert(s.pending)
 assert(s.publish(0));assert.deepEqual(ws.packets.at(-1),['w',0]);assert.equal(s.shared,0);assert(!s.pending)
 assert(s.withdrawing);ws.message(['wa',354]);assert.equal(s.shared,0);assert(s.withdrawing)
 ws.message(['wa',0]);assert(!s.withdrawing);c.at(41000)
 assert.deepEqual(ws.packets.filter(p=>p[0]==='w'),[['w',354],['w',354],['w',0]])
})

test('queued choices collapse to the last consent; withdrawal beats an outstanding ACK',t=>{
 const c=client(t),ws=c.welcome(),{s}=c
 assert(s.publish(1));assert(s.publish(2));assert(s.publish(1352));assert(s.pending)
 ws.message(['wa',1]);assert.equal(s.shared,0);assert(s.withdrawing)
 ws.message(['wa',0]);assert(!s.withdrawing);c.at(999)
 assert.deepEqual(ws.packets.slice(1),[['w',1],['w',0]])
 c.at(1000);assert.deepEqual(ws.packets.at(-1),['w',1352]);ws.message(['wa',1352]);assert.equal(s.shared,1352)
 assert(s.publish(1));assert(s.publish(0));ws.message(['wa',0]);c.at(3000)
 assert.deepEqual(ws.packets.slice(3),[['w',1352],['w',0]]);assert(!s.pending);assert.equal(s.shared,0)
})

test('a replacement welcome clears the old room instead of transferring public consent',t=>{
 const c=client(t),ws=c.welcome([peer]),{s}=c,o=s.others.get(peer[0])
 ws.message(['w',peer[0],1352]);assert.equal(o.actor.worn,1352)
 s.publish(1);ws.message(['wa',1]);assert.equal(s.shared,1)
 ws.message(['s',self,[],2]);assert(!s.ready);assert.equal(o.actor.worn,0);assert.equal(s.others.size,0)
 assert(!s.shared);assert(!s.pending);assert(!s.canShare);assert.equal(c.alarms.size,0)
})

test('remote wear validates known peers and expires off-screen without any render loop',t=>{
 const c=client(t),ws=c.welcome([peer]),{s}=c,id=peer[0],o=s.others.get(id),changes=[]
 o.actor.wear=value=>changes.push(value)
 for(const p of [['w',id,1353],['w',id,1.1],['w',id,1,1],['w',id,'1'],['w',self[0],1],['w',99999,1],
   ['ws',id,1,0],['ws',id,1,46],['ws',id,1,2.5],['ws',id,1,2,'private']])ws.message(p)
 assert.equal(o.worn,0);assert.equal(changes.length,0);assert.equal(s.others.size,1)
 ws.message(['ws',id,354,2]);assert.equal(o.worn,354);c.alarm(1999);assert.equal(o.worn,354)
 c.alarm(2000);assert.equal(o.worn,0);ws.message(['w',id,1352]);c.at(22000);ws.message(['p']);ws.message(['w',id,1352])
 c.alarm(47000);assert.equal(o.worn,1352);c.alarm(67000);assert.equal(o.worn,0)
 ws.message(['w',id,1]);ws.message(['w',id,0]);ws.message(['w',id,2]);ws.message(['-',id])
 assert.deepEqual(changes,[354,0,1352,0,1,0,2,0]);assert.equal(s.others.size,0);assert.equal(o.worn,0)
})

test('lost revoke closes within 2s, ignores late traffic and rejoins privately',t=>{
 const c=client(t),ws=c.welcome(),late=ws.onmessage,{s}=c
 s.publish(354);ws.message(['wa',354]);s.publish(0);c.alarm(1999);assert(s.ready);assert(s.withdrawing)
 c.alarm(2000);assert(!s.ready);assert.equal(ws.readyState,3);assert(!s.canShare);assert(!s.pending);assert(!s.withdrawing)
 c.at(3500);const next=c.welcome();assert.notEqual(next,ws)
 late({data:'["wa",354]'});c.at(24000);assert(s.canShare);assert.equal(s.shared,0)
 assert.deepEqual(next.packets.map(([k])=>k),['hi','p'])
})

test('lost publish ACK and expired local lease stop sharing without a frame',t=>{
 const c=client(t),ws=c.welcome(),{s}=c
 assert(s.publish(1));c.alarm(1999);assert(s.pending);assert(!s.withdrawing);assert(!s.shared)
 c.alarm(2000);assert(!s.pending);assert(!s.ready);assert(!s.shared);assert.equal(ws.readyState,3)
 c.at(3500);const next=c.welcome();assert(!s.pending);assert(s.publish(1));next.message(['wa',1])
 c.alarm(48499);assert.equal(s.shared,1);c.alarm(48500);assert(!s.shared);assert(!s.ready);assert(!s.canShare)
})

test('a gift dialog suppresses walk hotkeys but still accepts explicit consent',t=>{
 const c=client(t),ws=c.welcome(),{s,events,ui,doc}=c
 doc.body.choosing=true
 for(const code of ['KeyG','KeyH','KeyV'])events.keydown({code})
 ui.wave.onclick();ui.bow.onclick();assert.deepEqual(c.calls,[]);assert.equal(ws.packets.length,1)
 assert(s.canShare);assert(s.publish(1));ws.message(['wa',1]);assert.equal(s.shared,1)
 doc.body.choosing=false;events.keydown({code:'KeyG'});assert.deepEqual(c.calls,[0])
})

test('workshop is heartbeat-only, suppresses input and gives up the socket at 30s',t=>{
 const c=client(t),{s,events,doc,walker}=c,ws=c.welcome()
 s.publish(354);ws.message(['wa',354]);doc.body.paused=true;c.at(1000)
 assert(!s.canShare);assert(!s.publish(1));assert.deepEqual(ws.packets.at(-1),['w',0]);ws.message(['wa',0])
 for(const code of ['KeyG','KeyH','KeyV'])events.keydown({code})
 c.ui.wave.onclick();walker.p.x-=.1;c.tick(15000);ws.message(['p']);c.at(29001)
 assert.deepEqual(c.calls,[]);assert.deepEqual(ws.packets.slice(1),[['w',354],['w',0],['p'],['p']]);assert(s.ready)
 c.alarm(30999);assert(s.ready);c.alarm(31000);assert(!s.ready)
 events.online();events.pageshow();c.at(600000);assert.equal(c.sockets.length,1)
 doc.body.paused=false;c.at(600001);assert.equal(c.sockets.length,2);c.welcome();assert(s.canShare);assert.equal(s.shared,0)
 events.keydown({code:'KeyV'});events.keydown({code:'KeyG'});assert.deepEqual(c.calls,['view',0])
})

test('hidden, offline and page exit clear consent and never create duplicate connections',t=>{
 const c=client(t),{doc,events,s,sockets}=c
 for(const [exit,enter] of [['visibilitychange','visibilitychange'],['offline','online'],['pagehide','pageshow']]){
  const ws=c.welcome();assert.equal(ws.packets.length,1);assert.equal(s.shared,0);assert(!s.pending)
  s.publish(354);ws.message(['wa',354]);if(exit==='visibilitychange')doc.hidden=true
  events[exit]();assert(!s.ready);assert.equal(s.shared,0);assert.deepEqual(ws.packets.at(-1),['w',0])
  const count=sockets.length;doc.hidden=false;events[enter]();events.pageshow();assert.equal(sockets.length,count+1)
 }
})

test('v3 retry never overloads the legacy allocator; preserve RTT displacement and respect a budget pause',t=>{
 const c=client(t),{s,sockets,walker}=c,first=sockets[0]
 first.onerror();c.at(3000)
 const next=sockets.at(-1);assert.notEqual(first,next);assert(next.url.endsWith('/v3/coast'));next.open()
 assert.deepEqual(next.packets,[['hi',0,start.x,start.z,start.yaw]])
 walker.p.x-=.2;next.message(['s',[12345,0,78,-20,.5],[],321])
 assert(Math.abs(walker.p.x-77.8)<1e-6);next.message(['c',start.x,start.z]);assert.equal(walker.p.x,start.x)
 assert.equal(s.room,321);next.onclose({code:4012,reason:'7200'});c.at(900000);c.events.online();assert.equal(sockets.length,2)
 c.at(7300000);assert.equal(sockets.length,3);assert(sockets.at(-1).url.endsWith('/v3/coast'))
})
test('busy street: idle only on heartbeat, active movement coalesces, wave flushes remaining steps',t=>{
 const c=client(t),{s,walker}=c,ws=c.welcome()
 ws.message(['pace',10000]);ws.message(['pace',999999]);assert.equal(s.pace,10000)
 for(let i=0;i<1300;i++){
  walker.p.x=start.x-.01*(i%140<70?i%140:140-i%140);c.tick(i*16)
  if(i%600===0)ws.message(['p'])
 }
 const moved=ws.packets.filter(([k])=>k==='t');assert(moved.length>=12&&moved.length<=15);assert(moved.some(([,path])=>path.length>2))
 c.ui.wave.onclick();assert.equal(ws.packets.at(-1)[0],'g');assert.equal(ws.packets.at(-2)[0],'t')
 ws.message(['p']);c.at(45850);assert.equal(ws.packets.at(-1)[0],'p');assert(s.ready)
})
test('busy walkers share a renewal only when due, not on every burst credit',t=>{
 const c=client(t),{s,walker}=c,ws=c.welcome()
 ws.message(['pace',19000]);s.publish(32);ws.message(['wa',32])
 for(let i=1;i<=1100;i++){
  walker.p.x=start.x-(i%100)*.004;c.tick(i*16)
  if(i%400===0)ws.message(['p'])
 }
 const paths=()=>ws.packets.filter(([k])=>k==='t')
 assert.equal(paths().length,12);assert(!paths().some(p=>p[3]))
 c.tick(20002);assert.equal(paths().at(-1)[3],32)
 c.alarm(23000);assert(s.ready);ws.message(['wa',32]);assert.equal(s.shared,32)
 s.publish(0);c.alarm(25010);assert(!s.ready) // removal still fails closed in 2 s
})
for(const url of ['file:///review.html','http://localhost:5192/?solo','https://unrelated.example/'])test('no socket on '+new URL(url).protocol+' private entry',t=>{
 const {s,sockets,events,at}=client(t,url);events.online();at(30000)
 assert.equal(sockets.length,0);assert(!s.ready);assert(!s.canShare);assert(!s.publish(1));assert(!s.shared)
})

test('mixed updates change a pose and a single outfit, never duplicate or prolong withdrawn wear',t=>{
 const c=client(t),ws=c.welcome([peer]),{s}=c,id=peer[0],o=s.others.get(id)
 ws.message(['batch',[['w',id,1352],['m',id,77,-21,0]]]);assert.equal(o.actor.worn,1352);assert.equal(o.to.z,-21)
 c.alarm(45001);assert.equal(o.worn,0)
 ws.message(['batch',[['w',id,42],['m',id,77,-20,1]]]);assert.equal(o.worn,42)
 ws.message(['batch',[['m',id,77,-19,0],['w',id,0]]]);assert.equal(o.worn,0);assert(s.ready)
 ws.message(['batch',[['w',id,12],['w',id,1]]]);assert(!s.ready);assert.equal(o.worn,0)
})
