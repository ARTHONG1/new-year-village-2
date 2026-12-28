import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3, Quaternion, MeshStandardMaterial, Scene} from 'three'
import {coins} from '../src/four/yi-coins.js'
import {cast, initial, R, H, RAIL, HZ} from '../src/four/yi-throw.js'
import {book, read} from '../src/four/yi-book.js'

test('동일한 출발 자세·충격량은 프레임 간격, 중단, 건너뛰기와 무관하게 같은 면에 멈춘다', () => {
  let poses = initial()
  for (let i=0; i<6; i++) {
    const seed = 1234567 + i, launch = () => cast(seed,poses,.5)
    const full = launch(), chunked = launch(), replay = launch()
    assert.throws(() => full.record())
    assert.equal(full.run(), true)
    chunked.run(82)
    replay.run(chunked.steps)
    replay.run()
    for (let j=0;j<HZ && !chunked.still;j++) chunked.run(j % 2 ? 4 : 8)
    const expected = full.record()
    assert.deepEqual(chunked.record(),expected)
    assert.deepEqual(replay.record(),expected)
    assert.equal(expected.value,expected.faces.reduce((a,b)=>a+b))
    poses = JSON.parse(JSON.stringify(expected.poses))
    for(let j=0;j<3;j++) {
      const {q,p} = poses[j], y = new Vector3(0,1,0).applyQuaternion(new Quaternion().fromArray(q)).y
      assert.ok(Math.abs(Math.abs(y)-1) < 1e-10)
      assert.equal(expected.faces[j],y>0 ? 3 : 2)
      if(j) assert.ok(p[0]>=poses[j-1].p[0])
      assert.equal(p[1], H)
    }
  }
})

test('충돌, 미끄럼, 구름 후 세 엽전 모두 탁자 안에 서로 겹치지 않고 정지한다', () => {
  let contacts=0, rails=0, poses=initial()
  const sums = new Set()
  for(let i=0;i<240;i++) {
    const sim = cast(119423*i,poses,Math.sin(i))
    sim.run(32)
    assert.ok(sim.coins.every(c=>c.p.y>.23 && c.w.length()>0))
    assert.ok(sim.run())
    contacts += sim.clinks
    rails += sim.walls
    poses = sim.record().poses
    sums.add(sim.record().value)
    for (let j=0;j<3;j++) {
      const {p,v,w,hits} = sim.coins[j]
      assert.ok(hits > 0)
      assert.equal(v.length()+w.length(),0)
      assert.ok(Math.hypot(p.x,p.z) + R <= RAIL + 1e-5)
      for(let k=0;k<j;k++) assert.ok(p.distanceTo(sim.coins[k].p)>=R*2-1e-5)
    }
  }
  assert.ok(contacts>20 && rails>20)
  assert.deepEqual([...sums].sort(),[6,7,8,9])
})

test('그려진 앞면의 법선과 재입장 시 정지 자세가 6회 기록과 일치한다', () => {
  const scene=new Scene()
  const show=coins({scene,low:true,material:()=>new MeshStandardMaterial()})
  let poses=initial()
  for(let i=0;i<6;i++) {
    const sim=cast(87423*i+37,poses)
    sim.run()
    const line=sim.record()
    poses=JSON.parse(JSON.stringify(line.poses))
    show(poses)
    scene.updateMatrixWorld(true)
    for(let j=0;j<3;j++) {
      const mesh=scene.getObjectByName(`yi-coin-${j}`)
      const normal=new Vector3(0,1,0).transformDirection(mesh.matrixWorld)
      assert.equal(normal.y>0?3:2,line.faces[j])
      assert.deepEqual(mesh.position.toArray(),poses[j].p)
      assert.ok(mesh.children[0].geometry.attributes.position.count>0)
    }
  }
})

test('아래에서 위로 초효부터 쌓고 노음과 노양만 뒤집는다', () => {
  const h = read([9,8,8,8,8,6])
  assert.equal(h.base.name,'지뢰복')
  assert.equal(h.next.name,'산지박')
  assert.deepEqual(h.changes.map(c=>c.label),['초구','상육'])
  assert.equal(read([7,8,7,8,7,8]).base.name,'수화기제')
  assert.equal(read([9,6,9,6,9,6]).next.name,'화수미제')
  const still=read([7,7,7,7,7,7])
  assert.equal(still.base.name,'건위천')
  assert.equal(still.next,null)
  assert.deepEqual(still.changes,[])
  assert.throws(()=>read([7,7,7]))
})

test('문왕 64괘·4096가지 본괘와 지괘 조합 및 공개 요약 계약', () => {
  const kingWen = [63,0,17,34,23,58,2,16,55,59,7,56,61,47,4,8,25,38,3,48,41,37,32,1,57,39,33,30,18,45,28,14,60,15,40,5,53,43,20,10,35,49,31,62,24,6,26,22,29,46,9,36,52,11,13,44,54,27,50,19,51,12,21,42]
  assert.deepEqual(book.map(h=>h.bits),kingWen)
  assert.equal(new Set(book.map(h=>h.name)).size,64)
  for (const h of book) {
    assert.ok(['시작','관계','돌봄','정돈','성장'].includes(h.theme))
    assert.ok(h.title.length>=2 && h.title.length<=12 && h.advice.length>=20 && h.advice.length<=44)
    for (let target=0;target<64;target++) {
      const values = Array.from({length:6},(_,i)=> (h.bits>>i)&1 ? (target>>i)&1 ? 7 : 9 : (target>>i)&1 ? 6 : 8)
      const {base,next,changes} = read(values)
      assert.equal(base,h)
      assert.equal(next?.bits ?? base.bits,target)
      assert.equal(changes.length,values.filter(v=>v===6||v===9).length)
    }
  }
})
