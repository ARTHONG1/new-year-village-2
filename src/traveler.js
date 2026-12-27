import * as T from 'three'

// Pattern pieces are measured in mm. Sew the rigid panels into one indexed
// skin; clones share every vertex and only upload their own 8×8 pose palette.
const {sin,cos,abs,sqrt,pow,PI,exp}=Math, tau=2*PI
const lerp=(a,b,t)=>a+(b-a)*t
const spow=(x,p)=>Math.sign(x)*pow(abs(x),p)
const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
const V=(x,y,z)=>new T.Vector3(x,y,z)
const plain=0,knit=1,fluff=2,brass=3,skin=4,glint=5,jacquard=6,silk=7,twill=8

// Keep the lighting, shadow maps, tone mapping and fog of the coast scene.
// Cloth coordinates count wales/courses, not normalized UVs. At a distance
// the stitches filter back to their mean rather than sparkling on movement.
function surface(){
 const m=new T.MeshStandardMaterial({vertexColors:true})
 m.name='동해 · winter cloth'
 m.onBeforeCompile=s=>{
  // These are rigid panels. Fetch only one joint per vertex, not four.
  s.vertexShader='attribute vec4 yarn; varying vec4 weave;\n'+s.vertexShader
   .replace('#include <skinbase_vertex>',`mat4 jointPose=bindMatrixInverse*getBoneMatrix(skinIndex.x)*bindMatrix;`)
   .replace('#include <skinnormal_vertex>',`
    // Blinking and trouser compression are the only nonuniform scales.
    objectNormal.y/=max(.001,dot(jointPose[1].xyz,jointPose[1].xyz));
    objectNormal=mat3(jointPose)*objectNormal;`)
   .replace('#include <skinning_vertex>',`transformed=(jointPose*vec4(transformed,1.)).xyz; weave=yarn;`)
  s.fragmentShader='varying vec4 weave;\n'+s.fragmentShader
   .replace('#include <roughnessmap_fragment>',`float roughnessFactor=weave.z;`)
   .replace('#include <metalnessmap_fragment>',`float textile=floor(weave.w+.5); float metalnessFactor=textile==3.? .68:0.;`)
   .replace('#include <normal_fragment_maps>',`
    float fiber=0.;
    vec2 uv=weave.xy, du=dFdx(uv), dv=dFdy(uv), span=abs(du)+abs(dv);
    vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition);
    if(textile==1. || textile==6.){
      float strand=cos(6.2831853*uv.x);
      float loop=6.2831853*(uv.y-.84*abs(fract(uv.x+.5)-.5));
      float relief=(.54*strand+.46*cos(loop))*(1.-smoothstep(.15,.85,max(span.x,span.y)));
      float ribs=cos(3.14159265*uv.x)*(1.-smoothstep(.3,1.45,span.x));
      // Plied yarn, with a darker valley where the two legs of a stitch meet.
      float twist=cos(12.56637*uv.x+2.*loop)*(1.-smoothstep(.07,.38,max(span.x,span.y)));
      float height=.48*ribs+relief+.17*twist;
      diffuseColor.rgb*=1.+.145*height;
      roughnessFactor=clamp(roughnessFactor-.065*height,.56,1.);
      vec3 a=cross(dy,normal), b=cross(normal,dx);
      float area=dot(dx,a);
      normal=normalize(normal-.00036*sign(area)*(a*dFdx(height)+b*dFdy(height))/max(abs(area),1e-10));
      fiber=.65;
      if(textile==6.){
        // Two-colour, stepped diamond pattern around the turned brim.
        vec2 p=abs(mod(floor(uv)+vec2(5.,0.),vec2(10.,40.))-vec2(5.,6.));
        float edge=abs(p.x+p.y-3.);
        float motif=max(1.-step(.5,edge),1.-step(.5,p.x+p.y));
        motif=max(motif,1.-step(.5,abs(p.y-5.)));
        vec3 thread=diffuseColor.g>.25?vec3(.53,.042,.044):vec3(1.,.77,.43);
        diffuseColor.rgb=mix(diffuseColor.rgb,thread,motif*(1.-smoothstep(.38,2.,max(span.x,span.y)))*.92);
      }
    }else if(textile==8.){
      // Bias-cut cloth: broad slubs survive longer than the diagonal floats.
      float twill=cos(6.2831853*(uv.x+uv.y))*(1.-smoothstep(.1,.8,span.x+span.y));
      float slub=cos(1.5707963*uv.x+.42*sin(uv.y))*(1.-smoothstep(.5,2.,span.x));
      diffuseColor.rgb*=1.+.072*twill+.036*slub;
      roughnessFactor-=.047*twill;
      fiber=.36;
    }else if(textile==2.) fiber=1.;
   `)
   .replace('#include <opaque_fragment>',`
    float edgeLight=pow(1.-saturate(dot(normal,geometryViewDir)),2.5);
    float floorLight=.065;
    #if NUM_DIR_LIGHTS > 0
      vec3 sunbeam=directionalLights[0].direction;
      vec3 sunshine=directLight.color;
      if(textile==7.){
        // Constant-u curves follow the combed fringe and the twist of each plait.
        // Two shifted longitudinal reflection lobes: pale surface, warm undercoat.
        vec3 strandAxis=dy*du.x-dx*dv.x;
        strandAxis*=inversesqrt(max(dot(strandAxis,strandAxis),1.e-16));
        float comb=cos(6.2831853*uv.x+.4*sin(uv.y*8.))*(1.-smoothstep(.16,.92,span.x));
        vec3 bisector=normalize(sunbeam+geometryViewDir+normal*.0001);
        float tilt=dot(bisector,strandAxis)+.022*comb;
        float gloss=exp(-62.*(tilt-.075)*(tilt-.075));
        float warm=exp(-15.*(tilt+.19)*(tilt+.19));
        outgoingLight*=1.+.105*comb;
        outgoingLight+=sunshine*saturate(.25+.75*dot(sunbeam,normal))*(1.+.24*comb)*
          (vec3(.041,.034,.031)*gloss+vec3(.028,.011,.008)*warm);
        fiber=.24;
      }
      floorLight-=.036*smoothstep(.05,3.,sunshine.r);
      float behind=smoothstep(.2,.97,-dot(sunbeam,geometryViewDir));
      float wrap=saturate(.5+.5*dot(sunbeam,normal));
      outgoingLight+=sunshine*diffuseColor.rgb*(fiber*edgeLight*(.038+.19*behind)+
        (textile==4.? .053*wrap:0.));
    #endif
    outgoingLight+=diffuseColor.rgb*(floorLight+fiber*.044*edgeLight);
    if(textile==5.) outgoingLight+=diffuseColor.rgb*.85;
    #include <opaque_fragment>`)
 }
 return m
}

