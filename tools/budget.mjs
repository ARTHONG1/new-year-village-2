// Offline estimate, not a load test or a billing meter. Run the real v3
// browser sender with a virtual clock, mock DOM and no other visible actors.
// The local Neighbourhood validates every packet, including collisions.
import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera} from 'three'
import {social} from '../src/social.js'
import {seats} from '../src/tide.js'
import {cadence} from '../server/gate.js'
import {Neighbourhood} from '../server/near.js'
import {nav} from '../server/room.js'
const seconds=1800, events=2, step=50, epoch=100000
function simulate(pace,walk,wear){
 let now=0,client,deadline=0
 const elem=()=>({append(){},remove(){},style:{},hidden:true}),ui=Object.fromEntries(['online','name','labels','wave','bow','reply'].map(k=>[k,elem()]))
 const doc={body:{classList:{contains:()=>false}},createElement:elem,getElementById:key=>ui[key],addEventListener(){},hidden:false}
 const square=new Neighbourhood(),queue=[],packets={},gaps=[],peer={serializeAttachment(){},send(t){queue.push(JSON.parse(t))},close(){throw Error('server close')}}
 let last=0,combined=0,corrections=0
 class Socket{
  constructor(){client=this;this.readyState=1;this.bufferedAmount=0}
  send(t){const [k,,,id]=JSON.parse(t);packets[k]=(packets[k]||0)+1
   if(k==='m'||k==='t'){gaps.push(now-last);last=now;if(id)combined++}
   square.receive(peer,t,now+epoch)
  }
  close(){throw Error('client close')}
 }
 const mocks={location:new URL('http://127.0.0.1:5192/'),document:doc,addEventListener(){},WebSocket:Socket,navigator:{onLine:true},performance:{now:()=>now},clearTimeout(){deadline=0},setTimeout(fn,delay){deadline=now+delay;return 1}}
 const originals=Object.entries(mocks).map(([k,v])=>{const d=Object.getOwnPropertyDescriptor(globalThis,k);Object.defineProperty(globalThis,k,{value:v,configurable:true});return [k,d]})
 try{
  const p={x:78,z:-20,yaw:0},walker={p,nav},view={enter(){},heading:0,home:{root:{visible:false},say(){}}},camera=new PerspectiveCamera()
  const clientSide=social(new Scene(),walker,view,false)
  const drain=()=>{while(queue.length){const v=queue.shift();if(v[0]==='c')corrections++;client.onmessage({data:JSON.stringify(v)})}}
  square.accept(peer,epoch);clientSide.enter(0);client.onopen();drain();queue.push(['pace',pace]);drain()
  if(wear){clientSide.publish(1);drain()}
  for(now=step;now<seconds*1000;now+=step){
   if(walk){p.z=20-Math.abs((now*.003%80)-40);view.heading=p.z>=19.99||now*.003%80>40?-1.57:1.57}
   if(now%450000===5000)ui.wave.onclick()
   clientSide.tick(camera,null,step/1000,now);drain()
   assert(clientSide.ready&&(!deadline||deadline>now))
  }
  if(wear){assert.equal(clientSide.shared,1);clientSide.publish(0);drain()}
  assert.equal(corrections,0)
  return {packets,combined,corrections,maxGapMs:Math.max(0,...gaps),frames:Object.values(packets).reduce((a,b)=>a+b,0)}
 }finally{for(const [k,d] of originals)if(d)Object.defineProperty(globalThis,k,d);else delete globalThis[k]}
}
const result={kind:'projection only: fixed peak cadence, 20fps, 3m/s, 4 waves per visit, perfect network, no reconnect',seconds,events,rows:[]}
for(const n of [1000,2000,3000,4000,5000]){
 const layers=Math.ceil(n/seats),pace=cadence(n,0),visits=n*events
 const reports=events*layers*(Math.ceil(seconds/20)+2)
 const base={n,layers,pace,visits,reports,workers:visits,activeGBs:Math.ceil((layers+1)*.128*seconds*events)}
 for(const [walk,wear] of [[false,false],[false,true],[true,false],[true,true]]){
  const stats=simulate(pace,walk,wear),requests=2*visits+reports+Math.ceil(visits*stats.frames/20)
  result.rows.push({...base,walk,wear,...stats,requests,marginToGuard:88000-requests})
 }
}
// Also model one case with many spectators. Conservatively assume the
// faster cadence is granted right from the start (in reality it ramps).
result.mixed=[]
for(const n of [3000,5000])for(const fraction of [.1,.2,.5]){
 const walkers=Math.round(n*fraction),pace=cadence(n,0,walkers),reports=events*Math.ceil(n/seats)*(Math.ceil(seconds/20)+2)
 const active=simulate(pace,true,true),idle=simulate(pace,false,true)
 const requests=2*n*events+reports+Math.ceil(events*(walkers*active.frames+(n-walkers)*idle.frames)/20)
 result.mixed.push({n,walkers,pace,activeFrames:active.frames,idleFrames:idle.frames,requests})
}
console.log(JSON.stringify(result,null,2))
