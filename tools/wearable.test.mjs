import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import {actor,fitting} from '../src/avatar.js'
import {silk,thread,patterns} from '../src/emblem.js'
import {capacity} from '../src/together.js'

const sun=new T.Vector3(0,1,0),front=Math.PI/2
function stage(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.08,300)
 camera.position.set(0,.54,-4);camera.lookAt(0,.54,0)
 function frame(height=810){
  camera.updateMatrixWorld();scene.updateMatrixWorld()
  scene.onBeforeRender({domElement:{height}},scene,camera,null)
  return scene.children.filter(m=>m.isInstancedMesh&&m.visible)
 }
 return {scene,camera,frame}
}

test('all h1 silks, embroidery and threads, then exactly eight plain silks',()=>{
 const {scene,frame}=stage(),a=actor(scene,0,2)
 assert.equal(a.worn,0);assert.equal(patterns.length,21)
 a.draw(0,0,front,0,0,0,sun)
 let n=0
 function check(base,mark,tint){
  a.wear(++n);assert.equal(a.worn,n)
  const [m]=frame(1440),f=m.geometry.attributes.floss
  const color=new T.Color();m.getColorAt(0,color)
  assert.equal(color.getHex(),new T.Color(base).getHex())
  assert.equal(color.fromBufferAttribute(f,0).getHex(),new T.Color(tint).getHex())
  assert.equal(f.getW(0),mark)
 }
 for(const base of silk)for(let k=0;k<patterns.length;k++)for(const tint of thread)check(base,k,tint)
 for(const base of silk)check(base,21,thread[0])
 assert.equal(n,1352)
 for(const invalid of ['354',-1,1.5,1353,null,NaN,Infinity]){a.wear(invalid);assert.equal(a.worn,n)}
 a.wear(0);assert.equal(a.worn,0);assert.equal(frame().length,0);a.remove()
})

test('24 walkers share cuts and return their slots and resources',()=>{
 const {scene,frame}=stage(),before=scene.onBeforeRender
 const actors=Array.from({length:capacity},(_,i)=>{
  const a=actor(scene,i%2,2)
  a.wear(i===23?1352:1+8*(i%21));a.draw(0,i%3===0?-1:i%3===1?2:12,front,0,1,0,sun)
  return a
 })
 const meshes=frame(),material=meshes[0].material
 assert.equal(meshes.length,3);assert.equal(new Set(meshes.map(m=>m.material)).size,1)
 assert.equal(meshes.reduce((sum,m)=>sum+m.count,0),capacity)
 let disposed=0
 for(const m of meshes){
  const g=m.geometry
  for(const attr of Object.values(g.attributes))assert(attr.array.every(Number.isFinite))
  assert(g.index.array.every(i=>i<g.attributes.position.count))
  assert(g.index.count/3<3200)
  for(const obj of [m,g])obj.addEventListener('dispose',()=>disposed++)
 }
 material.addEventListener('dispose',()=>disposed++)
 actors[0].hide();actors[1].remove();actors[2].wear(0)
 assert.equal(frame().reduce((sum,m)=>sum+m.count,0),capacity-3)
 assert.equal(disposed,0)
 for(const a of actors){a.remove();a.remove();assert.equal(a.worn,0)}
 assert.equal(disposed,7);assert.equal(scene.onBeforeRender,before);assert.equal(scene.children.length,0)
})

test('the stitch atlas is lazy, shared and freed on the last plain switch',t=>{
 const {scene,frame}=stage(),a=actor(scene,0,2),b=actor(scene,1,2)
 let cells=0,disposed=0
 const noop=()=>{},g={setTransform(){cells++},beginPath:noop,arc:noop,fill:noop,fillRect:noop,
  ellipse:noop,rotate:noop,scale:noop,stroke:noop,save:noop,restore:noop}
 globalThis.Path2D=class {}
 globalThis.document={createElement:()=>({getContext:()=>g})}
 t.after(()=>{delete globalThis.document;delete globalThis.Path2D})
 for(const actor of [a,b]){actor.draw(0,0,front,0,1,0,sun);actor.wear(1345)}
 const [{material}]=frame(1440)
 assert.equal(material.map,null);assert.equal(cells,0)
 a.wear(354);const map=material.map
 assert(map.isCanvasTexture);assert.equal(map.flipY,false)
 map.addEventListener('dispose',()=>disposed++)
 b.wear(1);a.wear(1344);a.remove();a.wear(1)
 assert.equal(a.worn,0);assert.equal(material.map,map);assert.equal(cells,21);assert.equal(disposed,0)
 b.wear(1352);assert.equal(material.map,null);assert.equal(disposed,1)
 b.remove();assert.equal(disposed,1)
})

