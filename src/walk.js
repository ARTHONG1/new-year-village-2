import {start} from './plan.js'
export function walk(canvas,nav){
 const p={...start},keys=new Set(),stick=document.querySelector('aside'),knob=stick.firstElementChild
 let eye,pad,a=0,b=0,vx=0,vz=0
 const look=(dx,dy)=>{p.yaw+=dx;p.pitch=Math.max(-1.42,Math.min(1.42,p.pitch+dy))}
 function clear(){keys.clear();eye=pad=null;a=b=vx=vz=0;knob.style.transform='';stick.className='';stick.style.cssText=''}
 addEventListener('blur',clear);document.addEventListener('visibilitychange',clear)
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;keys.add(e.code);if(e.code.startsWith('Arrow'))e.preventDefault()})
 addEventListener('keyup',e=>keys.delete(e.code))
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerdown=e=>{
  const touch=e.pointerType!=='mouse',point={id:e.pointerId,x:e.clientX,y:e.clientY}
  if(touch&&point.x<innerWidth*.43&&point.y>innerHeight*.53&&!pad){
   pad=point;stick.style.left=pad.x+'px';stick.style.top=pad.y+'px';stick.className='active'
  }else if(!eye)eye=point
  else return
  canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(pad?.id===e.pointerId){
   let dx=e.clientX-pad.x,dy=e.clientY-pad.y,k=Math.max(38,Math.hypot(dx,dy));a=dx/k;b=-dy/k
   knob.style.transform=`translate(${38*a}px,${-38*b}px)`
  }else if(eye?.id===e.pointerId){
   const k=2.25/Math.max(320,Math.min(innerWidth,innerHeight))
   look((eye.x-e.clientX)*k,(e.clientY-eye.y)*k);eye.x=e.clientX;eye.y=e.clientY
  }
 }
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>{
  if(pad?.id===e.pointerId){pad=null;a=b=0;knob.style.transform='';stick.className='';stick.style.cssText=''}
  if(eye?.id===e.pointerId)eye=null
 }
 const held=(...ids)=>+ids.some(id=>keys.has(id))
 function advance(dt){
  look((held('KeyE')-held('KeyQ'))*1.65*dt,(held('PageUp')-held('PageDown'))*dt)
  const r=a+held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),f=b+held('KeyW','ArrowUp')-held('KeyS','ArrowDown')
  const speed=(held('ShiftLeft','ShiftRight')?6:pad?3.9:2.85)/Math.max(1,Math.hypot(f,r)),k=1-Math.exp(-dt*18),c=Math.cos(p.yaw),s=Math.sin(p.yaw)
  vx+=((c*f-s*r)*speed-vx)*k;vz+=((s*f+c*r)*speed-vz)*k
  nav.move(p,vx*dt,vz*dt)
 }
 return {p,advance,clear}
}
