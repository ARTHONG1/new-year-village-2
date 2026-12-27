// Loopback only. Real local TCP + WebSocket handshakes, actual workerd and
// SQLite-backed DO bindings. No public target or configurable hostname.
import {performance} from 'node:perf_hooks'
import assert from 'node:assert/strict'
import {tidePath,neighbours} from '../src/tide.js'
import {channelV2,wearId} from '../src/together.js'
import {events,sunAt} from '../src/solar.js'
import {sunriseView} from '../src/plan.js'
import WS from 'ws'
export const origin='http://127.0.0.1:5192',local=origin+'/'
const port=process.env.SURGE_ISOLATED==='1'?8797:8787
export const when=Date.parse('2027-01-01T07:32:00+09:00'),entry=sunriseView(sunAt(events(when).rise).yaw)
export const now=()=>performance.now(),round=x=>Math.round(x*1000)/1000
export function metrics(a){
 const s=a.slice().sort((l,r)=>l-r),n=s.length,pc=f=>n?round(s[Math.ceil(f*n)-1]):null
 return {n,p50:pc(.5),p95:pc(.95),p99:pc(.99),max:pc(1)}
}
export function connect(lab,i,spot=entry){
 const at=now(),ws=new WS('ws://127.0.0.1:'+port+(lab?tidePath:channelV2),{origin,handshakeTimeout:12000,perMessageDeflate:false})
 const s={ws,i,links:new Map(),seen:new Map(),out:{},incoming:{},outBytes:0,inBytes:0,rtts:[],pings:[],maxSeen:0,errors:0,violations:0,closes:0,packets:0,batches:0,wearAcks:[],wearSent:[]}
 s.send=(...pkt)=>{
  if(ws.readyState!==1){s.errors++;return}
  const txt=JSON.stringify(pkt);s.out[pkt[0]]=(s.out[pkt[0]]||0)+1;s.outBytes+=txt.length
  if(pkt[0]==='p')s.pings.push(now());if(pkt[0]==='w'||pkt[0]==='t'&&pkt[3])s.wearSent.push(now());if(pkt[0]==='t'&&!pkt[3]){s.emptyTrails=(s.emptyTrails||0)+1;s.pings.push(now())}ws.send(txt)
 }
 s.ready=new Promise((resolve,reject)=>{
  ws.once('open',()=>s.send('hi',i%2,spot.x,spot.z,spot.yaw))
  ws.on('error',e=>{s.errors++;reject(e)})
  ws.on('close',code=>{s.closedWith=code;s.closes++;reject(Error('closed during welcome: '+code))})
  ws.on('message',buf=>{
   const packet=JSON.parse(buf);s.packets++;s.inBytes+=buf.length
   if(packet[0]==='batch'){
    s.batches++;const items=packet[1]
    if(!lab||buf.length>4096||!Array.isArray(items)||items.length<2||items.length>neighbours*2||new Set(items.map(v=>v[0]+v[1])).size!==items.length)s.violations++
    for(const v of items){
     const [tag,id,x,z,yaw]=v
     if(!s.links.has(id))s.violations++
     if(tag==='w'&&v.length===3&&wearId(x))s.links.set(id,x)
     else if(tag==='m'&&v.length===5&&[x,z,yaw].every(Number.isFinite)){
      s.seen.set(id,(s.seen.get(id)||0)+1);s.onMovement?.(id,x,z)
     }else s.violations++
     s.incoming[tag]=(s.incoming[tag]||0)+1
    }
    return
   }
   const [k,b,c,d]=packet;s.incoming[k]=(s.incoming[k]||0)+1
   if(k==='s'){
    s.id=b[0];s.x=b[2];s.z=b[3];s.room=d;s.ms=now()-at
    for(const v of c)s.links.set(v[0],0)
   }
   if(k==='cap')resolve(s)
   if(k==='n')s.total=b
   if(k==='pace')s.pace=b
   if(k==='r')s.links=new Map(b.map(v=>[v[0],0]))
   if(k==='+')s.links.set(b[0],0)
   if(k==='-')s.links.delete(b)
   if(k==='p')s.rtts.push(now()-s.pings.shift())
   if(k==='m'||k==='w'||k==='ws'||k==='g'){
    if(!s.links.has(b))s.violations++
    if(k==='w'||k==='ws')s.links.set(b,c)
    if(k==='m'){s.seen.set(b,(s.seen.get(b)||0)+1);s.onMovement?.(b,c,d)}
   }
   if(k==='wa'){s.lastWear=b;s.wearAcks.push(now()-s.wearSent.shift())}
   if(k==='g')s.greeting=[b,c]
   if(s.links.size>(lab?neighbours:23)||buf.length>4096)s.violations++
   s.maxSeen=Math.max(s.links.size,s.maxSeen)
   if(s.wait&&s.wait.test(s)){const w=s.wait;delete s.wait;w.resolve()}
  })
 })
 return s
}
export function until(s,test,tag){
 if(test(s))return Promise.resolve()
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error(`missing ${tag} at ${s.i}, closed=${s.closes}, pending pings=${s.pings.length}`)),12000)
  s.wait={test,resolve(){clearTimeout(timer);resolve()}}
 })
}
export async function join(lab,n,clients=[],base=0,spot=entry){
 for(let i=0;i<n;i+=16){
  const chunk=Array.from({length:Math.min(16,n-i)},(_,j)=>connect(lab,i+j+base,spot));clients.push(...chunk)
  await Promise.all(chunk.map(s=>s.ready))
 }
 return clients
}
export async function close(clients){
 await Promise.all(clients.map(({ws})=>ws.readyState===3?null:new Promise(resolve=>{ws.once('close',resolve);ws.close(1000)})))
}
export async function fence(sockets){
 await Promise.all(sockets.map(s=>{s.send('p');const n=s.out.p;return until(s,x=>x.rtts.length>=n+(x.emptyTrails||0),'pong')}))
}
export function counters(list,prop){
 const o={};for(const s of list)for(const [k,v] of Object.entries(s[prop]))o[k]=(o[k]||0)+v;return o
}
export const sum=(sockets,k)=>sockets.reduce((n,a)=>n+a[k],0)
export function report(sockets,lab){
 const ids=new Set(sockets.map(s=>s.room+':'+s.id));assert.equal(ids.size,sockets.length)
 const groups={};for(const s of sockets)groups[s.room]=(groups[s.room]||0)+1
 const m={groups,entryMs:metrics(sockets.map(s=>s.ms)),wsPingMs:metrics(sockets.flatMap(s=>s.rtts)),
  maxVisible:Math.max(...sockets.map(s=>s.maxSeen)),minPeers:Math.min(...sockets.map(s=>s.links.size)),
  cross24:sockets.slice(24).filter(s=>sockets.slice(0,24).some(b=>s.room===b.room&&s.seen.has(b.id))).length,
  minMovingPeers:Math.min(...sockets.map(s=>s.seen.size)),fromClients:counters(sockets,'out'),toClients:counters(sockets,'incoming'),
  c2sBytes:sum(sockets,'outBytes'),s2cBytes:sum(sockets,'inBytes'),packets:sum(sockets,'packets'),batches:sum(sockets,'batches'),wearAcks:metrics(sockets.flatMap(s=>s.wearAcks)),errors:sum(sockets,'errors'),unexpectedClose:sum(sockets,'closes'),
  badPackets:sum(sockets,'violations'),finalWearCount:sockets.reduce((n,s)=>n+Array.from(s.links.values()).filter(Boolean).length,0)}
 assert.equal(m.errors+m.unexpectedClose+m.badPackets,0);assert.equal(m.toClients.c||0,0)

 return m
}