const cloth=surface()
function joint(parent,name,x=0,y=0,z=0){
 const g=new T.Bone();g.name=name;g.position.set(x*.001,y*.001,z*.001)
 if(parent)parent.add(g)
 return g
}

// Rings share vertices except at the knit seam. Cross sections may be
// rounded rectangles, off-centre ellipses or hand-shaped parametric profiles.
function pattern(body,near){
 const xyz=[],rgb=[],yarn=[],idx=[],seams=[],bones=[],indices=[],weights=[]
 const colors=new Map()
 const dye=c=>{
  if(c.isColor)return c
  if(!colors.has(c))colors.set(c,new T.Color(c))
  return colors.get(c)
 }
 function pieces(parent,x0=0,y0=0,z0=0){
  const id=bones.push(parent)-1,origin=V(x0,y0,z0)
  for(let p=parent;p;p=p.parent)origin.addScaledVector(p.position,-1000)
  function vertex(x,y,z,c,ao,r,k,u=0,v=0){
   const color=dye(c)
   indices.push(id,0,0,0);weights.push(1,0,0,0)
   xyz.push((x-origin.x)*.001,(y-origin.y)*.001,(z-origin.z)*.001)
   rgb.push(color.r*ao,color.g*ao,color.b*ao)
   yarn.push(u,v,r,!near&&(k===knit||k>=jacquard)?plain:k)
  }
  return {grid,vertex,dye,...panels(vertex)}
 }
 function grid(rows,n,put,seam=false){
  const stride=seam?n+1:n
  for(let i=0;i<=rows;i++){
   const offset=xyz.length/3
   for(let j=0;j<stride;j++){
    put(i,j%n,j/n)
    if(i&&j<n){
     const a=offset+j,b=offset+(seam?j+1:(j+1)%n)
     idx.push(a-stride,b-stride,a,a,b-stride,b)
    }
   }
   if(seam)seams.push(offset,offset+n)
  }
 }
 function panels(vertex){
 // Each row: elevation, half width, half depth, z, local occlusion, x, optional dye.
 function loft(rows,c,n,{power=1,r=.85,k=plain,wales=0,warp}={}){
  // Omit narrow grooves in distant silhouettes, preserving the original
  // profile indices for warps. The coat and sleeves have tailored cuts.
  const steps=near?rows.length-1:Math.min(rows.length-1,3)
  grid(steps,n,(row,j,f)=>{
   const i=Math.round(row*(rows.length-1)/steps)
   const [h,rx,rz,z=0,ao=1,x=0,col=c]=rows[i],a=j*tau/n
   const p=V(x+rx*spow(sin(a),power),h,z+rz*spow(cos(a),power))
   let shade=ao
   if(warp)shade*=warp(p,a,i)??1
   vertex(p.x,p.y,p.z,col,shade,r,k,f*wales,(h-rows[0][0])/6)
  },near&&!!wales)
 }
 function oval(x,y,z,w,h,d,c,n,rows,r=.68,k=plain,warp){
  const profile=[]
  for(let i=0;i<=rows;i++){
   const a=PI*(i/rows-.5),s=Math.max(.004,cos(a))
   profile.push([y+h*sin(a),w*s,d*s,z,.91+.09*sin(a),x])
  }
  loft(profile,c,n,{r,k,warp})
 }
 // A transported cross-section keeps stripe piping and hair ribbons from
 // twisting when the tangent passes through a coordinate axis.
 function sweep(points,c,n,r=.65,k=plain,flat=1,axis){
  const path=points.map(p=>V(...p)),u=axis?.clone()||V(1,0,0),v=V(),t=V()
  grid(path.length-1,n,(i,j,f)=>{
   const p=path[i],radius=points[i][3],a=tau*j/n
   if(!j){
    t.subVectors(path[Math.min(i+1,path.length-1)],path[Math.max(0,i-1)]).normalize()
    u.addScaledVector(t,-u.dot(t))
    if(u.lengthSq()<.001)u.set(0,1,0).addScaledVector(t,-t.y)
    u.normalize();v.crossVectors(u,t)
   }
   const du=radius*sin(a),dv=radius*flat*cos(a)
   vertex(p.x+u.x*du+v.x*dv,p.y+u.y*du+v.y*dv,p.z+u.z*du+v.z*dv,
    points[i][4]??c,(points[i][5]??1)*(.92+.08*cos(2*a)),r,k,f*24,i/(path.length-1))
  },near&&k===silk)
 }
 return {loft,sweep,oval}
 }
 function finish(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setAttribute('yarn',new T.Float32BufferAttribute(yarn,4))
  g.setAttribute('skinIndex',new T.Uint8BufferAttribute(indices,4))
  g.setAttribute('skinWeight',new T.Uint8BufferAttribute(weights,4))
  g.setIndex(idx);g.computeVertexNormals()
  const normal=g.attributes.normal,a=V(),b=V()
  for(let i=0;i<seams.length;i+=2){
   const j=seams[i],l=seams[i+1]
   a.fromBufferAttribute(normal,j).add(b.fromBufferAttribute(normal,l)).normalize()
   normal.setXYZ(j,a.x,a.y,a.z);normal.setXYZ(l,a.x,a.y,a.z)
  }
  const mesh=new T.SkinnedMesh(g,cloth);mesh.name='winter suit';mesh.receiveShadow=true
  body.add(mesh);body.updateMatrixWorld(true)
  mesh.bind(new T.Skeleton(bones),mesh.matrixWorld)
  // Include the extended mitten and the forward lean of a bow in the cull bound.
  mesh.boundingSphere=new T.Sphere(V(0,.76,0),1.11)
 }
 return {make:pieces,finish}
}