test('the waist follows the bow, sways only while moving, and survives LOD changes',()=>{
 for(const style of [0,1]){
  const {scene,frame}=stage(),a=actor(scene,style,2),hook=a.root.getObjectByName('waist')
  const suit=a.root.getObjectByName('winter suit'),skeleton=suit.skeleton
  assert(!hook.isBone&&!skeleton.bones.includes(hook));assert.equal(hook.parent.name,'body')
  assert.deepEqual(hook.position.toArray(),[.111,.648,-.275])
  a.wear(354);a.say(style?1:2,0)
  const mat=new T.Matrix4();let swing=0
  for(let i=0;i<120;i++){
   a.draw(0,0,front,1/60,i/60,.048,sun)
   const [m]=frame(1440);m.getMatrixAt(0,mat)
   assert(mat.elements.every((v,j)=>Math.abs(v-hook.matrixWorld.elements[j])<1e-6))
   swing=Math.max(swing,Math.abs(hook.rotation.z))
   assert(Math.abs(hook.rotation.x)<.09&&Math.abs(hook.rotation.z)<.145)
  }
  assert(swing>.035)
  for(let i=0;i<100;i++)a.draw(0,0,front,1/60,2+i/60,0,sun)
  assert(Math.abs(hook.rotation.z)<1e-5)
  const [near]=frame(1440)
  assert.equal(frame(835)[0],near)
  const [mid]=frame(700);assert.notEqual(near,mid);assert.equal(frame(835)[0],mid)
  a.detail(0);a.draw(0,0,front,.016,4,2,sun);assert.equal(hook.rotation.x,0)
  assert.equal(suit.skeleton,skeleton);assert.equal(a.worn,354)
  a.draw(10,0,front,.016,4.016,0,sun);assert.equal(frame().length,0)
  a.remove()
 }
})

test('reduced motion leaves the pouch attached without gait swing',t=>{
 const {scene,frame}=stage(),a=actor(scene,1,2),hook=a.root.getObjectByName('waist')
 const media={matches:false}
 globalThis.matchMedia=()=>media;t.after(()=>delete globalThis.matchMedia)
 a.wear(1)
 for(let i=0;i<60;i++){a.draw(0,0,front,1/60,i/60,.05,sun);frame(1440)}
 assert.notEqual(hook.rotation.z,0)
 media.matches=true;a.draw(0,0,front,1/60,1,.05,sun)
 assert.equal(hook.rotation.x,0);assert.equal(hook.rotation.z,0);assert.equal(frame().length,1)
 a.remove()
})

test('restore rebases the feet, not the camera yaw, and snaps the requested view',t=>{
 const span={},toggle={querySelector:()=>span,setAttribute(k,v){this[k]=v}}
 const document={querySelectorAll:()=>[{},{}],querySelector:s=>s==='#view'?toggle:{},body:{classList:{add(){}}}}
 globalThis.document=document;t.after(()=>delete globalThis.document)
 const {scene,camera,frame}=stage(),p={x:0,z:0,yaw:.76,pitch:.018}
 let clear=1
 const view=fitting(scene,{p,zoom:1,enable(){},nav:{sight:()=>clear}},p)
 view.enter(1);view.home.wear(1347)
 p.x=.33;view.restore({heading:-.67,third:false});view.follow(camera,sun,.06,1)
 assert.equal(view.third,false);assert.equal(view.reach,0);assert.equal(span.textContent,'3인칭')
 assert.equal(toggle['aria-label'],'3인칭으로 돌아가기');assert.equal(frame().length,0)
 p.z=.31;view.restore({heading:-.37,third:true});view.follow(camera,sun,.06,2)
 assert(Math.abs(view.heading+.37)<1e-12);assert.equal(p.yaw,.76);assert.equal(view.reach,4.43)
 assert.equal(span.textContent,'풍경');assert.equal(toggle['aria-label'],'풍경 보기')
 assert.equal(frame(390)[0].name,'복주머니 · 2')
 clear=.1;view.follow(camera,sun,.06,3);assert.equal(frame().length,0)
 view.home.remove()
})
