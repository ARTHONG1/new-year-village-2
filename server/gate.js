import {seats,maxPace} from '../src/tide.js'

// Counters only. No visitor IDs, messages, IPs, or tokens in durable storage.
// One unit = 1 inbound WS message; an upgrade or internal DO request costs 20.
// An operational estimate, not a meter of other applications on this account.
const day=86400000, stopAt=88000*20
export const gateName='homigot-v3-admission'
export function cadence(people,units,walking=people){
 const density=people>4200?19000:people>3200?14500:people>2100?10000:people>1300?7500:people>600?4500:people>200?2000:0
 const reserve=units>1500000?maxPace:units>1200000?10000:units>900000?4500:units>600000?2000:0
 // Idle spectators still need up to one 20-second renewal. Give unused
 // movement slots back to the walkers, without exceeding the all-moving
 // arrival rate. A new or not-yet-reported layer is counted as moving.
 if(density&&walking<people){
  const available=Math.min(300,people*1000/density)-(people-walking)/20
  for(const ms of [1000,2000,4500,7500,10000,14500]){
   if(ms>=density)break
   if(walking*1000<=available*ms)return Math.max(ms,reserve)
  }
 }
 return Math.max(density,reserve)
}
export class Admission {
 constructor(state={}){this.state=state}
 request(now,report,avoid=0){
  const s=this.state,today=Math.floor(now/day)
  if(s.day!==today){s.day=today;s.units=0;s.layers??=[]}
  // A lost report must not leave permanent full layers. Reservations account
  // for requests in flight; the destination always checks its own hard fuse.
  let total=0,walking=0,choice=0
  for(const [i,r] of s.layers.entries()){
   if(now-r.at>95000)r.size=r.walking=0
   if(report?.layer===i+1){
    // A wake can restore a lower serial when the last arrivals have left.
    // Protect only outstanding *recent* reservations from an older report.
    const pending=now-(r.issued??r.at)<12000?Math.max(0,r.serial-report.serial):0
    r.size=report.size+pending;r.at=now
    r.walking=(report.walking??report.size)+pending
   }
   total+=r.size;walking+=r.walking??r.size
   if(!choice&&r.size<seats&&avoid!==i+1)choice=i+1
  }
  s.units+=report?20+report.frames:40
  const pace=cadence(total+Number(!report),s.units,walking+Number(!report))
  if(s.units>=stopAt)return {pause:Math.ceil(((today+1)*day-now)/1000)}
  if(report)return {pace}
  const layer=choice||s.layers.length+1
  const r=s.layers[layer-1]??={size:0,at:now,serial:0}
  r.walking=(r.walking??r.size)+1;r.size++;r.at=r.issued=now
  return {layer,serial:++r.serial,pace}
 }
}
// Only reachable from a DO binding. One lightweight call on admission, NOT
// one on each movement. Layer summaries are combined on traffic, no alarms.
export class Pier {
 constructor(ctx){
  this.storage=ctx.storage
  ctx.blockConcurrencyWhile(async()=>{this.book=new Admission(await ctx.storage.get('totals'))})
 }
 async fetch(req){
  const report=req.method==='POST'?await req.json():null
  const result=this.book.request(Date.now(),report,Number(req.headers.get('Avoid')))
  await this.storage.put('totals',this.book.state)
  return Response.json(result)
 }
}
