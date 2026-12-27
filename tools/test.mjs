import test from 'node:test'
import assert from 'node:assert/strict'
import {navigation,start,piers,decks,inside,coast} from '../src/plan.js'
const nav=navigation()
test('start and major sights on land',()=>{for(const [x,z] of [[start.x,start.z],[0,0],[41,-63],[-203,-6]])assert(inside(x,z,coast));assert(nav.valid(start.x,start.z));assert(!inside(120.77,1.79,coast))})
test('east facing sea and sun overlap within a portrait field of view',()=>{for(const a of [Math.atan2(1.79-start.z,120.77-start.x),Math.atan2(.477,.876)])assert(Math.abs(start.yaw-a)<.15)})
test('sea and walls stop motion even on long frames',()=>{let p={...start};nav.move(p,120,0);assert(p.x<=81.1);assert(!nav.valid(120,2));nav.move(p,-320,0);assert(p.x>=-210)})
test('walk both deck axes and stop at rail edge',()=>{for(const [a,b,c,d] of piers){let p={x:a,z:b};nav.move(p,c-a,d-b);assert(Math.hypot(p.x-c,p.z-d)<.1)}for(const [x,z,r] of decks){let p={x,z};nav.move(p,0,20);assert(p.z-z<=r)}})
test('no crossing plinth and lighthouse',()=>{const n=navigation();n.block(41,-63,8,8);for(const [x,z] of [[0,0],[41,-63]]){let p={x:x-14,z};n.move(p,30,0);assert(p.x<x-4)}})
