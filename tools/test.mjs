import test from 'node:test'
import assert from 'node:assert/strict'
import {navigation,start,piers,decks,inside,coast,sunriseView} from '../src/plan.js'
import {sunAt,events,midnight,kst,DAY,DEG,RISE,RADIUS,eventLabel} from '../src/solar.js'
const nav=navigation()
test('start and major sights on land',()=>{for(const [x,z] of [[start.x,start.z],[0,0],[41,-63],[-203,-6]])assert(inside(x,z,coast));assert(nav.valid(start.x,start.z));assert(!inside(120.77,1.79,coast))})
test('actual solar azimuth and the sea hand fit the entry portrait lens year-round',()=>{
 for(let i=0;i<366;i++){
  const {rise}=events(Date.UTC(2028,0,1)+i*DAY),s=sunAt(rise),view=sunriseView(s.yaw)
  assert(nav.valid(view.x,view.z))
  for(const a of [s.yaw,sunAt(rise+1800000).yaw,Math.atan2(1.79-view.z,120.77-view.x)])assert(Math.abs(view.yaw-a)<.146)
 }
})
test('independent USNO rise/set minutes for Jeongdongjin and Korean almanac landmarks',()=>{
 for(const [date,r,s] of [['2026-12-27','07:38','17:12'],['2027-01-01','07:39','17:15'],['2027-03-21','06:27','18:36'],['2027-06-21','05:02','19:49'],['2027-09-23','06:12','18:20']]){
  const {rise,set}=events(Date.parse(date));assert.equal(eventLabel(rise),r);assert.equal(eventLabel(set),s)
 }
 assert.equal(eventLabel(events(Date.parse('2026-01-01')).rise),'07:39')
 assert(Math.abs(events(Date.parse('2025-12-31')).set-Date.parse('2025-12-31T17:14:00+09:00'))<60000)
})
test('first and last contact, east-south-west orientation and continuous 1:1 daily motion',()=>{
 for(let i=0;i<366;i++){
  const {rise,set,day}=events(Date.UTC(2028,0,1)+i*DAY)
  assert(sunAt(rise).x>0&&sunAt(set).x<0&&sunAt((rise+set)/2).z>0)
  assert(sunAt(day).y<0&&sunAt(day+DAY/2).y>0)
  for(const [t,sign] of [[rise,1],[set,-1]]){
   const s=sunAt(t)
   assert(Math.abs(s.altitude-RISE)<1e-7&&Math.abs(s.apparent+RADIUS)<1e-7)
   assert(sunAt(t-sign*10).apparent< -RADIUS&&sunAt(t+sign*10).apparent> -RADIUS)
   assert(Math.abs(Math.hypot(s.x,s.y,s.z)-1)<1e-12)
   assert((sunAt(t+60000).apparent-s.apparent)*sign>.002)
  }
 }
})
test('KST day changes at UTC 15:00, not at UTC or device midnight',()=>{
 const ny=Date.parse('2026-12-31T15:00:00Z')
 assert.equal(kst(ny-1,true),'23:59:59');assert.equal(kst(ny,true),'00:00:00')
 assert.equal(midnight(ny-1),ny-DAY);assert.equal(midnight(ny),ny)
 assert.equal(events(ny).day,ny);assert.equal(events(ny+DAY-1).day,ny)
 for(const t of [ny,ny+9*3600000,Date.parse('2028-02-29T00:00:00Z')]){
  const a=sunAt(t-1),b=sunAt(t);assert(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<1e-7)
 }
})
test('sea and walls stop motion even on long frames',()=>{let p={...start};nav.move(p,120,0);assert(p.x<=81.1);assert(!nav.valid(120,2));nav.move(p,-320,0);assert(p.x>=-210)})
test('walk both deck axes and stop at rail edge',()=>{for(const [a,b,c,d] of piers){let p={x:a,z:b};nav.move(p,c-a,d-b);assert(Math.hypot(p.x-c,p.z-d)<.1)}for(const [x,z,r] of decks){let p={x,z};nav.move(p,0,20);assert(p.z-z<=r)}})
test('no crossing plinth and lighthouse',()=>{const n=navigation();n.block(41,-63,8,8);for(const [x,z] of [[0,0],[41,-63]]){let p={x:x-14,z};n.move(p,30,0);assert(p.x<x-4)}})
