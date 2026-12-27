import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {coast,piers,decks,road} from './plan.js'
import {reefs} from './reef.js'
import {finish} from './finishes.js'
const pi=Math.PI,tau=2*pi
const v=(x,y,z)=>new T.Vector3(x,y,z)
const up=v(0,1,0)
const stream=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)

// A small tile carries the base colours. Keep the 10×16 bond and 32 boards
// aligned to texels; joint, fibre and mineral detail still come from finish().
function surface(kind,rand,low){
 const stone=kind==='stone',wood=kind==='wood',grass=kind==='grass',tar=kind==='tar'
 const w=stone?320:256,h=256,pixels=new Uint8ClampedArray(w*h*4)
 const base=stone?[177,171,164]:wood?[148,112,88]:grass?[141,125,78]:[85,85,90]
 const shades=Float32Array.from({length:160},()=>22*rand()-11)
 for(let y=0;y<h;y++){
  // Match the old top-down canvas orientation expected by finish().
  const row=15-(y>>4),plank=shades[31-(y>>3)]
  for(let x=0;x<w;x++){
   const i=(y*w+x)*4,cell=((x+(row&1)*16)%w)>>5
   const k=stone?shades[row*10+cell]:wood?plank:0
   const grain=k+(rand()+rand()-1)*(tar?63:grass?57:35)
   pixels[i]=base[0]+grain;pixels[i+1]=base[1]+grain;pixels[i+2]=base[2]+grain
   // Two scales of periodic value noise for dormant / damp patches.
   const a=(y>>5)*8,b=(a+8)&63,j=x>>5,l=(j+1)&7,u=(x&31)/32,t=(y&31)/32
   pixels[i+3]=stone||wood?255:128+11*((shades[a+j]*(1-u)+shades[a+l]*u)*(1-t)+(shades[b+j]*(1-u)+shades[b+l]*u)*t)
  }
 }
 // Wind-laid straw and fallen needles, wrapped through the tile edges.
 // Write directly into the colour field; no canvas strokes or readback.
 if(grass)for(let j=0;j<5800;j++){
  let x=rand()*w,y=rand()*h
  const dx=rand()-.78,dy=rand()-.58,n=3+rand()*7,k=rand()<.47?-43:51
  for(let l=0;l<n;l++){
   const i=(((y&255)*w)+(x&255))*4
   pixels[i]=pixels[i]*.58+(base[0]+k)*.42
   pixels[i+1]=pixels[i+1]*.58+(base[1]+k)*.42
   pixels[i+2]=pixels[i+2]*.58+(base[2]+k*.78)*.42
   x+=dx;y+=dy
  }
 }
 const map=new T.DataTexture(new Uint8Array(pixels.buffer),w,h)
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.anisotropy=low?2:4;map.needsUpdate=true
 const m=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.88})
 if(wood||stone)return finish(m,wood)
 // Blend fine, skewed thatch or exposed aggregate over metre-scale patches.
 // Opaque surfaces use the alpha channel as linear data, never as opacity.
 m.customProgramCacheKey=()=>kind
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec4 grain=texture2D(map,${grass?'mat2(9.,-3.,2.,4.)':'mat2(5.,-3.,3.,5.)'}*vMapUv);
   float patchiness=texture2D(map,vMapUv*.193).a+.46*sampledDiffuseColor.a-.73;
   float speck=grain.r-${grass?'.269':'.099'};
   diffuseColor.rgb*=max(.37,1.+${grass?'1.52':'2.3'}*speck+.49*patchiness);
   ${grass?'diffuseColor.rgb*=mix(vec3(.73,.92,.87),vec3(1.14,1.02,1.12),smoothstep(-.29,.26,patchiness+.29*grain.a-.145));':''}`)
   .replace('#include <roughnessmap_fragment>',`float roughnessFactor=clamp(.85+.23*patchiness+.32*speck,.54,.99);`)
   .replace('#include <normal_fragment_maps>',`vec2 slope=vec2(dFdx(speck),dFdy(speck));
    normal=normalize(normal-vec3(slope*1.7,0.));`)
 }
 return m
}

// Split, charcoal-coloured plates on the windward pines. One periodic field
// packs tangent slopes, plate height and mottling. Work in trunk coordinates
// so grain follows a branch even at a near-horizontal fork.
function pineBark(low){
 const rand=stream(20097),n=low?128:256,mask=n-1
 const seed=Float32Array.from({length:16*8*3},rand),height=new Float32Array(n*n)
 const texels=new Uint8ClampedArray(n*n*4)
 for(let j=0;j<n;j++){
  const v=j/n,warp=.21*Math.sin(tau*v*3)+.059*Math.sin(tau*v*14)
  for(let i=0;i<n;i++){
   const u=i/n,x=16*u+warp+.063*(rand()-.5),y=8*v+.17*Math.sin(tau*u*6+warp)
   const ix=Math.floor(x),iy=Math.floor(y)
   let first=10,second=10,tone=0
   for(let a=iy-1;a<=iy+1;a++)for(let b=ix-1;b<=ix+1;b++){
    const k=((a&7)*16+(b&15))*3,dx=x-b-seed[k],dy=y-a-seed[k+1],d=dx*dx+dy*dy
    if(d<first){second=first;first=d;tone=seed[k+2]}else if(d<second)second=d
   }
   const rim=Math.min(1,(second-first)*5),p=i+n*j
   height[p]=.23+(.43+.23*tone)*rim+.15*(rand()-.5)-.18*first
   texels[p*4+2]=height[p]*255;texels[p*4+3]=255*(.63*tone+.37*rand())
  }
 }
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const p=4*(j*n+i)
  texels[p]=127.5+.36*n*(height[j*n+((i-1)&mask)]-height[j*n+((i+1)&mask)])
  texels[p+1]=127.5+.27*n*(height[((j-1)&mask)*n+i]-height[((j+1)&mask)*n+i])
 }
 const relief=new T.DataTexture(new Uint8Array(texels.buffer),n,n)
 relief.wrapS=relief.wrapT=T.RepeatWrapping;relief.magFilter=T.LinearFilter
 relief.minFilter=T.LinearMipmapLinearFilter;relief.generateMipmaps=true;relief.needsUpdate=true
 const m=new T.MeshStandardMaterial({vertexColors:true,normalMap:relief,roughness:.91})
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec4 plate=texture2D(normalMap,vNormalMapUv);
    vec4 flake=texture2D(normalMap,vNormalMapUv*vec2(3.7,2.8));
    float crust=smoothstep(.62,.89,.67*plate.a+.41*flake.a);
    vec3 rind=mix(vec3(.79,.84,.88),vec3(1.14,1.02,.95),plate.a);
    diffuseColor.rgb=mix(diffuseColor.rgb*rind,vec3(.205,.218,.153),crust*.72);
    diffuseColor.rgb*=max(.18,(.06+1.47*plate.b)*(.54+.73*flake.b));`)
   .replace('#include <normal_fragment_maps>',`normal=normalize(tbn*vec3(2.2*(plate.rg-.5)+1.2*(flake.rg-.5),1.));`)
 }
 return m
}

