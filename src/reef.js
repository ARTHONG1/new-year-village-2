import * as T from 'three'
import {swell} from './swell.js'

// Fractured, water-worn blocks. A common profile at both tessellations keeps
// the silhouette stable when crossing between low and high detail clusters.
const {sin,cos,abs,exp,pow,min,max}=Math
const power=(x,n)=>Math.sign(x)*pow(abs(x),n)
function block(k,fine,low){
 const g=new T.SphereGeometry(1,fine?(low?17:23):10,fine?(low?11:14):7),p=g.attributes.position,cols=[]
 const color=new T.Color(),v=new T.Vector3()
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i);let {x,y,z}=v
  x=power(x,.79);z=power(z,.72);y=power(y,.8)
  const u=x*.95+z*.37+y*.36,vv=z*.93-x*.43
  const fracture=exp(-abs(sin(3.1*u+.38*sin(vv*4.6)+k))*11)
  const chips=.082*sin(4.1*x+8*z+k)*cos(6*y+1.9*k)+.045*cos(13*y+x*5+k+7*z)
  const shelf=.09*sin(5*z-y*4+k)+.06*x-.066*z
  const f=1+chips-.098*fracture,flat=.62+.05*sin(k*1.8)
  p.setXYZ(i,x*f+.072*y,min(y*.89,flat+y*.14)+shelf+chips-.065*fracture,z*f+.065*sin(k+y*4))
  color.setHex([0x83817e,0x756d68,0x696765,0x7f756c,0x7b736b,0x837e78][k]);color.multiplyScalar(max(.25,.79+.28*y+1.12*chips-.32*fracture)).toArray(cols,i*3)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(cols,3));return g
}

