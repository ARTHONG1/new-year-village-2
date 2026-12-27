import * as T from 'three'
import {traveler} from './traveler.js'
import {road,distance,piers,decks} from './plan.js'
import {angle,wearId} from './together.js'
import {wearable} from './wearable.js'

const {PI,sin,cos,abs,atan,tan,hypot,exp}=Math, {clamp,smoothstep}=T.MathUtils
const patterns=new Map(),views=new WeakMap()
function pattern(style,tier){
 const key=style*3+tier
 if(!patterns.has(key))patterns.set(key,traveler(style,tier).body)
 return patterns.get(key)
}
export function model(style,tier){
 const body=pattern(style,tier).clone(),find=id=>body.getObjectByName(id),pair=id=>[find(id+'L'),find(id+'R')]
 // Object3D.clone shares the source Skeleton. Keep its immutable inverse binds
 // but never its animated joints or texture across different players.
 const suit=find('winter suit'),rest=suit.skeleton
 suit.skeleton=new T.Skeleton(rest.bones.map(b=>find(b.name)),rest.boneInverses)
 body.updateMatrixWorld(true)
 return {body,head:find('head'),eyes:pair('eye'),arms:pair('arm'),legs:pair('leg'),boots:pair('boot'),scarf:find('scarf'),waist:find('waist'),suit}
}
// A planted heel follows the travelled distance rather than the render rate.
// Wind, breathing, eye blinks and gestures use independent phases.
const down=new T.Vector3(0,-1,0),shin=new T.Vector3(),radiansPerMetre=4.7
export function animate(r,t,cycle,pace,gesture=-1,age=0,look=0){
 const weight=gesture<0?0:smoothstep(age,0,.31)*(1-smoothstep(age,1.55,2.02))
 const wave=weight*(gesture===0||gesture===2),bow=weight*(gesture===1||gesture===2)*(.5-.5*cos(PI*Math.min(2,age*1.21)))
 const swing=sin(cycle)*(.55+.22*pace)*pace,breath=sin(t*2.74),lean=bow*.38+pace*.065
 const transfer=-cos(cycle-.17)*pace,idle=(1-pace)*sin(1.8*t)
 const roll=-.027*transfer+.007*idle
 // Pivot at the hips, not the ground. Transfer weight over the supporting leg.
 r.body.position.set(.013*transfer+.007*idle+.445*sin(roll),
  .445*(1-cos(lean)*cos(roll))+pace*(.016*cos(2*cycle)-.012)+.002*breath,-.445*sin(lean))
 r.body.rotation.set(lean,0,roll,'ZXY')
 r.head.rotation.set(-.02+.025*breath+bow*.47+.032*wave,look+.067*sin(1.14*t),.033*cos(1.61*t)-.09*wave)
 r.scarf.rotation.set(-.09-.1*pace-.045*sin(5.3*t),.04*sin(3.7*t),.052*sin(4.1*t))
 const stride=smoothstep(pace,0,.83)*2*PI/radiansPerMetre
 const blink=Math.max(.07,Math.min(1,abs((t+1.3)%3.9-1.95)*10))
 for(let i=0;i<2;i++){
  const side=1-2*i,hand=i?wave:0
  r.eyes[i].scale.y=blink
  // The planted part travels backwards exactly one metre per metre walked.
  // During recovery, ease the boot back over the toe before the next strike.
  const phase=(cycle/(2*PI)+.68+.5*i)%1
  const recover=smoothstep(phase,.36,1),arc=sin(PI*clamp((phase-.36)/.64,0,1))
  const z=(.18+recover-phase)*stride
  const pitch=pace*(.39*exp(-((phase-.4)**2)/.024)-.19*cos(PI*phase)**12)
  const sn=sin(pitch),cs=cos(pitch),lift=.084*arc**4*pace
  // Pivot about the actual heel or toe edge of the bevelled rubber outsole.
  const sole=Math.max(.143*sn,-.069*sn,.166*sn-.004*cs,-.092*sn-.004*cs,.17*sn-.005*cs,-.096*sn-.005*cs)
  const boot=r.boots[i],leg=r.legs[i]
  boot.quaternion.copy(r.body.quaternion).invert()
  boot.position.set(side*.101,sole+lift,z-.044*sn).sub(r.body.position).applyQuaternion(boot.quaternion)
  boot.rotateX(pitch)
  shin.set(0,.174,0).applyQuaternion(boot.quaternion).add(boot.position).sub(leg.position)
  leg.scale.y=shin.length()/.271
  leg.quaternion.setFromUnitVectors(down,shin.normalize())
  r.arms[i].rotation.set((side*.82*swing-.035)*(1-hand)-.42*hand-bow*.28,.09*side,side*(.075+.022*breath+hand*(2.06+.36*sin(age*13))))
 }
}
const lanes=road.slice(1).map((p,i)=>[...road[i],...p])
function floor(x,z){
 if(x>104&&(piers.some(p=>distance(x,z,p)<1.98)||decks.some(([a,b,r])=>hypot(a-x,b-z)<r)))return .039
 for(const lane of lanes)if(distance(x,z,lane)<3.65)return .031
 return -.009
}
const flat=new T.PlaneGeometry(1,1).rotateX(-PI/2)
function falloff(){
 const pixels=new Uint8Array(64*64*4)
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){
  const d=hypot((x-31.5)/32,(y-31.5)/32)
  pixels.set([18,11,25,Math.round(205*(1-smoothstep(d,.16,.98))**1.4)],4*(64*y+x))
 }
 const map=new T.DataTexture(pixels,64,64);map.magFilter=T.LinearFilter;map.needsUpdate=true
 return map
}
const soft=falloff(),shade=new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),long=shade.clone()
// One draw for the diffuse pool and two denser moving sole contacts.
const stamp=shade.clone();stamp.vertexColors=true
function contact(){
 const g=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(36),3),colors=new T.BufferAttribute(new Float32Array(48).fill(1),4)
 g.setAttribute('position',positions.setUsage(T.DynamicDrawUsage))
 g.setAttribute('color',colors.setUsage(T.DynamicDrawUsage))
 g.setAttribute('uv',new T.Float32BufferAttribute([...flat.attributes.uv.array,...flat.attributes.uv.array,...flat.attributes.uv.array],2))
 g.setIndex([0,2,1,2,3,1,4,6,5,6,7,5,8,10,9,10,11,9]);g.boundingSphere=new T.Sphere(new T.Vector3(),.87)
 function oval(index,x,z,w,d,alpha){
  for(let i=0;i<4;i++){
   positions.setXYZ(index+i,x+(i%2-.5)*w,.012,z+(i<2?-.5:.5)*d)
   colors.setW(index+i,alpha)
  }
 }
 oval(0,0,0,1.04,.78,.58)
 const mesh=new T.Mesh(g,stamp),p=new T.Vector3()
 return {mesh,update(r){
  for(let i=0;i<2;i++){
   p.copy(r.boots[i].position).applyQuaternion(r.body.quaternion).add(r.body.position)
   const lift=smoothstep(p.y,.01,.122)
   oval(4+4*i,p.x,p.z+.037,.35+.08*lift,.47+.1*lift,.87-.72*lift)
  }
  positions.needsUpdate=colors.needsUpdate=true
 }}
}
export function actor(scene,style,tier){
 const root=new T.Group(),pool=contact(),patch=pool.mesh,shadow=new T.Mesh(flat,long),rig=model(style,tier)
 const distant=new T.Mesh(flat,shade);distant.scale.set(1.04,1,.78);distant.position.y=.026
 root.name='Winter walker'
 scene.add(root,shadow);root.add(tier?patch:distant,rig.body)
 let level=tier,cycle=0,pace=0,gesture=-1,when=0,pouch,removed=false
 function wear(id){
  if(removed||!wearId(id)||id===(pouch?.id??0))return
  if(!id){pouch.release();pouch=undefined;return}
  pouch??=wearable(scene,root,rig.waist,views.get(scene))
  pouch.set(id)
 }
 function detail(n){
  if(level===n)return
  // All cuts use identical bind positions and joint order. Reuse the live
  // pose (and its GPU texture) across transitions, including mid-gesture.
  rig.suit.geometry=pattern(style,n).getObjectByName('winter suit').geometry
  if(level===0||n===0){root.remove(level?patch:distant);root.add(n?patch:distant)}
  level=n
 }
 return {root,style,detail,wear,get worn(){return pouch?.id??0},
  say(action,at){gesture=action;when=at},get action(){return gesture},get level(){return level},
  hide(){root.visible=shadow.visible=false},
  remove(){
   if(removed)return
   wear(0);removed=true
   if(views.get(scene)?.root===root)views.delete(scene)
   scene.remove(root,shadow);patch.geometry.dispose();rig.suit.skeleton.dispose()
  },
  draw(x,z,yaw,dt,t,dist,sun,offset=0,look=0){
   const speed=dt>0&&dist<1?dist/dt:0
   pace+=(Math.min(1,speed*.29)-pace)*(1-exp(-dt*14));cycle+=Math.min(.85,dist)*radiansPerMetre
   if(t-when>2.02)gesture=-1
   root.visible=true;root.position.set(x,floor(x,z),z);root.rotation.y=PI/2-yaw
   animate(rig,t+offset,cycle,pace,gesture,t-when,look)
   pouch?.update(level,cycle,pace,dist,dt,t)
   if(level>0)pool.update(rig)
   shadow.visible=sun.y>.003
   if(shadow.visible){
    const k=1.15/Math.max(.25,sun.y),dx=-sun.x*k,dz=-sun.z*k
    shadow.rotation.y=Math.atan2(dx,dz);shadow.position.set(x+dx*.5,root.position.y+.023,z+dz*.5)
    shadow.scale.set(.96,1,hypot(dx,dz)*1.52+.6);long.opacity=.61*smoothstep(sun.y,.003,.19)
   }
  }
 }
}

