import * as T from 'three'
import {ground} from './ground.js'
import {walk} from './walk.js'
import {navigation,start,sunriseView} from './plan.js'
import {events,eventLabel,kst,midnight,DAY,sunAt} from './solar.js'
import {hands} from './hands.js'
import {neighbourhoods} from './buildings.js'
import {blocks} from '../server/layout.json'
import {dawn} from './dawn.js'
import {lighting,skyProbe} from './light.js'
import {mirrorPass} from './reflections.js'
import {gull} from './gull.js'
import {fitting} from './avatar.js'
import {social} from './social.js'
import {adaptive} from './quality.js'
import {entry as incoming,gifts,unavailable} from './gifts.js'
import {doors} from './four/doors.js'
const transfer=incoming()
const canvas=document.querySelector('canvas'),message=document.querySelector('main')
const coarse=matchMedia('(pointer: coarse)').matches
const low=coarse||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4
function run(){
 const renderer=new T.WebGLRenderer({canvas,antialias:!low,powerPreference:'high-performance',alpha:false})
 renderer.toneMapping=T.ACESFilmicToneMapping
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(21,1,.08,2600)
 const light=lighting(renderer,scene,low),nav=navigation(),bronze=hands(scene,low,light)
 const bird=gull(scene,bronze,low)
 // The same baked rectangles as the local/production square, including
 // benches. Tree and post positions come directly from ground(). Nobody
 // can step through or orbit behind a wall before its mesh is streamed.
 for(const rect of blocks)nav.block(...rect)
 const land=ground(scene,{round:nav.round,block:()=>{}},low,light)
 const districts=neighbourhoods(scene,()=>{},light,low)
 const update=dawn(scene,light.sun,low,light.clock,land.field,light.skyCycle,light.solarRGB),walker=walk(canvas,nav),p=walker.p
 const time=document.querySelector('time'),almanac=document.querySelector('header span')
 let today,second=-1,wallTime
 function syncLabels(ms){
  const tick=Math.floor(ms/1000);if(tick===second)return
  second=tick;time.textContent=kst(ms,true)
  if(!today||midnight(ms)!==today.day){
   today=events(ms)
   almanac.textContent=`일출 ${eventLabel(today.rise)} · 일몰 ${eventLabel(today.set)}`
  }
 }
 const arrival=Date.now();syncLabels(arrival)
 // Frame the upcoming sunrise for people arriving early, including the
 // previous evening. Never track the sun or move the viewer afterwards.
 const rise=arrival>today.set?events(arrival+DAY).rise:today.rise
 const spot=arrival<=rise+45*60000?sunriseView(sunAt(rise).yaw):start
 const entry=nav.valid(spot.x,spot.z)?spot:start
 Object.assign(p,entry)
 const view=fitting(scene,walker,entry),square=social(scene,walker,view,low)
 let crafting=false
 const mirror=mirrorPass(renderer,scene,camera,update.sea,low)
 const probe=skyProbe(renderer,scene,update.sky,low,update.sea)
 const budget=adaptive(low)
 let previous=0,frames=0,scale=1,paused=false,complete=false,warmAfter=-1
 let uploads=[]
 let wide=0,lens=21,walking=54,manualLens,manualTime
 function project(){
  const blend=wide*wide*(3-2*wide)
  const fov=manualLens??(!view.active?45+(walking-54)*.55:view.third?walking:lens+(walking-lens)*blend)
  if(fov!==camera.fov){camera.fov=fov;camera.updateProjectionMatrix()}
 }
 function resize(){
  if(crafting||document.body.classList.contains('inRoom'))return
  const w=innerWidth,h=innerHeight;if(!w||!h)return
  camera.aspect=w/h;const portrait=T.MathUtils.smoothstep(1.2-w/h,0,.65)
  lens=21+15*portrait;walking=54+10*portrait;project();camera.updateProjectionMatrix()
  const dpr=Math.min(low?1.85:1.6,devicePixelRatio,Math.sqrt((low?1.04e6:2.45e6)/(w*h)))*scale
  renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false)
 }
 addEventListener('resize',resize);resize()
 const resume=()=>{previous=0;budget.reset()}
 document.addEventListener('visibilitychange',resume);addEventListener('pageshow',resume)
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;walker.clear();message.textContent='그래픽 연결을 복구하는 중입니다.'})
 canvas.addEventListener('webglcontextrestored',()=>{mirror.reset();resize();warmAfter=frames+1;paused=false;resume();message.textContent=''})
 const workshop=gifts({walker,view,square,renderer,scene,camera,low,transfer,getWide:()=>wide,setWide:v=>wide=v,
  pause(){crafting=true;renderer.setAnimationLoop(null)},
  resume(){crafting=false;resize();resume();renderer.setAnimationLoop(frame)}
 })
 const guide=doors({walker,view,square,renderer,scene,camera,workshop,low,resize,resume})
 function frame(now){
  if(crafting||paused||document.hidden)return
  // Only movement is integrated and clamped. Every rendered frame samples
  // UTC again, even after sleep, throttling, a clock correction or GL loss.
  const ms=Date.now(),resync=!previous||Math.abs(ms-wallTime)>1500
  const dt=previous?Math.min(.1,(now-previous)/1000):0;previous=now
  wallTime=ms;syncLabels(ms)
  // Bounded, shared phase for short-period animation (float GPU uniforms).
  const t=manualTime??(ms%2400000)/1000
  if(guide.busy(now))return
  walker.advance(dt)
  // A server-assigned spot beside a friend is not a look or walk input.
  if(walker.moved&&wide<1)wide=Math.min(1,wide+dt/.88)
  project();light.update(ms,t,scale,resync)
  view.follow(camera,light.sun,dt,now/1000);camera.updateMatrixWorld()
  square.tick(camera,light.sun,dt,now,scale);workshop.tick(dt,t,now)
  guide.tick(dt,t,complete)
  update(t,camera,scale);land(t,camera,scale);bird(t)
  probe(ms,resync,scale);mirror(now,scale);renderer.render(scene,camera)
  if(guide.sun)guide.sun.finish()
  if(!frames){message.textContent='';document.body.classList.add('ready');document.querySelector('small').textContent=coarse?'왼쪽 패드로 이동 · 화면을 밀어 둘러보기':'W A S D 또는 방향키로 걷기　·　드래그로 둘러보기'}
  // The promenade, ocean, trees, both castings, actors and the collision
  // map are already live. Build the unseen inland districts one per frame,
  // nearest first. No background timers and no input gate during loading.
  if(frames===1){
   // The 3rd-person lens includes the deck even when the chooser doesn't.
   // Compile against the real scene lights before expanding that view.
   renderer.initTexture(land.deck.material.map)
   void renderer.compileAsync(land.deck,camera,scene)
  }else if(frames>1&&!complete){
   const district=districts.next()
   complete=district.done
   if(complete){
    renderer.shadowMap.needsUpdate=true;warmAfter=frames+1
    uploads=[...district.value,land.canopy,land.bark]
   }
  }else if(frames===warmAfter)void renderer.compileAsync(scene,camera)
  // compileAsync creates programs, not texture storage. Spread uploads over
  // separate frames rather than stalling on the first turn toward the shops.
  else if(complete&&frames>warmAfter&&frames<=warmAfter+uploads.length){
   renderer.initTexture(uploads[frames-warmAfter-1])
  }
  frames++
  if(frames>15&&dt>0&&budget.measure(dt*1000)){
   scale=budget.scale;resize()
  }
 }
 if(navigator.webdriver)window.__homi={p,nav,view,square,renderer,scene,camera,walker,sun:light.sun,get wallTime(){return wallTime},get frames(){return frames},get complete(){return complete},get quality(){return scale},review(fov,t){manualLens=fov;manualTime=t;project()}}
 if(!crafting)renderer.setAnimationLoop(frame)
}
try{run()}catch(e){console.error(e);message.textContent='3D 장면을 열지 못했습니다. WebGL 2와 하드웨어 가속이 켜진 브라우저에서 다시 열어 주세요.';unavailable(message)}
