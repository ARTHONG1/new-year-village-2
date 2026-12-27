// Real TCP loopback only. npm run test:surge -- 3000 32 12 shortname
// One active connection per participant. Time-based input and pacing, never
// 3,000 browsers or a claim about a deployed worker. No gift or identity logs.
import {connect,close,entry,fence,now,metrics,round,counters,sum,until,report} from './peers.mjs'
import {seats,fuse,neighbours} from '../src/tide.js'
import {wearRenew,wearLease} from '../src/together.js'
import {pose} from '../server/room.js'
import {writeFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {setTimeout as between} from 'node:timers/promises'
const n=Number(process.argv[2]||3000),width=Number(process.argv[3]||32),steps=Number(process.argv[4]||12),name=process.argv[5]||`surge-${n}`
assert(Number.isSafeInteger(n)&&n>=50&&n<=6500&&Number.isInteger(width)&&width>0&&width<=256&&Number.isInteger(steps)&&steps>0&&steps<=60&&/^[a-zA-Z0-9_-]+$/.test(name))
mkdirSync('.shots/surge',{recursive:true})
const rate=Number(process.argv[6]||Math.max(480,n*.67))
assert(Number.isFinite(rate)&&rate>=480&&rate<=19000)
// Optional divisor: 10 = one walker for every ten connected wearers.
const every=Number(process.argv[7]||1)
assert(Number.isSafeInteger(every)&&every>=1&&every<=20)
const out=`.shots/surge/${name}.json`,r={n,width,steps,rate,every,loopback:true,entry:'2027-01-01 07:32 KST',started:new Date().toISOString()},all=[]
// Independent renewals, just like the client. A slow join barrier or a
// 19-second round must never delay one participant's 20-second timer.
const mark=(s,t)=>{
 if(s.atWear)r.longestRenewalGapMs=Math.max(r.longestRenewalGapMs||0,round(t-s.atWear))
 s.atWear=t
}
const renewals=setInterval(()=>{
 const t=now()
 for(const s of all)if(s.atWear&&s.ws.readyState===1&&t-s.atWear>=wearRenew&&!s.wearSent.length){
  mark(s,t);s.send('w',s.emblem);r.independent=(r.independent||0)+1
 }
},75)
const cadenceOf=list=>{const m={};for(const s of list)m[s.pace]=(m[s.pace]||0)+1;return m}
const batch=async(list,fn,size=32)=>{for(let i=0;i<list.length;i+=size)await Promise.all(list.slice(i,i+size).map(fn))}
const pace=async(list,span,fn)=>{
 const t=now()
 for(let i=0;i<list.length;i+=20){
  const wait=t+span*i/list.length-now();if(wait>0)await between(wait)
  for(let j=i;j<Math.min(i+20,list.length);j++)fn(list[j])
 }
}
const group=s=>s.room+':'+s.id
// Add a heartbeat during the ramp: a long join test must not invalidate
// sockets that got in first. The occupancy probe is on each socket itself.
const opened=now(),heart=setInterval(()=>{
 for(const s of all)if(s.id&&s.ws.readyState===1&&now()-s.liveAt>18500){s.send('p');s.liveAt=now()}
},1200)
async function admit(i){
 const s=connect(true,i,entry);s.liveAt=now();all.push(s);await s.ready
}
function summary(list){
 const a=Object.fromEntries(['errors','closes','violations','inBytes','outBytes'].map(k=>[k,sum(list,k)]))
 return {...a,ready:list.filter(s=>s.id).length,open:list.filter(s=>s.ws.readyState===1).length,from:counters(list,'out'),to:counters(list,'incoming')}
}
try{
 r.phase='admission'
 await batch(Array.from({length:n},(_,i)=>i),admit,width)
 r.rampMs=round(now()-opened);r.entryMs=metrics(all.map(s=>s.ms));clearInterval(heart)
 const shuf=all.slice().sort((a,b)=>a.i%seats-b.i%seats)
 const barrier=async()=>{await batch(shuf,async s=>{await fence([s]);s.liveAt=now()},80)}
 await barrier()
 r.atPeak=summary(all);r.groups={};for(const s of all)r.groups[s.room]=(r.groups[s.room]||0)+1
 console.log('ramp',r.rampMs,'open',r.atPeak.open,'layers',Object.keys(r.groups).length,'welcome p95',r.entryMs.p95)
 assert.equal(r.atPeak.open,n);assert(Math.max(...Object.values(r.groups))<=fuse)
 assert.equal(new Set(all.map(group)).size,n)
 const byId=new Map(all.map(s=>[group(s),s]))
 const mutual=()=>{let count=0;for(const s of all){assert(s.links.size<=neighbours);for(const id of s.links.keys()){
  assert(byId.get(s.room+':'+id)?.links.has(s.id));count++
 }}return count}
 r.edges=mutual();assert(r.edges>n)
 r.phase='wear'
 await pace(shuf,Math.max(500,n*.9),s=>{s.emblem=1+s.i%1352;mark(s,now());s.send('w',s.emblem)})
 await Promise.all(all.map(s=>until(s,v=>v.lastWear===s.emblem,'wear')))
 // A heartbeat can fill a newly free slot. Check every current edge (both
 // directions), not yesterday's edge count from before the wearing round.
 await barrier();r.edgesAtWear=mutual();assert(r.edgesAtWear>n)
 r.wornEdges=all.reduce((sum,s)=>sum+[...s.links].filter(([id,n])=>byId.get(s.room+':'+id)?.emblem===n).length,0)
 assert.equal(r.wornEdges,r.edgesAtWear)
 r.phase='movement'
 const delivery=[]
 r.attachAckMs=metrics(all.map(s=>s.wearAcks[0]))
 for(const s of all){
  // Use a distinct, sub-centimetre endpoint for each round. Match only
  // delivered packets, never a synthetic pong or an overwritten pose.
  s.sentPose=new Map()
  s.onMovement=(id,x,z)=>{
   const t=byId.get(s.room+':'+id)?.sentPose.get(x+':'+z)
   assert.notEqual(t,undefined);delivery.push(now()-t)
  }
  // Bound paths to clear coastline while keeping every endpoint distinct.
  for(const [dx,dz] of [[-1,0],[1,0],[0,1],[0,-1]]){
   if(Array.from({length:10},(_,j)=>pose(s.x+dx*j*.25,s.z+dz*j*.25,0)).every(Boolean)){s.dx=dx;s.dz=dz;break}
  }
  assert(Number.isFinite(s.dx));s.before=s.rtts.length
 }
 const walkers=shuf.filter(s=>s.i%every===0),moveStart=now()
 r.walkers=walkers.length;r.paceAtStart=cadenceOf(all);r.cadence=[]
 for(let step=0;step<steps;step++)await pace(walkers,rate,s=>{
  if(every>1&&s===walkers[0]&&step%5===0)r.cadence.push({elapsed:round(now()-moveStart),pace:cadenceOf(all)})
  // The mixed case follows the layer cadence, rounded up to a full round.
  if(every>1&&s.moved&&now()-s.moved<s.pace-50)return
  const k=s.out.t||0
  const stride=(k%2?2:1)+(s.i%3)*.025+k*.0001,x=+(s.x+s.dx*stride).toFixed(4),z=+(s.z+s.dz*stride).toFixed(4)
  const prev=k===0?0:((k-1)%2?2:1)+(s.i%3)*.025+(k-1)*.0001
  const midpoint=(stride+prev)*.5
  s.moved=now()
  const renew=!s.wearSent.length&&s.moved-s.atWear>=Math.min(19500,rate>=14000?rate-500:19500)?s.emblem:0
  if(renew)mark(s,s.moved)
  s.sentPose.set(x+':'+z,s.moved)
  s.send('t',[+(s.x+s.dx*midpoint).toFixed(4),+(s.z+s.dz*midpoint).toFixed(4),x,z],k%2?0:3.1416,renew)
 })
 r.inputMs=round(now()-moveStart);r.motionRateHz=round(sum(walkers.map(s=>s.out),'t')*1000/(walkers.length*r.inputMs))
 await barrier();r.motionAckMs=metrics(all.flatMap(s=>s.rtts.slice(s.before,-1)))
 r.afterMovement=summary(all);r.reciprocalAfter=mutual();r.walkersSeen=all.filter(s=>s.seen.size>0).length
 r.peerDeliveryMs=metrics(delivery);assert.equal(delivery.length,r.afterMovement.to.m)
 r.renewAckMs=metrics(all.flatMap(s=>s.wearAcks.slice(1)))
 r.paceMs=cadenceOf(all)
 r.moversDelivered=walkers.filter(s=>[...s.links.keys()].some(id=>byId.get(s.room+':'+id).seen.has(s.id))).length
 r.renewalsPastLease=Number((r.longestRenewalGapMs||0)>=wearLease)
 assert.equal(r.renewalsPastLease,0);assert.equal(r.afterMovement.open,n)
 console.log('motion',r.inputMs,'p95',r.motionAckMs.p95,'moved peers',r.walkersSeen,'corrections',r.afterMovement.to.c||0)
 assert(every===1?r.walkersSeen>=n*.98:r.moversDelivered>=walkers.length*.98);assert.equal(r.afterMovement.to.c||0,0)
 r.phase='greet'
 const pairs=[]
 for(const layer of Object.keys(r.groups)){
  const a=all.find(s=>s.room===+layer&&s.links.size>0);if(!a)continue
  const b=byId.get(layer+':'+a.links.keys().next().value);pairs.push([a,b]);a.send('g',0,0)
 }
 await Promise.all(pairs.map(async([a,b])=>{await until(b,x=>x.greeting?.[0]===a.id,'greeting');b.send('g',2,a.id);await until(a,x=>x.greeting?.[0]===b.id&&x.greeting[1]===2,'reply')}))
 r.greetingPairs=pairs.length
 r.phase='detach'
 await pace(shuf,Math.max(500,n*.85),s=>{s.atWear=0;s.send('w',0)});await Promise.all(all.map(s=>until(s,v=>v.lastWear===0,'remove')))
 r.detachAckMs=metrics(all.map(s=>s.wearAcks.at(-1)));r.lateDetach=all.filter(s=>s.wearAcks.at(-1)>=2000).length
 await barrier();r.final=report(all,true);assert.equal(r.final.finalWearCount,0)
 r.phase='reconnect'
 const replace=pairs.map(([a])=>a);await close(replace)
 assert(replace.every(s=>s.closedWith===1000))
 const returning=replace.map(s=>connect(true,n+s.i));all.push(...returning);await Promise.all(returning.map(s=>s.ready));await fence(returning)
 assert(returning.every(s=>s.links.size<=neighbours&&!Array.from(s.links.values()).some(Boolean)))
 r.rejoined=returning.length;r.restoredPeak=all.filter(s=>s.ws.readyState===1).length;assert.equal(r.restoredPeak,n)
 r.passed=true;r.phase='complete'
}catch(e){r.message=e.message.slice(0,180);r.location=e.stack.split('\n').find(line=>line.includes('surge.mjs:'))?.split('/').at(-1);r.failure=summary(all);process.exitCode=1;console.error('FAILED',r.phase,r.message,r.failure)}
finally{
 clearInterval(heart);clearInterval(renewals);r.elapsedMs=round(now()-opened)
 for(const s of all)if(s.ws.readyState===0)s.ws.terminate()
 await batch(all,s=>close([s]),128)
 r.closeCodes={};for(const s of all)r.closeCodes[s.closedWith]=(r.closeCodes[s.closedWith]||0)+1
 if(r.passed&&r.closeCodes[1000]!==all.length){r.passed=false;r.phase='close';process.exitCode=1}
 writeFileSync(out,JSON.stringify(r,null,2)+'\n');console.log(out,'success',!!r.passed,'time (s)',round(r.elapsedMs/1000))
}
