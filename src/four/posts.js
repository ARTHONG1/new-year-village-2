import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {PI,sin,cos}=Math, turn=2*PI
const brass=0xe4ad5c, gold=0xffdb89, bronze=0x865635, patina=0x326261, dark=0x302622
// Local +Z faces the visitor. The last two planes are the actual shop walls,
// not the approach points. Widths of their double doors: 2.854 and 2.8375 m.
const sites=[
 ['astro',45,-.022,-51,0,'서양 점성술',0x153952],
 ['yi',74,-.012,17,-PI/2,'주역점',0x15423e],
 ['tarot',38.86,0,45,PI,'타로카드',0x5f233e],
 ['saju',11.45,0,45.45,PI,'사주팔자',0x6f3521]
]

// Four enamel inserts, no font download. An inset around each UV island
// leaves enough room for minification without picking up an adjacent sign.
function plates(low){
 if(typeof document==='undefined')return null
 const canvas=document.createElement('canvas'),k=low ? .75 : 1
 canvas.width=512*k;canvas.height=512*k
 const pen=canvas.getContext('2d')
 pen.scale(k,k)
 for(const [,,,,,title,ink] of sites){
  pen.fillStyle='#'+ink.toString(16);pen.fillRect(0,0,512,128)
  pen.strokeStyle='#efbe76';pen.lineWidth=2
  pen.beginPath()
  for(const [x,y] of [[18,25],[30,13],[482,13],[494,25],[494,103],[482,115],[30,115],[18,103]])pen.lineTo(x,y)
  pen.closePath();pen.stroke()
  for(const x of [56,456]){
   pen.beginPath()
   for(let i=0;i<16;i++){
    const r=i%2?6:i%4?12:23
    pen.lineTo(x+r*cos(i*PI/8),64+r*sin(i*PI/8))
   }
   pen.closePath();pen.fillStyle='#ffcf85';pen.fill()
  }
  pen.font='800 76px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
  pen.textAlign='center';pen.textBaseline='middle';pen.fillStyle='#fff2d3'
  pen.fillText(title,256,67,338);pen.translate(0,128)
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}

function finishes(low){
 // Cold, salt-pitted granite. A single seeded tile supplies albedo, relief
 // and a lower roughness in the dark wet pits. All maps stay on the client.
 const size=low?64:128, bits=new Uint8Array(size*size*4)
 let seed=51791
 for(let i=0;i<bits.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const u=seed>>>24,v=u<12?76:u>248?255:142+(u>>2)
  bits[i]=bits[i+1]=bits[i+2]=v;bits[i+3]=255
 }
 const granite=new T.DataTexture(bits,size,size)
 granite.wrapS=granite.wrapT=T.RepeatWrapping;granite.generateMipmaps=true
 granite.magFilter=T.LinearFilter;granite.minFilter=T.LinearMipmapLinearFilter;granite.needsUpdate=true
 const mat=props=>new T.MeshStandardMaterial({vertexColors:true,...props}),map=plates(low)
 const fibre=granite.clone()
 fibre.repeat.set(.065,1.31);fibre.needsUpdate=true
 return {
  stone:mat({map:granite,roughnessMap:granite,bumpMap:low?null:granite,bumpScale:.002,roughness:.86}),
  metal:mat({roughness:.39,metalness:.53,roughnessMap:granite}),
  wood:mat({map:fibre,roughness:.71}),
  paper:mat({map:fibre,roughness:.91,emissive:0xff8e32,emissiveIntensity:.25}),
  contact:new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}),
  enamel:mat({map,roughness:.58,emissive:0xffedd6,emissiveMap:map,emissiveIntensity:map ? .27 : 0})
 }
}

