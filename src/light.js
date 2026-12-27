import * as T from 'three'
import {DAY,RADIUS,sunAt} from './solar.js'
const {smoothstep}=T.MathUtils
export function lighting(renderer,scene,low){
 const sun=new T.Vector3(),clock=new T.Uniform(0),skyCycle=new T.Uniform(new T.Vector3()),state={}
 const solarRGB=new T.Uniform(new T.Color())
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
  // Relative air mass with a finite grazing path. Extinction in G/B is
  // relative to red: keep chromaticity separate from illuminance, and share
  // it with the sky, crest glints, cloud rims and all direct PBR lighting.
  const altitude=Math.max(0,state.apparent)*180/Math.PI
  const path=1/(Math.max(0,h)+.50572*(6.07995+altitude)**-1.6364)
  const trans=Math.exp(-.064*path),blueHour=twilight*(1-warm)
  solarRGB.value.setRGB(1,.966*Math.exp(-.037*path),.949*Math.exp(-.101*path))
  key.color.copy(solarRGB.value)
  key.intensity=visible*(.34+7.85*trans)
  renderer.toneMappingExposure=1.19-.18*twilight-.29*day+.16*dark-.046*visible
  skyFill.color.setRGB(.31+.251*twilight-.045*blueHour,.49+.195*twilight,.947+.045*blueHour)
  skyFill.groundColor.setRGB(.119+.145*twilight,.145+.052*twilight,.25-.077*twilight)
  skyFill.intensity=.142+1.05*twilight+.48*day+.128*dark
  scene.environmentIntensity=.42+.184*twilight+.097*day
  scene.fog.color.setRGB(.011+.358*twilight+.107*day,.022+.278*twilight+.314*day,.047+.276*twilight+.469*day)
  scene.fog.density=.00432-.00089*twilight-.00104*day+.00037*blueHour
  key.position.copy(key.target.position).addScaledVector(sun,460)
  // At noon a shallow dawn frustum would cut across the square. Fit its
  // vertical span to the inclination on the same cadence as the depth map.
  const cadence=(low?1470:640)*(quality<.72?3:quality<.9?1.6:1)
  if(force||visible>0&&Math.abs(ms-last)>cadence){
   const extent=Math.max(0,h)*185
   shadow.camera.top=49+extent;shadow.camera.bottom=-29-extent
   shadow.camera.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true;last=ms
  }
 }
 return {sun,clock,skyCycle,solarRGB,update,state}
}

// A low-resolution copy of the actual sky shader lights all PBR surfaces.
// Only the changing directional radiance needs full frame-rate updates.
export function skyProbe(renderer,scene,sky,low,sea){
 const target=new T.WebGLCubeRenderTarget(low?64:128,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const probe=new T.CubeCamera(.1,10,target),world=new T.Scene(),copy=sky.clone()
 copy.material=sky.material.clone();copy.material.uniforms=sky.material.uniforms
 copy.material.defines={...sky.material.defines,PROBE:1};copy.material.toneMapped=false
 world.add(copy)
 // Water reads this low-pass radiance directly, not a photographed HDRI.
 sea.material.uniforms.horizon.value=target.texture
 let last=-Infinity
 return function refresh(ms,force=false,quality=1){
  const nearHorizon=Math.abs(sky.material.uniforms.sunlight.value.y)<.12
  if(!force&&Math.abs(ms-last)<(nearHorizon?7500:26000)*(low?1.8:1)/quality)return
  last=ms;probe.update(renderer,world);scene.environment=target.texture;renderer.shadowMap.needsUpdate=true
 }
}
