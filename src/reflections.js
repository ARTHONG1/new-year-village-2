import * as T from 'three'

// A projective mirror of the actual 3D shore, not a fixed picture of the hand.
// Depth from the mirrored camera places each stone on the correct side of the
// waterline. Fixed geometry lets us reuse the pass while only the waves move.
export function mirrorPass(renderer,scene,camera,water,low){
 const mirror=new T.PerspectiveCamera(),world=new T.Scene(),plane=-2.7
 const target=new T.WebGLRenderTarget(low?384:832,low?288:624,{minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true})
 const shade=new T.ShaderMaterial({vertexShader:`varying float height;
 void main(){vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 p=modelMatrix*p;height=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying float height;void main(){if(height < -2.74)discard;gl_FragColor=vec4(0.,0.,0.,smoothstep(-2.74,-2.63,height));}`})
 scene.traverse(o=>{if(o.isMesh&&(o.userData.reef||o.name.includes('Sea right hand'))){
  const c=o.isInstancedMesh?new T.InstancedMesh(o.geometry,shade,o.count):new T.Mesh(o.geometry,shade)
  if(o.isInstancedMesh)c.instanceMatrix=o.instanceMatrix
  o.updateWorldMatrix(true,false);c.matrix.copy(o.matrixWorld);c.matrixAutoUpdate=false;world.add(c)
 }})
 const mat=water.material.uniforms
 mat.reflection.value=target.texture
 const position=new T.Vector3(),look=new T.Vector3(),last=new T.Matrix4(),old=new T.Color()
 let dirty=true,stamp=-Infinity
 const draw=(now,quality)=>{
  camera.updateMatrixWorld()
  if(!dirty&&last.equals(camera.matrixWorld)&&mirror.fov===camera.fov&&mirror.aspect===camera.aspect)return
  // Reprojection uses the saved matrix as well as the old texture. Expand
  // the capture so waves near the screen edge can sample off-screen rock.
  const interval=quality<.72?82:quality<.89?48:low?30:0
  if(!dirty&&now-stamp<interval&&camera.aspect===mirror.aspect&&Math.abs(mirror.fov-camera.fov)<1)return
  dirty=false;stamp=now;last.copy(camera.matrixWorld)
  mirror.zoom=.83
  mirror.fov=camera.fov;mirror.aspect=camera.aspect;mirror.near=.08;mirror.far=550;mirror.updateProjectionMatrix()
  position.copy(camera.position);position.y=2*plane-position.y;mirror.position.copy(position)
  camera.getWorldDirection(look);look.y*=-1;mirror.lookAt(look.add(position));mirror.updateMatrixWorld()
  mat.mirrorVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  renderer.getClearColor(old);const alpha=renderer.getClearAlpha(),previous=renderer.getRenderTarget()
  const update=renderer.shadowMap.needsUpdate;renderer.shadowMap.needsUpdate=false
  renderer.setRenderTarget(target);renderer.setClearColor(0,0);renderer.render(world,mirror)
  renderer.setRenderTarget(previous);renderer.setClearColor(old,alpha);renderer.shadowMap.needsUpdate=update
 }
 draw.reset=()=>{dirty=true};return draw
}
