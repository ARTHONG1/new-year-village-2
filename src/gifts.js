import {readHandoff,unpack,swatch} from './emblem.js'
import {studioThree} from './lease.js'
import {angle} from './together.js'
import {festival} from './festival.js'

const $=id=>document.getElementById(id), kitURL=WORKSHOP_FILE
const independent=['localhost','127.0.0.1'].includes(location.hostname)?`http://${location.hostname}:5186/`:'https://arthong1.github.io/new-year-pouch/'
const prefix='nyv2:walk:1:',fresh=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(36)).join('-')
const validId=id=>typeof id==='string'&&/^[a-z0-9-]{5,32}$/.test(id)
function readWalk(id,nav){
 if(!validId(id))return
 try{
  const s=JSON.parse(sessionStorage.getItem(prefix+id)),age=Date.now()-s.at
  if(s.schema!==1||s.layout!==1||s.id!==id||!Number.isFinite(age)||age<0||age>1800000||![0,1].includes(s.style)||
   ![s.x,s.z,s.heading,s.pitch,s.yaw,s.zoom,s.wide].every(Number.isFinite)||Math.abs(s.pitch)>1.42||s.zoom<.65||s.zoom>1.85||s.wide<0||s.wide>1||
   typeof s.third!=='boolean'||typeof s.moved!=='boolean'||(s.wear!==0&&!unpack(s.wear)))return
  return {...s,yaw:angle(s.yaw),heading:angle(s.heading),valid:nav.valid(s.x,s.z)}
 }catch{}
}
// Read before creating a world or network session. Never retain an incoming hash.
export function entry(){
 const hash=location.hash
 if(!hash)return 0
 try{history.replaceState(null,'',location.pathname+(location.search==='?solo'?'?solo':''))}catch{return -2}
 return readHandoff(hash)||-1
}
export function unavailable(message){
 const a=document.createElement('a');a.href=independent;a.rel='noreferrer';a.textContent='새해 복주머니만 열기'
 message.append(document.createElement('br'),a)
}
export function gifts({walker,view,square,renderer,scene,camera,low,transfer,pause,resume,getWide,setWide}){
 const {p,nav}=walker,canvas=renderer.domElement,sign=festival(scene,low),dialog=$('giftPanel'),studio=$('studio'),root=$('loom').attachShadow({mode:'open'})
 const initial=history.state,record=transfer?null:readWalk(initial?.walk,nav),id=record?.id||fresh()
 let wear=0,near=false,hand=false,wishing=0,ending=0,noticeTimer,choice,previous
 let generation=0,editor,depth=0,timer,slow,attempt=0,environment,preset,restoreFocus
 function note(text){clearTimeout(noticeTimer);$('news').textContent=text;noticeTimer=setTimeout(()=>$('news').textContent='',4200)}
 function save(){
  if(!view.active)return
  const v={schema:1,layout:1,id,at:Date.now(),x:p.x,z:p.z,yaw:angle(p.yaw),pitch:p.pitch,heading:view.heading,third:view.third,zoom:walker.zoom,moved:walker.moved,wide:getWide(),style:view.home.style,wear,attached:true}
  try{sessionStorage.setItem(prefix+id,JSON.stringify(v))}catch{}
 }
 function remember(state,push=false){
  try{history[push?'pushState':'replaceState']({walk:id,...state},'');return true}catch{return false}
 }
 function equip(n){
  wear=n;view.home?.wear(n);$('minePouch').hidden=!n;save()
  if(square.canShare)square.publish(n)
 }
 function join(style){
  if(view.active||dialog.open)return
  square.enter(style);if(wear)equip(wear)
  if(!record)remember({});save()
 }
 for(const b of document.querySelectorAll('[data-style]'))b.onclick=()=>join(Number(b.dataset.style))
 function closePanel(){
  if(!dialog.open)return
  dialog.close();document.body.classList.remove('choosing')
  if(view.active&&!studio.open)walker.enable()
  if(previous?.isConnected)previous.focus({preventScroll:true})
 }
 function panel(title,copy,n=0){
  if(!dialog.open){previous=document.activeElement;walker.disable();document.body.classList.add('choosing')}
  $('giftTitle').textContent=title;$('giftNote').textContent=copy;$('giftState').textContent='';$('actions').replaceChildren()
  $('cloth').hidden=!n;if(n)$('sample').textContent=swatch($('ornament'),n)
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0;$('giftTitle').focus({preventScroll:true})
 }
 function button(key,label,run,accent=false){
  const b=document.createElement('button');b.type='button';b.id=key;b.textContent=label;b.classList.toggle('prime',accent);b.onclick=run;$('actions').append(b);return b
 }
 dialog.oncancel=e=>{e.preventDefault();closePanel()}
 // Don't let movement, gesture, or camera hotkeys leak out of a dialog.
 for(const modal of [dialog,studio])modal.addEventListener('keydown',e=>e.stopPropagation())
 function confirmWear(n){
  panel('복주머니를 달까요?', '달고 있는 동안 주변 사람에게 비단색과 대표 자수·실 색만 보여요. 이름·편지·손그림은 가져오지 않아요.',n)
  button('carry','복주머니 달기',()=>{equip(n);closePanel()},true)
  button('skipWear','그냥 걷기',closePanel)
 }
 $('minePouch').onclick=()=>{
  panel('내 복주머니','주변 사람에게 이 장식만 보여요. 편지와 이름은 보이지 않아요.',wear)
  button('detach','복주머니 빼기',()=>{equip(0);closePanel();note('복주머니를 뺐어요.')},true)
  button('dismiss','계속 걷기',closePanel)
 }
 function step(s,push=true){
  const ref={id:s.id,slot:s.slot}
  const next=depth+(push?1:0)
  if(remember({editor:ref,depth:next},push))depth=next
  save()
 }
 function hold(){
  restoreFocus=document.activeElement;save();walker.disable();square.publish(0);document.body.classList.add('crafting')
  square.maintain(performance.now());pause();timer=setInterval(()=>square.maintain(performance.now()),1000)
  const {toneMapping,toneMappingExposure,shadowMap}=renderer
  environment={toneMapping,toneMappingExposure,shadow:{type:shadowMap.type,enabled:shadowMap.enabled,autoUpdate:shadowMap.autoUpdate}}
  studio.showModal()
 }
 function finish(){
  if(!studio.open)return
  generation++;clearInterval(timer);clearTimeout(slow);closePanel()
  try{editor?.dispose()}finally{
   editor=null;document.body.prepend(canvas);root.replaceChildren();studio.close();document.body.classList.remove('crafting')
   renderer.setRenderTarget(null);renderer.resetState();renderer.toneMapping=environment.toneMapping;renderer.toneMappingExposure=environment.toneMappingExposure
   Object.assign(renderer.shadowMap,environment.shadow,{needsUpdate:true});depth=0;walker.enable();square.maintain(performance.now());resume()
   if(restoreFocus?.isConnected)restoreFocus.focus({preventScroll:true})
   if(!square.ready&&!location.search.includes('solo'))note('걷던 자리로 돌아왔어요. 광장에 다시 연결하고 있어요.')
  }
 }
 function leave(){
  if(!studio.open)return
  const count=depth;finish();if(count&&count<history.length)history.go(-count);else remember({})
 }
 function leaveMenu(){
  // A saved draft is available from the shelf. Only interrupt if leaving
  // really can lose work (for example, storage is blocked in an in-app tab).
  if(!editor||root.getElementById('draftWarning')?.hidden)return leave()
  panel('작성 중인 편지가 있어요','초안을 저장할 수 없어 나가면 사라질 수 있어요.')
  button('continueWriting','계속 쓰기',closePanel,true);button('keep','그냥 나가기',leave)
 }
 function back(){if(editor?.back())return;if(depth>1)history.back();else leave()}
 studio.oncancel=e=>{e.preventDefault();back()}
 function loading(failed){
  $('loom').hidden=true;$('waiting').hidden=false;$('retry').hidden=$('independent').hidden=!failed
  $('progress').textContent=failed?'공방이 늦어지고 있어요.':'걷던 자리를 기억했어요. 공방을 여는 중이에요.'
 }
 async function start(pick,initial,silk){
  if(!studio.open){hold();if(!initial)step({id:'loading'})}
  const token=++generation;preset=pick;clearTimeout(slow);loading(false)
  slow=setTimeout(()=>{if(generation===token&&!editor)loading(true)},3000)
  $('retry').onclick=()=>{attempt++;start(preset,initial,silk)}
  try{
   const {mount}=await import(kitURL+(attempt?'?retry='+attempt:''))
   if(token!==generation||!studio.open)return
   clearTimeout(slow);$('waiting').hidden=true;$('loom').hidden=false
   editor=mount(studioThree,root,{renderer,initial:initial?.id==='loading'?null:initial,preset,step,back,leave:leaveMenu,wear:n=>{if(unpack(n)){equip(n);leave()}}})
   // Use the pinned workshop's own colour control only on a fresh slot.
   // Never re-colour an existing draft or hand the reading to the editor.
   if(!initial&&Number.isInteger(silk)){
    const swatch=root.getElementById('simple-0')
    if(swatch){swatch.value=String(silk);swatch.dispatchEvent(new Event('change'))}
   }
   step(initial?.id==='preview'?initial:editor.state(),false)
  }catch{
   if(token!==generation)return
   clearTimeout(slow);root.replaceChildren();loading(true);$('progress').textContent='공방을 열 수 없어요. 다시 시도하거나 독립 제작을 이용해 주세요.'
  }
 }
 $('retryExit').onclick=leave;$('independent').onclick=()=>location.assign(independent)
 function stop(){wishing=0;sign.stop();$('skipWish').hidden=true}
 function shop(){stop();closePanel();start()}
 $('shop').onclick=$('nearby').onclick=shop
 function chooseWish(){
  panel('상생의 손에 소원 빌기','소원 하나를 골라 보세요. 다른 사람에게 전달되지 않아요.')
  for(const [k,label] of [[2,'건강 · 학'],[5,'행복 · 매화'],[10,'도전 · 금빛']])button('wish'+k,label,()=>{
    closePanel();if(!hand)return
    choice=k;wishing=k;ending=performance.now()+2700;sign.play(k,camera);$('skipWish').hidden=false
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)wished()
  })
  button('cancelWish','그만두기',closePanel)
 }
 function wished(){
  stop();panel('소원을 담았어요.','이 복을 담아 새 편지를 시작해 보세요. 기존 선물과 초안은 그대로예요.')
  button('wishGift','이 복으로 새 선물 만들기',()=>{closePanel();start(choice)},true);button('walkOn','계속 걷기',closePanel)
 }
 $('wish').onclick=chooseWish;$('skipWish').onclick=wished
 addEventListener('pagehide',save)
 addEventListener('popstate',e=>{
  closePanel();stop()
  if(!view.active||!e.state?.editor||e.state.walk!==id||!Number.isInteger(e.state.depth)||e.state.depth<=0||e.state.depth>=history.length){finish();return}
  depth=e.state.depth
  if(editor)editor.restore(e.state.editor);else start(0,e.state.editor)
 })
 if(transfer>0)confirmWear(transfer)
 else if(transfer<0){
  panel('장식을 확인하지 못했어요.','그냥 걷거나 원래 선물에서 다시 시도하세요.')
  button('ignore',transfer===-2?'깨끗한 주소로 열기':'그냥 걷기',transfer===-2?()=>location.replace(location.pathname):closePanel,true)
 }else if(record){
  if(record.valid)Object.assign(p,{x:record.x,z:record.z,yaw:record.yaw,pitch:record.pitch})
  else note('원래 자리가 막혀 안전한 입장점으로 돌아왔어요.')
  // A pre-upgrade saved accessory may have been private. Never publish it.
  wear=record.attached===true?record.wear:0;join(record.style);view.restore(record);walker.restore(record);setWide(record.wide)
  if(initial.editor&&Number.isInteger(initial.depth)&&initial.depth>0&&initial.depth<history.length){depth=initial.depth;start(0,initial.editor)}
 }
 function syncWear(){
  if(wear&&square.canShare&&square.shared!==wear&&!square.pending)square.publish(wear)
 }
 function tick(dt,t,now){
  if(!view.active)return
  const {x,z}=p
  const atShop=Math.hypot(x-23.95,z-42)<(near?3.6:3)&&z<45&&nav.valid(x,z)&&nav.sight(x,z,23.95-x,44.5-z)===1
  if(near!==atShop){near=atShop;$('nearby').hidden=!near}
  const distance=Math.hypot(x,z)
  hand=(distance>=6&&distance<(hand?10.5:10)||Math.hypot(x-78.8,z-1.8)<(hand?3.5:3))&&nav.valid(x,z)
  if(wishing&&!hand)stop();else if(wishing&&now>=ending)wished()
  $('wish').hidden=!hand||!!wishing
  sign.tick(camera,dt,t)
  // Explicit attachment lasts until removed in this walk. A reconnect or
  // return from the workshop has a new socket lease; only send the swatch ID.
  syncWear()
 }
 return {tick,syncWear,save,make(i){
  stop();closePanel()
  if(!Number.isInteger(i)||i<0||i>4)return start()
  start([10,5,5,2,2][i],null,[3,0,7,7,2][i])
 }}
}
