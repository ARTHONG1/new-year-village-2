import * as T from 'three'

const {sin,cos,PI,atan2}=Math
const smooth=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
const mix=T.MathUtils.lerp
const colour=hex=>new T.Color(hex)

// Work on the cast, not its bounding box: the adjacent ring finger is higher.
function fingertip(sea){
  const p=sea.geometry.attributes.position
  let edge=Infinity,top=-Infinity,tip=0
  for(let i=0;i<p.count;i++)edge=Math.min(edge,p.getZ(i))
  for(let i=0;i<p.count;i++)if(p.getZ(i)<edge+.77 && p.getY(i)>top){
    top=p.getY(i);tip=i
  }
  return sea.localToWorld(new T.Vector3().fromBufferAttribute(p,tip))
}

// One indexed skin. Dimensions below are mm; +X is the bill, ±Z the wings.
// Folding nests the flight feathers against the flanks. The arm and wrist
// joints then handle the much faster stroke and the flex of the outer hand.
function plumage(low){
  const points=[],folded=[],colours=[],indices=[],joints=[],weights=[],bones=[]
  const ivory=colour(0xfff8e9),pearl=colour(0xe2e6e9),grey=colour(0xa4afbb)
  const slate=colour(0x788699),ink=colour(0x202332),gold=colour(0xffb535)
  const red=colour(0xe14924),ochre=colour(0xd98c2d),pupil=colour(0x100e13)
  function joint(parent,x,y,z){
    const bone=new T.Bone()
    bone.position.set(x/1000,y/1000,z/1000)
    if(parent)parent.add(bone)
    bones.push(bone)
    return bone
  }
  const body=joint(null,0,0,0),head=joint(body,93,72,0),tail=joint(body,-98,8,0)
  const legs=joint(null,0,-50,0),feet=joint(legs,0,-91,0),wings=[]
  function point(x,y,z,c,b,d=b,w=0,rest=[x,y,z]){
    points.push(x/1000,y/1000,z/1000)
    folded.push(rest[0]/1000,rest[1]/1000,rest[2]/1000)
    colours.push(c.r,c.g,c.b)
    joints.push(bones.indexOf(b),bones.indexOf(d),0,0);weights.push(1-w,w,0,0)
  }
  function patch(rows,cols,emit,wrap=false,flip=false){
    const base=points.length/3
    for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
      emit(i,j)
      if(!i || (!wrap && !j))continue
      const a=base+(i-1)*cols+j,b=base+(i-1)*cols+(j+cols-1)%cols
      if(flip)indices.push(b,b+cols,a,a,b+cols,a+cols)
      else indices.push(b,a,b+cols,a,a+cols,b+cols)
    }
  }
  // Cross-sections through the rump, breast, nape, crown and hooked bill.
  function loft(b,rows,n=low?10:16,z=0){
    patch(rows.length,n,(i,j)=>{
      const [x,y,h,r,c,back]=rows[i],angle=2*PI*j/n
      const tint=back?c.clone().lerp(back,smooth(.12,.8,cos(angle))):c
      point(x,y+h*cos(angle),z+r*sin(angle),tint,b)
    },true)
  }
  loft(body,[[-167,8,1,2,ivory],[-140,6,19,31,ivory,grey],[-104,3,32,47,pearl,grey],
    [-62,0,51,58,pearl,slate],[-12,-4,66,64,ivory,grey],[28,-4,70,62,ivory,grey],
    [65,2,63,55,ivory,pearl],[94,11,48,43,ivory],[109,20,32,29,ivory],[114,24,5,7,ivory]])
  const neck=[[3,66,40],[33,76,46],[62,86,39],[85,99,33]]
  patch(neck.length,12,(i,j)=>{
    const [y,x,r]=neck[i],a=j*PI/6
    point(x+r*cos(a),y,r*sin(a),ivory,body,head,smooth(18,81,y))
  },true,true)
  loft(head,[[50,77,5,4,pearl],[57,79,24,23,pearl],[73,81,36,34,ivory],
    [94,84,41,39,ivory],[114,84,38,36,ivory],[132,82,30,28,ivory],[146,80,16,16,ivory],[149,81,4,4,ivory]])
  loft(head,[[130,80,13,14,ochre],[145,80,11,11,gold],[169,79,8,7,gold],
    [175,79,9,7,gold],[176,79,9,7,ink],[184,79,9,6,ink],[185,78,9,6,red],
    [191,76,7,5,red],[195,71,1,1,ochre]],8)
  for(const side of [-1,1]){
    for(const [z,r,c] of [[34,7,red],[35,5.9,gold],[36,4.1,pupil],[37.1,1,ivory]]){
      const x=r===1?115:117,y=r===1?94:92
      loft(head,[[x-r,y,.3,.4,c],[x,y,r,2,c],[x+r,y,.3,.4,c]],8,side*z)
    }
    // Hock, ankle and three splayed toes with a thin web between them.
    const z=side*23,leg=[[-45,5,8],[-86,-9,4],[-93,-10,5.6],[-99,-8,4],[-143,0,3.6]]
    patch(leg.length,7,(i,j)=>{
      const [y,x,r]=leg[i],a=j*2*PI/7
      point(x+r*cos(a),y,z+r*sin(a),i?gold:pearl,legs)
    },true)
    patch(2,3,(i,j)=>point(i?(j===1?34:25):0,i?-148:-141,z+(j-1)*(i?17:4),ochre,feet))
    for(let k=-1;k<=1;k++){
      const end=k?30:39
      patch(3,5,(i,j)=>{
        const a=j*2*PI/5,r=3.3-i*1.2
        point(-3+end*i*.5,-142-i*3+r*cos(a),z+9*k*i+r*sin(a),gold,feet)
      },true)
    }
  }
  // Black subterminal tail band and narrow white hem on separate rectrices.
  const fan=low?8:12
  for(let f=0;f<fan;f++)patch(6,3,(i,j)=>{
    const t=[0,.61,.65,.91,.94,1][i],u=(2*f+1)/fan-1
    const z=u*(32+24*t)+(j-1)*(i===5?49:70)/fan
    point(-95-t*(139-11*u*u),10+5*t-6*u*u-(j-1)**2,z,i===2||i===3?ink:ivory,tail)
  },false,true)

  // Span stations: leading and trailing X, dihedral, thickness; folded
  // leading XYZ and chord. Cambered coverts overlap the tapered remiges.
  const stations=[
    [31,65,-90,22,17,72,8,26,33,42],[82,54,-102,26,18,66,-9,49,49,65],
    [152,33,-119,30,14,25,-22,58,69,79],[225,49,-117,25,11,-33,-21,52,65,74],
    [294,81,-96,14,10,-82,-14,40,58,60],[360,78,-86,8,8,-118,-7,32,54,47],
    [425,56,-94,2,6,-151,1,23,42,36],[493,10,-110,-5,4,-185,9,14,33,24],
    [542,-42,-112,-11,2,-216,15,8,21,13],[575,-97,-100,-15,1,-242,19,4,2,3]
  ]
  for(const side of [-1,1]){
    const arm=joint(body,28,22,side*38),wrist=joint(arm,0,-8,side*256)
    wings.push({arm,wrist,side})
    function vane(span,chord,lift,c){
      let i=1
      while(stations[i][0]<span)i++
      const a=stations[i-1],b=stations[i],u=(span-a[0])/(b[0]-a[0])
      const [,front,aft,y,h,x0,y0,z0,dx,dy]=a.map((v,k)=>mix(v,b[k],u))
      const camber=sin(PI*chord)*h+lift
      point(mix(front,aft,chord),y+camber,side*span,c,arm,wrist,smooth(230,352,span),
        [x0-dx*chord,y0+dy*chord,side*(z0+camber*.8-11*chord*chord)])
    }
    const count=low?16:24
    for(let f=0;f<count;f++){
      const gap=538/count,tip=32+gap*(f+.5),sweep=18+112*smooth(230,570,tip)
      const dark=smooth(350,478,tip),base=slate.clone().lerp(ink,dark)
      patch(5,3,(i,j)=>{
        const t=[0,.58,.83,.95,1][i],width=[.67,.74,.65,.49,.16][i]
        const s=T.MathUtils.clamp(tip-sweep*(1-t)+(j-1)*gap*width,31,575)
        const c=base.clone().lerp(ivory,smooth(.8,1,t)*(dark<.8?1:.29))
        c.multiplyScalar(j===1?1.13:.91)
        vane(s,.29+.71*t,(j===1?1.3:0)-1.7*(1-t),c)
      },false,side>0)
    }
    patch(stations.length,6,(i,j)=>{
      const s=stations[i][0],c=grey.clone().lerp(ink,smooth(346,528,s))
      vane(s,[0,.1,.29,.44,.58,.68][j],j===0?-3:1.5,c.multiplyScalar(j===5?.82:1))
    },false,side<0)
  }
  const geo=new T.BufferGeometry()
  geo.setIndex(indices)
  geo.setAttribute('color',new T.Float32BufferAttribute(colours,3))
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4))
  geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  geo.setAttribute('position',new T.Float32BufferAttribute(folded,3))
  geo.computeVertexNormals()
  geo.morphAttributes.position=[geo.attributes.position]
  geo.morphAttributes.normal=[geo.attributes.normal]
  geo.deleteAttribute('normal')
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geo.computeVertexNormals()
  const material=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.84})
  material.onBeforeCompile=shader=>{
    // Thin vanes transmit the warm key at grazing angles, not a constant halo.
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      #if NUM_DIR_LIGHTS > 0
        vec3 lightDir=directionalLights[0].direction;
        float back=smoothstep(.82,1.,-dot(geometryViewDir,lightDir));
        float rim=pow(1.-saturate(dot(normal,geometryViewDir)),3.);
        outgoingLight+=directionalLights[0].color*diffuseColor.rgb*back*(.018+.24*rim);
      #endif
      #include <opaque_fragment>`)
  }
  const bird=new T.SkinnedMesh(geo,material)
  bird.name='Black-tailed gull'
  bird.add(body,legs)
  bird.bind(new T.Skeleton(bones))
  bird.boundingSphere=new T.Sphere(new T.Vector3(),.72)
  return {bird,body,legs,feet,head,tail,wings}
}

