import * as T from 'three'
import {swell} from './swell.js'

const {sin,cos,PI,exp,abs}=Math
const bell=x=>exp(-x*x)
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)

// Closed Catmull-Clark cage. Edge points belong to both faces, including in the
// webs and around the thumb. The last three channels carry digit coordinates.
function refine({points,faces}){
  const n=points.length/6, m=faces.length/4, edges=new Map()
  const out=new Float32Array((n+3*m)*6), next=new Uint16Array(m*16)
  const count=new Uint8Array(n), rim=new Uint16Array(4)
  let k=0
  for(let i=0;i<m;i++){
    const f=n+i
    for(let j=0;j<4;j++){
      const a=faces[i*4+j], b=faces[i*4+(j+1)%4]
      const key=a<b?a*n+b:b*n+a
      let e=edges.get(key)
      if(e===undefined){
        e=n+m+edges.size;edges.set(key,e)
        for(let d=0;d<6;d++)out[6*e+d]=(points[6*a+d]+points[6*b+d])*.25
      }
      rim[j]=e;count[a]++
      for(let d=0;d<6;d++)out[6*f+d]+=points[6*a+d]*.25
    }
    for(let j=0;j<4;j++){
      const a=faces[i*4+j], b=faces[i*4+(j+1)%4], e=rim[j]
      next[k++]=a;next[k++]=e;next[k++]=f;next[k++]=rim[(j+3)%4]
      for(let d=0;d<6;d++){
        out[6*e+d]+=out[6*f+d]*.25
        out[6*a+d]+=points[6*b+d]+out[6*f+d]
      }
    }
  }
  for(let i=0;i<n;i++){
    const v=count[i]
    for(let d=6*i;d<6*i+6;d++)out[d]=out[d]/(v*v)+points[d]*(1-2/v)
  }
  return {points:out,faces:next}
}

// Local axes: across the palm towards the thumb, up, out of the palm.
// Each row is [height, centre, depth offset, half-width, half-depth].
const arm=[
  [0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],
  [2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],
  [4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],
  [5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],
  [5.91,-.29,-.655,1.985,.41]
]

