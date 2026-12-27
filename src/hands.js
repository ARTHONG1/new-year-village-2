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
  [0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],
  [2.53,.12,.15,1.14,.81],[3.04,.11,.15,1.17,.74],[3.54,.08,.05,1.08,.665],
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
    web.push(point(points[a],points[a+1]-.13,(points[a+2]+points[b+2])*.5))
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
    const front=smooth(-.39,.23,z+.67*smooth(3.57,5.7,y)),back=1-front
    const wrist=bell((y-3.3)/1.3)
    const palm=smooth(3.22,4.15,y)*(1-smooth(5.2,5.9,y))
    // Thenar and hypothenar pads surrounding the palm hollow.
    const arc=.17+.455*(y-4.29)**2+.016*sin(9*y)
    ridge+=front*palm*(.328*bell((x-arc-.55)/.63)+.18*bell((x+1.21)/.42)-.138*bell((x+.29)/.61))
    fold+=front*palm*(bell((x-arc+.05)/.061)+.41*bell((x-arc+.173)/.048))
    // The main creases branch but never form a complete band around the hand.
    const line=y-4.88-.325*x+.086*x*x+.026*sin(6*x)
    fold+=front*bell((x+.7)/1.08)*bell((y-5.19+.069*x-.13*x*x)/.054)
    fold+=front*bell((x-.1)/1.12)*(bell(line/.059)+.49*bell((line-.14+.12*x)/.05))
    fold+=front*bell((x+.32)/.37)*bell((x+.4-.21*(y-4.39)**2)/.054)*bell((y-4.3)/.64)*.53
    fold+=front*bell(x/.85)*(bell((y-3.49-.083*x*x-.081*x)/.064)+.68*bell((y-3.28+.074*x)/.061))
    // Flexor cords, the styloid and dorsal extensor fan.
    ridge+=wrist*(.084*front*bell((x+.16-.105*(y-3))/.153)+.06*bell((x-.41+.15*(y-3))/.116))
    ridge+=.105*bell((x+1.012)/.225)*bell((y-3.15)/.235)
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
    ridge*=fade;fold*=fade
  }
  if(t>.04){
    const pad=smooth(.01,.71,v),dorsal=smooth(.1,.62,-v)
    const a=t+.034*u*u-.012*u+.004*sin(18*x)
    for(const joint of [.421,.705]){
      const d=a-joint
      fold+=pad*(bell(d/.017)+.45*bell((d-.048)/.014))
      fold+=.39*dorsal*(bell((d+.035)/.012)+bell((d-.017)/.013))
      ridge+=(.052*dorsal+.022*u*u)*bell(d/.044)
    }
    fold+=.8*pad*bell((a-.121)/.019)
    ridge+=.051*pad*bell((t-.861)/.083)+.025*pad*bell((t-.29)/.093)
    // Rounded rectangular nail plates with a recessed cuticle and free edge.
    if(dorsal&&t>.735){
      const q=((u/.564)**4+((t-.867)/.087)**4)**.25
      ridge+=dorsal*.033*(1-smooth(.82,1.05,q))
      fold+=dorsal*.72*bell((q-1.07)/.129)
    }
  }
  return [ridge-.049*fold,fold]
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
    const web=smooth(5.12,5.44,y)*(1-smooth(.025,.128,points[2*k+3]))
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
    const hollow=bell((x+.22)/.95)*bell((y-4.86)/.68)*smooth(-.56,.06,z)
    const dark=(sea?.72:1.15)*(1-.51*Math.min(1,fold))*(1-.26*hollow)*(1+.085*mottling)
    const oxide=smooth(-.29,1.45,mottling*.53+sin(5*x+4*z+.71*sin(2*y))*.48+(sea?.26:0))
    colors[k]=dark*(.123-.083*oxide)
    colors[k+1]=dark*(.075+.023*oxide)
    colors[k+2]=dark*(.045+.05*oxide)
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
function bronze({sun=vector(.876,.065,.477),clock=new T.Uniform(0)}){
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
  const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.64,roughness:.415})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.castNoise=new T.Uniform(noise)
    shader.uniforms.castSun=new T.Uniform(sun)
    shader.uniforms.castTime=clock
    // World height distinguishes the two casts without splitting the material.
    shader.vertexShader='varying vec3 castPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ncastPos=position; castPos.y+=modelMatrix[3].y;')
    shader.fragmentShader=`varying vec3 castPos;
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform float castTime;
    `+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float bloom=texture(castNoise,castPos*vec3(.133,.071,.133)).r-.5;
        float runs=texture(castNoise,castPos*vec3(.87,.103,.87)+.067*bloom).r-.5;
        float grain=texture(castNoise,castPos*1.51).r-.5;
        float pits=texture(castNoise,castPos*5.9).r-.5;
        float tarnish=smoothstep(.08,.53,bloom+.49*runs+.6*grain+.36*pits);
        float spray=castPos.y+2.7+.37*bloom+.26*runs+.18*grain;
        float brine=1.-smoothstep(.44,1.22,spray);
        float wet=1.-smoothstep(.04,.54,spray-.062*sin(castTime*(668.*6.2831853/2400.)+castPos.x*3.2));
        float crust=brine*(1.-wet)*smoothstep(-.22,.48,grain+pits+.7*runs);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.53,1.13,1.19),tarnish);
        diffuseColor.rgb*=1.+.34*bloom+.26*runs+.4*grain+.55*pits-.26*wet;
        diffuseColor.rgb+=vec3(.17,.164,.128)*crust;`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor+=.149*tarnish+.137*grain+.094*pits+.21*crust-.18*wet;`)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
        metalnessFactor*=1.-.39*tarnish-.53*crust;`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        float relief=.047*runs+.093*grain+.11*pits+.074*crust;
        vec3 gradient=vec3(dFdx(relief),dFdy(relief),0.);
        normal=normalize(normal-gradient);`)
      .replace('#include <opaque_fragment>',`// Glancing light off the rough cast, only towards the dawn.
        vec3 keyDir=normalize(mat3(viewMatrix)*castSun);
        float beam=smoothstep(-.00465,.008,castSun.y);
        float backlight=beam*smoothstep(.945,.9995,-dot(geometryViewDir,keyDir));
        float grazing=pow(1.-saturate(dot(normal,geometryViewDir)),4.25);
        float edge=backlight*grazing*smoothstep(-.365,.072,dot(normal,keyDir));
        // Light scattered in the last few metres veils the silhouette close to the sun.
        float veil=beam*exp(-32.*length(geometryViewDir+keyDir));
        outgoingLight+=vec3(.008,.009,.011)*backlight*(1.+.41*bloom+.35*grain);
        vec3 tint=mix(vec3(1.,.416,.079),vec3(1.,.86,.72),smoothstep(.05,.32,castSun.y));
        outgoingLight+=tint*(.093*veil+.74*edge*(1.+grain+.67*wet));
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
