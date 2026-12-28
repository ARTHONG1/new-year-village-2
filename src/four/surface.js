import * as T from 'three'
import {relief,spindle} from './fired.js'
// Baked image sources are CPU-shared after first entry. Only distinct
// surface/repeat pairs used by the *current* room create GPU textures.
let decoded
export async function prepare(){
 decoded??=Promise.all(Object.values(relief).flatMap(pair=>Object.values(pair)).map(async uri=>{
  const image=new Image();image.src=uri;await image.decode();return [uri,image]
 })).then(list=>new Map(list)).catch(e=>{decoded=null;throw e})
 const lookup=await decoded
 return (scene,id,low)=>kit(scene,id,low,lookup)
}
// Studio reflections: analytical luminance on a sphere, two subdivided
// rectangular windows, a long ceiling strip and a warm grazing side wall.
// Neither this probe nor a backdrop is ever drawn as room geometry.
function highlights(id){
 const w=256,h=128,data=new Uint16Array(w*h*4),warm=id==='tarot'||id==='saju'
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++){
  const v=Math.sin(Math.PI*((y+.5)/h-.5)),a=2*Math.PI*((x+.5)/w-.5),b=Math.abs(a-1.93),s=Math.abs(a+1.38)
  const sky=(warm?.09:.18)*(1+v)*.77+.028,screen=s<.64&&v>-.05&&v<.76&&Math.abs((s*5)%1-.5)>.036&&Math.abs(v-.33)>.026?2.8:0
  const glow=.36*Math.exp(-8*((a-2)**2+(v-.2)**2))+(b<.13&&v>-.42&&v<.53?5:0)+(v>.87&&Math.abs(a)<1.5?1.1:0)
  const rgb=[sky*.83+screen*(warm?1:.76)+glow,sky+screen*.87+glow*.61,sky*1.12+screen*(warm?.64:1)+glow*.28,1]
  for(const n of rgb)data[i++]=T.DataUtils.toHalfFloat(n)
 }
 const tex=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType)
 tex.mapping=T.EquirectangularReflectionMapping;tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
}
function kit(scene,id,low,lookup){
 const env=highlights(id),textures=new Map(),resources=new Set([env]);let spindleGeo
 scene.environment=env;scene.environmentIntensity=id==='astro'?.42:id==='yi'?.65:.52
 function texture(uri,u,v){
  if(!textures.has(uri))textures.set(uri,new Map())
  const scales=textures.get(uri),key=u+':'+v
  if(scales.has(key))return scales.get(key)
  const tex=new T.Texture(lookup.get(uri));tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(u,v);tex.anisotropy=low?2:4;tex.needsUpdate=true
  scales.set(key,tex);resources.add(tex);return tex
 }
 function material(kind,color,u=1,v=1){
  const maps=relief[kind],metal=kind==='brass',strength=({wood:.74,end:.84,brass:.65,stone:.87,paper:.58,cloth:.88})[kind]||1
  const orm=texture(maps.orm,u,v),m=new T.MeshStandardMaterial({color,metalness:metal?.85:0,roughness:1,
   normalMap:texture(maps.normal,u,v),normalScale:new T.Vector2(strength,strength),roughnessMap:orm,aoMap:orm,aoMapIntensity:.86})
  resources.add(m);return m
 }
 function ornament(mat){
  if(!spindleGeo){
   spindleGeo=new T.BufferGeometry()
   for(const key of ['position','uv','normal'])spindleGeo.setAttribute(key,new T.Float32BufferAttribute(spindle[key],key==='uv'?2:3))
   spindleGeo.setIndex(spindle.index);resources.add(spindleGeo)
  }
  const mesh=new T.Mesh(spindleGeo,mat);mesh.castShadow=mesh.receiveShadow=true;return mesh
 }
 function dispose(){
  scene.traverse(object=>{
   if(object.isInstancedMesh||object.isLight)resources.add(object)
   if(object.geometry)resources.add(object.geometry)
   if(object.skeleton)resources.add(object.skeleton)
   for(const mat of [].concat(object.material||[])){
    resources.add(mat)
    for(const v of Object.values(mat))if(v?.isTexture)resources.add(v)
    for(const u of Object.values(mat.uniforms||{}))if(u.value?.isTexture)resources.add(u.value)
   }
  })
  if(scene.background?.isTexture)resources.add(scene.background)
  if(scene.environment?.isTexture)resources.add(scene.environment)
  for(const o of resources)o.dispose?.()
  resources.clear();textures.clear();scene.clear();scene.environment=null
 }
 return {material,ornament,dispose}
}