// Centrelines from base to distal pad, then tip. The outer digits fold in
// more tightly; the opposable thumb takes a separate sweep across the bowl.
const digits=[
  [[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],
  [[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],
  [[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],
  [[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],
  [[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]
]
// Alternate flared joints and pinched shafts; keep a blunt, oblique pad.
const rings=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]]
const widths=[.39,.449,.469,.433,.539]
const vector=(x,y,z)=>new T.Vector3(x,y,z)
function cage(sea){
  const points=[],faces=[],rows=[]
  function point(x,y,z,t=0,u=0,v=0){points.push(x,y,z,t,u,v);return points.length/6-1}
  function join(bottom,top,opening=false){
    for(let j=0;j<top.length;j++){
      if(opening && (j===8||j===9))continue
      const b=(j+1)%top.length
      faces.push(bottom[j],bottom[b],top[b],top[j])
    }
  }
  function cap(row,centre,base=false){
    for(let j=0;j<row.length;j+=2){
      const a=row[j],b=row[j+1],c=row[(j+2)%row.length]
      if(base)faces.push(c,b,a,centre)
      else faces.push(a,b,c,centre)
    }
  }
  for(const [i,[h,x,z,w,r]] of arm.entries()){
    const row=[], palm=smooth(3,5.31,h), distal=smooth(4.57,5.9,h)
    for(let j=0;j<20;j++){
      if(i===6&&j===9){row.push(null);continue} // centre of the thumb opening
      const a=(j-4)*PI/10, b=j<=8?j:j===9?8:j===19?0:18-j
      const side=(b-4)/4, front=j<=8?1:j>=10&&j<=18?-1:0
      const edge=!front?1:abs(side)===1?.83:1
      // Cup in both directions. Stagger the metacarpal heads and their webs.
      const fx=x+w*((1-palm)*sin(a)+palm*side*(front?.975:1.03))
      const fy=h+distal*(-.295*side*side+.185*side+(b%2?.108:-.05))
      const dz=r*((1-palm)*cos(a)+palm*edge*front)
      const fz=z+dz+side*side*palm*(.426-.181*side)+distal*front*(b%2?.105:-.074)
      row.push(point(fx,fy,fz))
    }
    if(i)join(rows[i-1],row,i===6||i===7)
    else cap(row,point(0,0,0),true)
    rows.push(row)
  }
  const last=rows.at(-1),web=[last[19]]
  for(let i=2;i<=6;i+=2){
    const a=last[i]*6,b=last[18-i]*6
    // The commissure slopes down towards the palm, deepest beside the little finger.
    web.push(point(points[a],points[a+1]-(i===2?.202:i===4?.148:.175),.42*points[a+2]+.58*points[b+2]))
  }
  web.push(last[9])
  for(const [i,path] of digits.entries()){
    const j=i*2, thumb=i===4
    let prev=thumb?[rows[7][8],rows[6][8],rows[5][8],rows[5][9],rows[5][10],rows[6][10],rows[7][10],rows[7][9]]:
      [last[j],last[j+1],last[j+2],web[i+1],last[16-j],last[17-j],last[18-j],web[i]]
    const curve=new T.CatmullRomCurve3(path.map(([x,y,z],k)=>vector(
      x+(sea?0:(i-1.55)*.028*k),y,z+(sea?0:.036*k*k))))
    for(const [t,size] of rings){
      const centre=curve.getPointAt(t), axis=curve.getTangentAt(t)
      const side=vector(1,0,0)
      if(thumb)side.set(.65,-1+1.1*t,t*.87)
      const front=side.clone().cross(axis).normalize()
      side.crossVectors(axis,front)
      const row=[]
      for(let s=0;s<8;s++){
        const a=(s-1)*PI/4+(thumb?.285:.135*(i-1.7))*t
        const u=sin(a),v=cos(a), radius=widths[i]*size*(s%2?1.058:1.19)
        const p=centre.clone().addScaledVector(side,radius*u)
          .addScaledVector(front,radius*v*(v>0?1.11:.94-.115*smooth(.73,.92,t)))
          .addScaledVector(axis,.049*v*smooth(.75,.985,t))
        // Sign survives subdivision without interpolating IDs across the webs.
        row.push(point(p.x,p.y,p.z,thumb?-t:t,u,v))
      }
      join(prev,row);prev=row
    }
    const tip=curve.getPointAt(1).addScaledVector(curve.getTangentAt(1),.045)
    cap(prev,point(tip.x,tip.y,tip.z,thumb?-1.03:1.03,0,0))
  }
  return {points,faces}
}

// Displace the subdivided skin, not separate tubes or embossed line meshes.
// Return relief and a cavity mask for dark patina in the deeper folds.
const fingerJoints=[.421,.705],thumbJoints=[.365,.687]
function relief(x,y,z,t,u,v,thumb,low){
  let ridge=0,fold=0,shade=0,cutDepth=low?.035:.044
  if(t<.12){
    const front=smooth(-.39,.23,z+.67*smooth(3.57,5.7,y)),back=1-front
    const wrist=bell((y-3.3)/1.3)
    const palm=smooth(3.22,4.15,y)*(1-smooth(5.2,5.9,y))
    // Thenar and hypothenar pads surrounding the palm hollow.
    const arc=.17+.455*(y-4.29)**2+.016*sin(9*y)
    const hollow=bell((x+.22)/.84)*bell((y-4.86)/.68)
    ridge+=front*palm*(.31*bell((x-arc-.55)/.68)+.203*bell((x+1.16+.24*(y-4.3))/.485)-.137*hollow)
    // Opponens sweeps obliquely out of the heel into the thumb, rather than
    // a round cushion stuck on the palm. Leave a saddle below the index.
    ridge+=front*(.139*bell((x-.56-1.08*(y-3.74))/.54)*bell((y-4.14)/.67)
      -.087*bell((x-1.42)/.335)*bell((y-5.06)/.36))
    shade=front*(.42*hollow+.57*bell((x-1.44)/.47)*bell((y-5.24)/.6))
    // Low meshes have ~12 cm palm spacing: widen fine cuts to avoid spikes.
    const cut=low?.085:.059
    fold+=front*palm*(bell((x-arc+.05)/cut)+.41*bell((x-arc+.173)/(.82*cut)))
    // The main creases branch but never form a complete band around the hand.
    const line=y-4.88-.325*x+.086*x*x+.026*sin(6*x)
    fold+=front*bell((x+.7)/1.08)*bell((y-5.19+.069*x-.13*x*x)/cut)
    fold+=front*bell((x-.1)/1.12)*(bell(line/cut)+.49*bell((line-.14+.12*x)/(.84*cut)))
    fold+=front*bell((x+.32)/.37)*bell((x+.4-.21*(y-4.39)**2)/cut)*bell((y-4.3)/.64)*.53
    fold+=front*bell(x/.85)*(bell((y-3.49-.083*x*x-.081*x)/cut)+.68*bell((y-3.28+.074*x)/cut))
    // Broad, staggered volar lobes under the four finger roots.
    if(front&&y>4.66){
      const dx=x+.285,dy=y-5.56+.083*dx*dx-.092*dx
      ridge+=front*bell(dy/.237)*(.082-.048*cos(6.47*dx))*smooth(4.66,5.18,y)
    }
    // Flexor cords, the styloid and dorsal extensor fan.
    ridge+=wrist*(.096*front*bell((x+.16-.105*(y-3))/.164)+.074*bell((x-.41+.15*(y-3))/.136))
    ridge+=.126*bell((x+1.012)/.225)*bell((y-3.115)/.215)
    ridge+=.096*bell((x-1.14)/.24)*bell((y-3.29)/.278)
    ridge+=front*.082*bell((x+.694+.34*(y-3.5))/.247)*bell((y-3.62)/.5)
    ridge+=front*bell((y-1.89)/1.27)*(.066*bell((x-.69+.14*y)/.222)+.052*bell((x+.74-.172*y)/.115))
    if(back>0){
      for(let k=0;k<4;k++){
        const dx=x+.13-(k-1.65)*(.38+.226*(y-3.22))
        ridge+=back*(.067*bell(dx/.152)*bell((y-4.54)/1.61)+.118*bell(dx/.31)*bell((y-5.8+.043*x*x)/.24))
      }
      const vein=x+.46-.123*sin(3*y)-.053*sin(6.2*y)-.19*(y-3)
      ridge+=back*(.047*bell(vein/.074)*bell((y-3.16)/2.5)+.033*bell((vein+.64*(y-4.3))/.062)*bell((y-4.88)/.61))
    }
    const fade=1-smooth(0,.12,t)
    ridge*=fade;fold*=fade;shade*=fade
  }
  if(t>.04){
    const pad=smooth(.01,.71,v),dorsal=smooth(.1,.62,-v)
    const a=t+.034*u*u-.012*u+.004*sin(18*x)
    // Keep the original spread across the outside of the two edge digits.
    const inner=1-(thumb?smooth(2.04,2.32,x):smooth(1.84,2.13,-x))
    const widen=low?.009*inner:0
    cutDepth=T.MathUtils.lerp(.049,cutDepth,inner)
    for(let i=0;i<2;i++){
      const joint=thumb?T.MathUtils.lerp(fingerJoints[i],thumbJoints[i],inner):fingerJoints[i]
      const d=a-joint
      fold+=pad*(bell(d/(.017+widen))+.45*bell((d-.048)/(.014+widen)))
      fold+=.39*dorsal*(bell((d+.035)/(.012+widen))+bell((d-.017)/(.013+widen)))
      ridge+=(.052*dorsal+.022*u*u)*bell(d/.044)
    }
    // Give the broad thumb one uninterrupted basal pad. Taper the sides
    // of the proximal phalanges and roll the middle pads into the creases.
    const root=bell((t-.245)/.107),middle=bell((t-.56)/.089)
    fold+=.8*pad*bell((a-.121)/(.019+widen))*(thumb?1-inner:1)
    ridge+=pad*(.051*bell((t-.861)/.083)+.025*bell((t-.29)/.093))
    ridge+=inner*(pad*((thumb?.074:.025)*root+.048*middle)-u*u*(thumb?.012:.033)*root)
    // Partial sky occlusion by the neighbouring digit; no dark band round
    // the exposed sides of the little finger or index.
    const inward=thumb?-u:u*(x+.3)<0?abs(u):abs(u)*(1-smooth(.7,1.38,abs(x+.3)))
    shade+=smooth(.03,.14,t)*(1-smooth(.15,.58,t))*smooth(.1,.83,inward)
    // Rounded rectangular nail plates with a recessed cuticle and free edge.
    if(dorsal&&t>.735){
      const q=((u/(thumb?.63:.564))**4+((t-.867+.009*u*u)/.087)**4)**.25
      ridge+=dorsal*.033*(1-smooth(.82,1.05,q))
      fold+=dorsal*.72*bell((q-1.07)/.129)
    }
  }
  return [ridge-cutDepth*fold,Math.min(1,shade+.68*fold)]
}

function sculpture(sea,low){
  let model=refine(refine(cage(sea)))
  if(!low)model=refine(model)
  const {points,faces}=model,n=points.length/6
  // Two normalized bytes per vertex instead of an RGB float albedo. Recess
  // and exposed relief drive pigment, roughness and indirect light together.
  const geo=new T.BufferGeometry(),pos=new Float32Array(n*3),surface=new Uint8Array(n*2)
  const indices=new Uint16Array(faces.length*1.5)
  for(let i=0,j=0;i<faces.length;i+=4){
    const a=faces[i],b=faces[i+1],c=faces[i+2],d=faces[i+3]
    indices[j++]=a;indices[j++]=b;indices[j++]=c
    indices[j++]=c;indices[j++]=d;indices[j++]=a
  }
  for(let i=0;i<n;i++)for(let j=0;j<3;j++)pos[3*i+j]=points[6*i+j]
  geo.setIndex(new T.BufferAttribute(indices,1))
  geo.setAttribute('position',new T.BufferAttribute(pos,3))
  geo.computeVertexNormals()
  const normal=geo.attributes.normal.array
  let top=0
  for(let i=0;i<n;i++){
    const k=3*i,x=pos[k],y=pos[k+1],z=pos[k+2]
    const digit=points[2*k+3],t=abs(digit)
    const [depth,shade]=relief(x,y,z,t,points[2*k+4],points[2*k+5],digit<0,low)
    const mottling=sin(4*x+3*y+sin(8*z))*sin(5*z-4*y)+.52*cos(11*x+9*y)*sin(12*z+3*x)
    // Fade displacement inside the narrow return of each web.
    const web=smooth(5.12,5.44,y)*(1-smooth(.025,.128,t))
    const d=(depth+.012*mottling+.004*sin(27*x+11*z)*cos(21*y-7*z))*smooth(.06,.4,y)*(1-web)
    // Shorter forearm on the plaza casting; retain full palm proportions.
    const width=sea?1:.735
    // Shift weight over the radial styloid, then fan the palm back to the
    // ulnar side. Bend after sculpting so the tendons follow the silhouette.
    const bend=(sea?1:.53)*(.241*smooth(0,3.46,y)-.65*smooth(3.37,6.69,y))
    pos[k]=(sea?-1:1)*width*(z+d*normal[k+2]-.22*smooth(3.22,6.3,y))
    pos[k+1]=y+d*normal[k+1]-(sea?0:1.26*smooth(0,3.67,y))
    pos[k+2]=width*(x+d*normal[k]+bend)
    top=Math.max(top,pos[k+1])
    const rootShadow=web*smooth(5.42,5.9,y)*smooth(-.28,.62,cos((x+.29)*6.48))*(1-smooth(1.5,1.92,abs(x+.29)))
    const cavity=Math.min(1,shade+.67*rootShadow+.78*(1-smooth(0,.165,y)))
    surface[i*2]=Math.round(255*cavity)
    surface[i*2+1]=Math.round(255*(1-cavity)*smooth(.009,.114,depth+.023*mottling+.037*smooth(.78,.925,t)))
  }
  // Mirroring the land cast reverses its winding.
  if(!sea)for(let i=0;i<indices.length;i+=3){const a=indices[i];indices[i]=indices[i+1];indices[i+1]=a}
  const scale=(sea?8.5:5.5)/top
  for(let i=1;i<pos.length;i+=3)pos[i]*=scale
  geo.setAttribute('castSurface',new T.BufferAttribute(surface,2,true))
  geo.computeVertexNormals()
  return geo
}

// Tileable 3D grain follows the cast through every web without UV seams.
function bronze({sun=vector(.876,.065,.477),clock=new T.Uniform(0),solarRGB=new T.Uniform(new T.Color(1,.48,.19))}){
  const data=new Uint8Array(32**3)
  let seed=713
  for(let i=0;i<data.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    data[i]=seed>>>24
  }
  const noise=new T.Data3DTexture(data,32,32,32)
  noise.format=T.RedFormat
  noise.wrapS=noise.wrapT=noise.wrapR=T.RepeatWrapping
  noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter
  noise.generateMipmaps=true;noise.needsUpdate=true
  const mat=new T.MeshStandardMaterial({metalness:.74,roughness:.39})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.castNoise=new T.Uniform(noise)
    shader.uniforms.castSun=new T.Uniform(sun)
    shader.uniforms.castTime=clock
    shader.uniforms.castTint=solarRGB
    // Both transforms rotate about Y only. Keep the grain in casting space,
    // with world elevation and an exposure mask for salt on upper ledges.
    const varyings='varying vec4 castPos; varying vec4 castWear;\n'
    shader.vertexShader=swell+'uniform float castTime; attribute vec2 castSurface;\n'+varyings+shader.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`)
    shader.fragmentShader=varyings+`
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform vec3 castTint;
    `+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float cavity=castWear.x,wear=castWear.y,marine=castPos.w;
        float ledge=smoothstep(.04,.82,castWear.z);
        float bloom=texture(castNoise,castPos.xyz*vec3(.107,.056,.107)).r-.5;
        float runs=texture(castNoise,castPos.xyz*vec3(.77,.082,.77)+.049*bloom).r-.5;
        float grain=texture(castNoise,castPos.xyz*1.41+.052*runs).r-.5;
        float pits=texture(castNoise,castPos.xyz*5.9).r-.5;
        // Streaks collect in recesses, but the raised bronze stays burnished.
        float stain=bloom+.58*runs+.46*grain+.34*pits+.12*marine+.21*cavity-.17*wear;
        float tarnish=smoothstep(-.04,.42,stain);
        float polish=wear*(1.-.8*tarnish);
        float spray=castPos.y+2.7+.37*bloom+.26*runs+.18*grain;
        float brine=1.-smoothstep(.44,1.22,spray);
        float wet=1.-smoothstep(.045,.49,spray-castWear.w);
        float crystals=smoothstep(-.08,.43,grain+pits+.69*runs);
        float crust=(1.-wet)*crystals*(.76*brine+.22*ledge*(.29+.71*marine));
        vec3 alloy=vec3(.173,.093,.047)+vec3(.10,.069,.032)*polish;
        vec3 oxide=mix(vec3(.047,.098,.086),vec3(.086,.194,.164),smoothstep(.22,.63,stain));
        vec3 coating=mix(alloy,oxide,tarnish);
        coating*=clamp(1.+.28*bloom+.33*runs+.39*grain+.52*pits-.12*cavity-.14*wet,.56,1.58);
        diffuseColor.rgb*=mix(coating,vec3(.36,.333,.263),crust);`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor+=.188*tarnish+.075*cavity+.095*grain+.112*pits+.21*crust-.084*polish;
        roughnessFactor=mix(roughnessFactor,.194+.072*tarnish+.044*grain,wet);`)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
        metalnessFactor=(metalnessFactor+.116*polish-.448*tarnish)*(1.-crust)*(1.-.2*wet);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        // Surface gradient in metres. Mips suppress subpixel pores and the
        // tangent-plane projection keeps bumps attached at grazing angles.
        float relief=(.0021*runs+.0026*grain+.0012*pits+.002*crust)*(1.-.62*wet);
        vec3 du=-dFdx(vViewPosition),dv=-dFdy(vViewPosition);
        vec3 r1=cross(dv,normal),r2=cross(normal,du);
        float det=dot(du,r1);
        vec3 slope=(dFdx(relief)*r1+dFdy(relief)*r2)*sign(det);
        normal=normalize(max(abs(det),1.e-9)*normal-slope);`)
      .replace('#include <aomap_fragment>',`#include <aomap_fragment>
        // Occlude the sky under curled fingers, not the moving direct sun.
        reflectedLight.indirectDiffuse*=1.-.33*cavity;
        reflectedLight.indirectSpecular*=1.-.42*cavity;`)
      .replace('#include <opaque_fragment>',`// Glancing light off the rough cast, only towards the dawn.
        vec3 keyDir=normalize(mat3(viewMatrix)*castSun);
        float beam=smoothstep(-.00465,.008,castSun.y);
        float backlight=beam*smoothstep(.945,.9995,-dot(geometryViewDir,keyDir));
        float grazing=pow4(1.-saturate(dot(normal,geometryViewDir)));
        float edge=backlight*grazing*smoothstep(-.365,.072,dot(normal,keyDir));
        // Light scattered in the last few metres veils the silhouette close to the sun.
        float veil=beam*exp(-32.*length(geometryViewDir+keyDir));
        outgoingLight+=vec3(.008,.009,.011)*backlight*(1.+.41*bloom+.35*grain-.32*cavity);
        vec3 tint=mix(castTint,vec3(1.,.73,.56),.19);
        outgoingLight+=tint*(.093*veil+.59*edge*(1.+grain+.67*wet+.28*polish-.43*cavity));
        #include <opaque_fragment>`)
  }
  mat.addEventListener('dispose',()=>noise.dispose())
  return mat
}

export function hands(scene,low,lighting={}){
  const material=bronze(lighting)
  function place(sea,x,y,z,yaw){
    const mesh=new T.Mesh(sculpture(sea,low),material)
    mesh.name=sea?'Homigot • Sea right hand':'Homigot • Land left hand'
    mesh.castShadow=mesh.receiveShadow=true
    mesh.position.set(x,y,z);mesh.rotation.y=yaw
    scene.add(mesh)
    return mesh
  }
  place(false,0,.72,0,-.21)
  return place(true,120.77,-3.04,1.79,-.275)
}
