import * as T from 'three'
import css from './guide.css'
import {events,eventLabel,kst,DAY,sunAt} from '../solar.js'
import {sunriseView} from '../plan.js'
import {adaptive} from '../quality.js'
import {chartMap} from './map.js'

const loaders={astro:()=>import('./astro.js'),yi:()=>import('./yi.js'),tarot:()=>import('./tarot.js'),saju:()=>import('./saju.js')}
const stopNames={sun:'해맞이 바다',atlas:'운세 지도',card:'2027 종합 운세'}
const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
export function guide(host){
 const {sites,walker,renderer,scene,camera,workshop,view,square,low,resize,resume}=host
 const style=document.createElement('style');style.textContent=css;document.head.append(style)
 const canvas=renderer.domElement,dialog=document.createElement('dialog')
 dialog.id='reading';dialog.setAttribute('aria-labelledby','rTitle');dialog.setAttribute('translate','no')
 dialog.innerHTML=`<div class="rBar"><button id="rExit" aria-label="걷던 곳으로 나가기"><span aria-hidden="true">‹</span> 마을로</button><div class="rHead"><strong id="rTitle" tabindex="-1"></strong><span id="rWhere"></span></div><div class="rNav"><button id="rSkip" hidden>건너뛰기</button><button id="rMap" hidden>운세 지도</button></div></div>
 <div id="rBody"></div><div id="rBottom"><span>오락·자기 성찰용 <i>· 입력과 풀이는 이 탭에서만</i></span><button id="rStatus">0 / 4</button></div>`
 document.body.append(dialog)
 const $=id=>dialog.querySelector('#'+id),body=$('rBody'),status=$('rStatus'),villageLabel=canvas.getAttribute('aria-label')
 let vault={},completed={},shared={},lifetime,live,current,depth=0,focus,env,stop,continuation,sun,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const tally=()=>Object.keys(completed).length
 function progress(){
  const all=tally()===4
  status.classList.toggle('ready',all);status.textContent=all?'종합 카드 보기 ›':`지도  ·  ${tally()} / 4`
  status.hidden=current==='card'||current==='sun'||current==='atlas'
 }
 function dispose(){
  lifetime?.abort();lifetime=null
  live?.dispose?.();live=null;stop?.();stop=null
  if(env){
   if(canvas.parentNode!==document.body)document.body.prepend(canvas)
   canvas.setAttribute('aria-label',villageLabel)
   renderer.setRenderTarget(null);renderer.resetState()
   Object.assign(renderer.shadowMap,env.shadow,{needsUpdate:true})
   renderer.toneMapping=env.tone;renderer.toneMappingExposure=env.exposure;env=null
   document.body.classList.remove('inRoom');resize()
  }
  sun=null;body.replaceChildren();$('rSkip').hidden=true
 }
 function leave(){
  if(!dialog.open)return
  dispose();dialog.close();current=null;depth=0
  document.body.classList.remove('reading','choosing');walker.enable();resume();resize()
  if(focus?.isConnected&&!focus.hidden)focus.focus({preventScroll:true})
  else document.querySelector('#atlas').focus({preventScroll:true})
 }
 function exit(next){
  if(!dialog.open)return
  const unwind=depth;leave()
  if(unwind&&history.length>unwind){continuation=next;history.go(-unwind)}else next?.()
 }
 function push(){try{history.pushState({walk:history.state?.walk,reading:depth+1},'');depth++}catch{}}
 function back(){if(depth)history.back();else leave()}
 function toMap(){if(depth>1)back();else show('atlas')}
 function open(id='atlas'){
  if(dialog.open)return
  focus=document.activeElement;workshop.save();walker.disable();document.body.classList.add('reading','choosing')
  dialog.showModal();push();show(id)
 }
 addEventListener('popstate',e=>{
  if(dialog.open){
   if(depth===2&&e.state?.reading===1){depth=1;show('atlas')}
   else leave()
  }else if(continuation){const fn=continuation;continuation=null;fn()}
 })
 dialog.addEventListener('keydown',e=>e.stopPropagation())
 dialog.oncancel=e=>{e.preventDefault();back()}
 $('rExit').onclick=()=>exit();$('rMap').onclick=toMap;$('rSkip').onclick=()=>live?.skip?.()
 status.onclick=()=>tally()===4?show('card'):toMap()
 const viewport=()=>{
  if(!dialog.open)return
  const v=visualViewport
  dialog.style.setProperty('--vh',Math.round(v?.height||innerHeight)+'px')
  dialog.style.setProperty('--vy',Math.round(v?.offsetTop||0)+'px')
  dialog.classList.toggle('keyed',Boolean(v&&innerHeight-v.height>120&&document.activeElement?.matches('input,textarea')))
 }
 addEventListener('resize',viewport);window.visualViewport?.addEventListener('resize',viewport);window.visualViewport?.addEventListener('scroll',viewport)
 dialog.addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))requestAnimationFrame(()=>e.target.scrollIntoView({block:'nearest'}))})
 function choose(id){if(id==='gift')return exit(()=>workshop.make());if(current==='atlas'&&depth===1)push();show(id)}
 function fail(id){
  dispose();body.innerHTML='<div class="rError"><p>이 장면을 준비하지 못했어요. 마을과 다른 체험은 계속 이용할 수 있어요.</p><button class="prime">다시 열기</button></div>'
  body.querySelector('button').onclick=()=>show(id)
 }
 async function show(id){
  dispose();current=id;const place=sites.find(s=>s.id===id)
  viewport();dialog.dataset.place=id;dialog.style.setProperty('--accent',place?.color||'#e7c58e')
  $('rMap').hidden=id==='atlas';$('rTitle').textContent=place?.name||stopNames[id];$('rWhere').textContent=place?.where||'호미곶 · 2027';progress()
  $('rTitle').focus({preventScroll:true});lifetime=new AbortController();const {signal}=lifetime
  if(id==='atlas')return chartMap({body,sites,position:walker.p,completed,choose,vault,reduced,reduce:v=>reduced=v,clear(){vault={};completed={};shared={};show('atlas')}})
  if(id==='sun')return lookAtSea()
  if(id==='card'){
   try{const {summary}=await import('./card.js');if(!signal.aborted)stop=summary(body,sites,completed)}catch{if(!signal.aborted)fail(id)}
   return
  }
  body.innerHTML=`<div class="rGlass"><div class="rLoading" role="status">${place.where}에서 장면을 준비하고 있어요</div></div><section class="rPaper" aria-label="${place.name} 참여와 풀이"></section>`
  const slot=body.firstElementChild,panel=body.lastElementChild
  try{
   const needsChart=id==='astro'||id==='saju'
   const [room,works,birth]=await Promise.all([loaders[id](),import('./surface.js'),needsChart?import('./birth.js'):null,nextPaint()])
   if(signal.aborted)return
   const library=await works.prepare();if(signal.aborted)return
   env={tone:renderer.toneMapping,exposure:renderer.toneMappingExposure,shadow:{enabled:renderer.shadowMap.enabled,autoUpdate:renderer.shadowMap.autoUpdate,type:renderer.shadowMap.type}}
   document.body.classList.add('inRoom');slot.prepend(canvas)
   canvas.setAttribute('aria-label',place.name+' · '+({astro:'천구의와 밤하늘',yi:'돌탁자와 엽전 세 닢',saju:'한지 두루마리',tarot:'카드를 고르는 월넛 탁자'})[id]+' 3D 장면. 아래 또는 옆의 버튼으로도 조작할 수 있어요.')
   renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1
   Object.assign(renderer.shadowMap,{enabled:true,type:T.PCFShadowMap,autoUpdate:true,needsUpdate:true})
   const space=new T.Scene(),eye=new T.PerspectiveCamera(42,1,.01,300),budget=adaptive(low)
   const kit=library(space,id,low);stop=kit.dispose
   let w=0,h=0,last=0,time=0,count=0,dirty=true
   const ro=new ResizeObserver(()=>dirty=true);ro.observe(slot);signal.addEventListener('abort',()=>ro.disconnect(),{once:true})
   function fit(){
    w=Math.max(1,slot.clientWidth);h=Math.max(1,slot.clientHeight);eye.aspect=w/h;eye.updateProjectionMatrix()
    const ratio=Math.min(devicePixelRatio,low?1.65:1.5,Math.sqrt((low?720000:1760000)/(w*h)))*budget.scale
    renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);dirty=false
   }
   fit();const state=vault[id]??={}
   const ctx={...kit,scene:space,camera:eye,canvas,panel,signal,low,state,reduced,accent:place.color,
    birth:fn=>birth.form(panel,shared,fn,id),
    skip:yes=>{if(!signal.aborted)$('rSkip').hidden=!yes},
    gift:i=>{if(!signal.aborted&&id==='saju')exit(()=>workshop.make(i))},
    reset(){if(!signal.aborted && completed[id]){delete completed[id];progress()}},
    done(data){if(!signal.aborted){completed[id]={theme:data.theme};progress()}}}
   const part=await room.mount(ctx)
   if(signal.aborted){part?.dispose?.();return}
   live={...part,frame(now){
    if(last&&now-last>1000){last=0;budget.reset()}
    const step=last?(now-last)/1000:0;last=now;time+=Math.min(.066,step)
    if(dirty||count>12&&step>0&&budget.measure(step*1000))fit()
    part.tick(time,Math.min(.066,step),w,h)
    renderer.render(space,eye)
    if(!count++){slot.querySelector('.rLoading')?.remove();slot.dataset.drawn='true'}
   }}
  }catch{if(!signal.aborted)fail(id)}
 }
 function lookAtSea(){
  // Snapshot the actual promenade lens for a single pass; never rewrite p
  // or send a second location. The original camera is restored every frame.
  const back=new T.PerspectiveCamera();let seen,stamp=-1,lastDay,spot
  const text=document.createElement('div');text.className='seaStamp';body.append(text)
  document.body.prepend(canvas);resize();resume()
  sun={start(){
   const now=Date.now(),n=Math.floor(now/1000)
   if(stamp!==n){
    stamp=n;const today=events(now),rise=now>today.set?events(now+DAY).rise:today.rise
    if(rise!==lastDay){lastDay=rise;spot=sunriseView(sunAt(rise).yaw)}
    text.textContent=`호미곶  ${kst(now,true)} KST　·　${rise===today.rise?'오늘':'내일'} 일출 ${eventLabel(rise)}`
   }
   back.copy(camera,false);seen=view.home.root.visible;view.home.root.visible=false
   camera.position.set(spot.x,1.62,spot.z);camera.rotation.set(spot.pitch,-Math.PI/2-spot.yaw,0,'YXZ')
   camera.fov=camera.aspect<.8?36:21;camera.updateProjectionMatrix();camera.updateMatrixWorld()
  },finish(){camera.copy(back,false);view.home.root.visible=seen}}
 }
 return {open,get openNow(){return dialog.open},get sun(){return sun},frame(now){try{live?.frame?.(now)}catch{fail(current)}}}
}
