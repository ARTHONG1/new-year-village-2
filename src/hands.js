import * as T from 'three'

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
  [0,0,0,1.45,1.2],[.1,0,0,1.43,1.18],[1.24,.08,.04,1.26,1.01],
  [2.56,.12,.12,1.12,.8],[3.12,.1,.11,1.16,.77],[3.57,.08,.05,1.14,.71],
  [4.09,.03,-.08,1.47,.77],[4.69,-.06,-.28,1.72,.71],
  [5.34,-.17,-.48,1.86,.58],[5.86,-.22,-.57,1.93,.45],
  [6.13,-.22,-.54,1.93,.42]
]

// Centrelines from base to distal pad, then tip. The outer digits fold in
// more tightly; the opposable thumb takes a separate sweep across the bowl.
const digits=[
  [[-1.72,5.78,-.03],[-2.11,6.57,.27],[-2.18,7.05,.73],[-2.04,7.32,1.29]],
  [[-.78,6.04,-.43],[-1.04,7.09,-.1],[-1.14,7.78,.43],[-1.07,8.12,1.12]],
  [[.22,6.15,-.56],[.19,7.34,-.31],[.12,8.12,.23],[.04,8.53,.95]],
  [[1.2,6.08,-.31],[1.55,7.11,-.03],[1.71,7.74,.55],[1.65,8.04,1.26]],
  [[2.2,4.13,.1],[2.35,5.14,.68],[2.43,5.98,1.22],[2.35,6.76,1.65]]
]
const rings=[[.135,1.04],[.29,.94],[.425,1.02],[.55,.895],[.705,.92],[.805,.88],[.912,.795],[.981,.53]]
const widths=[.391,.449,.477,.467,.556]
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
    const row=[], palm=smooth(3,5.5,h), distal=smooth(4.6,6.1,h)
    for(let j=0;j<20;j++){
      if(i===6&&j===9){row.push(null);continue} // centre of the thumb opening
      const a=(j-4)*PI/10, b=j<=8?j:j===9?8:j===19?0:18-j
      const side=(b-4)/4, front=j<=8?1:j>=10&&j<=18?-1:0
      const edge=!front?1:abs(side)===1?.83:1
      // Cup in both directions. Stagger the metacarpal heads and their webs.
      const fx=x+w*((1-palm)*sin(a)+palm*side*(front?.975:1.03))
      const fy=h+distal*(-.29*side*side+.16*side+(b%2?.065:0))
      const dz=r*((1-palm)*cos(a)+palm*edge*front)
      const fz=z+dz+side*side*palm*(.32-.145*side)+distal*front*(b%2?.09:-.055)
      row.push(point(fx,fy,fz))
    }
    if(i)join(rows[i-1],row,i===6||i===7)
    else cap(row,point(0,0,0),true)
    rows.push(row)
  }
  const last=rows.at(-1),web=[last[19]]
  for(let i=2;i<=6;i+=2){
    const a=last[i]*6,b=last[18-i]*6
    web.push(point(points[a],points[a+1]-.13,(points[a+2]+points[b+2])*.5))
  }
  web.push(last[9])
  for(const [i,path] of digits.entries()){
    const j=i*2, thumb=i===4
    let prev=thumb?[rows[7][8],rows[6][8],rows[5][8],rows[5][9],rows[5][10],rows[6][10],rows[7][10],rows[7][9]]:
      [last[j],last[j+1],last[j+2],web[i+1],last[16-j],last[17-j],last[18-j],web[i]]
    const curve=new T.CatmullRomCurve3(path.map(([x,y,z],k)=>vector(
      x+(sea?0:(i-1.55)*.038*k),y,z+(sea?0:.042*k*k))))
    for(const [t,size] of rings){
      const centre=curve.getPointAt(t), axis=curve.getTangentAt(t)
      const side=vector(1,0,0)
      if(thumb)side.set(.65,-1+1.1*t,t*.87)
      const front=side.clone().cross(axis).normalize()
      side.crossVectors(axis,front)
      const row=[]
      for(let s=0;s<8;s++){
        const a=(s-1)*PI/4+(thumb?.24:.095*(i-1.6))*t
        const u=sin(a),v=cos(a), radius=widths[i]*size*(s%2?1.075:1.14)
        const p=centre.clone().addScaledVector(side,radius*u).addScaledVector(front,radius*v*(v>0?1.05:.94))
        row.push(point(p.x,p.y,p.z,t,u,v))
      }
      join(prev,row);prev=row
    }
    const tip=curve.getPointAt(1).addScaledVector(curve.getTangentAt(1),.045)
    cap(prev,point(tip.x,tip.y,tip.z,1.03,0,0))
  }
  return {points,faces}
}

