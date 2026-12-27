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
 let wear=0,updating='',near=false,hand=false,wishing=0,ending=0,refresh,noticeTimer,choice,previous,wasShared=false
 let generation=0,editor,depth=0,timer,slow,attempt=0,environment,preset,restoreFocus,backAction
 function note(text){clearTimeout(noticeTimer);$('news').textContent=text;noticeTimer=setTimeout(()=>$('news').textContent='',4200)}
 function save(){
  if(!view.active)return
  const v={schema:1,layout:1,id,at:Date.now(),x:p.x,z:p.z,yaw:angle(p.yaw),pitch:p.pitch,heading:view.heading,third:view.third,zoom:walker.zoom,moved:walker.moved,wide:getWide(),style:view.home.style,wear}
  try{sessionStorage.setItem(prefix+id,JSON.stringify(v))}catch{}
 }
 function remember(state,push=false){
  try{history[push?'pushState':'replaceState']({walk:id,...state},'');return true}catch{return false}
 }
 function equip(n){
  if(square.shared||square.pending)square.publish(0)
  wear=n;view.home?.wear(n);$('minePouch').hidden=!n;updating='';save()
 }
 function join(style){
  if(view.active||dialog.open)return
  square.enter(style);if(wear)equip(wear)
  if(!record)remember({});save()
 }
 for(const b of document.querySelectorAll('[data-style]'))b.onclick=()=>join(Number(b.dataset.style))
 function closePanel(){
  if(!dialog.open)return
  dialog.close();document.body.classList.remove('choosing');refresh=backAction=null
  if(view.active&&!studio.open)walker.enable()
  if(previous?.isConnected)previous.focus({preventScroll:true})
 }
 function panel(title,copy,n=0){
  if(!dialog.open){previous=document.activeElement;walker.disable();document.body.classList.add('choosing')}
  $('giftTitle').textContent=title;$('giftNote').textContent=copy;$('giftState').textContent='';$('actions').replaceChildren()
  $('cloth').hidden=!n;if(n)$('sample').textContent=swatch($('ornament'),n)
  refresh=backAction=null
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0;$('giftTitle').focus({preventScroll:true})
 }
 function button(key,label,run,accent=false){
  const b=document.createElement('button');b.type='button';b.id=key;b.textContent=label;b.classList.toggle('prime',accent);b.onclick=run;$('actions').append(b);return b
 }
 const cancel=()=>backAction?backAction():closePanel()
 dialog.oncancel=e=>{e.preventDefault();cancel()}
 // Don't let movement, gesture, or camera hotkeys leak out of a dialog.
 for(const modal of [dialog,studio])modal.addEventListener('keydown',e=>e.stopPropagation())
 function confirmWear(n,arrival=false){
  panel(arrival?'호미곶에 가져온 복':'이 장식으로 바꿀까요?', '이 견본만 작은 허리 장식으로 달아요. 이름·편지·손그림은 가져오지 않아요. 처음엔 나만 보고, 입장 후 ‘내 복주머니’에서 공개할 수 있어요.',n)
  button('carry','나만 보기로 달기',()=>{equip(n);closePanel();if(!arrival)leave()},true)
  button('skipWear',arrival?'장착 안 함':'계속 쓰기',closePanel)
 }
 function manage(){
  panel('내 복주머니','같은 광장에 있는 분에게 비단색과 대표 자수·실 색만 보여요. 공방에 들어가거나 연결이 끊기면 공개가 끝나요.',wear)
  const share=button('publish','다른 참가자에게 보여주기',()=>{
   panel('이 광장에 보여줄까요?','현재 광장의 다른 참가자에게 이 장식만 보여요. 이름과 편지는 보내지 않아요. 다시 접속하면 나만 보기로 돌아와요.',wear)
   button('agree','보여주기',()=>{const ok=square.publish(wear);manage();if(!ok)$('giftState').textContent='지금은 공개할 수 없어요. 나만 보고 있어요.'},true)
   button('cancelPublic','취소',manage);backAction=manage
  },true)
  const hide=button('private','나만 보기',()=>{square.publish(0);refresh?.()},true)
  button('detach','장착 해제',()=>{equip(0);closePanel();note('허리 장식을 풀었어요.')})
  button('dismiss','계속 걷기',closePanel)
  let last
  refresh=()=>{
   const state=visibility(),status=state+square.canShare;if(status===last)return;last=status
   const active=!!square.shared||square.pending
   hide.hidden=!active;share.hidden=active;share.disabled=!square.canShare||square.withdrawing
   $('giftState').textContent=state+(!square.canShare?' · 연결된 광장에서 공개할 수 있어요.':'')
  };refresh()
 }
 function visibility(){return square.withdrawing?'공개 해제 중':square.shared?'광장에 공개 중':square.pending?'공개 확인 중':'나만 보기'}
 $('minePouch').onclick=manage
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
  if(!editor||editor.state().id==='home')return leave()
  panel('걷던 곳으로 돌아갈까요?',root.getElementById('draftWarning').hidden?'초안은 이 탭의 공방에서 다시 열 수 있어요. 공개는 자동으로 다시 켜지지 않아요.':'이 환경에선 초안이 사라질 수 있어요. 계속 쓰거나 먼저 선물 링크를 복사해 주세요.')
  button('keep','초안 남기고 걷기',leave,true);button('continueWriting','계속 쓰기',closePanel)
  button('standalone','독립 제작으로 열기',()=>{
   const same=new URL(independent).origin===location.origin
   panel('같은 탭에서 이어 쓸까요?',same?'이 초안만 복사해요. 원본은 남아 있고, 주소에 편지는 넣지 않아요.':'주소가 달라 초안은 옮겨지지 않아요.')
   if(same)button('copyDraft','이 초안 이어 쓰기',()=>{if(editor.offer())location.assign(independent);else $('giftState').textContent='초안을 옮길 수 없어요. 여기에서 계속 써 주세요.'},true)
   button('newGift','새 편지로 열기',()=>location.assign(independent));button('stay','여기서 계속',closePanel)
  })
 }
 function back(){if(editor?.back())return;if(depth>1)history.back();else leave()}
 studio.oncancel=e=>{e.preventDefault();back()}
 function loading(failed){
  $('loom').hidden=true;$('waiting').hidden=false;$('retry').hidden=$('independent').hidden=!failed
  $('progress').textContent=failed?'공방이 늦어지고 있어요.':'걷던 자리를 기억했어요. 공방을 여는 중이에요.'
 }
 async function start(pick,initial){
  if(!studio.open){hold();if(!initial)step({id:'loading'})}
  const token=++generation;preset=pick;clearTimeout(slow);loading(false)
  slow=setTimeout(()=>{if(generation===token&&!editor)loading(true)},3000)
  $('retry').onclick=()=>{attempt++;start(preset,initial)}
  try{
   const {mount}=await import(kitURL+(attempt?'?retry='+attempt:''))
   if(token!==generation||!studio.open)return
   clearTimeout(slow);$('waiting').hidden=true;$('loom').hidden=false
   editor=mount(studioThree,root,{renderer,initial:initial?.id==='loading'?null:initial,preset,step,back,leave:leaveMenu,wear:n=>{if(unpack(n))confirmWear(n)}})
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
  panel('상생의 손에 소원 빌기','이 자리에서 나만 보는 짧은 연출이에요. 실제 하늘과 일출 시각은 바뀌지 않아요.')
  for(const [k,label] of [[2,'건강 · 학'],[5,'행복 · 매화'],[10,'도전 · 금빛']])button('wish'+k,label,()=>{
   panel(label,'선택한 소원은 다른 사람에게 전달되지 않아요.')
   button('wishNow','이 소원 빌기',()=>{
    closePanel();if(!hand)return
    choice=k;wishing=k;ending=performance.now()+2700;sign.play(k,camera);$('skipWish').hidden=false
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)wished()
   },true)
   button('chooseAgain','다시 고르기',chooseWish);button('quitWish','그만두기',closePanel);backAction=chooseWish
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
 if(transfer>0)confirmWear(transfer,true)
 else if(transfer<0){
  panel('장식을 확인하지 못했어요.','그냥 걷거나 원래 선물에서 다시 시도하세요.')
  button('ignore',transfer===-2?'깨끗한 주소로 열기':'그냥 걷기',transfer===-2?()=>location.replace(location.pathname):closePanel,true)
 }else if(record){
  if(record.valid)Object.assign(p,{x:record.x,z:record.z,yaw:record.yaw,pitch:record.pitch})
  else note('원래 자리가 막혀 안전한 입장점으로 돌아왔어요.')
  wear=record.wear;join(record.style);view.restore(record);walker.restore(record);setWide(record.wide)
  if(initial.editor&&Number.isInteger(initial.depth)&&initial.depth>0&&initial.depth<history.length){depth=initial.depth;start(0,initial.editor)}
 }
 return (dt,t,now)=>{
  if(!view.active)return
  const {x,z}=p
  const atShop=Math.hypot(x-23.95,z-42)<(near?3.6:3)&&z<45&&nav.valid(x,z)&&nav.sight(x,z,23.95-x,44.5-z)===1
  if(near!==atShop){near=atShop;$('nearby').hidden=!near}
  const distance=Math.hypot(x,z)
  hand=(distance>=6&&distance<(hand?10.5:10)||Math.hypot(x-78.8,z-1.8)<(hand?3.5:3))&&nav.valid(x,z)
  if(wishing&&!hand)stop();else if(wishing&&now>=ending)wished()
  $('wish').hidden=!hand||!!wishing
  sign.tick(camera,dt,t);refresh?.()
  if(wear){
   const state=visibility();if(state!==updating){$('scope').textContent=state;updating=state}
   if(wasShared&&!square.shared&&!square.ready)note('연결이 끊겨 복주머니를 나만 보기로 바꿨어요.')
   wasShared=!!square.shared
  }
 }
}
