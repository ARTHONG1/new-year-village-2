import * as T from 'three'
import assert from 'node:assert/strict'
import test from 'node:test'
import {actor,model,animate} from '../src/avatar.js'
import {navigation,start} from '../src/plan.js'
for(const style of [0,1])test('body, clothing, blinks, motion and shared buffers: '+style,()=>{
 for(const tier of [0,1,2]){
  const r=model(style,tier),other=model(style,tier),bounds=new T.Box3().setFromObject(r.body,true)
  assert(Math.abs(bounds.min.y)<.0001&&Math.abs(bounds.max.y-1.53)<.02)
  assert.notEqual(r.head,other.head);assert.equal(r.head.children.at(-1).geometry,other.head.children.at(-1).geometry)
  assert.equal(r.suit.geometry,other.suit.geometry)
  assert.notEqual(r.suit.skeleton,other.suit.skeleton)
  assert(r.suit.skeleton.bones.every((b,i)=>b!==other.suit.skeleton.bones[i]))
  assert.deepEqual(r.suit.skeleton.bones.map(b=>b.name),model(style,2).suit.skeleton.bones.map(b=>b.name))
  assert(r.eyes.length===2&&r.legs.length===2&&r.arms.length===2)
  let draws=0
  r.body.traverse(o=>{if(o.isMesh){draws++;const g=o.geometry
   for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite))
   assert(g.index.array.every(i=>i<g.attributes.position.count))
  }})
  assert(draws>0&&draws<12)
  for(let i=0;i<140;i++){
   animate(r,i/15,i/4,i/140,i%3,i%30/15,.12);r.body.updateMatrixWorld();r.body.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
  }
  assert.notEqual(r.legs[0].rotation.x,other.legs[0].rotation.x)
 }
 const scene=new T.Scene(),a=actor(scene,style,2)
 a.say(1,1.82);a.draw(start.x,start.z,start.yaw,.016,2,0,new T.Vector3(0,1,0))
 const rig=a.root.getObjectByName('winter suit'),skeleton=rig.skeleton
 for(const tier of [1,0,2]){
  a.detail(tier);assert.equal(rig.skeleton,skeleton);assert.equal(a.action,1)
  assert.equal(rig.geometry,model(style,tier).suit.geometry)
 }
 a.hide();a.remove();assert(!scene.children.length)
})
test('a camera moves in front of walls but can orbit over the sea',()=>{
 const n=navigation();n.block(4,0,1,6);assert(n.sight(1,0,6,0)<.4);assert.equal(n.sight(79,0,6,0),1)
})
