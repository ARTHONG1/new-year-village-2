import * as T from 'three'

const {sin,cos,PI}=Math, tau=2*PI
const {smoothstep}=T.MathUtils, duration=2.6
const gold=0xffbe50, ivory=0xfff4d9, ink=0x20304b, red=0xd23543

// Palette 1. Regenerated at runtime; indexed pieces of the same fabric
// share a draw, with colour in linear light and no texture uploads.
function fabric(){
  const xyz=[],rgb=[],tri=[],tint=new T.Color()
  function point(x,y,z,hex,shade=1){
    tint.setHex(hex)
    xyz.push(x,y,z);rgb.push(tint.r*shade,tint.g*shade,tint.b*shade)
  }
  function patch(n,m,emit){
    for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
      const k=xyz.length/3
      emit(i/n,j/m,i,j)
      if(i&&j)tri.push(k-m-2,k-1,k,k-m-2,k,k-m-1)
    }
  }
  function finish(){
    const g=new T.BufferGeometry()
    g.setIndex(tri)
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    return g
  }
  return {point,patch,finish,tri}
}

// A five-loop maedeup: sweep a round silk cord over and under itself, with
// a continuous load-bearing thread behind it ending in a bound tassel.
function knot({point,patch},low){
  const c=new T.Vector3(),d=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3()
  function path(u,p){
    const r=.136+.081*cos(5*u)
    return p.set(r*sin(2*u),1.87+r*cos(2*u),.234+.022*sin(5*u))
  }
  patch(low?60:100,low?5:8,(u,v,i,j)=>{
    if(!j){
      path(u*tau,c);path(u*tau+.0001,d).sub(c).normalize()
      a.set(-d.y,d.x,0).normalize();b.crossVectors(d,a)
    }
    const x=.017*cos(v*tau),y=.017*sin(v*tau)
    point(c.x+x*a.x+y*b.x,c.y+x*a.y+y*b.y,c.z+y*b.z,gold,.87+.13*cos(30*u*tau))
  })
  const jade=0x62c8b0
  const rows=[[2.28,.011,gold],[1.91,.011,gold],[1.9,.029,jade],[1.87,.041,jade],
    [1.84,.029,jade],[1.83,.011,gold],[1.64,.011,gold],[1.62,.039,red],
    [1.59,.042,red],[1.58,.033,gold],[1.55,.033,gold],[1.54,.044,red],[1.29,.069,red],[1.288,.001,red]]
  patch(rows.length-1,low?10:18,(u,v,i,j)=>{
    const [y,r,color]=rows[i]
    const offset=.189+.044*smoothstep(1.85-y,0,.52)
    point(r*cos(v*tau),y,offset+r*sin(v*tau),color,j%2 ? .7 : 1)
  })
}

// Built only on approach, after shop 2 has streamed in. Local +Z faces
// north. Keep the wave on the outer side of the window transom (+.074 m).
function hang(front,low){
  let seed=20270101
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const f=fabric(),rows=low?7:12,cols=low?5:8,phase=[]
  for(let s=-2;s<=2;s++){
    const length=1.12-.054*Math.abs(s)+.028*random(),wave=phase.length*.57+.32*random()
    phase.push(wave)
    f.patch(rows,cols,(u,v,i,j)=>{
      const fold=sin(tau*v+.48*wave+.54*u)
      const dye=i===rows-1?gold:Math.abs(s)===2?0x96334a:0x225866
      f.point(.242*s+.232*(v-.5),2.274-u*length,.135+.016*fold,dye,
        (j===0||j===cols ? .55 : 1)*(.92+.22*fold))
    })
  }
  const cloth=f.tri.length
  knot(f,low)
  const g=f.finish(),p=g.attributes.position
  g.computeVertexNormals()
  p.setUsage(T.DynamicDrawUsage)
  const count=phase.length*(rows+1)*(cols+1),rest=p.array.slice(0,count*3),fps=low?18:30
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.53})
  const pair=new T.InstancedMesh(g,mat,2)
  for(let i=0;i<2;i++)pair.setMatrixAt(i,new T.Matrix4().makeTranslation((2*i-1)*1.9,0,0))
  pair.computeBoundingSphere();pair.boundingSphere.radius+=.04
  front.add(pair)
  let last,near=true
  return (distance,t,still)=>{
    pair.visible=distance<(pair.visible?46:40)
    if(!pair.visible)return
    near=distance<(near?24:21)
    g.setDrawRange(0,near?g.index.count:cloth)
    // Only the cloth prefix changes. Sample the bounded coast clock, not
    // frame count; the cloth returns to its rest folds in reduced motion.
    const time=still||!near ? null : Math.floor(t*fps)/fps
    if(time===last)return
    last=time
    let k=0
    for(const angle of phase)for(let i=0;i<=rows;i++){
      const u=i/rows,dz=time===null ? 0 : .031*u*u*sin(time*PI/2+angle-2*u)
      for(let j=0;j<=cols;j++,k++)p.setZ(k,rest[3*k+2]+dz)
    }
    p.clearUpdateRanges();p.addUpdateRange(0,rest.length);p.needsUpdate=true
  }
}

