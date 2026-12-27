// Derive the Worker collision map from the same procedural mesh builders as
// the client. Canvas drawing has no effect on where obstacles are registered.
import {Scene} from 'three'
import {writeFileSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {ground} from '../src/ground.js'
import {buildings} from '../src/buildings.js'
function bake(low){
 const blocks=[],rounds=[],block=(...b)=>blocks.push(b),round=(...c)=>rounds.push(c)
 const context=new Proxy({getImageData:()=>({data:[]})},{get:(o,k)=>o[k]??(()=>{})})
 const scene=new Scene()
 globalThis.document={createElement:()=>({getContext:()=>context})}
 try{ground(scene,{block,round},low)}finally{delete globalThis.document}
 buildings(scene,block,{},low)
 return {blocks,rounds}
}
const layout=bake(false),file='server/layout.json',json=JSON.stringify(layout)+'\n'
assert.deepEqual(layout,bake(true),'mobile and desktop geometry must agree')
assert.equal(layout.blocks.length,77);assert.equal(layout.rounds.length,225)
if(process.argv.includes('--write'))writeFileSync(file,json)
assert.equal(readFileSync(file,'utf8'),json,'run node tools/layout.mjs --write after a layout change')
console.log('Shared collision map:',layout.blocks.length,'rectangles,',layout.rounds.length,'discs')
