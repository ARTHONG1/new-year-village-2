import {test} from 'node:test'
import assert from 'node:assert/strict'
import {weave} from '../src/four/card.js'
const keys=['시작','관계','돌봄','정돈','성장'],sites=['astro','yi','tarot','saju'].map(id=>({id,name:id}))
test('625 public summaries require four motifs, never private copy',()=>{
 for(let i=0;i<625;i++){
  const rows=Object.fromEntries(sites.map(({id},j)=>[id,{theme:keys[Math.floor(i/5**j)%5],title:'private',advice:'private',question:'private'}]))
  const result=weave(sites,rows)
  assert(result.heading&&result.reason&&result.bridge)
  assert(!/private|undefined|관계과|관계’이에요/.test(JSON.stringify(result)))
  const lead=keys.find(k=>result.notes.filter(n=>n.theme===k).length>=3)
  if(lead)assert(result.reason.includes(`‘${lead}’ 이야기가 나왔어요.`))
  assert.equal(new Set(result.notes.map(n=>n.advice)).size,4)
 }
 assert.throws(()=>weave(sites,{}));assert.throws(()=>weave(sites,{astro:{theme:'__proto__'}}))
})
