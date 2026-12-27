import * as T from 'three'
import {ground} from './ground.js'
import {walk} from './walk.js'
import {navigation,start} from './plan.js'
import {hands} from './hands.js'
import {buildings} from './buildings.js'
import {dawn} from './dawn.js'
import {lighting,skyProbe} from './light.js'
import {mirrorPass} from './reflections.js'
import {gull} from './gull.js'
const canvas=document.querySelector('canvas'),message=document.querySelector('main')
const coarse=matchMedia('(pointer: coarse)').matches
const low=coarse||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4
function run(){
 const renderer=new T.WebGLRenderer({canvas,antialias:!low,powerPreference:'high-performance',alpha:false})
 renderer.toneMapping=T.ACESFilmicToneMapping
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(21,1,.08,2600)
 const light=lighting(renderer,scene,low),nav=navigation(),bronze=hands(scene,low,light)
 const bird=gull(scene,bronze,low)
 const land=ground(scene,nav,low,light);buildings(scene,nav.block,light,low)
 const update=dawn(scene,light.sun,low,light.clock,land.field),walker=walk(canvas,nav),p=walker.p
 const mirror=mirrorPass(renderer,scene,camera,update.sea,low)
 const probe=skyProbe(renderer,scene,update.sky,low)
 let previous=0,elapsed=0,frames=0,frameTime=0,scale=1,paused=false,warmAfter=1
 let wide=0,travel=false,lens=21,walking=54,manualLens,manualTime
 function project(){
  const blend=wide*wide*(3-2*wide)
  const fov=manualLens??(lens+(walking-lens)*blend)
  if(fov!==camera.fov){camera.fov=fov;camera.updateProjectionMatrix()}
 }
 function resize(){
  const w=innerWidth,h=innerHeight;if(!w||!h)return
  camera.aspect=w/h;const portrait=T.MathUtils.smoothstep(1.2-w/h,0,.65)
  lens=21+15*portrait;walking=54+10*portrait;project();camera.updateProjectionMatrix()
  const dpr=Math.min(low?1.85:1.6,devicePixelRatio,Math.sqrt((low?1.04e6:2.45e6)/(w*h)))*scale
  renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false)
 }
 addEventListener('resize',resize);resize()
 document.addEventListener('visibilitychange',()=>{previous=0})
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;walker.clear();message.textContent='그래픽 연결을 복구하는 중입니다.'})
 canvas.addEventListener('webglcontextrestored',()=>{probe(manualTime??elapsed,true);mirror.reset();resize();warmAfter=frames+1;paused=false;previous=0;message.textContent=''})
 function frame(now){
  if(paused||document.hidden)return
  const dt=previous?Math.min(.1,(now-previous)/1000):0;previous=now;elapsed+=dt
  const t=manualTime??elapsed
  walker.advance(dt)
  if(!travel&&(Math.hypot(p.x-start.x,p.z-start.z)>.002||Math.abs(p.yaw-start.yaw)+Math.abs(p.pitch-start.pitch)>.002))travel=true
  if(travel&&wide<1)wide=Math.min(1,wide+dt/.88)
  project();camera.position.set(p.x,1.62,p.z);camera.rotation.set(p.pitch,-Math.PI/2-p.yaw,0,'YXZ')
  light.update(t,scale);update(t,camera,scale);land(t,camera,scale);bird(t)
  probe(t);mirror();renderer.render(scene,camera)
  if(!frames){message.textContent='';document.body.classList.add('ready');document.querySelector('small').textContent=coarse?'왼쪽 패드로 이동 · 화면을 밀어 둘러보기':'W A S D 또는 방향키로 걷기　·　드래그로 둘러보기'}
  // After the first frame is on screen, prepare the as-yet invisible plaza,
  // pine and masonry shaders. Never await them or hold back camera input.
  if(frames===warmAfter)void renderer.compileAsync(scene,camera)
  frames++
  if(frames>15){frameTime+=dt;if((frames-15)%75===0){
   if(frameTime>(low?2.32:1.52)&&scale>.67){scale=Math.max(.65,scale*.86);resize()}
   else if(frameTime<1.31&&scale<1){scale=Math.min(1,scale+.025);resize()}
   frameTime=0
  }}
 }
 if(navigator.webdriver)window.__homi={p,nav,renderer,scene,camera,walker,sun:light.sun,get frames(){return frames},get quality(){return scale},review(fov,t){manualLens=fov;manualTime=t;project()}}
 renderer.setAnimationLoop(frame)
}
try{run()}catch(e){console.error(e);message.textContent='3D 장면을 열지 못했습니다. WebGL 2와 하드웨어 가속이 켜진 브라우저에서 다시 열어 주세요.'}