// Project the two models onto the pavement in the actual sea view. Their
// clickable areas track the projection in landscape and portrait, no PNGs.
export function fitting(scene,walker,entry){
 const choices=Array.from(document.querySelectorAll('[data-style]'))
 const pair=choices.map((button,i)=>{
  const a=actor(scene,i,2)
  button.onpointerenter=button.onfocus=()=>{a.focus=true}
  button.onpointerleave=button.onblur=()=>{a.focus=false}
  a.turn=0;return a
 })
 const p=walker.p
 let home,heading=p.yaw,third=true,reach=0,footX=p.x,footZ=p.z,snap=true
 const toggle=document.querySelector('#view')
 function setView(value){
  third=value;snap=true
  if(!third){reach=0;home?.hide()}
  toggle.querySelector('span').textContent=third?'풍경':'3인칭'
  toggle.setAttribute('aria-label',third?'풍경 보기':'3인칭으로 돌아가기')
 }
 toggle.onclick=()=>{if(home)setView(!third)}
 function restore({heading:direction,third:behind}){
  // The walker has already resolved the saved spot against today's map.
  // A correction, even a small one, must not look like a new stride.
  footX=p.x;footZ=p.z
  heading=angle(Number.isFinite(direction)?direction:p.yaw)
  setView(behind!==false)
 }
 function enter(i){
  if(home)return
  // The selected rig is already on the GPU. Keep its bone texture and
  // contact buffers live across the camera cut instead of re-uploading both.
  home=pair[i];pair[1-i].remove();pair.length=0
  views.set(scene,{root:home.root,nav:walker.nav})
  for(const button of choices)button.onpointerenter=button.onfocus=button.onpointerleave=button.onblur=null
  walker.enable();document.body.classList.add('inside')
  document.querySelector('#pick').hidden=true
 }
 function dress(camera,sun,dt,t){
  const ratio=camera.aspect,portrait=smoothstep(1.2-ratio,0,.73),k=2*tan(camera.fov*PI/360)
  const d=3.82+portrait*1.32,feet=.773-portrait*.065,y=1.85,off=Math.min(.155,ratio*.222)
  const pitch=atan((feet-.5)*k)-atan(y/d),side=off*k*(d*cos(pitch)-y*sin(pitch))
  const yaw=entry.yaw,c=cos(yaw),s=sin(yaw),x=77.82,z=entry.z
  camera.position.set(x-d*c,y,z-d*s);camera.rotation.set(pitch,-PI/2-yaw,0,'YXZ')
  for(let i=0;i<2;i++){
   const a=pair[i],sign=2*i-1
   a.turn+=(+!!a.focus-a.turn)*(1-exp(-12*dt))
   a.draw(x-sign*side*s,z+sign*side*c,yaw+PI+sign*(.17+.06*cos(t*1.8+i)+a.turn*.2),dt,t,0,sun,1.3*i,sign*.06)
   choices[i].style.left=`${50+sign*off/ratio*100}%`
   choices[i].style.top=`${100*feet}%`
  }
 }
 function follow(camera,sun,dt,t){
  if(!home){dress(camera,sun,dt,t);return}
  const dx=p.x-footX,dz=p.z-footZ,dist=hypot(dx,dz)
  footX=p.x;footZ=p.z
  if(dist>.0006&&dist<.85)heading+=angle(Math.atan2(dz,dx)-heading)*(1-exp(-dt*16))
  const tilt=clamp(p.pitch-.185,-1.05,.23),c=cos(p.yaw),s=sin(p.yaw)
  // Keep the next walker and their raised mitten in narrow portrait frames.
  const halfWidth=camera.aspect*tan(camera.fov*PI/360)
  const target=clamp(1.55/halfWidth,4.43,6.3)*walker.zoom,h=cos(tilt)*target
  const clear=third?target*walker.nav.sight(p.x,p.z,-h*c,-h*s):0
  reach=snap?clear:Math.min(clear,reach+(clear-reach)*(1-exp(-dt*12)));snap=false
  const near=smoothstep(reach,1.08,2.68),arm=reach*near
  // Retract before a wall, extending only on the clear side of it.
  const pitch=third?tilt*near+p.pitch*(1-near):p.pitch
  const pivot=1.62+near*(clamp(.345*arm,.91,1.59)-1.62)
  camera.position.set(p.x-arm*c*cos(pitch),Math.max(.39,pivot-arm*sin(pitch)),p.z-arm*s*cos(pitch))
  camera.rotation.set(pitch,-PI/2-p.yaw,0,'YXZ')
  if(arm>1.42)home.draw(p.x,p.z,heading,dt,t,dist,sun,0,clamp(angle(heading-p.yaw),-.47,.47)*.72)
  else home.hide()
 }
 return {enter,follow,toggle,restore,get home(){return home},get heading(){return angle(heading)},get third(){return third},get reach(){return reach},get active(){return !!home}}
}
