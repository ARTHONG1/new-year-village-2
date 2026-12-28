import {posts} from './posts.js'

// Identical destinations for sight checks, the chart and its distance labels.
const sites=[
 ['astro','서양 점성술','호미곶등대 앞',45,-48,'#85c5dc'],
 ['yi','주역점','해안 산책로',71,17,'#9ac5ae'],
 ['tarot','타로카드','해돋이 카페',38.86,40,'#e9a493'],
 ['saju','사주팔자','공방 서쪽 서재',11.45,40,'#e3bf80']
].map(([id,name,where,x,z,color])=>({id,name,where,x,z,color}))
export function doors(host){
 const {walker,scene,low,view,camera,square,workshop}=host,{p,nav}=walker
 const map=document.querySelector('#atlas'),door=document.querySelector('#atDoor')
 let near,guide,markers
 async function open(id){
  if(map.disabled||!view.active||document.querySelector('dialog[open]'))return
  map.disabled=true;door.disabled=true
  try{
   guide??=(await import('./guide.js')).guide({...host,sites})
   if(!document.querySelector('dialog[open]'))guide.open(id)
  }catch{
   const box=document.querySelector('#news');box.textContent='지도를 열지 못했어요. 연결을 확인하고 다시 눌러 주세요.'
   setTimeout(()=>{if(box.textContent.startsWith('지도를'))box.textContent=''},4000)
  }finally{map.disabled=false;door.disabled=false}
 }
 map.onclick=()=>open();door.onclick=()=>{if(near)open(near.id)}
 return {
  busy(now){
   if(!guide?.openNow||guide.sun)return false
   // No actor teleport, fake position packet or second render loop. Only
   // service the ordinary socket/lease while this person's view is private.
   square.maintain(now);workshop.syncWear();guide.frame(now);return true
  },
  get sun(){return guide?.sun},
  tick(dt,t,complete){
   if(!view.active)return
   if(complete&&!markers)markers=posts(scene,low)
   markers?.(camera,dt,t)
   if(guide?.sun)return guide.sun.start()
   const found=sites.find(s=>Math.hypot(s.x-p.x,s.z-p.z)<(near===s?3.55:3.05)&&nav.valid(p.x,p.z)&&nav.sight(p.x,p.z,s.x-p.x,s.z-p.z)===1)
   if(near!==found){near=found;door.hidden=!near;if(near)door.textContent=near.name+' 들어가기'}
  }
 }
}