// One indexed draw per finish and moving part. Detail is appended to the
// same buffers so changing LOD never constructs or swaps meshes on a walk.
function makePost(root,id,low,{stone,metal,wood,paper,enamel,contact}){
 const [,,,,,title,ink]=sites[id], n=low?28:52, batches=new Map(),ranges=[],moving=[]
 let fine=false
 function put(m,c,g,x,y,z,rx=0,ry=0,rz=0){
  if(rz)g.rotateZ(rz)
  if(ry)g.rotateY(ry)
  if(rx)g.rotateX(rx)
  g.translate(x,y,z)
  const tint=new T.Color(c).multiplyScalar(255),rgb=new Uint8ClampedArray(g.attributes.position.count*3)
  if(m===wood||m===paper)tint.multiplyScalar(1.37)
  for(let i=0;i<rgb.length;i+=3)tint.toArray(rgb,i)
  g.setAttribute('color',new T.Uint8BufferAttribute(rgb,3,true))
  if(!batches.has(m))batches.set(m,{parts:[],coarse:0})
  const batch=batches.get(m)
  batch.parts.push(g)
  if(!fine)batch.coarse+=g.index.count
 }
 function flush(){
  for(const [m,{parts,coarse}] of batches){
   const g=parts.length===1?parts[0]:mergeGeometries(parts)
   const mesh=new T.Mesh(g,m)
   mesh.name=m===enamel?title:root.name+'-body'
   mesh.receiveShadow=true;mesh.castShadow=m!==enamel&&m!==paper
   if(g.index.count>coarse)ranges.push([mesh,coarse])
   g.computeBoundingSphere();root.add(mesh)
  }
  batches.clear();fine=false
 }
 const box=(m,c,x,y,z,w,h,d,...r)=>put(m,c,new T.BoxGeometry(w,h,d),x,y,z,...r)
 const drum=(m,c,x,y,z,a,b,h,sides=16,...r)=>put(m,c,new T.CylinderGeometry(a,b,h,sides),x,y,z,...r)
 const ring=(c,x,y,z,r,t,...angles)=>put(metal,c,new T.TorusGeometry(r,t,low?5:8,r<.2?n/2:n),x,y,z,...angles)
 const bead=(m,c,x,y,z,r)=>put(m,c,new T.SphereGeometry(r,r<.05?8:low?10:16,r<.05?5:low?6:10),x,y,z)
 // Contact at the base of the stonework, even between shadow-map updates.
 function footing(halfWidth,halfDepth,feet){
  const p=[],rgb=[],ix=[]
  for(const x of feet){
   const base=p.length/3
   for(const scale of [1,.65])for(let i=0;i<16;i++){
    const a=i*turn/16,bend=v=>x?Math.sign(v)*Math.sqrt(Math.abs(v)):v
    p.push(x+halfWidth*scale*bend(cos(a)),.004,halfDepth*scale*bend(sin(a)))
    rgb.push(.01,.008,.015,scale===1?0:.56)
    if(scale===1){
     const j=base+i,k=base+(i+1)%16
     ix.push(j,j+16,k,k,j+16,k+16)
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,4));g.setIndex(ix)
  root.add(new T.Mesh(g,contact))
 }
 function sign(y,z,w){
  const h=w/4
  box(wood,dark,0,y,z-.032,w+.04,h+.04,.064)
  box(metal,brass,0,y,z+.006,w+.013,h+.013,.017)
  const face=new T.PlaneGeometry(w,h),uv=face.attributes.uv
  for(let i=0;i<4;i++)uv.setY(i,(3-id+.035+.93*uv.getY(i))/4)
  put(enamel,enamel.map?0xffffff:ink,face,0,y,z+.017)
 }
 function lantern(x,y,z,r){
  const h=r*2.8
  drum(paper,0xffdd98,x,y,z,r*.94,r,h,8)
  for(const s of [-1,1]){
   drum(metal,bronze,x,y+s*h*.5,z,r*1.1,r*1.1,r*.29,8)
   drum(metal,brass,x,y+s*h*.59,z,r*.6,r*.87,r*.19,8)
  }
  for(let j=0;j<8;j++)box(metal,bronze,x+r*.96*cos(j*PI/4),y,z+r*.96*sin(j*PI/4),.012,h,.012)
 }
 function sky(){
  // Octagonal granite footing, turned bronze support and fixed horizon.
  footing(.674,.674,[0])
  for(const [y,h,a,b,c] of [[.067,.15,.64,.66,0x696966],[.165,.065,.543,.627,0xc8c4b9],[.445,.5,.499,.532,0x90959a],[.724,.066,.572,.545,0xd9d6ce]])
   drum(stone,c,0,y,0,a,b,h,8,0,PI/8)
  drum(metal,patina,0,.682,0,.528,.551,.04,8,0,PI/8)
  drum(metal,bronze,0,.797,0,.165,.393,.097,24)
  sign(.444,.515,1.044)
  const y=1.463,r=.594
  ring(brass,0,y,0,r,.032)
  ring(bronze,0,y,0,r+.037,.009)
  ring(gold,0,y,0,r+.016,.017,PI/2)
  put(metal,patina,new T.CylinderGeometry(r,r,.052,n,1,true),0,y,0)
  drum(metal,brass,0,y,0,.013,.013,1.31,8)
  bead(metal,patina,0,y,0,.144);ring(gold,0,y,0,.144,.009,1.92)
  for(const a of [-.71,.71])ring(brass,0,y,0,.145,.005,.32,a)
  for(const s of [-1,1]){
   bead(metal,brass,0,y+s*.611,0,.066)
   bead(metal,bronze,s*r,y,0,.049)
  }
  fine=true
  for(let i=0;i<60;i++){
   const a=i*turn/60
   box(metal,i%5?bronze:gold,r*sin(a),y+r*cos(a),.031,i%5?.007:.016,i%5?.023:.049,.006,0,0,-a)
  }
  for(let i=0;i<8;i++)drum(metal,brass,.456*cos(i*PI/4),.76,.456*sin(i*PI/4),.022,.022,.021,6)
  flush()
  // Each gimbal has its own local spindle; the brass planets travel with it.
  for(const [rad,tilt,phase] of [[.531,.46,.97],[.42,-.73,-.54]]){
   ring(brass,0,0,0,rad,.021);ring(gold,0,0,0,rad-.035,.006)
   bead(metal,gold,rad,0,0,.046);bead(metal,bronze,-rad,0,0,.033)
   flush()
   const arm=root.children.at(-1)
   arm.position.y=y;arm.name=root.name+'-orbit'
   moving.push([arm,tilt,phase])
  }
 }
 function shore(){
  // Low sea wall table. Its outer edge stays below eye level, with no
  // columns to interrupt the sun path. Twin stone stools carry the slab.
  footing(.33,.649,[-.779,.779])
  for(const s of [-1,1]){
   const x=s*.779
   box(stone,0x626366,x,.063,0,.53,.14,1.128)
   box(stone,0x939496,x,.405,0,.386,.58,.92)
   box(stone,0xb5b7b5,x,.676,0,.476,.09,1.045)
   box(metal,bronze,x,.17,0,.408,.049,.957)
  }
  box(wood,0x70432b,0,.697,.487,1.38,.348,.182)
  box(stone,0x545a5b,0,.808,0,2.15,.19,1.266)
  box(stone,0x899193,0,.924,0,2.216,.12,1.322)
  box(stone,0xbcc1bd,0,.993,0,2.17,.025,1.278)
  sign(.695,.641,1.136)
  // Red-lacquer compass, a ring of eight trigrams, three square-holed cash.
  drum(wood,0x773321,0,1.045,0,.51,.531,.08,8,0,PI/8)
  drum(wood,ink,0,1.084,0,.466,.466,.014,8,0,PI/8)
  ring(brass,0,1.094,0,.407,.01,PI/2);ring(brass,0,1.094,0,.241,.006,PI/2)
  lantern(.824,1.244,-.224,.122)
  drum(stone,0x4a4b4c,.824,1.048,-.224,.149,.167,.085,8)
  drum(wood,bronze,-.795,1.082,-.115,.17,.123,.155)
  drum(wood,dark,-.795,1.159,-.115,.152,.152,.006)
  ring(brass,-.795,1.155,-.115,.163,.009,PI/2)
  // Dry split stalks in the counting cup, bound with vermilion thread.
  for(let i=-4;i<=4;i++){
   const h=.328+.034*cos(i*2.19)
   drum(wood,i%2?0xe9bc77:0xffdf9f,-.795+i*.024,1.29,-.115+.02*sin(i),.007,.011,h,6,.16*sin(i*4),0,-.062*i)
  }
  drum(wood,0x9b2723,-.795,1.189,-.115,.082,.079,.034,12)
  fine=true
  for(let j=0;j<8;j++){
   const a=j*PI/4
   for(let i=0;i<3;i++){
    const split=j&(1<<i),r=.281+.04*i
    for(const d of split?[-.049,.049]:[0])box(metal,gold,r*sin(a)+d*cos(a),1.096,r*cos(a)-d*sin(a),split?.078:.176,.012,.017,0,a)
   }
  }
  for(let i=0;i<3;i++){
   const x=.126*sin(i*turn/3),z=.126*cos(i*turn/3)
   drum(metal,brass,x,1.102,z,.069,.07,.019,20)
   ring(gold,x,1.113,z,.063,.003,PI/2)
   box(wood,ink,x,1.113,z,.036,.004,.036,0,i+.3)
  }
 }
 function shop(tarot){
  // Shallow winter storm frames fit between the original sill, transom
  // and pull handles. Existing fascia text and cafe valance remain above.
  const stain=tarot?0x492535:0x663824,jamb=tarot?1.427:1.41875
  box(wood,stain,0,2.245,.134,3.655,.099,.104)
  box(metal,brass,0,2.293,.189,3.725,.015,.022)
  box(wood,stain,0,.179,.127,2*jamb,.106,.136)
  box(wood,stain,0,1.962,.108,jamb*2,.211,.126)
  sign(1.962,.207,2.308)
  for(const s of [-1,1]){
   box(wood,stain,s*jamb,1.205,.156,.149,2.046,.082)
   box(metal,brass,s*(jamb-.061),1.205,.204,.015,2.038,.019)
   // Two lit paper lanterns wired back to the rail, not hovering badges.
   const x=s*1.623
   drum(metal,bronze,x,2.053,.18,.011,.011,.332,8)
   lantern(x,1.767,.18,.117)
   drum(wood,tarot?0x95284d:0xb73423,x,1.47,.18,.017,.035,.206,8)
   if(tarot){
    box(wood,stain,s*.814,.594,.104,1.04,.312,.061)
    box(metal,brass,s*.814,.74,.14,1.047,.019,.017)
    box(wood,0x3e1927,s*.814,1.163,.066,1.035,.826,.054)
    for(let i=-1;i<=1;i++){
     const a=i*.47,cx=s*.814-.54*sin(a),cy=.883+.354*cos(a),z=.113+.025*i
     box(metal,gold,cx,cy,z,.285,.46,.018,0,0,a)
     box(wood,i?0x9a4262:0x205976,cx,cy,z+.013,.257,.431,.012,0,0,a)
     ring(brass,cx,cy,z+.023,.076,.008)
     box(metal,gold,cx,cy,z+.024,.063,.063,.008,0,0,PI/4)
     if(!i)for(const a of [0,PI/2])box(metal,gold,cx,cy,z+.029,.013,.199,.006,0,0,a)
    }
   }else{
    box(wood,0xb37b46,s*.81,1.072,.077,1.01,1.498,.046)
    box(paper,0xf1cd90,s*.81,1.072,.104,.943,1.409,.019)
    for(let i=0;i<=5;i++)box(wood,stain,s*(.345+i*.186),1.072,.14,.024,1.478,.035)
    for(let i=0;i<=6;i++)box(wood,stain,s*.81,.383+i*.229,.14,.963,.024,.036)
   }
  }
  fine=true
  for(const s of [-1,1]){
   // A small winter camellia sprig tied to each jamb. Flanking the glass,
   // not the ground, so the real door and original handles stay walkable.
   for(const a of [-1,-.47,.35,.86]){
    const leaf=new T.SphereGeometry(1,6,4).scale(.038,.116,.018)
    put(wood,a>0?0x376442:0x4f7951,leaf,s*jamb+.081*sin(a),1.092+.085*cos(a),.231,0,0,-a)
   }
   for(let j=0;j<6;j++)bead(wood,j%2?0xc3362a:0xe44833,s*jamb+.049*cos(j*turn/6),1.085+.049*sin(j*turn/6),.252,.035)
   bead(metal,gold,s*jamb,1.085,.272,.025)
   for(const y of [.365,1.634,2.147]){
    box(metal,bronze,s*jamb,y,.19,.166,.089,.055)
    bead(metal,gold,s*jamb,y,.219,.021)
   }
   if(!tarot)for(const x of [.438,.81,1.182])for(const y of [.497,1.642])
    box(metal,brass,s*x,y,.153,.144,.144,.018,0,0,PI/4)
   else for(let i=0;i<13;i++)box(metal,brass,s*(.331+i*.08),.59,.14,.013,.055+.135*(1+sin(i*PI/3))*.5,.014)
  }
 }
 if(id===0)sky()
 else if(id===1)shore()
 else shop(id===2)
 flush()
 let near
 return (d,t)=>{
  const detailed=d<(low?10:15)+(near?2:0)
  if(near!==detailed){
   near=detailed
   for(const [mesh,count] of ranges){
    mesh.visible=near||count>0
    mesh.geometry.setDrawRange(0,near?mesh.geometry.index.count:count)
   }
  }
  for(const [arm,tilt,phase] of moving)arm.rotation.set(tilt,phase+t*turn*(phase>0?1/60:-1/40),0,'YXZ')
 }
}

export function posts(scene,low){
 const still=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
 const frustum=new T.Frustum(),vp=new T.Matrix4()
 let shared
 const stops=sites.map(([name,x,y,z,angle],id)=>{
  const root=new T.Group()
  root.name='post-'+name;root.position.set(x,y,z);root.rotation.y=angle;root.visible=false
  scene.add(root)
  // Split the tabletop and props. A single loose sphere includes corners
  // of the portrait third-person sunrise shot in spring and late summer.
  const box=(a,b,h)=>new T.Box3(new T.Vector3(x-a,y-.01,z-b),new T.Vector3(x+a,y+h,z+b))
  const bounds=id===1?[box(.663,1.11,1.006),box(.53,1,1.475)]:
   [id===0?box(.675,.675,2.15):box(1.87,.31,2.31)]
  return {root,bounds}
 })
 // The coast starts at the hand, facing away. Do no geometry or texture
 // work for the four stops until one actually comes into walking view.
 return function tick(camera,dt,t){
  frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(let i=0;i<stops.length;i++){
   const stop=stops[i],{root,bounds}=stop,d=camera.position.distanceTo(root.position)
   root.visible=d<(low?27:34)+(root.visible?2:0)&&(i<2||camera.position.z<root.position.z)&&
    (frustum.intersectsBox(bounds[0])||(i===1&&frustum.intersectsBox(bounds[1])))
   if(!root.visible)continue
   stop.update??=makePost(root,i,low,shared??=finishes(low))
   stop.update(d,still?.matches ? 0 : t)
  }
 }
}
