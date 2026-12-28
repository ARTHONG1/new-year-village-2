import * as T from 'three'

const tau=Math.PI*2, {sin,cos}=Math
// All marks and surfaces are regenerated locally at mount. Seed: Homigot light.
export function random(seed=190312) {
  return () => ((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
export function texture(w,h,paint) {
  const c=document.createElement('canvas'); c.width=w; c.height=h
  const g=c.getContext('2d'); paint(g,w,h)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}
export function node(parent,obj,x=0,y=0,z=0) {
  parent.add(obj); obj.position.set(x,y,z); return obj
}
export function mesh(parent,geo,mat,x,y,z,cast=false) {
  const m=node(parent,new T.Mesh(geo,mat),x,y,z)
  m.castShadow=cast; m.receiveShadow=true
  return m
}
export function batch(parent,geometry,material,count,place,cast=false) {
  const m=node(parent,new T.InstancedMesh(geometry,material,count)),o=new T.Object3D()
  for(let i=0;i<count;i++) {
    place(o,i*tau/count,i)
    o.updateMatrix(); m.setMatrixAt(i,o.matrix)
  }
  m.instanceMatrix.needsUpdate=true
  m.castShadow=cast; m.receiveShadow=true
  return m
}
export function ring(parent,r,t,mat,z=0,segments=128) {
  return mesh(parent,new T.TorusGeometry(r,t,6,segments),mat,0,0,z)
}
export function turned(parent,profile,mat,y=0,segments=96,shadow=false) {
  return mesh(parent,new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),segments),mat,0,y,0,shadow)
}
// Engraving is shaded on the band itself; the edges follow a milled profile,
// not a texture silhouette. UV runs along each face rather than over the disc.
function gauge(r,width,depth,segments) {
  const a=r-width/2,b=r+width/2,c=depth/2,e=Math.min(.012,depth*.23)
  const path=[[a,-c+e],[a,c-e],[a+e,c],[b-e,c],[b,c-e],[b,-c+e],[b-e,-c],[a+e,-c],[a,-c+e]]
  const v=[],uv=[],ix=[]
  for (let j=0;j<8;j++) {
    for (let i=0;i<=segments;i++) {
      const theta=i*tau/segments,k=v.length/3
      for(let s=0;s<2;s++) {
        const [d,z]=path[j+s]
        v.push(d*cos(theta),d*sin(theta),z)
        uv.push(i/segments,j%2===0 ? s : .025)
      }
      if(i<segments) ix.push(k,k+1,k+2,k+2,k+1,k+3)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ix);g.computeVertexNormals();return g
}
function numbers(enamel) {
  return texture(2048,64,(g,w,h)=>{
    const rand=random()
    g.fillStyle=enamel?'#183856':'#ffe6b2'; g.fillRect(0,0,w,h)
    for(let i=0;i<1300;i++) {
      g.fillStyle=`rgba(39,24,15,${rand()*.19})`
      g.fillRect(rand()*w,rand()*h,rand()*19+1,1)
    }
    g.fillStyle=enamel?'#ffdc95':'#482515'
    g.fillRect(0,4,w,1.6);g.fillRect(0,h-6,w,1.6)
    g.textAlign='center'; g.textBaseline='middle'; g.font='bold 23px Georgia,serif'
    for(let i=0;i<360;i++) {
      const x=w*i/360
      g.fillRect(x,7,i%5?1.2:2.5,i%5?6:i%15?13:47)
      if(!(i%15)) g.fillText(enamel ? String(i/15+1).padStart(2,'0') : String(i).padStart(3,'0'),x+w/48,37)
    }
  })
}
function globe() {
  return texture(768,384,(g,w,h)=>{
    const rng=random(72)
    g.fillStyle='#14355a';g.fillRect(0,0,w,h)
    g.strokeStyle='#5684a0';g.lineWidth=1.3
    for(let i=0;i<24;i++) g.strokeRect(0,0,w*i/24,h*i/12)
    for(let i=0;i<850;i++) {
      g.fillStyle=i%7?'#89adc0':'#f6dc96';g.fillRect(rng()*w,rng()*h,1.7,1.7)
    }
    g.strokeStyle='#deb169'; g.lineWidth=1.6;g.fillStyle='#fff5ca'
    for(let i=0;i<26;i++) {
      let x=rng()*w,y=24+rng()*(h-48)
      for(let j=0;j<6;j++) {
        g.beginPath();g.arc(x,y,2+rng()*2,0,tau);g.fill()
        g.beginPath();g.moveTo(x,y);x+=rng()*29;y+=rng()*60-30;g.lineTo(x,y);g.stroke()
      }
    }
  })
}
function instrument(ctx,root,gold,trim,lapis) {
  const n=ctx.low?88:144
  const marked=ctx.material('brass',0xffd68f,14,1)
  marked.map=numbers(false)
  const blue=ctx.material('brass',0xffffff,14,1)
  blue.map=numbers(true);blue.metalness=.48
  const rings=[]
  const bearing=new T.SphereGeometry(1,14,10)
  for(const [i,r] of [1.68,1.47,1.25,1.04,.85].entries()) {
    const frame=node(root,new T.Group())
    rings.push(frame)
    const w=[.126,.067,.16,.065,.054][i], d=i===2 ? .19 : i===0 ? .13 : .068
    mesh(frame,gauge(r,w,d,n),i===2 ? blue : i===1||i===4 ? gold : marked,0,0,0,true)
    if(i!==4) for(const side of [-1,1]) ring(frame,r+side*(w*.5-.01),.012,trim,d/2-.004,n)
    batch(frame,bearing,i===2?trim:lapis,i===2?12:4,(o,a)=>{
      o.position.set(r*cos(a),r*sin(a),d*.48)
      o.scale.setScalar(i===2?.027:.037)
    })
    if(i<4) batch(frame,new T.CylinderGeometry(.051,.051,.22,12),trim,2,(o,a)=>{
      o.position.set((r-.105)*sin(a),(r-.105)*cos(a),0)
    },true)
  }
  const earth=node(root,new T.Group())
  const ink=new T.MeshStandardMaterial({map:globe(),metalness:.39,roughness:.26})
  mesh(earth,new T.SphereGeometry(.49,48,32),ink,0,0,0,true)
  ring(earth,.496,.012,trim).rotation.x=1.58
  ring(earth,.502,.014,gold).rotation.y=.73
  mesh(earth,new T.CylinderGeometry(.021,.021,1.57,16),trim)
  batch(earth,bearing,trim,2,(o,a)=>{o.scale.set(.062,.09,.062);o.position.y=.57*cos(a)})
  earth.rotation.z=-.38
  return {rings,earth}
}

// The walnut table and concentric pedestal share a contact point at y=-2.31.
function dais(ctx,root,gold,trim,lapis,dark) {
  const wood=ctx.material('wood',0x66351f,3,1)
  const top=ctx.material('end',0x643822,3,3)
  const n=ctx.low ? 64 : 112
  turned(root,[[2.79,-.41],[2.85,-.34],[2.85,-.25],[2.93,-.23],[2.93,-.14],[3,-.12],[3,-.03],[2.98,0]],wood,-2.31,n)
  mesh(root,new T.CircleGeometry(2.985,n),top,0,-2.31,0).rotation.x=-Math.PI/2
  for(const r of [2.76,2.68,1.61]) {
    const inlay=ring(root,r,.014,trim);inlay.rotation.x=-Math.PI/2;inlay.position.y=-2.308
  }
  const shadow=new T.MeshBasicMaterial({color:0x0a0708,transparent:true,opacity:.78,depthWrite:false,map:texture(128,128,g=>{
    const a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'black');a.addColorStop(.61,'black');a.addColorStop(1,'transparent');g.fillStyle=a;g.fillRect(0,0,128,128)
  })})
  mesh(root,new T.PlaneGeometry(3.25,3.25),shadow,0,-2.307,0).rotation.x=-Math.PI/2
  turned(root,[[1.16,0],[1.24,.04],[1.24,.09],[1.22,.12],[1.16,.13],[1.15,.23],[1.12,.26],[.98,.3],[.5,.33],[.46,.39],[.37,.42],[.34,.49],[.27,.51],[.23,.58],[.23,.66],[0,.66]],gold,-2.305,n,true)
  turned(root,[[1.172,.126],[1.172,.227],[1.152,.239]],lapis,-2.305,n)
  batch(root,new T.BoxGeometry(.017,.066,.022),trim,120,(o,a,i)=>{
    o.position.set(1.177*sin(a),-2.13,1.177*cos(a));o.rotation.y=a;o.scale.y=i%5?.55:1.12
  })
  // A fork cups the outer bearing; engraved studs fix the pivot at the sides.
  const yoke=new T.TorusGeometry(1.821,.062,10,n/2,Math.PI)
  mesh(root,yoke,dark,0,0,0,true).rotation.z=Math.PI
  batch(root,new T.CylinderGeometry(.107,.107,.29,16),gold,2,(o,a)=>{
    o.position.x=1.765*cos(a);o.rotation.z=Math.PI/2
  },true)
  batch(root,new T.SphereGeometry(.081,14,10),lapis,2,(o,a)=>{o.position.x=1.917*cos(a)})
  batch(root,new T.BoxGeometry(.04,.02,.17),gold,48,(o,a,i)=>{
    o.position.set(2.55*sin(a),-2.302,2.55*cos(a));o.rotation.y=a;o.scale.z=i%4?.4:1.24
  })
}
function hall(ctx,root,trim,dark) {
  const stone=ctx.material('stone',0x24334c,4,2)
  const c=ctx.low?10:14, R=8.4
  // Standing lamps, twisted newels and narrow windows opening to the vault.
  const lathe=ctx.ornament(dark)
  batch(root,lathe.geometry,dark,c,(o,a)=>{
    o.position.set(R*sin(a),-3.8,R*cos(a));o.scale.set(.68,6.9,.68)
  })
  batch(root,new T.CylinderGeometry(.21,.25,6.9,12),stone,c,(o,a)=>{
    o.position.set(R*sin(a),-.35,R*cos(a))
  })
  const span=R*sin(Math.PI/c)
  batch(root,new T.TorusGeometry(span,.091,6,28,Math.PI),dark,c,(o,a)=>{
    a+=Math.PI/c; const r=R*cos(Math.PI/c)
    o.rotation.y=a;o.position.set(r*sin(a),.32,r*cos(a))
  })
  turned(root,[[R,-1.78],[R-.25,-1.78],[R-.34,-1.81],[R-.34,-2.03],[R-.24,-2.09],[R-.24,-6]],stone,0,72)
  const lamps=new T.MeshStandardMaterial({color:0xffc98f,emissive:0xffad52,emissiveIntensity:2.1,roughness:.45})
  for(const [y,r,h,m] of [[-1.49,.15,.52,lamps],[-1.22,.21,.09,trim],[-1.74,.24,.11,dark]]) {
    batch(root,new T.CylinderGeometry(r*.84,r,h,8),m,c,(o,a)=>{
      o.position.set((R-.68)*sin(a),y,(R-.68)*cos(a))
    })
  }
  const n=ctx.low?72:112
  // The ribs sit beyond the illuminated plate. Their foreshortening changes
  // as the camera passes the instrument and pitches towards the zenith.
  const ribs=node(ctx.scene,new T.Group(),0,.8,-2.8)
  const cobalt=new T.MeshStandardMaterial({color:0x244e79,metalness:.45,roughness:.38})
  const filigree=new T.MeshStandardMaterial({color:0xb68b56,metalness:.63,roughness:.42})
  batch(ribs,new T.TorusGeometry(12,.047,6,36,Math.PI/2),cobalt,16,(o,a)=>{o.rotation.y=a})
  // An openwork oculus above the dial gives the moving camera a parallax cue.
  for(const r of [11.81,10,8.8,6.93,5.16,5.38]) {
    const hoop=ring(ribs,r,.032,r>6?filigree:trim,0,n); hoop.rotation.x=Math.PI/2;hoop.position.y=Math.sqrt(144-r*r)
  }
  batch(ribs,new T.OctahedronGeometry(.098),filigree,48,(o,a,i)=>{
    o.position.set(5.26*sin(a),10.785,5.26*cos(a));o.scale.y=i%3?1:2.35
  })
}
function night(ctx) {
  const rand=random(2689),sky=node(ctx.scene,new T.Group())
  const stars=ctx.low?2100:4750
  const colors=[],v=[]
  const globe=new T.SphereGeometry(34,40,28)
  const attr=globe.attributes.position,grad=[]
  for(let i=0;i<attr.count;i++) {
    const glow=Math.exp(-Math.pow((attr.getY(i)+2)/9,2))
    const tint=.5+.5*sin(attr.getX(i)*.18+attr.getZ(i)*.26)
    grad.push(.002+.006*glow,.006+.022*glow+.009*tint,.021+.051*glow+.043*tint)
  }
  globe.setAttribute('color',new T.Float32BufferAttribute(grad,3))
  mesh(sky,globe,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,toneMapped:false}))
  // Seeded star field is decorative; it is never used as ephemeris data.
  for(let i=0;i<stars;i++) {
    const a=tau*rand(),b=i%3?Math.asin(1-2*rand()):Math.min(1.56,Math.max(-1.56,sin(a-.3)*1.2+(rand()+rand()-1)*.48))
    const r=18+12*rand(),l=.095+rand()**5
    v.push(r*cos(a)*cos(b),r*sin(b),r*sin(a)*cos(b));colors.push(l*(.61+.52*rand()),l,l*(.91+.38*rand()))
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  node(sky,new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:ctx.low?1.6:1.85,sizeAttenuation:false,toneMapped:false})))
  return sky
}
export function observatory(ctx) {
  const {scene,low}=ctx
  const gold=ctx.material('brass',0xe7a65b,8,1),dark=ctx.material('brass',0x86553a,5,1)
  const trim=new T.MeshStandardMaterial({color:0xffdc8a,metalness:.82,roughness:.24})
  const lapis=new T.MeshStandardMaterial({color:0x133959,metalness:.44,roughness:.21})
  const sky=night(ctx),horizon=node(scene,new T.Group()),root=node(scene,new T.Group())
  hall(ctx,horizon,trim,dark);dais(ctx,root,gold,trim,lapis,dark)
  const {rings,earth}=instrument(ctx,root,gold,trim,lapis)
  const key=node(scene,new T.DirectionalLight(0xffe5c3,3.15),-3.8,5.2,4.6)
  key.castShadow=true
  Object.assign(key.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4,near:1,far:16})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.mapSize.setScalar(low?512:1024);key.shadow.normalBias=.009;key.shadow.bias=-.00018
  node(scene,new T.HemisphereLight(0xb5d6ff,0xe8ac79,.58))
  node(scene,new T.DirectionalLight(0x88bbff,2.2),4.8,2,-5.7)
  const lamp=node(scene,new T.PointLight(0xffb65b,6,7),1,.05,2.8)
  return function update(t,align,fly,turn) {
    root.visible=fly<.76
    horizon.visible=fly<1
    // Leave shader variants stable; no caster remains in view after flight.
    key.shadow.autoUpdate=root.visible
    if(!ctx.reduced) sky.rotation.y=.005*t
    if(!root.visible) return
    const f=1-align
    root.rotation.y=turn*f
    const base=[.17,-.97,.95,.53,-.31]
    rings.forEach((o,i)=>{
      const p=t*(i%2?-.22:.16)+i*1.8
      o.rotation.set(f*(base[i]+.21*sin(p)),f*([.17,.43,-.6,1.27,-.9][i]+.4*cos(p)),p*.42)
      o.position.z=align*(2-i)*.72
    })
    // The globe slides outward before the aligned rings separate in depth.
    earth.position.set(-1.55*Math.sin(align*Math.PI/2),align*.34,-1.9*align*align)
    earth.rotation.y=t*.17
    lamp.position.x=1.5+sin(t*.45)*1.15
  }
}