export function traveler(style=0,detail=2){
 const girl=style===1,hero=detail===2,near=detail>0
 const size=(hi,mid,low)=>hero?hi:near?mid:low
 const round=size(32,12,8),small=size(12,6,4),wire=size(6,3,3),fine=size(7,3,2)
 const body=joint(null,'body'),head=joint(body,'head',0,910,0)
 const arms=[],legs=[],boots=[],eyes=[],scarf=joint(body,'scarf',-103,846,161)
 const {make,finish}=pattern(body,near)
 const face=make(head,0,910,0),coat=make(body)
 const cap=girl?0xffe8c3:0xe54129
 const muffler=girl?0xfff0cf:0xffbb43,trim=girl?0xe1b07c:0xd07629
 const main=girl?0xb71e39:0x17598a,shade=girl?0x731930:0x112f56,light=girl?0xd93645:0x2674a0
 const glove=girl?0x1f716e:0xb82f24,leather=0x713c2c,gold=0xf6b749
 const hair=girl?0x321d28:0x2d2023,streak=girl?0x542c30:0x47302b,ink=0x21151a
 const peach=0xffc491,blush=0xf26e62,ivory=0xfff3d9
 let seed=7493
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)

 // Soft jaw, low apple cheeks and a tiny nose share one continuous skin.
 // Evaluate the same surface for the lids, eyelashes and mouth.
 coat.loft([[830,74,79,0,.44],[901,93,87,3,.64],[977,95,88,2,.8]],peach,small,{k:skin})
 const profile=[
  [898,2,2,43],[906,67,83,50],[924,118,137,39],[947,161,166,29],
  [976,195,188,22],[1005,211,198,16],[1048,218,202,9],[1095,219,204,4],
  [1143,215,200,1],[1194,199,184,0],[1245,144,141,0],[1275,2,2,0]]
 const bump=(x,y)=>10*exp(-x*x/300-(y-1016)**2/163)+4*exp(-((abs(x)-123)**2)/2300-(y-1008)**2/930)
 function depth(x,y){
  let i=1;while(i<profile.length-1&&profile[i][0]<y)i++
  const a=profile[i-1],b=profile[i],t=(y-a[0])/(b[0]-a[0]),mix=j=>lerp(a[j],b[j],t)
  return mix(3)+mix(2)*sqrt(Math.max(0,1-(x/mix(1))**2))+bump(x,y)
 }
 const skinRows=size(43,13,6),skinSides=size(64,26,10),cheek=face.dye(blush)
 face.grid(skinRows,skinSides,(i,j)=>{
  const a=tau*j/skinSides,y=898+377*i/skinRows
  let k=1;while(profile[k][0]<y)k++
  const l=profile[k-1],h=profile[k],f=(y-l[0])/(h[0]-l[0]),mix=n=>lerp(l[n],h[n],f)
  const x=sin(a)*mix(1),z=mix(3)+cos(a)*mix(2),front=smooth(cos(a),0,.5)
  const rouge=.72*exp(-(((abs(x)-126)/44)**2)-((y-1009)/25)**2)+.48*exp(-x*x/289-((y-1017)/13)**2)
  const color=face.dye(peach).clone().lerp(cheek,rouge*front)
  const ao=.7+.3*smooth(y,912,968)-.23*smooth(y,1104,1186)-.09*(1-front)
  face.vertex(x,y,z+front*bump(x,y),color,ao,.84,skin)
 })
 for(const s of [1,-1]){
  const side=s===1?'L':'R',ex=s*91,ey=1055,ez=depth(ex,ey)
  const pivot=joint(head,'eye'+side,ex,ey-910,ez),eye=make(pivot,ex,ey,ez)
  eyes.push(pivot)
  if(near)face.oval(s*214,1024,-3,29,42,29,0xf3997b,small,fine,.86,skin)
  if(near)face.oval(s*222,1024,17,16,24,10,0xb95347,small,fine,.8,skin)
  // Concentric curved inlays: warm lower iris, dark limbus, pupil and corneal flash.
  const w=girl?30:28,h=girl?37:34,N=size(28,12,7)
  const rings=hero?[1,.87,.76,.66,.48,.04]:near?[1,.8,.56,.01]:[1,.01]
  eye.grid(rings.length-1,N,(i,j)=>{
   const a=j*tau/N,r=rings[i],x=ex+w*r*cos(a),y=ey+h*r*sin(a)
   const amber=near&&(i===1||i===2)?smooth(-sin(a),-.4,1):0
   const col=eye.dye(ink).clone().lerp(eye.dye(0xa55b2a),amber)
   eye.vertex(x,y,depth(x,y)+3+7*(1-r*r),col,1,.26,plain)
  })
  const dot=(x,y,a)=>eye.oval(x,y,depth(x,y)+9,a,.97*a,.68*a,0xffffff,small,fine,.16,glint)
  dot(ex-8,ey+12,7.8)
  if(near){
   if(hero)dot(ex+11,ey-12,3.25)
   const lid=[],brow=[]
   for(let j=0;j<=fine;j++){
    const t=j/fine,a=PI*(.94-t*.9),x=ex+s*(w+1)*cos(a),y=ey+h*sin(a)
    lid.push([x,y,depth(x,y)+4,1+3*sin(t*PI*.81)])
    const bx=ex+s*(t-.5)*55,by=1113+8*sin(t*PI)-4*t
    brow.push([bx,by,depth(bx,by)+3,1.1+4.6*sin(PI*t)**.6])
   }
   if(girl)lid.push([ex+s*39,ey+16,depth(ex+s*39,ey+16)+4,.6])
   eye.sweep(lid,ink,wire);face.sweep(brow,hair,wire)
   if(hero)for(let j=0;j<3;j++){
    const x=s*(119+10*j),y=1007+2*sin(j*2)
    face.sweep([[x-2,y-3,depth(x-2,y-3)+1,.55],[x+2,y+3,depth(x+2,y+3)+1,1.3]],0xdf6a56,5,.8,skin)
   }
  }
 }
 const smile=[]
 for(let i=0;i<=fine;i++){
  const t=i/fine,x=(t-.5)*(girl?53:60),y=970+11*(x/29)**2+1.4*sin(t*tau)
  smile.push([x,y,depth(x,y)+3,1.4+2.3*pow(sin(PI*t),.42)])
 }
 face.sweep(smile,0x833b36,wire)
 if(near&&!hero)face.oval(0,1016,215,11,8,9,0xf79572,small,fine,.89,skin)

 // The nape sits lower than the temples. Lift the hairline above the face
 // only in front; locks overlap that boundary, not the eyes.
 face.loft([[920,167,163,-15,.66],[956,209,195,-14,.92],[1027,232,219,-11],
  [1127,235,223,-8],[1201,213,210,-8],[1254,149,140,-6],[1288,2,2]],hair,round,{
  r:.58,k:silk,wales:124,warp:(p,a,i)=>{p.y+=smooth(cos(a),-.12,.79)*[224,199,141,56,15,0,0][i]}
 })
 function lock(points,c,flat=.48,axis){
  face.sweep(points,c,size(9,5,3),.58,silk,flat,axis)
 }
 // Hand-placed swept fringe. Each tip comes clear of the forehead at a
 // different height; there is no flat cut-out outline around the face.
 const bangs=girl?[
  [-173,-192,1071,33],[-148,-165,1107,40],[-102,-124,1142,47],[-62,-74,1143,43],
  [-31,-24,1140,37],[17,21,1146,38],[52,83,1137,46],[94,139,1136,42],[140,179,1102,39],[173,195,1068,34]
 ]:[[-164,-189,1086,39],[-129,-167,1117,44],[-82,-132,1143,51],[-33,-93,1139,48],
  [9,-49,1115,46],[50,8,1128,44],[85,61,1147,41],[120,146,1129,50],[166,191,1086,40]]
 for(const [start,end,y,width] of bangs){
  if(!near&&abs(end)<150)continue
  const path=[]
  for(let i=0;i<=fine;i++){
   const t=i/fine,x=lerp(start,end,t*t),h=lerp(1222,y,t)
   const z=depth(x,h)+lerp(10,5,t)+21*sin(PI*t)
   path.push([x,h,z,lerp(width,2,t**3),hair,.69+.32*sin(t*PI)])
  }
  lock(path,hair,.48,V(1,0,-end/200))
  if(hero)face.sweep(path.slice(2,-1).map(([x,h,z,r])=>[x-3,h,z+r*.48,1.6]),streak,5)
 }
 for(const s of [1,-1]){
  lock([[202*s,1162,72,42],[220*s,1115,65,37],[220*s,1055,69,23],[201*s,girl?978:1015,78,1]],hair,.71,V(0,0,1))
  if(hero)for(let i=0;i<7;i++){
   const a=(i+.24)*.213,x=sin(a)*s,z=-cos(a),y=girl?953:917+random()*40
   lock([[204*x,1175,209*z-6,42],[226*x,1084,215*z-8,38],
    [229*x,1001,214*z-8,33],[214*x,y+20,192*z-23,24],[193*x+11*s,y,177*z-21,1]],
    i%3?hair:0x39232a,.36,V(-z,0,x))
  }
  if(girl){
   // Two plaits swept to either side of the backpack, finished with bows.
   const strands=hero?3:1,n=size(28,10,4)
   for(let i=0;i<strands;i++){
    const path=[]
    for(let j=0;j<=n;j++){
     const t=j/n,a=i*tau/3+t*tau*2.4
     path.push([s*(171+54*sin(t*2.11)+(hero?17*sin(a):0)),1023-280*t,-132-43*t+(hero?11*cos(2*a):0),
      (hero?28:43+3*sin(a*2))*(1-.29*t),i===1?0x42252c:hair,.72+.27*sin(t*2.7)])
    }
    lock(path,hair,.91)
   }
   const x=217*s
   lock([[x,759,-174,14],[x+3*s,718,-177,31],[x+13*s,680,-168,19],[x+6*s,660,-157,1]],hair,.81)
   if(near)for(const d of [1,-1])face.sweep([[x,742,-192,9],[x+d*31,746,-193,24],[x+d*41,750,-190,4]],light,wire,.86,plain,.57,V(0,1,0))
   face.oval(x,741,-202,14,15,11,gold,small,fine,.33,brass)
  }
 }

 // Gathered crown, thick turned rib and marled pom. The back of the brim is
 // lower to leave a readable band of dark hair between the hat and muffler.
 const hatN=size(144,24,10)
 const shape=(p,a,i)=>{
  const fold=hero?2.8*cos(36*a)+1.1*cos(72*a):0
  p.y+=25*cos(a)+6*sin(a);p.x+=sin(a)*fold;p.z+=cos(a)*fold
  return .95+.05*sin(9*a+i*.2)
 }
 face.loft([[1167,247,237,-10,.64],[1214,258,246,-13,.9],[1261,252,245,-20],
  [1305,230,226,-33],[1344,187,186,-48],[1371,130,125,-66],[1387,66,71,-74,.81],[1391,6,6,-77,.65]],cap,hatN,{
   k:knit,wales:144,warp:(p,a,i)=>{
    const fold=cos(12*a+.38*i)+.42*cos(20*a)
    p.x+=sin(a)*fold*3;p.z+=cos(a)*fold*3;p.y+=23*cos(a)*(1-i/7)
    return 1+.065*fold
   }})
 face.loft([[1143,232,230,-7,.51],[1145,254,246,-8,.85],[1154,266,255,-9],
  [1174,269,258,-9],[1206,268,258,-11],[1218,265,254,-12],[1225,254,247,-12,.85],[1224,243,230,-11,.5]],cap,hatN,{k:jacquard,wales:150,warp:shape})
 if(near){
  // Tiny sun-shaped enamel badge pinned off-centre on the brim.
  face.oval(-146,1200,208,23,24,8,leather,small,fine,.54)
  face.oval(-146,1200,214,15,16,7,gold,small,fine,.36,brass)
 }
 const pomColor=girl?ivory:0xff6540
 face.oval(0,1451,-81,75,74,75,pomColor,size(36,12,7),size(20,7,4),1,fluff,(p,a,i)=>{
  const v=V(p.x,p.y-1451,p.z+81).normalize(),d=3*cos(11*a+i*1.39)+2.4*sin(7*a-i*.57)
  p.addScaledVector(v,d);return .89+.033*d
 })
 if(hero){
  const count=380
  for(let i=0;i<count;i++){
   const a=2.39996*i,y=2*(i+.5)/count-1,h=sqrt(1-y*y),x=cos(a)*h,z=sin(a)*h
   const tip=75+random()*9
   face.sweep([[66*x,1451+66*y,-81+66*z,4.7],[75*x+z*2,1451+74*y,-81+75*z-x*2,2.6],
    [tip*x+z*5,1451+tip*y,-81+tip*z-x*5,.14]],i%6?pomColor:cap,3,1,fluff)
  }
 }

 // Quilted down versus a flared wool duffle coat. Channels are actual
 // recesses, so the highlights roll across them as the traveler turns.
 const jacket=girl?[
  [368,16,14],[369,198,156,0,.65],[377,218,171],[396,219,172],[430,215,168],
  [533,196,153],[596,182,145],[691,187,153],[747,198,158],[791,191,146],[832,133,112],[852,35,30]
 ]:[
  [392,40,25],[395,173,132,0,.5],[408,191,148,0,.9],[420,192,150],[424,185,144,0,.66],
  [438,200,158],[471,205,162],[500,199,157],[510,189,150,0,.72],
  [525,201,160],[555,205,163],[586,201,160],[596,189,149,0,.7],
  [608,201,160],[645,207,166],[678,203,163],[688,192,153,0,.7],
  [701,204,162],[744,211,168],[771,202,158,0,.87],[805,189,146],[838,120,103],[848,24,22]]
 const rounded=.84
 const shell=near?jacket:(girl?[2,6,8,10]:[2,10,18,21]).map(i=>jacket[i])
 coat.loft(shell,main,round,{power:rounded,r:girl?.94:.71,k:twill,wales:172,
  warp:(p,a)=>{
   p.y+=3*cos(3*a)+1.5*sin(a*5+p.y*.03)
   return (.76+.24*smooth(p.y,389,457)-.32*smooth(p.y,725,832))*(1-.16*smooth(-cos(a),.3,.87))
  }})
 if(near){
  const front=jacket.slice(2,-2).map(([y,,d])=>[0,y,d+2,girl?14:10])
  coat.sweep(front,girl?shade:0x112f4b,wire,.8,plain,.38)
  // Lockstitch following each crease in the front placket, not a flat decal.
  if(hero)for(const s of [-1,1]){
   const x=s*(girl?9:6)
   for(let i=1;i<front.length;i++){
    const [,y,z]=front[i-1],[,h,d]=front[i],count=Math.round((h-y)/12)
    const stitch=t=>[x,lerp(y,h,t),lerp(z,d,t)+(girl?4.5:3.5),1.15]
    for(let j=0;j<count;j++)coat.sweep([stitch((j+.1)/count),stitch((j+.71)/count)],light,3,.93)
   }
  }
  if(!girl)coat.sweep(front.map(([x,y,z])=>[x,y,z+4,2.5]),0x7c9ca9,wire,.6)
  for(const s of [1,-1]){
   const x=s*119,z=girl?137:147
   coat.sweep([[x+s*25,463,z-23,4],[x,507,z+2,11],[x-s*24,549,z+7,5]],shade,wire,.81)
   if(hero)coat.sweep([[x+s*24,469,z-17,1.6],[x,507,z+12,2.4],[x-s*24,549,z+11,1.6]],light,wire)
   const strap=girl?leather:0x382c2b
   coat.sweep([[s*169,519,-73,14],[s*185,545,42,17],[s*161,611,113,20],
    [s*142,719,138,20],[s*144,788,116,21],[s*149,823,31,22],
    [s*139,821,-79,21],[s*113,757,-150,18]],strap,small,.66,plain,.43)
   coat.oval(s*158,641,133,18,11,6,gold,small,fine,.39,brass)
  }
  for(const y of girl?[486,593,697]:[524,624,716]){
   const z=girl?(y===486?161:y===593?147:155):165
   if(girl){
    coat.sweep([[-47,y,z-2,6],[-12,y,z+8,4],[29,y,z+7,4],[42,y,z,6]],leather,wire)
    coat.sweep([[-31,y,z+13,3],[-26,y,z+15,9],[12,y,z+15,6],[20,y,z+15,2]],0xf4c584,wire,.45)
   }else coat.oval(0,y,z+4,6,6,4,gold,small,fine,.42,brass)
  }
 }

 // Rounded canvas daypack with a circular embroidered East Sea sunrise.
 const canvas=girl?0x157574:0xbd6933,edge=girl?0x164852:0x743a2d
 coat.loft([[435,11,9,-180,.5],[440,118,61,-180,.7],[463,153,76,-180],
  [518,161,86,-180],[639,160,85,-180],[710,151,80,-178],[748,126,61,-170],
  [762,68,38,-166],[765,7,7,-165]],canvas,round,{power:.53,k:twill,wales:154})
 if(near){
  coat.loft([[671,111,57,-193,.47],[678,141,77,-191],[708,151,81,-184],
   [742,138,71,-175],[759,102,56,-164],[767,15,15,-160]],edge,round,{power:.56})
  coat.sweep([[-53,748,-189,9],[-49,784,-183,10],[-30,795,-178,10],[29,795,-178,10],[49,784,-183,10],[53,748,-189,9]],leather,wire)
  for(const s of [1,-1]){
   const x=s*105
   coat.sweep([[x,623,-252,11],[x,654,-261,13],[x,707,-258,13],[x,749,-219,13]],leather,wire,.72,plain,.49)
   coat.oval(x,647,-265,14,12,5,gold,small,fine,.38,brass)
   coat.sweep([[s*138,499,-233,3],[s*143,543,-236,4],[s*142,640,-235,4],[s*131,669,-238,4]],trim,wire)
  }
  coat.loft([[441,84,43,-177,.6],[449,138,73,-181],[482,158,85,-181],[491,157,85,-181,.86]],edge,round,{power:.55})
 }
 const badgeY=582
 if(near)coat.oval(0,badgeY,-264,83,83,8,0xf8d18b,round,fine,.89)
 coat.oval(0,badgeY,-269,75,75,7,0x183453,round,fine,.95)
 coat.oval(0,badgeY+10,-275,34,34,5,0xff8733,small,fine,.84)
 if(near){
  for(let j=0;j<7;j++){
   const a=PI*(.08+.84*j/6),x=cos(a),y=sin(a)
   coat.sweep([[42*x,badgeY+10+42*y,-277,2.7],[54*x,badgeY+10+54*y,-277,1.7]],gold,wire)
  }
  for(let j=0;j<4;j++){
   const path=[]
   for(let i=0;i<=small;i++){
    const x=(i/small*2-1)*(65-j*j*2.25)
    path.push([x,badgeY-6-14*j+3*sin(.115*x+j),-282,4.9])
   }
   coat.sweep(path,j===0?ivory:j===2?0x61d1cc:0x29929f,wire)
  }
  if(hero)for(let i=0;i<42;i++){
   const point=a=>[79*sin(a),badgeY+79*cos(a),-268,1.35]
   coat.sweep([point(i*tau/42),point((i+.55)*tau/42)],leather,5)
  }
 }
 if(hero){
  // Small knotted norigae hanging from the right buckle.
  const x=-111
  coat.sweep([[x,648,-266,2],[x-7,625,-273,3],[x,602,-278,3],[x+7,625,-273,3],[x,648,-266,2]],gold,wire)
  for(const d of [1,-1])coat.sweep([[x,606,-278,4],[x+15*d,619,-277,4],[x+22*d,608,-278,4],[x+16*d,596,-278,4],[x,606,-278,4]],girl?gold:0x27c6b4,wire)
  coat.oval(x,588,-277,9,11,9,gold,small,fine,.36,brass)
  for(let i=0;i<19;i++){
   const f=random()-.5
   coat.sweep([[x+9*f,581,-276,2.8],[x+16*f,566,-276,3],[x+31*f,513+random()*8,-274+random()*6,2]],i%4?0xd22935:gold,5,.8)
  }
 }

 // Opposite the norigae. This socket follows the torso, not a leg, and
 // never enters the suit's shared skin indices or inverse bind matrices.
 const waist=new T.Object3D();waist.name='waist';waist.position.set(.111,.648,-.275)
 body.add(waist)

 // A high, double-wrapped snood and a separate fringed end for swaying.
 if(!near)coat.loft([[776,146,138],[804,209,192],[884,209,194],[919,124,113]],muffler,round)
 else for(const layer of [0,1]){
  const y=layer?831:776
  coat.loft([[y,140,135,0,.53],[y+7,192,175,0,.88],[y+24,207,190],[y+55,208,193],
   [y+77,190,174],[y+84,159,133,0,.64],[y+77,108,99,0,.5]],muffler,round,{k:knit,wales:104,
    warp:(p,a)=>{p.y+=(layer?1:-1)*(14*sin(a)+7*sin(2*a))+(layer?13:10)*(1-cos(a))}})
 }
 const tail=make(scarf,-103,846,161)
 const drape=[[598,35,11,179,.78,-94],[605,39,13,179,1,-94],[627,40,13,185,1,-92],
  [643,41,13,184,1,-93],[685,42,14,178,1,-97],[753,41,14,177,.95,-103],[810,43,17,175,.79,-101],[842,38,14,157,.55,-103]]
 tail.loft(drape,muffler,small,{k:knit,power:.49,wales:20,warp:(p)=>{p.y+=.15*(p.x+100)}})
 if(near){
  for(const y of [619,633])tail.sweep([[-131,y-6,187,2.8],[-102,y,199,3],[-75,y+4,198,3],[-54,y+6,189,2.8]],trim,wire)
  if(hero)for(let j=0;j<10;j++){
   const x=-127+j*7.3,y=599+(x+100)*.15
   tail.sweep([[x,y+5,179,3.5],[x,y-11,180,3],[x+random()*6,y-24-random()*6,182,2.2]],muffler,5,.91,fluff)
  }
 }

 for(const s of [1,-1]){
  const side=s===1?'L':'R',shoulder=joint(body,'arm'+side,192*s,785,0),hip=joint(body,'leg'+side,101*s,445,0)
  arms.push(shoulder);legs.push(hip)
  const foot=joint(body,'boot'+side,101*s)
  boots.push(foot)
  const arm=make(shoulder),trouser=make(hip),leg=make(foot,0,-445)
  const sleeve=[[-283,41,43,36,.6,68*s],[-264,64,66,32,1,68*s],[-205,70,72,16,1,63*s],[-173,65,66,11,.8,60*s],
   [-151,76,76,7,1,58*s],[-104,79,80,0,1,49*s],[-76,75,76,0,.84,43*s],
   [-55,84,83,0,1,38*s],[-8,87,86,0,1,22*s],[23,77,78,0,.92,12*s],[46,50,59,0,.76,1*s],[55,6,6,0,.56]]
  arm.loft(near?sleeve:[1,4,8,10].map(i=>sleeve[i]),main,size(22,9,6),{r:girl?.95:.74,k:twill,wales:68})
  arm.loft([[-310,48,48,45,.6,69*s],[-301,58,57,42,1,69*s],[-265,61,61,32,1,67*s],[-261,48,46,32,.6,67*s]],shade,small,{k:knit,wales:32})
  arm.loft([[-422,8,6,66,.8,71*s],[-411,35,37,64,.95,71*s],[-383,50,59,64,1,72*s],
   [-345,53,62,57,1,71*s],[-304,44,46,44,.8,70*s],[-293,15,18,41,.55,68*s]],glove,small,{k:knit,wales:32})
  if(near)arm.sweep([[66*s,-320,76,9],[46*s,-337,99,24],[40*s,-362,117,22],[42*s,-381,124,4]],glove,small,.94,fluff)
  if(near){
   arm.loft([[-321,46,51,49,.7,70*s],[-318,49,54,48,1,70*s],[-310,48,53,46,1,70*s]],muffler,small,{k:knit,wales:36})
   arm.oval(128*s,-376,47,5,17,17,muffler,small,fine)
  }
  // Tapered trousers and insulated lace-up boots. Sole vertices lie on y=0.
  trouser.loft([[-289,61,65,-3,.55],[-233,71,73,-5,.83],[-198,71,74,-4,1],[-166,75,76,1],
   [-114,76,79,6],[-81,78,82,2,.88],[-17,87,92,0,.65],[38,37,46,0,.52]],girl?0x472d42:0x233859,size(16,8,6),{k:twill,wales:68})
  const toe=s*8
  const rubber=0x30252b
  if(!near){
   leg.loft([[-445,75,106,37,.6,toe],[-410,89,130,37,1,toe],[-357,83,112,26,1,toe,leather],[-238,78,82,-4,.8,0,leather]],rubber,6,{power:.7})
   continue
  }
  leg.loft([[-445,.3,.4,37,.46,toe],[-445,67,106,37,.46,toe],[-441,87,129,37,.77,toe],[-420,89,130,37,1,toe],
   [-416,89,130,37,.77,toe],[-412,89,130,37,1,toe,0xc78553],[-408,80,122,37,.61,toe]],rubber,small,{power:.73})
  if(hero){
   // Moulded edge lugs, with a recessed waist and a stitched leather welt.
   const rim=(a,h,r)=>[toe+89*spow(sin(a),.73),h,37+130*spow(cos(a),.73),r]
   for(let i=0;i<32;i++){
    const a=tau*i/32
    if(abs(cos(a)+.17)>.18)leg.sweep([rim(a,-440,3),rim(a,-433,5),rim(a,-424,4)],rubber,4,.76,plain,1.65,V(sin(a),0,cos(a)))
    leg.sweep([rim(a,-413,1.35),rim(a+.115,-413,1.35)],0xffd39a,4,.85)
   }
  }
  leg.loft([[-413,83,123,37,.71,toe],[-393,87,128,37,1,toe],[-365,84,122,33,1,toe],
   [-345,82,105,20,1,toe],[-324,79,84,0],[-265,79,84,-4,.9],[-253,74,79,-4,.53]],girl?leather:0x965229,small,{power:.83,r:.58})
  leg.loft([[-275,77,83,-5,.71],[-267,85,89,-4],[-238,84,89,-5],[-230,73,78,-5,.71],
   [-233,60,63,-5,.32],[-243,1,1,-5,.17]],girl?ivory:0xd3aa7b,small,{k:knit,wales:42})
  if(near){
   for(let i=0;i<3;i++){
    const y=-282-i*23,z=[80,85,109][i]
    leg.sweep([[-44,y,z-10,3],[3,y-6,z+7,4],[47,y+1,z-7,3]],trim,wire)
    if(hero)for(const d of [1,-1])leg.oval(46*d,y,z-10,6,6,4,gold,8,4,.41,brass)
   }
   leg.sweep([[-18,-295,-86,5],[-15,-248,-98,6],[0,-228,-95,6],[15,-248,-98,6],[18,-295,-86,5]],leather,wire)
  }
 }
 finish()
 return {body,head,arms,legs,boots,eyes,scarf,waist}
}
