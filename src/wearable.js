import * as T from 'three'
import {capacity} from './together.js'
import {silk,thread,patterns,stitch} from './emblem.js'

// h1 / palette 1. Recreated on first wear; node --test tools/wearable.test.mjs
const {sin,cos,PI,floor}=Math,tau=2*PI
const dyes=silk.map(c=>new T.Color(c)),yarns=thread.map(c=>new T.Color(c))
const gold=new T.Color(0xffc24e),jade=new T.Color(0x2fbfac),red=new T.Color(0xdd243b),white=new T.Color()
const racks=new WeakMap()

// One sheet of white stitches on transparent ground. The cell gutters keep
// the downsampled strokes apart. Canvas +Y points down, as it does in P.
function atlas(){
 if(typeof document==='undefined'||typeof Path2D==='undefined')return null
 const sheet=document.createElement('canvas'),cell=128
 sheet.width=7*cell;sheet.height=3*cell
 const g=sheet.getContext('2d');if(!g)return null
 for(let k=0;k<patterns.length;k++){
  const scale=cell/(k===0?164:k===20?144:116)
  g.setTransform(scale,0,0,scale,(k%7+.5)*cell,(floor(k/7)+.5)*cell)
  stitch(g,k,'#fff')
 }
 const map=new T.CanvasTexture(sheet);map.flipY=false
 return map
}

// Keep the village sun, sky, shadows and fog. Vertex alpha identifies the
// printed face (0), reverse (-1), or the metal content of fixed-colour trim.
function satin(){
 const m=new T.MeshStandardMaterial({vertexColors:true})
 m.name='PouchSatin' // Three inserts the material name into a GLSL define.
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute vec4 floss; flat varying vec4 embroidery;\n'+s.vertexShader
   .replace('#include <color_vertex>',`
    vColor=vec4(color.rgb*(color.a<=0.?instanceColor:vec3(1.)),color.a);
    embroidery=floss;`)
  s.fragmentShader='flat varying vec4 embroidery;\n'+s.fragmentShader
   .replace('#include <map_fragment>',`
    diffuseColor.rgb=vColor.rgb;
    float raised=0.;
    #ifdef USE_MAP
      vec2 grid=vec2(7.,3.),p=vMapUv;
      vec2 dx=clamp(dFdx(p),-.10,.10)/grid,dy=clamp(dFdy(p),-.10,.10)/grid;
      if(embroidery.w<21. && abs(vColor.a)<.001 && max(abs(p.x),abs(p.y))<.46){
        vec2 cell=vec2(mod(embroidery.w,7.),floor(embroidery.w/7.));
        vec2 st=(cell+.5+p)/grid,d=vec2(.014,.022)/grid;
        float a=textureGrad(map,st,dx,dy).a;
        float under=textureGrad(map,st-d,dx,dy).a;
        float edge=textureGrad(map,st+d,dx,dy).a;
        // Broad satin stitches keep their weight down to the middle cut.
        raised=smoothstep(.018,.56,a);
        vec3 yarn=embroidery.rgb*(1.12+.19*(edge-under))+.048*max(0.,edge-under);
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.58*under),yarn,raised);
      }
    #endif`)
   .replace('#include <color_fragment>','')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(vColor.a>0. ? .345 : .49,.32,raised);')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=max(0.,vColor.a)+.18*raised;')
   .replace('#include <opaque_fragment>',`
    float rim=1.-saturate(dot(normal,geometryViewDir));
    outgoingLight+=diffuseColor.rgb*(.08+.12*raised+.16*rim*rim);
    #include <opaque_fragment>`)
 }
 return m
}

