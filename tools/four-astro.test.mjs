import test from 'node:test'
import assert from 'node:assert/strict'
import {arc,signAt,signs,interval,reading,points,reflection,nearest,synthesis,tracks} from '../src/four/astro-reading.js'

function chart(time='12:00') {
  return {time,ascendant:0,planets:[359,1,152,224,227,271,59,249,238,286].map((lon,i)=>({lon,end:lon,name:`test-${i}`,sign:signs[signAt(lon)][0]}))}
}

test('황도 경계와 역행을 짧은 방향으로 그린다',()=>{
  assert.equal(arc(359,1),2);assert.equal(arc(2,355),-7)
  assert.equal(signAt(360),0);assert.equal(signAt(-1),11)
  assert.equal(interval({lon:359.999,end:0}), '359.99° → 0.00°')
  const data=chart(''); data.planets[0].end=1
  const rows=tracks(points(data))
  assert.equal(rows[0].lon,0);assert.equal(rows[0].span,2)
  assert.ok(Math.abs(rows[0].r-rows[1].r)>rows[0].size+rows[1].size)
})

test('시각 미상, 경계 및 상승점 미확정은 추측하지 않는다',()=>{
  const data=chart('');data.planets[0].sign=null;data.planets[0].end=.01
  assert.equal(points(data).length,10)
  const result=reading(data,points(data),0)
  assert.equal(result.relation,''); assert.match(result.heading,/경계/)
  assert.match(result.where,/359.00° → 0.01°/)
  assert.equal(reflection(data).title,'두 빛의 경계')
  assert.doesNotMatch(synthesis(points(data)),/물고기자리/)
  data.time='23:15';data.ascendant=null
  assert.equal(points(data).length,10)
  data.ascendant=0;assert.equal(points(data)[10].sign,'양자리')
})

test('실제 최소 각 및 허용차에 근거해 가장 가까운 주요 각을 고른다',()=>{
  const data=chart(),c=points(data)
  assert.equal(nearest(c,0).j,6);assert.equal(nearest(c,0).angle,60)
  assert.match(reading(data,c,0).relation,/60.0°/)
  assert.equal(nearest([{lon:0},{lon:65}],0),null)
  assert.equal(nearest([{lon:0},{lon:176}],0).name,'대립')
  assert.equal(nearest([{lon:359},{lon:2}],0).dist,3)
})

test('열두 별자리의 공개 한 문장은 개인 정보나 위치를 포함하지 않는다',()=>{
  for(let i=0;i<12;i++) {
    const data=chart();data.planets[0].lon=i*30;data.planets[0].sign=signs[i][0]
    const {theme,title,advice}=reflection(data)
    assert.ok(['시작','관계','돌봄','정돈','성장'].includes(theme))
    assert.ok(title.length>=2&&title.length<=12)
    assert.ok(advice.length>=20&&advice.length<=44)
    assert.doesNotMatch(title+advice,/test-|자리|°|12:00/)
    assert.equal(reading(data,points(data),0).heading,`test-0 · ${signs[i][0]}`)
  }
})


test('서울 춘분 직전·직후 및 시각 모름: 역서와 천구·풀이가 일치한다',async()=>{
  const {chart:compute}=await import('../src/four/calendar.js')
  function spring(time) {return compute({date:'2024-03-20',time,zone:'Asia/Seoul',calendar:'solar',lat:37.5665,lon:126.978})}
  const before=spring('11:00'),after=spring('13:00'),day=spring('')
  assert.equal(reading(before,points(before),0).heading,'태양 · 물고기자리')
  assert.equal(reading(after,points(after),0).heading,'태양 · 양자리')
  assert.notDeepEqual(reflection(before),reflection(after))
  assert.equal(points(day).length,10)
  assert.match(synthesis(points(day)),/태양과 달 모두/)
  assert.notEqual(synthesis(points(before)),synthesis(points(after)))
  assert.equal(reading(day,points(day),0).heading,'태양 · 별자리 경계')
  assert.ok(tracks(points(day))[0].span>0&&tracks(points(day))[0].span<1.1)
})