// Connected tapered rings instead of a capped cylinder per twig. The lower
// rings flare and ripple into the ground, higher rings bend with the leader.
function limb(batch,path,radii,sides,offset,tint){
 const {p,uv,rgb,indices}=batch,axis=v(),right=v(),front=v(),point=v()
 const color=new T.Color(tint),twist=offset*tau
 let length=0
 for(let i=0;i<path.length;i++){
  const base=p.length/3,r=radii[i],at=path[i]
  if(i)length+=at.distanceTo(path[i-1])
  axis.subVectors(path[Math.min(i+1,path.length-1)],path[Math.max(i-1,0)]).normalize()
  right.set(axis.y,-axis.x,0).normalize();front.crossVectors(right,axis)
  for(let j=0;j<=sides;j++){
   const a=tau*j/sides+twist,flute=Math.cos(a*5+offset)+.53*Math.cos(a*3-.27*length)
   const radius=r*(1+flute*(at.y<.1?.145:.047))
   point.copy(at).addScaledVector(right,radius*Math.cos(a)).addScaledVector(front,radius*Math.sin(a))
   p.push(point.x,point.y,point.z);uv.push(j/sides,offset+length/(sides>6?1.19:.63))
   const shade=255*(at.y<.1?.52:1+.075*flute)
   rgb.push(Math.round(color.r*shade),Math.round(color.g*shade),Math.round(color.b*shade))
   if(i&&j<sides){const b=base+j,c=b-sides-1;indices.push(c,b,c+1,b,b+1,c+1)}
  }
 }
}
function geometry({p,uv,rgb,indices,normals}){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Uint8BufferAttribute(rgb,3,true));g.setIndex(indices)
 if(normals)g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));else g.computeVertexNormals()
 return g
}

