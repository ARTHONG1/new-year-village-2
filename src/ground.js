import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {coast,piers,decks,road} from './plan.js'
import {reefs} from './reef.js'
import {finish,wind} from './finishes.js'
const pi=Math.PI,tau=2*pi
const v=(x,y,z)=>new T.Vector3(x,y,z)
const up=v(0,1,0)
// Seeded mineral grain, paver bevels, timber and coastal grass. All textures made in memory.
function surface(kind,rand,low){
 const canvas=document.createElement('canvas'),n=low?512:1024;canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d'),stone=kind==='stone',wood=kind==='wood',grass=kind==='grass',tar=kind==='tar'
 ctx.fillStyle=stone?'#544f4b':wood?'#30201c':grass?'#887948':'#55555a';ctx.fillRect(0,0,n,n)
 const cols=stone?10:1,rows=stone?16:wood?32:1,w=n/cols,h=n/rows
 if(stone||wood)for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
  let x=(i+j%2*.5)*w,y=j*h,k=rand()*22-11
  // Sub-pixel joints, bevel and fasteners are resolved in the material.
  ctx.fillStyle=stone?`rgb(${177+k},${171+k},${164+k})`:`rgb(${148+k},${112+k},${88+k})`;ctx.fillRect(x,y,w+1,h+1)
  if(wood)for(let l=0;l<35;l++){ctx.fillStyle=rand()>.5?'#ffefbe16':'#240e0420';ctx.fillRect(x+rand()*w,y+rand()*h,w*rand()*.6,.3+rand())}
 }
 if(grass)for(let j=0;j<n*40;j++){
  ctx.strokeStyle=rand()<.5?'#483c21aa':'#efe4aa77';let x=rand()*n,y=rand()*n;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()*6-3,y+rand()*5);ctx.stroke()
 }
 const data=ctx.getImageData(0,0,n,n),d=data.data
 for(let i=0;i<d.length;i+=4){const x=(i/4%n)/n*tau,y=(i/4/n|0)/n*tau
  const grain=(rand()+rand()-1)*(tar?65:grass?51:37)+4*Math.cos(x*4+Math.sin(y*3))+2*Math.sin(y*13+x*17)+3*Math.sin(x*9+Math.cos(y*15))
  for(let j=0;j<3;j++)d[i+j]+=grain
 }
 ctx.putImageData(data,0,0);const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=low?4:8
 const m=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.88,bumpMap:tar&&!low?map:null,bumpScale:.01})
 return wood||stone?finish(m,wood):m
}
export function ground(scene,nav,low,lighting={}){
 let state=82171;const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 // A blurred contact layer keeps the footings seated even when the sun is low.
 const shadows=[],shade=(x,y,z,w,d)=>shadows.push([x,y,z,w,d])
 shade(0,.021,0,14.6,14.6);shade(41,-.015,-63,12,12)
 const stone=surface('stone',rand,low),grass=surface('grass',rand,low),wood=surface('wood',rand,low),tar=surface('tar',rand,low)
 // Start a separate placement stream at the legacy 1024px finish seed. The
 // number of canvas grain samples must not change where anyone can walk.
 state=1487584939
 const metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.41,metalness:.37}),plain=new T.MeshStandardMaterial({vertexColors:true,roughness:.82}),lit=new T.MeshBasicMaterial({vertexColors:true}),piles=new Map()
 function put(geo,mat,color,x,y,z,rotation=0,uv=0){
  if(geo.index)geo=geo.toNonIndexed()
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
  const pos=geo.attributes.position,col=new T.Color(color),rgb=new Float32Array(pos.count*3)
  for(let i=0;i<pos.count;i++){
   col.toArray(rgb,i*3)
  }
  geo.setAttribute('color',new T.BufferAttribute(rgb,3))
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
 // Individual bent trunks, branches and clumps of needles with a perforated silhouette.
 // Cluster windbreaks geographically. A single 500 m wide bounding sphere
 // used to submit every branch even with the camera pointed out to sea.
 const groves=Array.from({length:4},()=>({foliage:[],branches:[]}))
 const groveAt=(x,z)=>groves[x< -248?0:x>0?1:z<0?2:3]
 const bark=new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),clock=lighting.clock??new T.Uniform(0)
 bark.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 woodPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n woodPos=position;')
  s.fragmentShader='varying vec3 woodPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float u=dot(woodPos,vec3(118.,3.4,82.))+.73*sin(woodPos.y*18.);
    float scale=sin(u)+sin(dot(woodPos,vec3(49.,9.,102.))+.94*sin(u));
    diffuseColor.rgb*=(1.+.28*scale*(1.-smoothstep(.34,3.,fwidth(u))));`)
 }
 function pine(x,z,h){
  const {foliage}=groveAt(x,z)
  shade(x,x>0?-.014:-.037,z,h*.62,h*.58);nav.round(x,z,.18);let tip=v(x+rand()*1.3-.65,h*.78,z+rand()-.5)
  const foot=v(x,-.15,z),elbow=foot.clone().lerp(tip,.46).add(v(-.22,.012,.16*Math.sin(x)))
  function trunk(a,b,r,R){const d=b.clone().sub(a),c=a.clone().lerp(b,.5);put(new T.CylinderGeometry(R,r,d.length()+.09,8),bark,0x755849,c.x,c.y,c.z,new T.Quaternion().setFromUnitVectors(up,d.normalize()))}
  trunk(foot,elbow,h*.035,h*.021);trunk(elbow,tip,h*.023,h*.008)
  for(let i=0;i<9;i++){
   let t=i*2.38,d=h*(.32-i*.032),p=tip.clone().add(v(d*Math.sin(t),(.05*i-.19)*h,d*Math.cos(t)))
   const a=elbow.clone().lerp(tip,.084+i*.105),fork=a.clone().lerp(p,.62);fork.y-=.135
   beam(bark,0x664b3c,a,fork,.049,5);beam(bark,0x725340,fork,p,.027,5)
   if(!low&&x> -170)for(const sign of [-1,1]){
    const end=p.clone().add(v(.098+sign*h*.103*Math.cos(t),.132,-sign*h*.112*Math.sin(t)))
    beam(bark,0x614d3e,fork,end,.018,4)
   }
   let obj=new T.Object3D();obj.position.copy(p);obj.rotation.set(rand()*.4,t,rand()*.36-.18);obj.scale.set(h*.23,h*(.07+rand()*.07),h*.18);obj.updateMatrix();foliage.push([obj.matrix,new T.Color([0x384328,0x485235,0x384731,0x495131][i%4]).multiplyScalar(.61+rand()*.58)])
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
 // Rasterize needles on branches once, in crossed planes. Keep large mass and small detail at distance.
 const needles=document.createElement('canvas');needles.width=needles.height=256
 const g=needles.getContext('2d');g.lineCap='round'
 function twig(x,y,a,len,n){
  let dx=len*Math.cos(a),dy=len*Math.sin(a);g.strokeStyle=n>1?'#896c58':rand()<.5?'#c5d194':'#9db781';g.lineWidth=n*1.5+1
  g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke()
  if(n)for(let i=0;i<6;i++){let f=.23+i*.134;twig(x+dx*f,y+dy*f,a+(i%2?1:-1)*(.28+rand()*.86),len*(.34+rand()*.26),n-1)}
 }
 for(let i=0;i<18;i++)twig(128,129,tau*i/18,58+rand()*38,3)
 const needlesMap=new T.CanvasTexture(needles);needlesMap.colorSpace=T.SRGBColorSpace
 const planes=mergeGeometries([new T.PlaneGeometry(3.15,3.02).rotateX(-pi*.33),new T.PlaneGeometry(3,3.15).rotateY(pi/2)])
 const twigs=wind(new T.MeshLambertMaterial({map:needlesMap,side:T.DoubleSide,alphaTest:.41,emissive:0x14170c}),clock,.052)
 const canopy=wind(new T.MeshLambertMaterial({emissive:0x12150c}),clock,.029)
 const crown=new T.IcosahedronGeometry(.63,low?0:1),points=crown.attributes.position
 for(let i=0;i<points.count;i++){let p=v().fromBufferAttribute(points,i);p.multiplyScalar(.94+.21*Math.cos(p.x*41+p.y*19+p.z*32));points.setXYZ(i,p.x,p.y,p.z)}
 crown.computeVertexNormals()
 for(const g of piles.get(bark)){
  const p=g.attributes.position;groveAt(p.getX(0),p.getZ(0)).branches.push(g)
 }
 piles.delete(bark)
 for(const grove of groves){
  const {foliage,branches}=grove
  const trunks=new T.Mesh(mergeGeometries(branches),bark)
  const sprays=new T.InstancedMesh(planes,twigs,foliage.length),leaves=new T.InstancedMesh(crown,canopy,foliage.length)
  foliage.forEach(([m,c],i)=>{
   sprays.setMatrixAt(i,m);sprays.setColorAt(i,c.clone().multiplyScalar(1.92))
   leaves.setMatrixAt(i,m);leaves.setColorAt(i,c)
  })
  trunks.castShadow=leaves.castShadow=true
  sprays.receiveShadow=leaves.receiveShadow=trunks.receiveShadow=true
  scene.add(trunks,leaves,sprays)
  sprays.computeBoundingBox();grove.sprays=sprays
 }
 for(let i=0;i<55;i++){
  const a=1.21+i*.07,r=540+rand()*164,h=12+rand()*62
  put(new T.IcosahedronGeometry(1,1).scale(118,h,145),plain,0x525762,r*Math.cos(a),-10,r*Math.sin(a))
 }
 for(const [material,geos] of piles){
  const mesh=new T.Mesh(mergeGeometries(geos),material);mesh.castShadow=material!==lit&&material!==grass&&material!==tar;mesh.receiveShadow=true;scene.add(mesh)
 }
 return Object.assign((t,camera,scale)=>{
  const dim=1-T.MathUtils.smoothstep(lighting.sun?.y??1,-.092,.028)
  lit.color.setScalar(.52+2.9*dim);glow.opacity=.41*dim;pools.visible=dim>.001
  canopy.emissiveIntensity=twigs.emissiveIntensity=1-.91*dim
  shore(camera,scale)
  for(const {sprays} of groves){
   const distance=sprays.boundingBox.distanceToPoint(camera.position)
   sprays.visible=distance<(low?89:136)*scale+(sprays.visible?6:0)
  }
 },{field:shore.field})
}
