import test from 'node:test'
import assert from 'node:assert/strict'
import { cards,drawCard } from '../src/four/deck.js'
import { minor } from '../src/four/engrave-minor.js'

const suits = ['완드','컵','검','펜타클']
const ranks = ['에이스','2','3','4','5','6','7','8','9','10','시종','기사','여왕','왕']

test('78 cards retain their deal order and one full Korean reading & cue each', () => {
  assert.equal(cards.length,78)
  for (const key of ['name','meaning','action']) assert.equal(new Set(cards.map(card=>card[key])).size,78,key)
  assert.deepEqual([0,8,11,21].map(i=>cards[i].name),['바보','힘','정의','세계'])
  assert.deepEqual(cards.slice(22).map(card=>card.name),suits.flatMap(s=>ranks.map(r=>`${s} ${r}`)))
  for (const card of cards) {
    assert.deepEqual(Object.keys(card),['name','meaning','action'])
    assert.match(card.meaning,/^[가-힣][^.!?]+요\.$/u,card.name)
    assert.match(card.action,/^[가-힣][^.!?]+세요\.$/u,card.name)
  }
})

test('a 1–10 plate carries exactly that many suit symbols; each court carries one', () => {
  for (const [suit,symbol] of ['wand','cup','sword','coin'].entries()) {
    for (let rank=1;rank<=14;rank++) {
      let count=0
      // Follow groups and mirrored stamps without requiring a DOM or a native rasterizer.
      const press = new Proxy({
        rand: () => .5,
        at: (x,y,s,angle,group) => group(),
        mirror: group => { group(); group() },
        ring: (n,x,y,group) => { for (let i=0;i<n;i++) group(i) },
        [symbol]: () => count++,
      }, {get: (methods,key) => methods[key] ?? (() => {})})
      minor(press,suit,rank)
      assert.equal(count,rank>10 ? 1 : rank,cards[22+14*suit+rank-1].name)
    }
  }
})

test('invalid ids are never silently drawn as some other card', () => {
  for (const id of [-2,2.1,'1',78,undefined,NaN]) assert.throws(()=>drawCard(id),RangeError)
  for (const w of [-2,0,NaN,Infinity]) assert.throws(()=>drawCard(-1,w),RangeError)
})
