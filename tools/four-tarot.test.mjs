import { test } from 'node:test'
import assert from 'node:assert/strict'
import { topics, newSpread, available, pick, readPosition, keepsake } from '../src/four/salon-reading.js'

const seeded = () => {
  let n = 0x55bd748a
  return () => ((n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296)
}

test('78 individually reachable slots, shuffled once, no replacement across resume', () => {
  const random = seeded()
  for (let i = 0; i < 78; i++) {
    const s = newSpread(0, random)
    assert.equal(new Set(s.order).size, 78)
    assert.equal(pick(s, i), true)
    const restored = JSON.parse(JSON.stringify(s))
    assert.equal(pick(restored, i), false)
    assert.equal(pick(restored, available(restored, i, -1)), true)
    assert.equal(pick(restored, restored.cursor), true)
    assert.equal(pick(restored, restored.cursor), false)
    const ids = restored.picks.map(slot => restored.order[slot])
    assert.equal(new Set(ids).size, 3)
    assert.equal(ids[0], s.order[i])
  }
})

test('each topic has its own ordered questions, one or three slots', () => {
  assert.deepEqual(topics.map(t => t.name), ['신년', '연애', '금전', '직업', '고민', '오늘의 카드'])
  for (const [i, topic] of topics.entries()) {
    const s = newSpread(i, seeded())
    const n = i === 5 ? 1 : 3
    for (const bad of [-1, 78, 1.5, NaN]) assert.equal(pick(s, bad), false)
    assert.equal(topic.positions.length, n)
    assert.equal(new Set(topic.positions.map(p => p[0])).size, n)
    for (let k = 0; k < n; ++k) {
      assert.ok(pick(s, k))
      const focuses = new Set()
      for (let id = 0; id < 78; id++) {
        const reading = readPosition(i, k, id)
        assert.equal(reading.title, topic.positions[k][0])
        assert.ok(reading.focus && reading.prompt)
        focuses.add(reading.focus)
      }
      assert.equal(focuses.size, 6)
    }
    assert.equal(pick(s, n), false)
  }
})

test('public keepsakes are selected by card, never include the spread', () => {
  for (let i = 0; i < 78; i++) {
    const data = keepsake(i)
    assert.deepEqual(Object.keys(data), ['theme', 'title', 'advice'])
    assert.ok(['시작', '관계', '돌봄', '정돈', '성장'].includes(data.theme))
    assert.ok(data.title.length >= 2 && data.title.length <= 12)
    assert.ok(data.advice.length >= 20 && data.advice.length <= 44)
    assert.equal(data.theme, readPosition(5, 0, i).theme)
  }
})