// Pattern coordinates in mm, measured from the loaded bottom. +X is right
// when looking at the walker's BACK. Turn the whole cut, not the artwork.
function cut(level){
 const pos=[],rgb=[],uv=[],indices=[],fine=level===2
 function vertex(x,y,z,dye,ao,k){
  pos.push((22-x)*.001,(y-178)*.001,(-46-z)*.001)
  rgb.push(dye.r*ao,dye.g*ao,dye.b*ao,k)
  uv.push(x/92,(45-y)/92)
 }
 function rings(rows,n,point){
  for(let i=0;i<rows;i++){
   const start=pos.length/3
   for(let j=0;j<n;j++){
    point(i,tau*j/n)
    if(i){const a=start+j,b=start+(j+1)%n;indices.push(a-n,b-n,a,a,b-n,b)}
   }
  }
 }
 // Height, width/depth radii, occlusion, pleat depth, optional gilt binding.
 // Narrow folds fade on the belly, then open again above the drawstring.
 const profile=[
  [0,.1,.1,.47,0],[1,25,13,.65,1],[5,39,20,.85,1.2],[10,47,24,.95,1],
  [12,49,25,1,.9,gold],[14,50,25,1,.8],[24,55,29,1,.45],[39,56,30,1,.25],
  [55,54,29,1,.55],[68,49,27,1,1.3],[78,42,24,.97,2.4],[87,32,19,.88,3.1],
  [93,24,14,.59,1],[94,26,17,.89,0,gold],[98,26,17,1,0,gold],[100,24,14,.6,1],
  [110,30,18,.91,3],[120,36,21,1,4.1],[124,38,22,1,4.5,gold],[125,35,19,.9,4.4,gold],
  [118,31,16,.47,3],[101,18,9,.2,1],[99,.1,.1,.16,0]
 ]
 const rows=fine?profile:(level?[0,2,6,8,10,12,13,14,15,18,22]:[0,2,7,10,13,18,22]).map(i=>profile[i])
 rings(rows.length,fine?56:level?12:8,(i,a)=>{
  const [h,w,d,shade,fold,binding]=rows[i],front=cos(a)
  const phase=14*a+.83*sin(4*a+.55)+.55*sin(7*a+h*.024)+.018*(h-92)*sin(5*a)
  const ridge=fine?cos(phase)-.25*cos(2*phase):0,r=fold*ridge
  const wave=fine?Math.max(0,(h-100)/25)*(3.7*sin(5*a+.4)+1.6*cos(3*a)+ridge):0
  vertex((w+r)*sin(a),h+wave,(d+r)*front,binding||white,shade*(1+.067*r),binding ? .48 : front>0?0:-1)
 })
 // A tube follows the cord tangent without flipping at a vertical knot.
 function cord(path,dye=gold,metal=.44,n=5){
  const points=path.map(([x,y,z])=>new T.Vector3(x,y,z))
  const u=new T.Vector3(1,0,0),v=new T.Vector3(),t=new T.Vector3()
  rings(path.length,n,(i,a)=>{
   if(!a){
    t.subVectors(points[Math.min(i+1,path.length-1)],points[Math.max(0,i-1)]).normalize()
    u.addScaledVector(t,-u.dot(t))
    if(u.lengthSq()<.001)u.set(0,1,0).addScaledVector(t,-t.y)
    u.normalize();v.crossVectors(u,t)
   }
   const p=points[i],r=path[i][3],x=r*sin(a),y=r*cos(a)
   vertex(p.x+x*u.x+y*v.x,p.y+x*u.y+y*v.y,p.z+x*u.z+y*v.z,dye,.92+.08*cos(2*a),metal)
  })
 }
 // Clip at the brass buckle, splayed suspension cords behind the ruffled lip.
 for(const s of [-1,1])cord([[28,178,-56,3],[22,170,-42,3],[10+s*15,143,-26,2.3],[s*24,97,0,2.7]],gold,.4,fine?5:3)
 if(fine){
  for(const s of [-1,1]){
   cord([[0,95,18,3],[s*23,97,16,2.5],[s*42,106,11,2.7],[s*52,105,10,2.6],
    [s*56,98,11,2.5],[s*51,92,13,2.6],[s*43,92,14,2.5],[s*25,99,16,2.4],[0,96,20,3]])
  }
  // Jade cabochon in a gold setting; one offset brush of coral and gold silk.
  cord([[0,87,20,1],[0,90,20,7],[0,96,20,9],[0,102,20,7],[0,105,20,1]],gold,.55,10)
  cord([[0,89,24,1],[0,92,24,5],[0,96,24,6.7],[0,100,24,5],[0,103,24,1]],jade,.09,10)
  cord([[-43,94,13,2.5],[-53,87,12,2.1],[-60,69,10,2],[-62,54,9,2.3]])
  cord([[-62,43,9,2],[-62,50,9,6],[-62,57,9,1]],jade,.1,8)
  cord([[-62,38,9,5],[-62,43,9,5.7],[-62,46,9,3]],gold,.48,8)
  let seed=20270101
  const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
  for(let j=0;j<14;j++){
   const a=tau*j/14,x=cos(a),z=sin(a)
   cord([[-62+3*x,39,9+3*z,1.7],[-62+5*x,25,9+5*z,1.95],[-65+8*x,1+6*rand(),11+6*z,1.2]],j%4?red:gold,.09,3)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,4))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('floss',new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage))
 g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere()
 return g
}

