import * as T from 'three'
import assert from 'node:assert/strict'
import {hands} from '../src/hands.js'
import {buildings} from '../src/buildings.js'
import {dawn} from '../src/dawn.js'
import {start,sunriseView} from '../src/plan.js'
import {gull} from '../src/gull.js'
import {events,sunAt,RADIUS} from '../src/solar.js'
for(const low of [true,false]){
 const scene=new T.Scene(),sea=hands(scene,low),size=o=>new T.Box3().setFromObject(o,true).getSize(new T.Vector3()).toArray().map(n=>+n.toFixed(3))
 const dims=size(sea);console.log({low,sea:dims,others:scene.children.map(size)})
 assert(Math.abs(dims[1]-8.5)<.08)
 scene.updateMatrixWorld(true) // raycasting uses world space; no renderer drives this test
 // Preserve the measured gap in the mesh independently of today's true sun.
 const eye=new T.Vector3(start.x,1.62,start.z),sun=new T.Vector3(Math.cos(.491),Math.tan(.062),Math.sin(.491)).normalize(),ray=new T.Raycaster(eye.clone(),sun.clone())
 // Project the actual casting above mean sea level, not a bounding cuboid.
 for(const [w,h,fov,min,max] of low?[[390,844,36,.24,.29],[844,390,21,.44,.51]]:[[1440,810,21,.45,.51]]){
  const camera=new T.PerspectiveCamera(fov,w/h,.08,2600),v=new T.Vector3(),bounds=new T.Box2()
  camera.position.copy(eye);camera.rotation.set(start.pitch,-Math.PI/2-start.yaw,0,'YXZ');camera.updateMatrixWorld()
  const points=sea.geometry.attributes.position
  for(let i=0;i<points.count;i++){
   v.fromBufferAttribute(points,i).applyMatrix4(sea.matrixWorld);if(v.y< -2.7)continue
   v.project(camera);bounds.expandByPoint(v)
  }
  const height=bounds.getSize(new T.Vector2()).y*.5
  assert(height>min&&height<max,`unexpected hand height at ${w}x${h}: ${height}`)
  assert(bounds.min.x> -1&&bounds.max.x<1&&bounds.min.y> -1&&bounds.max.y<1,'cropped bronze')
  console.log(`${w}x${h}: ${(height*100).toFixed(2)}% above mean sea level`)
 }
 assert.equal(ray.intersectObject(sea).length,0,'sun centre must be visible')
 const right=new T.Vector3(-sun.z,0,sun.x).normalize()
 for(const side of [-1,1]){
  ray.set(eye,sun.clone().addScaledVector(right,side*.014).normalize())
  assert(ray.intersectObject(sea).length,`finger missing on side ${side}`)
 }
 for(const month of [0,1,2,3,4,5,6,8,10,11]){
  const {rise}=events(Date.UTC(2027,month,month?21:1)),entry=sunriseView(sunAt(rise).yaw)
  eye.set(entry.x,1.62,entry.z)
  for(const seconds of [0,60,120,240,360,900,1500]){
   const s=sunAt(rise+seconds*1000)
   for(const offset of [-RADIUS,0,RADIUS]){
    const dir=new T.Vector3(Math.cos(s.yaw+offset),Math.tan(s.apparent),Math.sin(s.yaw+offset)).normalize()
    ray.set(eye,dir);assert(!ray.intersectObject(sea).length,`occluded sunrise: ${month+1} / ${seconds}s`)
   }
  }
 }
 const bird=gull(scene,sea,low),g=scene.children.at(-1),home=g.position.clone()
 for(let i=0;i<=480;i++){
  bird(i/20);g.updateMatrixWorld(true);assert(g.matrixWorld.elements.every(Number.isFinite));assert(g.position.y>2.3)
  if(i===185)assert(g.position.distanceTo(home)>3)
 }
 assert(g.position.distanceTo(home)<.001)
 const blocks=[];buildings(scene,(...a)=>blocks.push(a),{},low);assert.equal(blocks.length,57)
 const update=dawn(scene,new T.Vector3(.876,.065,.477).normalize(),low);update(12,new T.PerspectiveCamera())
 scene.traverse(o=>{if(o.isMesh){const g=o.geometry;for(const [id,attr] of Object.entries(g.attributes))assert(attr.array.every(Number.isFinite),id);if(g.index)assert(g.index.array.every(i=>i<g.attributes.position.count))}})
}
