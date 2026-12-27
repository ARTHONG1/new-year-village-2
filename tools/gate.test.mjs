import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Admission,cadence} from '../server/gate.js'
import worker from '../server/worker.js'
import {seats,tidePath,maxPace} from '../src/tide.js'

test('one-click entrance expands beyond 24, 240 and 6000, refills freed space and expires stale counters',()=>{
 const now=150000,gate=new Admission(),all=Array.from({length:6203},()=>gate.request(now))
 assert.equal(all[24].layer,1);assert.equal(all[seats].layer,2)
 assert.equal(all.at(-1).layer,Math.ceil(all.length/seats));assert.equal(all.at(-1).pace,maxPace)
 assert.equal(gate.state.units,6203*40)
 const awake=new Admission(structuredClone(gate.state))
 awake.request(now+500,{layer:1,size:seats-4,serial:seats-4,frames:10})
 assert.notEqual(awake.request(now+501).layer,1) // four upgrades still in flight
 awake.request(now+2000,{layer:1,size:seats-1,serial:seats,frames:10})
 assert.equal(awake.request(now+2001).layer,1)
 assert.equal(awake.request(now+2002,undefined,2).layer,all.at(-1).layer)
 assert.equal(awake.request(now+110000).layer,1)
})
test('congestion slows movement, reserve pauses until 09:00 KST, no client content in ledger',()=>{
 const gate=new Admission(),now=Date.parse('2027-01-01T00:00:00+09:00')
 assert.equal(gate.request(now).pace,0)
 assert.equal(cadence(3000,0),10000);assert.equal(cadence(10,1550000),maxPace)
 const r=gate.request(now,{layer:1,serial:1,size:1,frames:1760000,extra:'not stored'})
 assert.equal(r.pause,32400);assert(!JSON.stringify(gate.state).includes('not stored'))
 assert.equal(gate.request(now+32400000).pace,0);assert.equal(gate.state.units,40)
})
test('only an exact v3 URL from the app gets a server-assigned layer; retries a full node once',async()=>{
 const origin='https://arthong1.github.io',base='https://app.example',headers={Origin:origin,Upgrade:'websocket',Layer:'7331',Cookie:'ignore'}
 const calls=[],admission=new Admission()
 const env={ADMISSION:{getByName(){return {fetch:(u,{headers})=>Response.json(admission.request(100,undefined,+headers.Avoid))}}},TIDE:{getByName(name){return {fetch(url,opt){
  calls.push(name);assert.equal(url,base+tidePath);assert(!('Cookie' in opt.headers));assert.equal(+opt.headers.Layer,calls.length)
  return new Response(null,{status:calls.length===1?503:204})
 }}}}}
 for(const suffix of ['?anything','/','#x'])assert.equal(worker.fetch(new Request(base+tidePath+suffix,{headers}),env).status,404)
 assert.equal(worker.fetch(new Request(base+tidePath,{headers:{...headers,Origin:'https://elsewhere.example'}}),env).status,403)
 assert.equal((await worker.fetch(new Request(base+tidePath,{headers}),env)).status,204)
 assert.deepEqual(calls,['homigot-v3-1','homigot-v3-2'])
})

test('idle spectators release bandwidth without getting a faster cadence than the reserve',()=>{
 const gate=new Admission(),t=100000
 for(let i=0;i<3000;i++)gate.request(t)
 assert.equal(cadence(3000,0,3000),10000);assert.equal(cadence(3000,0,300),2000)
 assert.equal(cadence(3000,0,600),4500);assert.equal(cadence(3000,1200001,300),10000)
 for(let i=1;i<=15;i++){
  const r=gate.request(t+50000,{layer:i,size:200,serial:200,frames:340,walking:20})
  if(i===15)assert.equal(r.pace,2000)
 }
 gate.request(t+60000,{layer:1,size:140,serial:141,frames:1,walking:1})
 assert.equal(gate.state.layers[0].size,140);assert.equal(gate.request(t+60001).layer,1)
 const restored=new Admission({day:0,units:0,layers:[{size:200,serial:200,at:t}]})
 assert.equal(restored.request(t+1).layer,2)
})