// Displace the subdivided skin, not separate tubes or embossed line meshes.
// Return relief and a cavity mask for dark patina in the deeper folds.
function relief(x,y,z,t,u,v){
  let ridge=0,fold=0
  if(t<.12){
    const front=smooth(-.42,.17,z+.24*(y-3.5)),back=1-front
    const wrist=bell((y-3.3)/1.3)
    const palm=smooth(3.22,4.2,y)*(1-smooth(5.42,6.13,y))
    // Thenar and hypothenar pads surrounding the palm hollow.
    const arc=.23+.34*(y-4.34)**2
    ridge+=front*palm*(.29*bell((x-arc-.5)/.61)+.19*bell((x+1.18)/.47)-.12*bell((x+.26)/.61))
    fold+=front*palm*(.95*bell((x-arc+.05)/.061)+.48*bell((x-arc+.155)/.047))
    fold+=front*bell((x+.59)/1.07)*bell((y-5.45+.11*x-.095*x*x)/.054)
    fold+=front*bell((x-.1)/1.13)*bell((y-5.02-.34*x+.056*x*x)/.056)
    fold+=front*bell(x/.85)*(bell((y-3.49-.072*x*x-.064*x)/.052)+.62*bell((y-3.28+.073*x)/.052))
    // Flexor cords, the styloid and dorsal extensor fan.
    ridge+=wrist*(.084*front*bell((x+.16-.105*(y-3))/.153)+.06*bell((x-.41+.15*(y-3))/.116))
    ridge+=.09*bell((x+1.012)/.225)*bell((y-3.15)/.26)
    if(back>0){
      for(let k=0;k<4;k++){
        const dx=x+.13-(k-1.65)*(.38+.226*(y-3.22))
        ridge+=back*(.067*bell(dx/.152)*bell((y-4.54)/1.61)+.118*bell(dx/.31)*bell((y-5.8+.043*x*x)/.24))
      }
      const vein=x+.46-.123*sin(3*y)-.053*sin(6.2*y)-.19*(y-3)
      ridge+=back*(.047*bell(vein/.074)*bell((y-3.16)/2.5)+.033*bell((vein+.64*(y-4.3))/.062)*bell((y-4.88)/.61))
    }
    const fade=1-smooth(0,.12,t)
    ridge*=fade;fold*=fade
  }
  if(t>.04){
    const pad=smooth(.01,.71,v),dorsal=smooth(.1,.62,-v)
    const a=t+.029*u*u-.008*u
    for(const joint of [.421,.705]){
      const d=a-joint
      fold+=pad*(bell(d/.017)+.45*bell((d-.048)/.014))
      fold+=.39*dorsal*(bell((d+.035)/.012)+bell((d-.017)/.013))
      ridge+=.043*dorsal*bell(d/.044)
    }
    fold+=.8*pad*bell((a-.121)/.019)
    ridge+=.036*pad*bell((t-.861)/.083)
    // Rounded rectangular nail plates with a recessed cuticle and free edge.
    if(dorsal&&t>.735){
      const q=((u/.564)**4+((t-.867)/.087)**4)**.25
      ridge+=dorsal*.033*(1-smooth(.82,1.05,q))
      fold+=dorsal*.72*bell((q-1.07)/.129)
    }
  }
  return [ridge-.04*fold,fold]
}

