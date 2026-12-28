import * as T from 'three'
import {batch,mesh,node,random,ring,texture} from './astro-vault.js'
import {signAt,signs,tracks} from './astro-reading.js'

const tau=2*Math.PI,rad=tau/360,{cos,sin}=Math
const ink=color=>new T.MeshBasicMaterial({color,toneMapped:false})
const metal=color=>new T.MeshStandardMaterial({color,metalness:.65,roughness:.31})
function place(o,r,deg,z=0) {
  const a=deg*rad
  o.position.set(cos(a)*r,sin(a)*r,z)
}
// Hand-drawn, monochrome zodiac engravings independent of emoji fonts.
const glyphs=[
  'M0 16 V-5 C-5 -24 -24 -14 -10 0 M0 -5 C5 -24 24 -14 10 0',
  'M-14 -15 Q0 4 14 -15 M0 -6 A10 10 0 1 1 -0.1 -6',
  'M-12 -14 Q0 -8 12 -14 M-12 14 Q0 8 12 14 M-7 -12 V12 M7 -12 V12',
  'M-8 -9 A5 5 0 1 1 -8.1 -9 Q3 -15 14 -8 M8 9 A5 5 0 1 1 8.1 9 Q-3 15 -14 8',
  'M-8 1 A5 5 0 1 0 -7.9 1 C-12 -20 15 -18 9 0 Q1 20 15 11',
  'M-15 -9 Q-9 -15 -9 -4 V8 M-9 -4 Q-3 -15 -3 -4 V8 M-3 -4 Q4 -15 4 -4 Q3 12 13 13 M4 1 Q15 -15 13 0 Q12 7 2 14',
  'M-15 11 H15 M-15 5 H-5 A9 9 0 1 1 5 5 H15',
  'M-15 -10 Q-8 -16 -8 -4 V8 M-8 -4 Q-2 -16 -2 -4 V8 M-2 -4 Q5 -16 5 -4 V6 Q5 13 15 9 L11 6 M15 9 L12 14',
  'M-12 12 L12 -12 H2 M12 -12 V-2 M-10 -3 L3 10',
  'M-15 -9 Q-10 -16 -8 -4 L-6 6 Q0 -13 4 -10 Q6 15 14 5 C20 -8 5 -6 -1 14',
  'M-14 0 L-6 -6 L-4 -2 L4 -8 L6 -4 L14 -10 M-14 10 L-6 4 L-4 8 L4 2 L6 6 L14 0',
  'M-9 -14 Q2 0 -9 14 M9 -14 Q-2 0 9 14 M-11 0 H11'
]
function dial(ctx,rotor,brass) {
  const map=texture(1536,128,(g,w,h)=>{
    g.fillStyle='#103154';g.fillRect(0,0,w,h)
    const rng=random(901)
    for(let i=0;i<2500;i++) {
      g.fillStyle=rng()<.5?'#06152732':'#43658833'
      g.fillRect(w*rng(),h*rng(),2+rng()*16,1)
    }
    for(const [i,d] of glyphs.entries()) {
      g.save();g.translate(64+128*(11-i),61)
      g.scale(2.26,2.26);g.lineCap='round';g.lineJoin='round';g.lineWidth=1.85
      g.strokeStyle='#ffdf98';g.stroke(new Path2D(d));g.restore()
    }
  })
  const enamel=new T.MeshStandardMaterial({map,roughness:.47,metalness:.18,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.4})
  // Front face of a continuously UV-mapped annulus. Increasing tropical
  // longitude is counterclockwise; engraving texture reads clockwise.
  const n=ctx.low?96:168,g=new T.RingGeometry(1.85,2.125,n)
  // RingGeometry progresses counterclockwise. Reverse the atlas cells while
  // preserving the glyphs' handedness around the outside of the dial.
  for(let i=0;i<=n;i++)for(let k=0;k<2;k++) g.attributes.uv.setXY(i+k*(n+1),1-i/n,k)
  mesh(rotor,g,enamel)
  for(const r of [1.84,2.13,2.17]) ring(rotor,r,.014,brass)
  batch(rotor,new T.BoxGeometry(.014,.021,1),brass,360,(o,a,i)=>{
    const long=i%30===0,d=long?.28:i%10===0?.075:i%5===0?.053:.025
    const r=long?1.987:1.847-d/2
    o.rotation.set(Math.PI/2,0,a+Math.PI/2,'ZXY')
    o.position.set(cos(a)*r,sin(a)*r,.009);o.scale.set(long?1:.48,1,d)
  })
  batch(rotor,new T.SphereGeometry(.031,10,8),brass,12,(o,a)=>{o.position.set(cos(a)*2.158,sin(a)*2.158,.015)})
  const accent=ink(0xffd487)
  const highlight=mesh(rotor,new T.RingGeometry(2.125,2.171,22,1,0,tau/12),accent,0,0,.023)
  return highlight
}
const paints=[['#ffab32','#ffea89'],['#979ba6','#e7ded1'],['#785b50','#c9baa9'],['#b67746','#fee5ad'],['#8a3417','#eb8751'],['#99553d','#ffdcaa'],['#ad8d5e','#fbe8bc'],['#5097ae','#b5ebe5'],['#13448b','#6daafc'],['#a17970','#e9d3be']]
function planet(i) {
  const [base,light]=paints[i]
  const map=texture(192,96,(g,w,h)=>{
    const rng=random(667+i),striped=i>=5&&i<9
    g.fillStyle=base;g.fillRect(0,0,w,h)
    g.fillStyle=light
    if(striped) for(let j=0;j<55;j++) {
      g.globalAlpha=.09+.6*rng();g.fillRect(0,h*rng(),w,1+rng()*8)
    }
    for(let j=0;j<(striped?100:610);j++) {
      g.globalAlpha=.05+.38*rng();g.beginPath();g.ellipse(w*rng(),h*rng(),rng()*10+1,rng()*(striped?1:6)+.5,0,0,tau);g.fill()
    }
    if(i===5) {g.fillStyle='#97402c';g.globalAlpha=.9;g.beginPath();g.ellipse(85,63,14,6,.15,0,tau);g.fill()}
  })
  return new T.MeshStandardMaterial({map,roughness:.7,emissiveMap:map,emissive:0xffffff,emissiveIntensity:i===0?1.05:.12})
}
function arcLine(rotor,count,color,opacity) {
  const geo=new T.BufferGeometry()
  const v=new T.BufferAttribute(new Float32Array(count*3),3)
  geo.setAttribute('position',v)
  const line=node(rotor,new T.Line(geo,new T.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false,toneMapped:false})))
  line.frustumCulled=false
  return (r,start,span,z)=>{
    for(let i=0;i<count;i++) {
      const a=(start+span*i/(count-1))*rad
      v.setXYZ(i,r*cos(a),r*sin(a),z)
    }
    v.needsUpdate=true
  }
}
export function planetarium(ctx) {
  const root=node(ctx.scene,new T.Group(),0,6.9,-3.2),rotor=node(root,new T.Group())
  const brass=metal(0xebbc70),pale=ink(0xffda8f),cyan=ink(0x8fcddf)
  brass.emissive.setHex(0x68441c);brass.emissiveIntensity=.6
  const sector=dial(ctx,rotor,brass)
  const hub=mesh(rotor,new T.SphereGeometry(.173,32,20),metal(0x25749b))
  ring(rotor,.217,.012,brass);ring(rotor,.247,.006,pale)
  batch(rotor,new T.ConeGeometry(.036,.09,4),brass,8,(o,a)=>{
    place(o,.302,a/rad);o.rotation.z=a-Math.PI/2
  })
  const ball=new T.SphereGeometry(1,ctx.low?16:28,ctx.low?12:18)
  // Orbits are separated tracks, not a heliocentric scale model.
  const spheres=paints.map((_,i)=>{
    const body=mesh(rotor,ball,planet(i))
    body.receiveShadow=false;body.rotation.y=-1.42
    const orbit=arcLine(rotor,ctx.low?100:168,0x9ec9e2,.48)
    const sweep=arcLine(rotor,24,0xade2ff,1)
    if(i===6) {
      const belt=mesh(body,new T.RingGeometry(1.24,1.8,56),new T.MeshStandardMaterial({side:T.DoubleSide,color:0xf8d599,metalness:.22,roughness:.5}))
      belt.rotation.x=1.23;ring(belt,2,.054,brass)
      body.rotation.y=0;body.rotation.z=.38
    }
    return {body,orbit,sweep}
  })
  const asc=mesh(rotor,new T.ConeGeometry(.063,.151,4),cyan)
  const pointer=ring(rotor,.15,.009,pale)
  const hand=mesh(rotor,new T.BoxGeometry(1,.01,.008),pale)
  const selectedArc=arcLine(rotor,124,0xf3cd8c,.82)
  const connection=mesh(rotor,new T.BoxGeometry(1,.007,.006),cyan)
  const title=texture(384,96,()=>{})
  const tag=node(root,new T.Sprite(new T.SpriteMaterial({map:title,transparent:true,toneMapped:false,depthTest:false,depthWrite:false})))
  tag.renderOrder=4
  const hitPlane=new T.Plane(),ray=new T.Raycaster(),p=new T.Vector3(),p2=new T.Vector3()
  let rows=[],bodies=[],focus,signMode=false
  root.visible=false
  function load(data) {
    bodies=data; rows=tracks(data)
    for(const [i,{body,orbit,sweep}] of spheres.entries()) {
      const {r,lon,size,span}=rows[i]
      body.scale.setScalar(size);place(body,r,lon,.032)
      orbit(r,0,360,0);sweep(r,bodies[i].lon,span,.011)
    }
    asc.visible=!!bodies[10]
    if(asc.visible) {
      place(asc,1.73,bodies[10].lon,.061);asc.rotation.z=bodies[10].lon*rad-Math.PI/2
      rows.push({lon:bodies[10].lon,r:1.73,size:.104})
    }
  }
  function choose(index,isSign,peer=null) {
    signMode=isSign
    focus=isSign?{lon:index*30+15,r:1.985,size:.15}:rows[index]
    const {lon,r,size}=focus
    const sign=isSign?index:signAt(lon)
    sector.visible=isSign||!!bodies[index].sign
    sector.rotation.z=sign*Math.PI/6
    place(pointer,r,lon,.072);pointer.visible=!isSign;pointer.scale.setScalar((size+.046)/.15)
    const start=r+size+.048,end=1.84
    place(hand,(start+end)/2,lon,.018);hand.rotation.z=lon*rad;hand.scale.x=Math.max(.001,end-start)
    hand.visible=!isSign&&start<end
    selectedArc(isSign?1.825:r,0,360,.006)
    connection.visible=peer!==null
    if(peer!==null) {
      const q=rows[peer]
      p.set(r*cos(lon*rad),r*sin(lon*rad),0)
      p2.set(q.r*cos(q.lon*rad),q.r*sin(q.lon*rad),0)
      connection.scale.x=p.distanceTo(p2)
      connection.rotation.z=Math.atan2(p2.y-p.y,p2.x-p.x)
      connection.position.addVectors(p,p2).multiplyScalar(.5);connection.position.z=.014
    }
    const caption=isSign?signs[index][0]:bodies[index].name
    const g=title.image.getContext('2d');g.clearRect(0,0,384,96)
    g.font='600 54px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle'
    const width=Math.min(360,g.measureText(caption).width+60)
    g.fillStyle='#071629dc';g.strokeStyle='#e1bc80';g.lineWidth=2
    g.beginPath();g.roundRect((384-width)/2,6,width,84,36);g.fill();g.stroke()
    g.fillStyle='#fff2c8';g.fillText(caption,192,49,300);title.needsUpdate=true
  }
  function pick(e) {
    const {left,top,width:w,height:h}=ctx.canvas.getBoundingClientRect()
    const x=e.clientX-left,y=e.clientY-top
    let best=Infinity,index=-1
    for(const [i,row] of rows.entries()) {
      p.set(row.r*cos(row.lon*rad),row.r*sin(row.lon*rad),.04)
      rotor.localToWorld(p);p.project(ctx.camera)
      const d=Math.hypot(x-(1+p.x)*w*.5,y-(1-p.y)*h*.5)
      if(d<best&&d<Math.max(17,row.size*Math.min(w,h)*.26)) {best=d;index=i}
    }
    if(index>=0) return {index,sign:false}
    ray.setFromCamera({x:x*2/w-1,y:1-y*2/h},ctx.camera)
    hitPlane.setFromNormalAndCoplanarPoint(rotor.getWorldDirection(p),root.position)
    if(!ray.ray.intersectPlane(hitPlane,p2))return
    rotor.worldToLocal(p2)
    const r=p2.length()
    if(r>=1.77&&r<=2.23)return {index:signAt(Math.atan2(p2.y,p2.x)/rad),sign:true}
  }
  function frame(progress,spin,tilt,aspect,t) {
    root.visible=progress>0
    if(!root.visible)return
    root.rotation.x=1.441+tilt+(1-progress)*.54
    rotor.rotation.z=spin
    root.scale.setScalar(.64+.36*progress)
    hub.rotation.x=.22*t
    tag.visible=progress>=1
    if(!tag.visible||!focus)return
    const azimuth=focus.lon*rad+spin
    // A short screen-facing label inside the limb avoids clipping in portrait.
    const scale=aspect<1.25?1.17:.94
    tag.scale.set(scale,scale*.25,1)
    const distance=signMode?1.56:Math.min(1.64,focus.r)
    const dy=sin(azimuth)>.7||signMode?-.245:.245
    tag.position.set(distance*cos(azimuth),distance*sin(azimuth)+(signMode?0:dy),.19)
  }
  return {load,choose,pick,frame}
}