function intertidal(clock,rand){
 const data=Uint8Array.from({length:48**3},()=>rand()*256),noise=new T.Data3DTexture(data,48,48,48)
 noise.format=T.RedFormat;noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter
 noise.wrapS=noise.wrapT=noise.wrapR=T.RepeatWrapping;noise.generateMipmaps=true;noise.needsUpdate=true
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.79})
 m.onBeforeCompile=s=>{
  s.uniforms.screeTime=clock;s.uniforms.crystal={value:noise}
  s.vertexShader=swell+`varying vec3 littoral;
   varying vec2 strand;
   uniform float screeTime;
  `+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   littoral=(instanceMatrix*vec4(position,1.)).xyz;
   float now=breakers(littoral.xz,screeTime);
   float recent=breakers(littoral.xz,screeTime-.86);
   strand=vec2(now,max(now,recent-.057));`)
  s.fragmentShader=`varying vec3 littoral;
   varying vec2 strand;
   uniform highp sampler3D crystal;
   float stoneNoise(vec3 p){return texture(crystal,p).r-.5;}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 rP=littoral;
    float oxide=stoneNoise(rP*.038);
    float crust=stoneNoise(rP*.226);
    float grit=stoneNoise(rP*1.47);
    float salt=stoneNoise(rP*4.76);
    // Two crossing joint sets, dragged along the local sediment bed.
    vec2 j=vec2(dot(rP,vec3(2.78,1.04,-1.68)),dot(rP,vec3(.76,4.16,1.32)));
    j+=vec2(1.,.32)*(oxide+.146*crust+.036*grit);
    vec2 line=abs(sin(j)),pixel=max(fwidth(j),vec2(.015));
    vec2 fissure=(1.-smoothstep(vec2(.014),vec2(.054)+pixel,line))/(1.+12.*pixel);
    float vein=max(fissure.x,fissure.y*.66)*smoothstep(-.37,.08,crust+oxide);
    float elevation=rP.y+2.7+.17*oxide+.091*crust+.047*grit;
    float waterline=elevation-strand.x;
    float wet=1.-smoothstep(.08,.58,elevation-strand.y);
    float wash=1.-smoothstep(-.012,.102,waterline);
    float film=max(wash,.68*wet+.24*(1.-smoothstep(.06,.33,waterline)));
    float weed=wet*smoothstep(.02,.43,oxide+.65*crust+grit*.49);
    float seams=.29*oxide+.35*crust+.47*grit+.55*salt;
    vec3 nWorld=transformDirectionByInverseViewMatrix(normalize(vNormal),viewMatrix);
    float pool=smoothstep(.82,.98,nWorld.y)*smoothstep(.07,.18,crust*.16-oxide)*smoothstep(-.01,.24,elevation);
    float barnacles=smoothstep(.25,.49,grit+salt*.32)*smoothstep(.01,.26,elevation)*(1.-smoothstep(.25,.95,elevation));
    diffuseColor.rgb*=max(.14,1.+seams-.8*vein-.56*wet);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.046,.06,.017)*(.88+seams),weed*.82);
    diffuseColor.rgb+=vec3(.188,.161,.117)*barnacles;
    diffuseColor.rgb*=1.-.62*pool;
    diffuseColor.rgb+=vec3(.25,.304,.319)*(1.-smoothstep(0.,.048,abs(waterline)))*smoothstep(-.22,.31,crust+grit);`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor+.105*grit-.635*film+.087*weed,.081,pool);`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    float relief=.21*crust+.115*grit+.066*salt-.31*vein+.095*barnacles;
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 s1=cross(dy,normal),s2=cross(normal,dx);
    float det=dot(dx,s1);
    vec3 reliefSlope=dFdx(relief)*s1+dFdy(relief)*s2;
    normal=normalize(normal-.011*reliefSlope*sign(det)/max(abs(det),.000018));
    normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),pool));`)
 }
 return m
}

export function reefs(scene,batches,low,{clock=new T.Uniform(0)}={}){
 let seed=773541;const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const stone=intertidal(clock,rand),clusters=[],pebbles=[]
 // Signed distance to projected wet footprints, baked from actual instances
 // in world metres. It is sampled by the foam shader, not a reference image.
 const cols=512,rows=1024,pixels=new Uint8Array(cols*rows)
 const stamp=(x,z,a,b,angle)=>{
  const c=cos(angle),s=sin(angle),u=(x-52)*4,v=(z+118)*4,r=Math.ceil((max(a,b)+2.2)*4)
  for(let j=max(0,Math.floor(v)-r);j<=min(rows-1,v+r);j++)for(let i=max(0,Math.floor(u)-r);i<=min(cols-1,u+r);i++){
   const dx=(i+.5-u)*.25,dz=(j+.5-v)*.25
   const d=(Math.sqrt(((c*dx-s*dz)/a)**2+((s*dx+c*dz)/b)**2)-1)*min(a,b)
   const n=j*cols+i;pixels[n]=max(pixels[n],min(255,Math.round(191.25-85*d)))
  }
 }
 batches.forEach((batch,k)=>{
  const coarse=block(k,false,low),fine=block(k,true,low),bins=[[],[],[],[]]
  for(const [mat,color] of batch){
   const pos=new T.Vector3(),rot=new T.Quaternion(),size=new T.Vector3();mat.decompose(pos,rot,size)
   const {x,z}=pos
   // The wide stone steps meet a low, abraded intertidal apron rather than
   // the high angular berm that used to hide the surf from portrait cameras.
   if(x>85&&x<100&&z> -38&&z<30){
    const abrasion=T.MathUtils.smoothstep(x,85,89)*(1-T.MathUtils.smoothstep(x,95,100))
    size.y*=1-.64*abrasion;pos.y-=.2*abrasion
    // Isolate yaw first. XYZ decomposition can wrap both tilts towards π,
    // turning a flat shelf into a three-metre upright fin when tilt is scaled.
    const e=new T.Euler().setFromQuaternion(rot,'YXZ');e.x*=.45;e.z*=.36;rot.setFromEuler(e)
    mat.compose(pos,rot,size)
   }
   const angle=Math.atan2(-mat.elements[2],mat.elements[0])
   if(pos.y+size.y*.9> -2.84)stamp(x,z,size.x*.925,size.z*.925,angle)
   // Separate the exposed reef from the shoreward pier. Their combined
   // bounding sphere used to cover the entrance even when both were behind it.
   const bin=x>92&&z< -32&&z> -110?(x>124?3:0):z> -45&&z<45&&x>74?1:2
   bins[bin].push([mat,color])
   if(x>72&&z> -105&&z<53&&size.x>.94){
    for(let j=0;j<(low?2:4);j++){
     const a=rand()*Math.PI*2,r=.06+rand()*.28,px=x+cos(a)*size.x,pz=z+sin(a)*size.z
     const q=new T.Object3D();q.position.set(px,-2.77+rand()*.17,pz);q.scale.set(r*1.6,r*.72,r);q.rotation.set(rand(),rand()*3,rand()*.33);q.updateMatrix()
     pebbles.push([q.matrix,new T.Color().setScalar(.36+rand()*.74)])
    }
   }
  }
  bins.forEach((bin,i)=>{
   if(!bin.length)return
   const mesh=new T.InstancedMesh(coarse,stone,bin.length);mesh.name='Littoral basalt';mesh.userData.reef=true
   bin.forEach(([mat,c],j)=>{mesh.setMatrixAt(j,mat);mesh.setColorAt(j,c)})
   mesh.computeBoundingSphere();mesh.boundingSphere.radius+=3;mesh.receiveShadow=true;mesh.castShadow=i!==2;scene.add(mesh)
   if(i!==2)clusters.push({mesh,coarse,fine,i})
  })
 })
 // Keep the basalt shader's vertex colour input defined on gravel, too.
 const gravel=new T.IcosahedronGeometry(1,0),colors=[]
 for(let i=0;i<gravel.attributes.position.count;i++){
  const sunward=.13+.046*gravel.attributes.position.getY(i)
  colors.push(sunward,sunward*.95,sunward*.91)
 }
 gravel.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const scree=new T.InstancedMesh(gravel,stone,pebbles.length)
 pebbles.forEach(([m,c],i)=>{scree.setMatrixAt(i,m);scree.setColorAt(i,c)})
 scree.name='Tide pebbles';scree.receiveShadow=true;scene.add(scree)
 const field=new T.DataTexture(pixels,cols,rows,T.RedFormat);field.magFilter=field.minFilter=T.LinearFilter;field.needsUpdate=true
 const update=(camera,quality)=>{
  const {x,z}=camera.position
  const deck=Math.hypot(Math.max(0,97-x,x-159),Math.max(0,-103-z,z+32))
  const steps=Math.hypot(Math.max(0,85-x),Math.max(0,Math.abs(z)-40))
  const exposed=Math.hypot(Math.max(0,124-x,x-151),Math.max(0,-70-z,z+29))
  for(const a of clusters){
   const distance=a.i===1?steps:a.i===3?exposed:deck
   const near=distance<(low?11:24)*quality+(a.mesh.geometry===a.fine?5:0)
   a.mesh.geometry=near?a.fine:a.coarse
  }
  scree.visible=min(steps,deck)<(low?35:58)*quality
 }
 return Object.assign(update,{field})
}