function sculpture(sea,low){
  let model=refine(refine(cage(sea)))
  if(!low)model=refine(model)
  const {points,faces}=model,n=points.length/6
  const geo=new T.BufferGeometry(),pos=new Float32Array(n*3),colors=new Float32Array(n*3)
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
    const [depth,fold]=relief(x,y,z,points[2*k+3],points[2*k+4],points[2*k+5])
    const mottling=sin(4*x+3*y+sin(8*z))*sin(5*z-4*y)+.52*cos(11*x+9*y)*sin(12*z+3*x)
    // Fade displacement inside the narrow return of each web.
    const web=smooth(5.25,5.62,y)*(1-smooth(.025,.13,points[2*k+3]))
    const d=(depth+.012*mottling+.004*sin(27*x+11*z)*cos(21*y-7*z))*smooth(.06,.4,y)*(1-web)
    // Shorter forearm on the plaza casting; retain full palm proportions.
    const width=sea?1:.758
    pos[k]=(sea?-1:1)*width*(z+d*normal[k+2])
    pos[k+1]=y+d*normal[k+1]-(sea?0:1.26*smooth(0,3.67,y))
    pos[k+2]=width*(x+d*normal[k])
    top=Math.max(top,pos[k+1])
    const salt=sea?1-smooth(.33,1.7,y+.08*mottling):0
    const dark=(1-.46*Math.min(1,fold))*(.96+.105*mottling)*(1-.48*salt)*(.74+.26*smooth(0,.42,y))
    const oxide=smooth(-.55,1.37,mottling*.55+sin(x*6+z*4+.7*sin(3*y))*.52+(sea?.4:0))
    colors[k]=dark*(.205-.136*oxide)
    colors[k+1]=dark*(.137+.052*oxide)
    colors[k+2]=dark*(.084+.091*oxide)
  }
  // Mirroring the land cast reverses its winding.
  if(!sea)for(let i=0;i<indices.length;i+=3){const a=indices[i];indices[i]=indices[i+1];indices[i+1]=a}
  const scale=(sea?8.5:5.5)/top
  for(let i=1;i<pos.length;i+=3)pos[i]*=scale
  geo.setAttribute('color',new T.BufferAttribute(colors,3))
  geo.computeVertexNormals()
  return geo
}

// Tileable 3D grain follows the cast through every web without UV seams.
function bronze(){
  const data=new Uint8Array(32**3)
  let seed=713
  for(let i=0;i<data.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    data[i]=seed>>>24
  }
  const noise=new T.Data3DTexture(data,32,32,32)
  noise.format=T.RedFormat
  noise.wrapS=noise.wrapT=noise.wrapR=T.RepeatWrapping
  noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipMapLinearFilter
  noise.generateMipmaps=true;noise.needsUpdate=true
  const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.43,roughness:.48})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.castNoise={value:noise}
    shader.vertexShader='varying vec3 castPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncastPos=position;')
    shader.fragmentShader='varying vec3 castPos; uniform highp sampler3D castNoise;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float bloom=texture(castNoise,castPos*vec3(.47,.19,.47)).r-.5;
        float grain=texture(castNoise,castPos*3.6).r-.5;
        float pits=texture(castNoise,castPos*9.1).r-.5;
        float tarnish=smoothstep(.08,.46,bloom+.62*grain+.42*pits);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.49,1.14,1.32),tarnish);
        diffuseColor.rgb*=1.+.43*bloom+.41*grain+.53*pits;`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor+=.16*tarnish+.11*grain+.09*pits;`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        float relief=.048*grain+.059*pits;
        normal=normalize(normal-vec3(dFdx(relief),dFdy(relief),0.));`)
  }
  mat.addEventListener('dispose',()=>noise.dispose())
  return mat
}

export function hands(scene,low){
  const material=bronze()
  function place(sea,x,y,z,yaw){
    const mesh=new T.Mesh(sculpture(sea,low),material)
    mesh.name=sea?'Homigot • Sea right hand':'Homigot • Land left hand'
    mesh.castShadow=mesh.receiveShadow=true
    mesh.position.set(x,y,z);mesh.rotation.y=yaw
    scene.add(mesh)
    return mesh
  }
  place(false,0,.72,0,-.21)
  return place(true,120.77,-2.44,1.79,-.18)
}
