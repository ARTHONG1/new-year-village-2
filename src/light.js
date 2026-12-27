import * as T from 'three'
import {DAY,RADIUS,sunAt} from './solar.js'
const {smoothstep}=T.MathUtils
export function lighting(renderer,scene,low){
 const sun=new T.Vector3(),clock=new T.Uniform(0),skyCycle=new T.Uniform(new T.Vector3()),state={}
 const skyFill=new T.HemisphereLight(0xc0d4f6,0x87736c,.71)
 const key=new T.DirectionalLight(0xffba6c,3.15)
 key.target.position.set(18,0,-12);key.castShadow=true;scene.add(key,key.target,skyFill)
 const map=renderer.shadowMap;map.enabled=true;map.type=T.PCFShadowMap;map.autoUpdate=false
 const shadow=key.shadow;shadow.mapSize.set(low?1536:3072,low?768:1536);shadow.bias=-.000057;shadow.normalBias=.031;shadow.radius=1.25
 Object.assign(shadow.camera,{left:-192,right:192,top:49,bottom:-29,near:15,far:850});shadow.camera.updateProjectionMatrix()
 scene.fog=new T.FogExp2(0xa79391,.00335)
 let last=-Infinity
 function update(ms,t,quality,force){
  sun.copy(sunAt(ms,state));clock.value=t
  skyCycle.value.set(ms%DAY/DAY,Math.cos(state.sidereal),Math.sin(state.sidereal))
  const h=sun.y,twilight=smoothstep(h,-.18,.048),day=smoothstep(h,.05,.315)
  const visible=smoothstep(state.apparent,-RADIUS,RADIUS),warm=smoothstep(h,-.005,.068)
  // Adapt to darkness without lifting daylight or putting direct solar
  // illumination on the ground when the disc is below the horizon.
  const dark=1-smoothstep(h,-.195,-.063)
  renderer.toneMappingExposure=1.16-.215*twilight-.21*day+.21*dark
  key.color.setRGB(1,.214+.251*warm+.46*day,.043+.117*warm+.65*day)
  key.intensity=visible*(.78+3.85*warm+2.55*day)
  skyFill.color.setRGB(.29+.24*twilight,.48+.18*twilight,.96)
  skyFill.groundColor.setRGB(.12+.122*twilight,.145+.027*twilight,.25-.1*twilight)
  skyFill.intensity=.145+.945*twilight+.57*day+.125*dark
  scene.environmentIntensity=.39+.14*twilight+.14*day
  scene.fog.color.setRGB(.009+.363*twilight+.135*day,.019+.287*twilight+.328*day,.048+.272*twilight+.466*day)
  scene.fog.density=.00405-.0007*twilight-.00084*day
  key.position.copy(key.target.position).addScaledVector(sun,460)
  // At noon a shallow dawn frustum would cut across the square. Fit its
  // vertical span to the inclination on the same cadence as the depth map.
  if(force||Math.abs(ms-last)>(low||quality<.84?2200:850)){
   const extent=Math.max(0,h)*185
   shadow.camera.top=49+extent;shadow.camera.bottom=-29-extent
   shadow.camera.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true;last=ms
  }
 }
 return {sun,clock,skyCycle,update,state}
}

// A low-resolution copy of the actual sky shader lights all PBR surfaces.
// Only the changing directional radiance needs full frame-rate updates.
export function skyProbe(renderer,scene,sky,low){
 const target=new T.WebGLCubeRenderTarget(low?64:128,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const probe=new T.CubeCamera(.1,10,target),world=new T.Scene(),copy=sky.clone()
 copy.material=sky.material.clone();copy.material.uniforms=sky.material.uniforms
 copy.material.defines={...sky.material.defines,PROBE:1};copy.material.toneMapped=false
 world.add(copy)
 let last=-Infinity
 return function refresh(ms,force=false){
  const nearHorizon=Math.abs(sky.material.uniforms.sunlight.value.y)<.12
  if(!force&&Math.abs(ms-last)<(nearHorizon?12000:28000)*(low?1.8:1))return
  last=ms;probe.update(renderer,world);scene.environment=target.texture;renderer.shadowMap.needsUpdate=true
 }
}
