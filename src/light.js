import * as T from 'three'

// Radians above the horizon and clockwise from the local east axis. The
// initial solar vector is measured through the real gap in the mesh, not
// projected in screen space. A single asymptotic morning, never a loop.
export function solar(time,out){
 const rise=-Math.expm1(-time/1320)
 const az=.491+.063*rise,alt=.062+.096*rise
 return out.set(Math.cos(az)*Math.cos(alt),Math.sin(alt),Math.sin(az)*Math.cos(alt))
}
export function lighting(renderer,scene,low){
 const sun=solar(0,new T.Vector3()),clock=new T.Uniform(0)
 const skyFill=new T.HemisphereLight(0xc0d4f6,0x87736c,.71)
 const key=new T.DirectionalLight(0xffba6c,3.15)
 key.target.position.set(18,0,-12);key.castShadow=true;scene.add(key,key.target,skyFill)
 const map=renderer.shadowMap;map.enabled=true;map.type=T.PCFShadowMap;map.autoUpdate=false
 const shadow=key.shadow;shadow.mapSize.set(low?1536:3072,low?768:1536);shadow.bias=-.000057;shadow.normalBias=.031;shadow.radius=1.25
 Object.assign(shadow.camera,{left:-192,right:192,top:49,bottom:-29,near:15,far:850});shadow.camera.updateProjectionMatrix()
 scene.fog=new T.FogExp2(0xa79391,.00335)
 let last=-100
 function update(t,quality){
  clock.value=t;solar(t,sun)
  const k=T.MathUtils.clamp((sun.y-.06)/.095,0,1)
  renderer.toneMappingExposure=.945-.125*k
  key.color.setRGB(1,.465+.24*k,.16+.26*k);key.intensity=4.63+2.2*k
  skyFill.intensity=1.09+.38*k;scene.environmentIntensity=.53+.09*k
  scene.fog.color.setRGB(.372+.08*k,.306+.124*k,.32+.16*k)
  key.position.copy(key.target.position).addScaledVector(sun,460)
  // Quantisation is below a shadow texel for nearby casters. Keep the light
  // continuous, caching only expensive depth passes, not the illumination.
  if(Math.abs(t-last)>(low||quality<.84?2.2:.85)){renderer.shadowMap.needsUpdate=true;last=t}
 }
 return {sun,clock,update}
}

// A low-resolution copy of the actual sky shader lights all PBR surfaces.
// Only the changing directional radiance needs full frame-rate updates.
export function skyProbe(renderer,scene,sky,low){
 const target=new T.WebGLCubeRenderTarget(low?64:128,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const probe=new T.CubeCamera(.1,10,target),world=new T.Scene(),copy=sky.clone()
 copy.material=sky.material.clone();copy.material.uniforms=sky.material.uniforms
 copy.material.defines={...sky.material.defines,PROBE:1};copy.material.toneMapped=false
 world.add(copy)
 let last=0
 function refresh(t,force=false){
  if(!force&&Math.abs(t-last)<(low?51:28))return
  last=t;probe.update(renderer,world);scene.environment=target.texture;renderer.shadowMap.needsUpdate=true
 }
 refresh(0,true);return refresh
}
