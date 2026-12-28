import test from 'node:test'
import assert from 'node:assert/strict'
import {readChart, letters, explainColumn, sound} from '../src/four/saju-reading.js'
import {trails} from '../src/four/saju-ink.js'

const stems = '甲乙丙丁戊己庚辛壬癸'
const branches = '子丑寅卯辰巳午未申酉戌亥'
test('모든 간지의 붓길과 음, 오행', () => {
  assert.equal(Object.keys(trails).length, 22)
  for (const ch of stems + branches) for (const stroke of trails[ch]) {
    assert.ok(stroke.length >= 4 && stroke.length % 2 === 0)
    assert.ok(stroke.every(n => n >= 0 && n <= 100))
  }
  assert.equal(sound('壬寅'), '임인')
  assert.equal(sound('辛酉'), '신유')
  assert.equal(sound('己巳'), '기사')
  assert.deepEqual([...branches].map(b => letters('甲' + b)[1].element), [4,2,0,0,2,1,1,2,3,3,2,4])
  assert.match(explainColumn('丁卯',1), /경칩에 시작해요.*꽃이 피는 봄/)
  const monthStarts = ['대설','소한','입춘','경칩','청명','입하','망종','소서','입추','백로','한로','입동']
  for (let i = 0; i < 12; i++) assert(explainColumn(stems[i % 10]+branches[i],1).includes(monthStarts[i]+'에 시작해요'))
})

test('정미년 일간별 해석과 공개 조언의 범위', () => {
  const titles = new Set(), headings = new Set()
  for (let i = 0; i < 60; i++) {
    const pillar = stems[i % 10] + branches[i % 12]
    const {summary, headline} = readChart({pillars: [null, null, pillar, null], elements: [1,1,0,0,0], note: '개인 입력'})
    assert.deepEqual(Object.keys(summary), ['theme','title','advice'])
    assert.ok(summary.advice.length >= 20 && summary.advice.length <= 44)
    assert.ok(summary.title.length >= 2 && summary.title.length <= 12)
    assert.ok(['시작','관계','돌봄','정돈','성장'].includes(summary.theme))
    assert.doesNotMatch(JSON.stringify(summary), /개인 입력|[一-龥]/u)
    titles.add(summary.title); headings.add(headline)
  }
  assert.equal(titles.size, 5); assert.equal(headings.size, 10)
})

test('미상은 채우지 않고 확정된 글자 수만 사용, 동률은 오행 순', () => {
  const pillars = ['辛亥', '丙申', '丁卯', null]
  assert.deepEqual(letters(null), [])
  assert.match(explainColumn(null, 3), /시주.*비워/)
  const r = readChart({pillars, elements:[1,2,0,2,1]})
  assert.equal(r.total, 6); assert.equal(r.gift, 2); assert.match(r.choice, /금빛/)
  assert.equal(readChart({pillars, elements:[0,0,2,3,1]}).gift, 0)
  const unknown = readChart({pillars:[null,null,null,null], elements:[0,0,0,0,0]})
  assert.equal(unknown.gift, null); assert.match(unknown.portrait, /생략/)
})

test('사주 표기와 역법의 오행 집계가 맞으며 입춘 뒤 2027년은 정미년', async () => {
  const {chart} = await import('../src/four/calendar.js')
  const options = {date:'2027-03-01',calendar:'solar',zone:'Asia/Seoul',lat:37.56,lon:126.97}
  for (const time of ['','00:21','05:33','12:41','21:45','23:30']) {
    const c = chart({...options,time})
    assert.equal(c.pillars[0],'丁未')
    const counts = [0,0,0,0,0]
    for (const p of c.pillars) for (const g of letters(p)) counts[g.element]++
    assert.deepEqual(counts,c.elements)
    assert.equal(readChart(c).total, time ? 8 : 6)
    assert.ok(!JSON.stringify(readChart(c).summary).includes(options.date))
  }
})