export function gull(scene,sea,low){
  const home=fingertip(sea),{bird,body,head,tail,legs,feet,wings}=plumage(low)
  scene.add(bird)
  // Local +X is left of the opening sun and +Z is out to sea. Two banking
  // turns bring the gull inshore, then around the seaward side of the cast.
  const yaw=PI/2-.499,up=new T.Vector3(0,1,0)
  const path=new T.CatmullRomCurve3([
    [0,0,0],[1,.62,-.2],[3.7,1.5,-1],[6.1,2,-3.9],[6.8,1.87,-8],
    [5.9,.8,-13.4],[4.2,-.63,-17.8],[1.8,-1.62,-20.35],[-.6,-1.88,-19.35],
    [-1.36,-1.54,-15.8],[.2,-.58,-10.9],[3,.45,-5],[5.5,1.45,2.6],
    [6.4,1.5,8.9],[5,1,14.4],[2.1,1.02,16.45],[-.87,1.92,14.8],
    [-1.48,2.38,10.5],[-1.32,2.08,5.4],[-1,1.57,2.45],[-.56,.93,.65],[-.24,.42,.12],[0,0,0]
  ].map(p=>new T.Vector3(...p)))
  path.arcLengthDivisions=420
  const before=new T.Vector3(),after=new T.Vector3(),dir=new T.Vector3()
  function update(time){
    const t=time%24-5.6,left=13.5-t,cycle=time*(2*PI/2400)
    const open=smooth(-.38,.03,t)*smooth(-.73,-.05,left)
    const air=smooth(0,.54,t)*smooth(0,.8,left)
    const tuck=smooth(.16,.91,t)*smooth(.4,1.36,left)
    const flare=smooth(-.45,.05,left)*(1-smooth(.2,1.43,left))
    const crouch=smooth(-.56,-.19,t)*(1-smooth(-.19,.09,t))+.75*smooth(-.04,.1,-left)*(1-smooth(.1,.46,-left))
    let heading=0,bank=0,pitch=0
    bird.position.copy(home)
    if(t>0 && left>0){
      // Integrated speed ramps give zero velocity at both foot contacts.
      const u=(t-.48+Math.max(0,.96-t)**2/1.92-Math.max(0,1.5-left)**2/3)/12.27
      path.getPointAt(u,dir)
      bird.position.add(dir.applyAxisAngle(up,yaw))
      path.getPointAt(Math.max(0,u-.014),before).sub(path.getPointAt(u,dir)).negate()
      path.getPointAt(Math.min(1,u+.014),after).sub(dir)
      dir.addVectors(before,after).normalize()
      heading=-atan2(dir.z,dir.x)*smooth(0,.38,t)*smooth(0,.5,left)
      bank=.82*air*atan2(before.x*after.z-before.z*after.x,before.x*after.x+before.z*after.z)
      pitch=T.MathUtils.clamp(dir.y,-.28,.42)*air
    }
    const beat=(a,b)=>smooth(a-.3,a,t)*(1-smooth(b,b+.33,t))
    const power=beat(0,1.68)+.74*beat(4.35,5.54)+.55*beat(6.44,7.21)+.7*beat(9.55,10.69)+beat(12.14,13.32)
    const phase=2*PI*(3.12*Math.max(t,0)+.13*sin(Math.max(0,t)*2.7))
    const stroke=cos(phase),flap=power*open
    bird.position.y+=.148-.018*stroke*flap*air
    bird.rotation.set(bank,yaw+heading,pitch+.035*air,'YZX')
    body.position.y=-.023*crouch+.002*sin(1261*cycle)*(1-air)
    body.rotation.z=.17*flare-.085*crouch+.026*sin(phase)*flap
    head.position.set(.093+.029*air,.072-.044*air-.006*crouch,0)
    const look=smooth(.78,1.03,t+5.6)-smooth(2.2,2.51,t+5.6)
    head.rotation.set(-.48*bank,(.13*sin(630*cycle)+.61*look)*(1-air),
      -.59*pitch-.17*flare-.17*look+.055*sin(1108*cycle),'YXZ')
    legs.rotation.z=-1.31*tuck+.19*flare*air
    feet.rotation.z=-1.47*tuck
    tail.scale.z=1+.32*air+.6*flare+.26*flap
    tail.rotation.z=.055+.31*flare+.041*sin(phase)*flap
    bird.morphTargetInfluences[0]=1-open
    for(const {arm,wrist,side} of wings){
      const lift=.106+.035*sin(802*cycle+side)+.19*flare+.71*power*stroke+.63*(1-air)
      arm.rotation.set(-side*lift*open,-side*.1*flap*(1-stroke),0)
      wrist.rotation.set(side*open*(.21+.49*power*sin(phase+.48)),
        -side*open*(.08+.28*power*(1-sin(phase))*.5),-.1*flap*sin(phase))
    }
  }
  update(0)
  return update
}