// Draw one terminal spray, not the whole crown: paired needle fans on woody
// lateral shoots. Batch by pigment instead of submitting thousands of strokes.
function needles(low){
 const canvas=document.createElement('canvas'),size=low?256:384
 canvas.width=canvas.height=size
 const ctx=canvas.getContext('2d'),rand=stream(7341),ink=Array.from({length:7},()=>[])
 const line=(k,x,y,X,Y)=>ink[k].push(x,y,X,Y)
 for(let j=-5;j<=5;j++){
  const x=128,y=249-Math.abs(j)*2,a=j*.23+(rand()-.5)*.18,L=198-Math.abs(j)*22+rand()*14
  const dx=Math.sin(a)*L,dy=-Math.cos(a)*L
  line(0,x,y,x+dx,y+dy)
  for(let k=0;k<13;k++){
   const t=.16+.064*k,b=a+(k%2?1:-1)*(.39+.74*rand())*(1.32-.71*t)
   const u=x+dx*t,v=y+dy*t,l=(.14+.12*rand())*L
   const X=Math.sin(b)*l,Y=-Math.cos(b)*l
   line(1,u,v,u+X,v+Y)
   for(let q=0;q<28;q++){
    const f=.23+rand()*.77,c=b+(q%2?1:-1)*rand()*1.18,h=7+rand()*13
    const m=u+f*X,n=v+f*Y,tone=2+Math.min(4,Math.floor(1.57*t+1.16*f+rand()*2.36))
    line(tone,m,n,m+Math.sin(c)*h,n-Math.cos(c)*h)
   }
  }
 }
 // Leave a transparent gutter around the tips, even in the mip chain.
 ctx.translate(size*.5,size*.974);ctx.scale(size/324,size/290);ctx.translate(-128,-249);ctx.lineCap='round'
 const colors=['#b38865','#967554','#728067','#94a47c','#bcc896','#d2dca6','#f5eab4']
 ink.forEach((lines,k)=>{
  ctx.beginPath();ctx.strokeStyle=colors[k];ctx.lineWidth=[3.5,1.75,1.72,1.54,1.32,1.06,.81][k]
  for(let i=0;i<lines.length;i+=4){ctx.moveTo(lines[i],lines[i+1]);ctx.lineTo(lines[i+2],lines[i+3])}
  ctx.stroke()
 })
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=low?1:2
 return map
}

// Shallow, upswept fans meet at the same fork. Radial normals shade the
// clump as a volume rather than revealing which side of a card is visible.
function sprays(count){
 const p=[],uv=[],rgb=[],indices=[],normals=[]
 for(let j=0;j<count;j++){
  const a=j*2.4,c=Math.cos(a),s=Math.sin(a),w=.76+.12*Math.sin(j*17),r=.91+.26*Math.cos(j*7)
  const start=p.length/3
  for(let i=0;i<=2;i++)for(const side of [-1,1]){
   const t=i*.5,x=side*w,z=(t-.035)*1.32*r
   p.push(x*c+z*s,(t-.035)*(.42+.83*Math.sin(j*5.5))+t*t*.33,z*c-x*s)
   normals.push(.61*s+side*.52*c,.19+.33*t,.61*c-side*.52*s)
   uv.push((side+1)*.5,t);const k=106+139*t;rgb.push(k,k,k)
   if(i&&side===1){const b=start+2*i;indices.push(b-2,b-1,b,b,b-1,b+1)}
  }
 }
 return geometry({p,uv,rgb,indices,normals})
}

// Tapered folded grasses, with a few pale, dry seed stems above the blades.
function tussock(low){
 const rand=stream(5591),p=[],uv=[],rgb=[],indices=[],normals=[]
 for(let j=0;j<(low?10:17);j++){
  const a=2.4*j,c=Math.cos(a),s=Math.sin(a),r=.22*rand(),seed=j<2
  const w=seed ? .011 : .014+.022*rand(),reach=seed ? .26 : .27+.49*rand(),h=seed?1.28+rand()*.25:.45+.62*rand()
  const levels=seed?[0,.7,.82,1]:[0,.56,1]
  for(const t of levels){
   const width=seed&&t===.82?.036:w*(1-.97*t),b=p.length/3
   const k=(.31+.68*t)*(.78+.21*rand())
   for(const sign of t===1?[0]:[-1,1]){
    const d=r+t*t*reach
    p.push(c*d-s*width*sign,t*h*(seed?1:1.45-.6*t),s*d+c*width*sign)
    normals.push(.43*c,.73,.43*s);uv.push((sign+1)*.5,t)
    rgb.push(255*k,(seed?231:194)*k,(seed?163:99)*k)
   }
   if(t>0)indices.push(b-2,b-1,b)
   if(t>0&&t<1)indices.push(b-1,b+1,b)
  }
 }
 return geometry({p,uv,rgb,indices,normals})
}