// Pack only visible slots, after Three has evaluated every torso matrix but
// before it collects draw calls. No extra render loop, per-player canvas or
// persistent slot for a departed player. One material and at most three draws.
function rack(scene){
 const items=new Set(),batches=[],material=satin(),before=scene.onBeforeRender
 const motion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
 const clip=new T.Matrix4(),frustum=new T.Frustum(),bounds=new T.Sphere(new T.Vector3(),.114)
 let printed=0
 function batch(level){
  const mesh=new T.InstancedMesh(cut(level),material,capacity)
  mesh.name='복주머니 · '+level;mesh.receiveShadow=true;mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3).setUsage(T.DynamicDrawUsage)
  mesh.count=0;scene.add(mesh)
  return mesh
 }
 function prepare(renderer,world,camera,target){
  before.call(this,renderer,world,camera,target)
  const height=renderer.domElement.height,scale=.065*height*camera.projectionMatrix.elements[5]
  const eye=camera.position
  frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(const mesh of batches)if(mesh)mesh.count=0
  for(const p of items){
   const {root,waist,own,nav}=p
   if(!root.visible||!root.layers.test(camera.layers)){p.lod=-1;continue}
   bounds.center.set(.030,-.088,-.033).applyMatrix4(waist.matrixWorld)
   if(!frustum.intersectsSphere(bounds)){p.lod=-1;continue}
   const depth=-bounds.center.applyMatrix4(camera.matrixWorldInverse).z
   if(depth<.5){p.lod=-1;continue}
   const px=scale/depth,above=(size,n)=>px>=size*(p.lod>=n ? .85 : 1)
   p.lod=own||p.level===2&&above(32,2)?2:above(10,1)?1:above(4,0)?0:-1
   if(p.lod<0)continue
   // Depth testing handles distant geometry. For nearby walkers also obey
   // the collision map before a district's walls have finished streaming.
   if(!own&&nav&&p.level){
    if(p.time>=p.check){
     p.clear=nav.sight(eye.x,eye.z,root.position.x-eye.x,root.position.z-eye.z)===1
     p.check=p.time+.22
    }
    if(!p.clear)continue
   }
   const mesh=batches[p.lod]??=batch(p.lod)
   if(mesh.count>=capacity)continue
   const i=mesh.count++,c=p.thread
   mesh.setMatrixAt(i,waist.matrixWorld);mesh.setColorAt(i,p.silk)
   mesh.geometry.attributes.floss.setXYZW(i,c.r,c.g,c.b,p.lod?p.mark:21)
  }
  for(const mesh of batches)if(mesh){
   mesh.visible=mesh.count>0
   if(mesh.visible)mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=mesh.geometry.attributes.floss.needsUpdate=true
  }
 }
 scene.onBeforeRender=prepare
 return {items,motion,stamp(delta){
  printed+=delta
  if(delta>0&&printed===1){material.map=atlas();material.needsUpdate=true}
  if(!printed){material.map?.dispose();material.map=null;material.needsUpdate=true}
 },release(p){
  if(!items.delete(p))return
  if(p.mark!==21)this.stamp(-1)
  if(items.size)return
  if(scene.onBeforeRender===prepare)scene.onBeforeRender=before
  for(const mesh of batches)if(mesh){scene.remove(mesh);mesh.dispose();mesh.geometry.dispose()}
  material.dispose();racks.delete(scene)
 }}
}

export function wearable(scene,root,waist,view){
 if(!racks.has(scene))racks.set(scene,rack(scene))
 const shared=racks.get(scene),rotation=waist.rotation
 let vx=0,vz=0
 const p={root,waist,own:root===view?.root,nav:view?.nav,mark:21,level:0,lod:0,time:0,check:0,
  set(id){
   // 1..1344 are dense. Plain silk has no thread choices: 1345 + silk.
   const a=id-1,plain=id>=1345,mark=plain?21:floor(a/8)%21
   if((mark===21)!==(p.mark===21))shared.stamp(plain?-1:1)
   p.id=id;p.silk=dyes[plain?id-1345:floor(a/168)];p.thread=yarns[plain?0:a%8];p.mark=mark
  },
  update(level,cycle,pace,dist,dt,t){
   const reset=dt<=0||dt>.15||t-p.time>.25||dist>=.85
   p.time=t;p.level=level
   if(reset)p.check=0
   if(reset||!level||(!p.own&&p.lod<1)||shared.motion?.matches){
    vx=vz=0;rotation.set(0,0,0);return
   }
   // Damped pendulum, ω=15/s, ζ=.85. The same travelled distance drives
   // the feet and the knot. The torso itself carries the lean of a bow.
   const tilt=.087*pace*cos(cycle-.6),roll=.14*pace*sin(cycle-.32)
   const steps=Math.ceil(dt*60),h=dt/steps
   let x=rotation.x,z=rotation.z
   for(let i=0;i<steps;i++){
    vx+=(225*(tilt-x)-25.5*vx)*h;vz+=(225*(roll-z)-25.5*vz)*h
    x+=vx*h;z+=vz*h
   }
   rotation.set(x,0,z)
  },
  release(){rotation.set(0,0,0);shared.release(p)}
 }
 shared.items.add(p)
 return p
}
