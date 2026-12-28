import * as T from 'three'
import {shoreline} from './yi-sea.js'
import {coins} from './yi-coins.js'
import {RAIL} from './yi-throw.js'

const PI = Math.PI, tau=2*PI
const mix = T.MathUtils.lerp

export function pavilion(ctx) {
  const {scene,camera,material,ornament,low,reduced} = ctx
  const waves = shoreline(ctx), show = coins(ctx)
  const wood = material('wood',0x85472b,2,1), dark = material('wood',0x4e2216,2,1)
  const beams = material('wood',0x723a26,1,3), ends = material('end',0xab6a3e)
  const gilt = material('brass',0xe5b264), trim = material('brass',0x96561f,2)
  const jade = material('stone',0x226860), slate = material('stone',0x495661,2,2)
  const base = material('stone',0x2e3b41,4,1)
  const paper = material('paper',0xffd79e)
  paper.emissive.set(0xff9d41)
  const porcelain = new T.MeshStandardMaterial({color:0x98c3ad,roughness:.23,metalness:.16})
  const tea = new T.MeshStandardMaterial({color:0x722908,roughness:.085,metalness:.33})
  const boxGeo = new T.BoxGeometry()
  const batches = new Map(), dummy = new T.Object3D()
  function box(mat,x,y,z,w,h,d,yaw=0,roll=0,pitch=0) {
    if (!batches.has(mat)) batches.set(mat,[])
    dummy.position.set(x,y,z)
    dummy.rotation.set(pitch,yaw,roll,'YXZ')
    dummy.scale.set(w,h,d)
    dummy.updateMatrix()
    batches.get(mat).push(dummy.matrix.clone())
  }
  function add(geo,mat,x,y,z,shadow=true) {
    const m = new T.Mesh(geo,mat)
    m.position.set(x,y,z)
    m.castShadow=shadow
    m.receiveShadow=true
    scene.add(m)
    return m
  }
  function lathe(mat,x,y,z,profile,n=low?40:80) {
    return add(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n),mat,x,y,z)
  }
  function ring(mat,x,y,z,r,thickness,n=low?64:112) {
    const geo = new T.TorusGeometry(r,thickness,low?5:8,n)
    return add(geo.rotateX(-PI/2),mat,x,y,z,false)
  }
  function spindle(mat,x,y,z,w,h) {
    const mesh = ornament(mat)
    mesh.position.set(x,y,z)
    mesh.scale.set(w,h,w)
    scene.add(mesh)
  }

  // Slightly bevelled basalt slab. Brass ridge is the physics boundary, and
  // the eight trigrams read from centre out in the Earlier Heaven arrangement.
  const count = low ? 72 : 128
  lathe(base,0,0,0,[[1.48,-1.3],[1.53,-.6],[2.34,-.48],[2.45,-.38],[2.45,-.15],[2.39,-.06],[2.3,-.04]],count)
  const slab=lathe(slate,0,0,0,[[2.46,-.23],[2.46,-.09],[2.42,-.032],[2.37,0],[.01,0],[0,0]],count)
  // Planar UVs keep the top's stone grain from pinching at the centre.
  const top = slab.geometry
  const pt=top.attributes.position, uv=top.attributes.uv
  for (let i=0; i<pt.count; i++) uv.setXY(i,.5+pt.getX(i)/4.9,.5+pt.getZ(i)/4.9)
  lathe(trim,0,0,0,[[RAIL+.07,-.01],[RAIL+.062,.035],[RAIL+.03,.062],[RAIL,.054],[RAIL,-.01]],count)
  ring(gilt,0,.049,0,RAIL+.012,.014)
  ring(gilt,0,.001,0,2.236,.011)
  ring(trim,0,.003,0,2.27,.006)
  ring(jade,0,.005,0,2.34,.025)
  ring(trim,0,-.2,0,2.46,.025)
  for(let i=0; i<8; i++) {
    const a=i*PI/4, trigram=[7,6,2,4,0,1,5,3][i]
    const x=Math.sin(a), z=Math.cos(a)
    for(let j=0;j<3;j++) {
      const r=1.805+j*.106
      if ((trigram>>j)&1) box(gilt,r*x,.006,r*z,.422,.011,.056,a)
      else for(const s of [-1,1]) box(gilt,r*x+s*z*.126,.006,r*z-s*x*.126,.17,.011,.056,a)
    }
    const b=a+PI/8, bx=Math.sin(b), bz=Math.cos(b)
    for (const s of [-1,1]) {
      box(trim,bx*1.934+bz*s*.105,.005,bz*1.934-bx*s*.105,.27,.012,.021,b-s*.62)
      box(trim,bx*1.776+bz*s*.105,.005,bz*1.776-bx*s*.105,.27,.012,.021,b+s*.62)
    }
    box(jade,bx*1.855,.009,bz*1.855,.105,.016,.105,b+PI/4)
  }
  for (let i=0;i<96;i++) {
    const a=tau*i/96
    box(i%3?trim:gilt,2.145*Math.sin(a),.005,2.145*Math.cos(a),.012,.008,i%3?.044:.102,a)
  }

  // Open timber bays. Rails stay below the horizon from the seated view.
  for(let i=-9; i<=9; i++) box(i%5?wood:dark,i*.59,-1.379,.5,.582,.14,9.5)
  for(const s of [-1,1]) {
    const x=3.56*s, z=-3.27
    lathe(beams,x,0,z,[[.26,-1.3],[.242,-.68],[.212,2.84],[.253,3.48]],20)
    lathe(trim,x,0,z,[[.278,-1.33],[.278,-.93],[.26,-.9],[.26,-.71],[.28,-.66],[.277,-.59],[.243,-.56]],20)
    for(const y of [-1.2,-.55,.16,2.65,2.83]) ring(gilt,x,y,z,y<-.7?.28:.243,.018,24)
    box(jade,x,2.85,z,.76,.22,.76)
    box(wood,x,3,z,.94,.16,.95)
    for(let i=0; i<3;i++) {
      box(dark,x-s*(.37+i*.21),2.77+i*.14,z,.6,.145,.4)
      box(trim,x-s*(.64+i*.21),2.78+i*.14,z,.038,.13,.405)
    }
    for (let i=0;i<7;i++) {
      box(beams,x+.3*s,1.17,z+.38+i*.29,.085,4.93,.064)
      box(dark,x+.3*s,1.4-i*.345,z+1.25,.099,.043,2.24)
    }
    box(wood,x,-.18,.4,.21,.12,7.32)
    box(ends,x,-.18,-3.28,.21,.12,.035)
    for(let i=1;i<9;i++) spindle(dark,x,-1.31,-3.22+.83*i,.16,1.12)
  }
  box(dark,0,-.38,-3.39,7.35,.131,.17)
  box(gilt,0,-.32,-3.39,7.28,.018,.115)
  for(let i=-8;i<=8;i++) box(beams,i*.41,-.882,-3.39,.064,.92,.061)
  box(dark,0,3.25,-3.23,8.6,.32,.56)
  box(jade,0,3.49,-3.23,8.6,.15,.72)
  for(let i=-9;i<=9;i++) box(beams,i*.47,3.73,-.1,.23,.35,8.9,0,0,-.074)

  // A six-sided hanji lamp on the west edge of the stone and a celadon cup.
  const lx=-1.78, lz=-1.015
  lathe(dark,lx,0,lz,[[.345,0],[.345,.07],[.28,.095],[.254,.15],[.33,.18],[0,.18]],8)
  lathe(paper,lx,0,lz,[[.283,.177],[.292,.28],[.292,1.016],[.265,1.11]],6)
  for(let i=0;i<6;i++) {
    const a=i*tau/6, x=Math.sin(a), z=Math.cos(a)
    box(dark,lx+x*.296,.647,lz+z*.296,.03,.94,.031,a)
    const b=a+PI/6
    for (let j=0;j<2;j++) {
      const y=.297+.681*j, ax=Math.sin(b), az=Math.cos(b)
      box(dark,lx+.255*ax,y,lz+.255*az,.304,.023,.021,b)
      for (const s of [-1,1]) box(trim,lx+.256*ax,y,lz+.256*az,.168,.018,.023,b,s*.68)
    }
  }
  lathe(dark,lx,0,lz,[[.27,1.068],[.345,1.087],[.359,1.137],[.216,1.21],[.1,1.29],[0,1.3]],6)
  ring(gilt,lx,1.13,lz,.363,.012,6)
  spindle(gilt,lx,1.26,lz,.146,.21)
  const lamp = new T.PointLight(0xffa85b,3.4,5.6,1.8)
  lamp.position.set(lx+.285,.61,lz+.17)
  scene.add(lamp)
  const cx=1.92,cz=-.78
  lathe(dark,cx,0,cz,[[.31,0],[.38,.06],[.38,.083],[.28,.079],[.0,.067]],36)
  ring(gilt,cx,.076,cz,.376,.006,36)
  lathe(porcelain,cx,0,cz,[[.145,.066],[.145,.118],[.21,.156],[.266,.248],[.29,.414],[.284,.431],[.267,.43],[.251,.24],[0,.108]],44)
  ring(gilt,cx,.43,cz,.274,.008,40)
  ring(jade,cx,.343,cz,.281,.008,40)
  add(new T.CircleGeometry(.26,40).rotateX(-PI/2),tea,cx,.363,cz,false)

  for (const [mat,list] of batches) {
    const mesh = new T.InstancedMesh(boxGeo,mat,list.length)
    list.forEach((m,i)=>mesh.setMatrixAt(i,m))
    mesh.receiveShadow=true
    mesh.castShadow=mat!==gilt && mat!==trim
    scene.add(mesh)
  }

  const sun = new T.DirectionalLight(0xffd2a1,3.1)
  const hemi = new T.HemisphereLight(0xdfeeff,0x9d6145,1.7)
  const bounce = new T.DirectionalLight(0xffffef,1.05)
  bounce.position.set(2,3,3)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(low ? 512 : 1024)
  Object.assign(sun.shadow.camera,{left:-3.2,right:3.2,top:3.2,bottom:-3.2,near:.15,far:16})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias=-.00012
  sun.shadow.normalBias=.006
  sun.shadow.radius=2
  scene.add(sun,hemi,bounce)

  let view=ctx.state.near ? 1 : 0, target=0, pitch=0, dx=0, dy=0
  const point = new T.Vector3()
  function tick(t,dt,w,h) {
    const a=Math.max(.62,w/h), time=reduced?0:t
    const sky=waves(time,Date.now()), k=sky.day.value, direction=sky.sun.value
    sun.position.set(direction.x*6-1.2,3.4+4*Math.max(0,direction.y),direction.z*5)
    sun.intensity=1.2+2.45*k
    hemi.intensity=1.22+.65*k
    paper.emissiveIntensity=.78+.08*Math.sin(time*3.1)
    lamp.intensity=2.2+.15*Math.sin(time*3.1)
    const damp=reduced?1:1-Math.exp(-7.2*dt)
    view=mix(view,ctx.state.near?1:0,damp)
    dx=mix(dx,target,damp*.4)
    dy=mix(dy,pitch,damp*.4)
    const dist=mix(5.1,4.56,view)*Math.max(1,.965/a)
    const tilt=mix(.469,.986,view)+dy*.053
    const orbit=dx*.137+.015*Math.sin(time*.32)
    const r=dist*Math.cos(tilt)
    camera.position.set(Math.sin(orbit)*r,dist*Math.sin(tilt),Math.cos(orbit)*r)
    point.set(0,mix(.87,.045,view),0)
    camera.fov=mix(54,44,view)
    camera.aspect=a
    camera.lookAt(point)
    camera.updateProjectionMatrix()
  }
  return {
    show,tick,
    snap(){view=ctx.state.near?1:0},
    aim(x,y){if(!reduced){target=x;pitch=y}}
  }
}