function foliageMaterial(clock,map,low,range){
 const m=new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide,alphaTest:map ? .29 : 0,alphaToCoverage:!!map&&!low})
 m.customProgramCacheKey=()=>map?'windbreak':'tussock'
 m.onBeforeCompile=s=>{
  s.uniforms.breezeClock=clock
  if(!map)s.uniforms.grassRange=range
  s.vertexShader='uniform float breezeClock, grassRange;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   mat3 basis=mat3(instanceMatrix);
   vec3 stem=instanceMatrix[3].xyz;
   ${map?'':`float d=distance(cameraPosition,stem);
    float coverage=1.-smoothstep(grassRange*.60,grassRange,d);
    transformed*=coverage;`}
   float cycle=breezeClock*(6.2831853/2400.);
   float phase=dot(stem.xz,vec2(.53,.23));
   float front=sin(phase+cycle*572.)+.44*sin(1.87*phase+cycle*1190.-stem.y*.55);
   float flutter=sin(phase*4.96+cycle*2304.+position.x*1.6);
   float tip=uv.y*uv.y;
   float bend=${map?'(.18+.75*tip)*(.065*front+.017*flutter)*smoothstep(.5,4.,stem.y)':'tip*(.025*front+.007*flutter)*coverage'};
   vec3 displacement=vec3(-bend,-.22*abs(bend),-.36*bend);
   // Undo instance rotation and non-uniform scale; bend is in metres.
   transformed+=(displacement*basis)/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));`)
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
   normal*=faceDirection;`)
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
     float through=max(0.,dot(directionalLights[0].direction,-normalize(vViewPosition)));
     reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*(.009+.087*pow(through,5.));
    #endif`)
  if(map)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   diffuseColor.rgb/=max(.34,sampledDiffuseColor.a);`)
 }
 return m
}

export function ground(scene,nav,low,lighting={}){
 const pigment=stream(82171),detail=stream(712039)
 // A blurred contact layer keeps the footings seated even when the sun is low.
 const shadows=[],shade=(x,y,z,w,d)=>shadows.push([x,y,z,w,d])
 shade(0,.021,0,14.6,14.6);shade(41,-.015,-63,12,12)
 const stone=surface('stone',pigment,low),grass=surface('grass',pigment,low),wood=surface('wood',pigment,low),tar=surface('tar',pigment,low)
 // Start a separate placement stream at the legacy 1024px finish seed. The
 // number of canvas grain samples must not change where anyone can walk.
 const rand=stream(1487584939)
 const metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.41,metalness:.37}),plain=new T.MeshStandardMaterial({vertexColors:true,roughness:.82}),lit=new T.MeshBasicMaterial({vertexColors:true}),piles=new Map()
 function put(geo,mat,color,x,y,z,rotation=0,uv=0){
  if(uv){
   const p=geo.attributes.position,n=geo.attributes.normal
   for(let i=0;i<p.count;i++){
    const wall=Math.abs(n.getY(i))<.6
    const u=wall&&Math.abs(n.getX(i))>.7?p.getZ(i):p.getX(i)
    // Keep the grain parallel to each pier, including its return at the bend.
    geo.attributes.uv.setXY(i,(u+x)/uv,((wall?-p.getY(i):p.getZ(i))+z)/uv)
   }
  }
  if(typeof rotation==='number')geo.rotateY(rotation);else geo.applyQuaternion(rotation)
  geo.translate(x,y,z)
  const pos=geo.attributes.position,col=new T.Color(color).multiplyScalar(255),rgb=new Uint8ClampedArray(pos.count*3)
  for(let i=0;i<pos.count;i++)col.toArray(rgb,i*3)
  geo.setAttribute('color',new T.BufferAttribute(new Uint8Array(rgb.buffer),3,true))
  if(!piles.has(mat))piles.set(mat,[]);piles.get(mat).push(geo)
 }
 const box=(m,c,x,y,z,w,h,d,r=0,s=0)=>put(new T.BoxGeometry(w,h,d),m,c,x,y,z,r,s)
 const cyl=(m,c,x,y,z,rt,rb,h,n=16)=>put(new T.CylinderGeometry(rt,rb,h,n),m,c,x,y,z)
 function beam(m,c,A,B,r,n=7){const ab=B.clone().sub(A),p=A.clone().lerp(B,.5);put(new T.CylinderGeometry(r,r,ab.length(),n),m,c,p.x,p.y,p.z,new T.Quaternion().setFromUnitVectors(up,ab.normalize()))}
 function polygon(m,c,points,y,s){
  let g=new T.ShapeGeometry(new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z))));g.rotateX(-pi/2);put(g,m,c,0,y,0,0,s)
 }
 // The eastern road bends round the lighthouse promontory. Keep the paved square unbroken.
 const top=coast.map(p=>p[0]===140?[110,-92]:p[0]===109&&p[1]===-51?[107,-56]:p)
 polygon(grass,0xc3c3ad,top.flatMap(p=>p[0]===90?[[90,-38],[89,-38],[82.25,-38]]:p[0]===89?[[82.25,29],[89,29],[89,31]]:[p]),-.045,7)
 polygon(stone,0xffffff,[[-211,-27],[0,-27],[82.28,-24],[82.28,29],[79,35],[63,53],[60,40],[-11,40],[-11,24],[-211,20]],-.012,6)
 polygon(stone,0xeeeae9,[[2,-42],[80,-42],[95,-55],[106,-72],[109,-86],[96,-99],[0,-168],[-5,-114]],-.022,6)
 polygon(stone,0xe1d7d2,[[57,53],[65,51],[65,93],[73,159],[64,159],[53,91]],-.02,6)
 function along(path,fn){for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,w]=path[i],length=Math.hypot(u-x,w-z),angle=Math.atan2(z-w,u-x)
  const at=(t,o=0)=>[x+(u-x)*t+Math.sin(angle)*o,z+(w-z)*t+Math.cos(angle)*o]
  fn(length,angle,at,i)
 }}
 along(road,(L,a,at,i)=>{
  const [x,z]=at(.5);box(tar,0xffffff,x,-.101+i*.0006,z,L+1.5,.22,7.2,a,5)
  for(let side of [-3.24,3.24,0]){const [x,z]=at(.5,side);box(plain,side?0xd2c9b8:0xe4a33c,x,.034,z,L,.007,.105,a)}
 })
 for(let z=-4;z<=4;z++)box(plain,0xf5eedd,56,.046,z,6.2,.008,.46)
 for(let z of [-23,-21,18,20,-5,5])box(stone,0x968f8c,-80,-.003,z,252,.015,.37,0,5)
 for(let x=-203;x<49;x+=12)box(stone,0xcabbac,x,-.005,-1,1,.01,44,0,6)
 for(let r of [8,8.38,12.5,13.3,18]){const ring=new T.RingGeometry(r,r+(r===13.3?.68:.18),128);ring.rotateX(-pi/2);put(ring,stone,0xb09179,0,.011,0,0,6)}
 // Two concentric granite steps and a low ring around the bronze.
 for(const [r,y,h,c] of [[5.32,.075,.18,0x918886],[5.04,.19,.16,0xb4a99e],[4.83,.285,.1,0x494851],[4.51,.34,.08,0x52656b],[2.1,.415,.2,0x3d3b39],[1.87,.598,.246,0x736259]])cyl(plain,c,0,y,0,r,r+.018,h,96)
 for(let r of [4.68,3.7,2.38])put(new T.TorusGeometry(r,.047,8,100).rotateX(pi/2),metal,0xc99149,0,.39,0)
 for(let i=0;i<48;i++)box(metal,0xb38a57,3.03*Math.cos(i*tau/48),.389,3.03*Math.sin(i*tau/48),1.08,.025,.056,-i*tau/48)
 // The bronze enters the surf directly. No exposed cylindrical footing.
 // Weathered basalt shelves with wet tide lines. Instance variants in clusters round the coves.
 const batches=Array.from({length:6},()=>[])
 function rock(x,y,z,s){const obj=new T.Object3D();obj.position.set(x,y,z);obj.rotation.set(rand()*.38,rand()*pi,rand()*.32);obj.scale.set(s*(1+rand()),s*(.34+rand()*.62),s);obj.updateMatrix();batches[Math.floor(rand()*6)].push([obj.matrix,new T.Color().setScalar(.51+rand()*.7)])}
 along([...top,top[0]],(L,a,at,i)=>{
  for(let j=0;j<Math.ceil(L/2);j++){
   const [x,z]=at(j/Math.ceil(L/2));if(x<88||z< -38||z>29||x>90)box(tar,0x88878a,x,-2.1,z,2.5,4,.6,a,2)
   if(Math.abs(z)<205&&x>42)for(let h=0;h<3;h++){let [x,z]=at((j+rand())/Math.ceil(L/2),-rand()*7);rock(x,-2.82,z,.34+rand()*1.8)}
  }
 })
 for(let i=0;i<106;i++)rock(135+(rand()+rand()-1)*17,-2.6,-44+(rand()+rand()-1)*21,1+rand()*3.35)
 for(let i=0;i<74;i++)rock(116+(rand()-.5)*22,-2.95,-83+(rand()-.5)*33,.55+rand()*2.45)
 // Keep the deterministic stream for land obstacles unchanged after removing the artificial rock ring.
 for(let i=0;i<22*8;i++)rand()
 const shore=reefs(scene,batches,low,lighting)
 // Revetment: broad steps down to the tide, capped with flamed granite.
 for(let i=0;i<=12;i++)box(stone,i>9?0x766e68:0xc2b9ab,82.65+i*.53,-.14-i*.207,-4.5,1.1,.263,67.4,0,3.8)
 function railing(path,y=.02){along(path,(L,a,at)=>{
  let n=Math.ceil(L/2.15)
  for(let i=0;i<=n;i++){const [x,z]=at(i/n);cyl(metal,0x3b4147,x,y+.52,z,.047,.073,1.04,8);cyl(plain,0x636263,x,y+.08,z,.1,.12,.16,8)}
  for(let h of [.24,.49,.73,1.03])beam(metal,h>1?0x9e8063:0x929395,v(at(0)[0],y+h,at(0)[1]),v(at(1)[0],y+h,at(1)[1]),h>1?.057:.019)
 })}
 railing([[107,-74],[106,-69],[100,-58],[91,-50],[82,-43],[82,-20]])
 railing([[82,-5],[82,29],[79,35],[65,56],[63,73],[63,88],[70,151]])
 for(const [x,z,r] of decks){
  put(new T.CylinderGeometry(r,r,.51,48),wood,0xffffff,x,-.216,z,0,4)
  const points=[]
  for(let i=0;i<=64;i++){
   const t=i*tau/64,u=x+(r-.09)*Math.cos(t),w=z+(r-.09)*Math.sin(t)
   if(Math.abs(t-pi)<(x<150?.51:0)||Math.abs(t-3.61)<(x>150?.35:0)||x<150&&Math.abs(t-.465)<.54){railing(points.splice(0));continue}
   points.push([u,w]);if(i%7===0)cyl(plain,0x4b4140,u,-2.31,w,.18,.3,4.2)
  }railing(points)
 }
 piers.forEach(([x,z,u,w],i)=>along([[x,z],[u,w]],(L,a,at)=>{
  let a0=i?3.83:0,a1=i?5.98:3.85
  const [mx,mz]=at(.5);box(wood,0xfaf9f6,mx,-.21,mz,L,.484,3.9,a,4)
  for(let s of [-1.85,1.85]){
   railing([at(a0/L,s),at(1-a1/L,s)])
   for(let j=a0+1;j<L-a1;j+=5){const [x,z]=at(j/L,s*.8);cyl(plain,0x4b4540,x,-2.47,z,.17,.28,4.7)}
  }
 }))
 // Coast lighting, benches, bollards and planted windbreaks.
 const lamps=[]
 function lamp(x,z,h=5.6){
  lamps.push([x,z])
  shade(x,.026,z,.86,.86);nav.round(x,z,.19);cyl(metal,0x403f40,x,h*.5,z,.055,.108,h);cyl(metal,0x48434a,x,.32,z,.14,.2,.64)
  for(let s of [-1,1]){
   beam(metal,0x484246,v(x,h-.65,z),v(x+s*.82,h,z),.044);cyl(lit,0xffdfad,x+.82*s,h,z,.18,.12,.22);cyl(metal,0x424246,x+.82*s,h+.15,z,.08,.26,.12)
  }
 }
 for(let k=-198;k<=42;k+=24){lamp(k,-21.8);lamp(k,19.8)}
 for(let z of [-36,-19,17,36,62,82,108])lamp(z<35?66:54,z)
 for(let i=-8;i<=8;i++)for(let x of [49,64])if(Math.abs(i)>2){let z=i*2.3;cyl(metal,0x535155,x,.39,z,.097,.1,.78,10);cyl(metal,0xbb9f78,x,.71,z,.102,.102,.064,10);nav.round(x,z,.11)}
 for(let z of [-19,19])for(let x=-184;x<39;x+=24){
  nav.block(x,z,2.35,.65);shade(x,.019,z,3.85,1.52)
  for(let d of [-.88,.88])box(metal,0x342f30,x+d,.235,z,.11,.46,.55)
  for(let j=-2;j<=2;j++)box(plain,0x8e603f,x,.47,z+j*.109,2.35,.072,.096)
  for(let j=0;j<3;j++)box(plain,0x84573c,x,.605+j*.14,z+Math.sign(z)*.28,2.35,.11,.063)
 }
 // Cluster around roots, never branch vertices. The same index prefix can
 // draw just the leaders or include the forked limbs for closer windbreaks.
 const groves=new Map(),bark=pineBark(low),clock=lighting.clock??new T.Uniform(0)
 const obj=new T.Object3D()
 function pine(x,z,h){
  const distant=x< -248,key=distant?'ridge':x>0?'strip':Math.floor(x/65)*2+(z>0?1:0)
  if(!groves.has(key))groves.set(key,{foliage:[],tufts:[],leaders:[],forks:[],distant})
  const {foliage,tufts,leaders,forks}=groves.get(key)
  shade(x,-.037,z,h*.62,h*.58);nav.round(x,z,.18)
  const tip=v(x+rand()*1.3-.65,h*.78,z+rand()-.5)
  const foot=v(x,-.15,z),elbow=foot.clone().lerp(tip,.46).add(v(-.22,.012,.16*Math.sin(x)))
  const flare=foot.clone().lerp(elbow,.17),knee=foot.clone().lerp(elbow,.51)
  knee.z+=.058*Math.cos(z);knee.x+=.053*Math.sin(x)
  leaders.push([[foot,flare,knee,elbow,tip],[.035*h,.031*h,.026*h,.022*h,.008*h],distant?6:low?9:12,detail(),0x715748])
  const azimuth=tau*detail()
  for(let i=0;i<9;i++){
   const t=azimuth+i*2.38+.38*(detail()-.5),d=h*(.32-i*.032),p=tip.clone().add(v(d*Math.sin(t),(.05*i-.19)*h,d*Math.cos(t)))
   const a=elbow.clone().lerp(tip,.084+i*.105),fork=a.clone().lerp(p,.62);fork.y-=.135
   fork.x+=detail()*.16-.08;fork.z+=detail()*.16-.08
   leaders.push([[a,fork,p],[.061,.039,.013],distant?3:5,detail(),0x644e41])
   if(!distant)for(const sign of [-1,1]){
    const end=p.clone().add(v(.098+sign*h*.103*Math.cos(t),.132,-sign*h*.112*Math.sin(t)))
    forks.push([[fork,end],[.027,.009],4,detail(),0x665040])
   }
   // Retain four placement samples per whorl, even on the distant ridge.
   obj.position.copy(p);obj.rotation.set(rand()*.4-.2,t,rand()*.36-.18,'YXZ')
   obj.scale.set(h*.23,h*(.07+rand()*.07),h*.18);obj.updateMatrix()
   foliage.push([obj.matrix.clone(),new T.Color([0x536742,0x607347,0x506749,0x727845][i%4]).multiplyScalar(.77+rand()*.63)])
  }
  if(distant)return
  // Seed in small drifts, never across the edge of the paved square.
  for(let j=0;j<8;j++){
   const angle=tau*detail(),r=.31+detail()**2*2.6,px=x+Math.cos(angle)*r,pz=z+Math.sin(angle)*r
   const dry=detail(),s=.065+.19*detail()**2
   for(let l=0;l<4;l++){
    const X=px+(detail()-.5)*.64,Z=pz+(detail()-.5)*.38,k=s*(.54+detail()*.85)
    if(X>0&&(Z< -41.5||Z> -27+.0365*X-.4))continue
    obj.position.set(X,-.048,Z);obj.rotation.set(0,tau*detail(),0);obj.scale.set(k,k*(.85+detail()*.47),k);obj.updateMatrix()
    tufts.push([obj.matrix.clone(),new T.Color(dry<.26?0x999e58:dry<.69?0xc7a86c:0xe9d6a1)])
   }
  }
 }
 for(let j=0;j<155;j++){
  const x=-219+rand()*229,z=(rand()<.48?-1:1)*(30+rand()*61)
  if((x>-169&&x<-109&&z<0)||(x>-95&&x<-47&&z<0)||(x<-163&&z>0&&z<40)||x>-14)continue
  pine(x,z,3+rand()*6)
 }
 for(let i=0;i<26;i++)pine(4+rand()*42, -30-rand()*10,3.4+rand()*3.6)
 for(let i=0;i<40;i++)pine(-274-rand()*95,rand()*368-180,8+rand()*10)
 const size=128, data=new Uint8Array(size*size*4)
 for(let i=0;i<size*size;i++){
  const r=Math.hypot((i%size+.5)/64-1,((i/size|0)+.5)/64-1)
  data.set([24,16,21,Math.round(138*Math.min(1,Math.max(0,(1-r)*1.68))**2)],i*4)
 }
 const ao=new T.DataTexture(data,size,size);ao.magFilter=T.LinearFilter;ao.needsUpdate=true
 const footprints=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-pi/2),new T.MeshBasicMaterial({map:ao,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),shadows.length)
 shadows.forEach(([x,y,z,w,d],i)=>footprints.setMatrixAt(i,new T.Matrix4().makeScale(w,1,d).setPosition(x,y,z)))
 scene.add(footprints)
 // Reuse the procedural radial falloff for pools of light at night; a single
 // batched pass avoids dozens of point lights on mobile.
 const lampMap=new T.DataTexture(data.map((n,i)=>i%4===3?n:255),size,size)
 lampMap.magFilter=T.LinearFilter;lampMap.needsUpdate=true
 const glow=new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,map:lampMap,color:0xffbf75,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 const pools=new T.InstancedMesh(footprints.geometry,glow,lamps.length)
 lamps.forEach(([x,z],i)=>pools.setMatrixAt(i,new T.Matrix4().makeScale(14,1,11).setPosition(x,.017,z)))
 scene.add(pools)
 const grassRange=new T.Uniform(30)
 const twigs=foliageMaterial(clock,needles(low),low),sedge=foliageMaterial(clock,null,low,grassRange)
 const near=sprays(low?6:9),mid=sprays(5),far=sprays(3),blades=tussock(low),lod=[]
 function plant(shape,mat,list,name){
  const mesh=new T.InstancedMesh(shape,mat,list.length)
  list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  mesh.name=name;mesh.receiveShadow=true;mesh.computeBoundingBox();mesh.computeBoundingSphere()
  mesh.boundingSphere.radius+=.25;scene.add(mesh);return mesh
 }
 for(const {foliage,tufts,leaders,forks,distant} of groves.values()){
  const batch={p:[],rgb:[],uv:[],indices:[]}
  for(const args of leaders)limb(batch,...args)
  const coarse=batch.indices.length
  for(const args of forks)limb(batch,...args)
  const trunks=new T.Mesh(geometry(batch),bark)
  trunks.name='Black pine · split bark';trunks.castShadow=trunks.receiveShadow=true;scene.add(trunks)
  const leaves=plant(near,twigs,foliage,'Black pine · terminal sprays');leaves.castShadow=true
  if(distant){leaves.geometry=far;continue}
  const grass=plant(blades,sedge,tufts,'Winter sedge')
  lod.push({trunks,leaves,grass,coarse})
 }
 groves.clear()
 // Legacy horizon follows 18 recursive twigs (1 root, 258 paired random
 // offsets and 216 needle tints each), independently of map resolution.
 for(let i=0;i<18*(1+258*2+216);i++)rand()
 const ridge=new T.IcosahedronGeometry(1,1)
 ridge.setAttribute('color',new T.Uint8BufferAttribute(new Uint8Array(ridge.attributes.position.count*3).fill(255),3,true))
 const hills=new T.InstancedMesh(ridge,plain,55)
 for(let i=0;i<55;i++){
  const a=1.21+i*.07,r=540+rand()*164,h=12+rand()*62
  hills.setMatrixAt(i,new T.Matrix4().makeScale(118,h,145).setPosition(r*Math.cos(a),-10,r*Math.sin(a)))
  hills.setColorAt(i,new T.Color(0x525762))
 }
 hills.name='Inland ridge';scene.add(hills)
 let deck
 for(const [material,geos] of piles){
  const mesh=new T.Mesh(mergeGeometries(geos),material);mesh.castShadow=material!==lit&&material!==grass&&material!==tar;mesh.receiveShadow=true;scene.add(mesh)
  if(material===wood)deck=mesh
 }
 return Object.assign((t,camera,scale)=>{
  const dim=1-T.MathUtils.smoothstep(lighting.sun?.y??1,-.092,.028)
  lit.color.setScalar(.52+2.9*dim);glow.opacity=.41*dim;pools.visible=dim>.001
  shore(camera,scale)
  grassRange.value=(low?18:30)*scale
  for(const {leaves,trunks,grass,coarse} of lod){
   const d=leaves.boundingBox.distanceToPoint(camera.position),last=leaves.geometry
   const close=d<(low?17:32)*scale+(last===near?4:0)
   const medium=d<(low?66:104)*scale+(last!==far?9:0)
   leaves.geometry=close?near:medium?mid:far
   trunks.geometry.setDrawRange(0,close?Infinity:coarse)
   grass.visible=grass.boundingBox.distanceToPoint(camera.position)<grassRange.value+(grass.visible?4:0)
  }
 },{field:shore.field,deck,canopy:twigs.map,bark:bark.normalMap})
}
