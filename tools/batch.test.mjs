import assert from 'node:assert/strict'
import {test} from 'node:test'
import {Batcher} from '../server/batch.js'
const wire=()=>({seen:[],send(t){this.seen.push(JSON.parse(t))},close(){this.closed=true}})
test('per-peer flush deduplicates updates, never resurrects a departed actor',()=>{
 const b=new Batcher(),a=wire(),c=wire(),out=b.wrap(a),other=b.wrap(c)
 assert.equal(out,b.wrap(a));assert.notEqual(other,out)
 for(let i=0;i<16;i++)for(let turn=0;turn<2;turn++)out.send(JSON.stringify(['m',21000+i,turn,-4,0]))
 other.send('["m",21000,1,2,3]');out.send('["-",21000]');out.send('["w",21001,0]')
 assert.deepEqual(a.seen,[['-',21000],['w',21001,0]]);assert.deepEqual(c.seen,[])
 b.flush();const [k,all]=a.seen.at(-1);assert.equal(k,'batch');assert.equal(all.length,15)
 assert(all.every(([,id,x])=>id>21000&&x===1));assert.deepEqual(c.seen,[['m',21000,1,2,3]])
 assert.equal(b.timer,null);assert.equal(b.pending.size,0)
})
test('walking receipts keep a movement batch intact',()=>{
 const b=new Batcher(),a=wire(),out=b.wrap(a)
 out.send('["m",12345,1,2,0]');out.ack();out.send('["m",23456,3,4,0]')
 assert.deepEqual(a.seen,[['p']]);b.flush();assert.equal(a.seen[1][0],'batch');assert.equal(a.seen[1][1].length,2)
})
test('movement settles before ping, and reset, close or disconnect invalidates pending packets',()=>{
 const b=new Batcher(),a=wire(),out=b.wrap(a);out.send('["m",12345,0,0,0]');out.send('["p"]');assert.equal(a.seen[0][0],'m')
 out.send('["m",12345,1,0,0]');out.send('["r",[],1]');out.send('["m",12345,2,0,0]');out.close(1000);b.flush()
 assert.equal(a.seen.length,3);assert.equal(a.seen.at(-1)[0],'r');assert(a.closed)
})

test('a dense layer merges wardrobe and pose separately; withdrawal wins and leave cancels both',()=>{
 const b=new Batcher(),a=wire(),out=b.wrap(a);b.crowded=true
 for(const id of [12345,23456]){
  out.send(JSON.stringify(['w',id,1352]));out.send(JSON.stringify(['m',id,1,2,3]))
 }
 out.send('["-",23456]');b.crowded=false;out.send('["w",12345,0]');b.flush()
 assert.deepEqual(a.seen,[['-',23456],['batch',[['w',12345,0],['m',12345,1,2,3]]]])
})
