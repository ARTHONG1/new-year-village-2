import test from 'node:test'
import assert from 'node:assert/strict'
import {adaptive} from '../src/quality.js'
for(const low of [false,true])test('slowdown, hysteresis and resumption: '+(low?'coarse':'desktop'),()=>{
 const q=adaptive(low),feed=(n,ms)=>{for(let i=0;i<n;i++)q.measure(ms)}
 feed(47,16.7);feed(1,190);assert.equal(q.scale,1)
 feed(48,low?33.33:16.7);assert.equal(q.scale,1)
 feed(48,45);const reduced=q.scale;assert(reduced<1)
 feed(60,16.7);assert.equal(q.scale,reduced)
 q.reset();feed(191,16.7);assert.equal(q.scale,reduced)
 feed(1,16.7);assert.equal(q.scale,1)
 feed(1200,54);assert(q.scale>=.6&&q.scale<.72)
 const floor=q.scale;q.reset();assert.equal(q.scale,floor)
 feed(1200,16.6);assert.equal(q.scale,1)
})