// Two red-crowned cranes. The far and near banks open out of the plane of
// the body. Put the pale leading edges and dark, scalloped remiges in the
// same strip so both silhouettes read against the sky as well as the sea.
function cranes({point,patch},low){
  const pearl=0xc2dfeb
  for(const side of [-1,1]){
    patch(low?16:28,5,(u,v,i,j)=>{
      const across=[0,.08,.44,.69,.77,1][j],bow=sin(PI*u)
      const chord=.145+.045*bow-.142*u**4
      const x=.052+.027*bow-.21*u**3-chord*across-(i%2?.014:0)*across**3
      const y=side*(.267*u+.032*bow+.011*(1-across))
      const z=.043*bow*sin(PI*across)+.052*u*u
      const c=j===0?gold:u>.89||j>3?ink:j===3?pearl:ivory
      point(x,y,z,c,i%2||j<2?1:.79)
    })
  }
  // Trailing feet, mantle, long black neck, white cheek, crown and bill.
  patch(1,1,(u,v)=>point(-.123-.172*u,-.015-.043*u+.009*v,0,v?pearl:ink))
  const profile=[[-314,-30,1,ink],[-295,-26,5,ink],[-148,-8,5,ink],[-145,-4,12,pearl],
    [-98,2,24,pearl],[-40,0,42,ivory],[20,1,39,ivory],[56,5,26,ivory],
    [75,14,15,ink],[133,34,11,ink],[174,45,10,ink],[190,48,22,ink,red],
    [204,50,26,ivory,red],[215,50,22,ink,red],[223,50,12,ink],[226,50,8,gold],[295,54,1,gold]]
  patch(profile.length-1,2,(u,v,i,j)=>{
    const [x,y,r,c,top]=profile[i],h=(y+(2*v-1)*r)/1000
    point(x/1000,h,.75*h,j===2?top??ivory:j===0?ink:c)
  })
  return (pose,i,t)=>{
    const rise=smoothstep(t,0,1),spread=smoothstep(t-.09*i,0,.4),beat=9*t-i
    pose.position.set(.46*i-.36+.25*rise,.15-.24*i+.23*(rise-.5)+.015*sin(beat),0)
    pose.rotation.set(-1.25*(1-spread)-.49*spread*cos(beat),0,.22+.055*sin(beat),'ZXY')
    pose.scale.setScalar(i?1:.78)
  }
}

// Five cupped silk petals. Each opens at its own hinge, carrying three
// pollen-tipped filaments. A darker throat gives way to a fine cream lip.
function plum({point,patch},low){
  const n=low?8:14
  patch(n,n,(u,v,i,j)=>{
    const w=2*v-1,bow=Math.sqrt(sin(PI*u))
    const x=.124*w*bow*(.67+.48*u),y=.27*u-.009*u**6*cos(w*PI)
    const c=i===n||j===0||j===n?ivory:u<.25?0xb51d52:u<.63?0xf95683:0xffa7ae
    point(x,y,.05*(u*u+w*w*bow),c,.98-.24*w*w+.04*cos(6*w*PI))
  })
  for(let k=-1;k<=1;k++){
    const x=k*.033,y=k ? .068 : .094
    patch(1,1,(u,v)=>point(u*x+.005*(v-.5),y*u,.04,gold))
    patch(low?6:10,1,(u,v)=>point(x+.012*v*cos(tau*u),y+.012*v*sin(tau*u),.046,v?gold:ivory))
  }
  return (pose,i,t)=>{
    const bloom=smoothstep(t-.045*i,0,.45)
    pose.position.set(0,.14*(t-.5),0)
    pose.rotation.set(1.36-1.24*bloom,0,tau*i/5+.34*t,'ZXY')
    pose.scale.setScalar(.3+.72*bloom)
  }
}

// One strand unfurls from a loose coil. A narrow amber edge survives even
// against white water. Reveal the indexed strip, not a succession of sprites.
function thread({point,patch},low){
  const n=low?100:180,colors=[0x91451d,gold,0xfffbd8,gold,0xc26517]
  patch(n,4,(u,v,i,j)=>{
    const a=tau*(3*u-1.32*u*u),da=tau*(3-2.64*u),r=.155-.091*u
    const dx=r*da*cos(a)-.091*sin(a),dy=.31+.76*u-.055*da*sin(a)
    const width=(v-.5)*(.026+.009*cos(3*a))/Math.hypot(dx,dy)
    point(r*sin(a)+width*dy,.31*u+.38*u*u-.35+.055*cos(a)-width*dx,.08*cos(a),colors[j])
  })
  return (pose,i,t,g)=>{
    const start=Math.floor(n*.68*smoothstep(t,.58,1))
    const end=Math.ceil(n*(.13+.87*smoothstep(t,0,.8)))
    g.setDrawRange(start*24,(end-start)*24)
    pose.rotation.z=-.11+.19*t
  }
}

function wish(scene,id,low){
  const f=fabric(),pose=new T.Object3D()
  const animate=(id===2?cranes:id===5?plum:thread)(f,low)
  const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,forceSinglePass:true,
    transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false})
  const mesh=new T.InstancedMesh(f.finish(),material,id===2?2:id===5?5:1)
  mesh.name='상생의 손 · '+(id===2?'학':id===5?'매화':'금실')
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.renderOrder=1000;mesh.frustumCulled=false
  scene.add(mesh)
  let previous
  function draw(camera,elapsed,still){
    const t=still ? .72 : elapsed/duration
    if(t!==previous){
      for(let i=0;i<mesh.count;i++){
        animate(pose,i,t,mesh.geometry)
        pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix)
      }
      mesh.instanceMatrix.needsUpdate=true;previous=t
    }
    // Frame above the traveller using the short side, also during camera
    // turns, portrait rotation and changes between walking and scenic lenses.
    const p=camera.projectionMatrix.elements,d=1.5
    mesh.scale.setScalar(d/Math.max(p[0],p[5]))
    mesh.quaternion.copy(camera.quaternion)
    mesh.position.set(0,.235*d/p[5],-d).applyQuaternion(camera.quaternion).add(camera.position)
    material.opacity=smoothstep(elapsed,0,.23)*(1-smoothstep(elapsed,2.08,duration))
  }
  return {mesh,draw}
}

export function festival(scene,low){
  const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
  const effects=new Map()
  let front,curtain,active,elapsed
  function stop(){
    if(active)active.mesh.visible=false
    active=null
  }
  function play(id,camera){
    stop()
    if(id!==2&&id!==5&&id!==10)return
    if(!effects.has(id))effects.set(id,wish(scene,id,low))
    active=effects.get(id);active.mesh.visible=true;elapsed=0
    active.draw(camera,elapsed,reduced?.matches)
  }
  function tick(camera,dt,t){
    if(!front)front=scene.getObjectByName('복주머니 공방')
    if(front){
      const distance=camera.position.distanceTo(front.position)
      if(!curtain&&distance<40)curtain=hang(front,low)
      if(curtain)curtain(distance,t,reduced?.matches)
    }
    if(!active)return
    elapsed+=dt
    if(elapsed+1e-6>=duration)stop()
    else active.draw(camera,elapsed,reduced?.matches)
  }
  return {tick,play,stop}
}
