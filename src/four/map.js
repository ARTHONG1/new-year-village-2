import {edge,road,piers} from '../plan.js'
import {events,eventLabel,DAY} from '../solar.js'
const paths={astro:'M14 2v24M2 14h24M5 21C-3 12 16-5 23 7S14 30 5 21ZM6 7c-6 8 10 21 16 13S11 0 6 7Z',yi:'M4 5h20M4 10h8m4 0h8M4 15h20M4 20h8m4 0h8M4 25h20',tarot:'M3 6l11-3 5 18-11 3ZM15 6l10 2-4 17-6-2M9 13l2-4 3 4-2 4Z',saju:'M6 7h16v16H6ZM5 4h18M5 26h18M10 11h8m-8 7 8-4m-4-4v10',sun:'M2 19h24m-21 4h18M6 17a8 8 0 0 1 16 0M14 2v4M3 7l3 3m19-3-3 3',gift:'M5 4q3-3 9 1 6-4 9-1l-4 6q14 17-5 16-19 1-5-16Zm3 6h12m-6 4 3 3-3 3-3-3Z'}
const icon=id=>`<svg aria-hidden="true" viewBox="0 0 28 28"><path d="${paths[id]}"/></svg>`
export function chartMap({body,sites,position,completed,choose,vault,reduced,reduce,clear}){
 const now=Date.now(),day=events(now),rise=now>day.set?events(now+DAY).rise:day.rise,how=Object.keys(completed).length
 const points=[...sites,{id:'sun',name:'일출',where:(now>day.set?'내일 ':'오늘 ')+eventLabel(rise),x:78.8,z:-17,color:'#f9bc7e'},{id:'gift',name:'복주머니',where:'비단 공방',x:23.95,z:42,color:'#dc96ac'}]
 body.innerHTML=`<div class="rMapFrame"><div class="rChart"><canvas aria-label="북쪽 등대, 동쪽 산책로와 남쪽 상점 거리"></canvas></div><section class="rRoutes">
 <div class="eyebrow">포항 호미곶　/　새해의 네 가지 운세</div><h2>어디부터 가 볼까요?</h2>
 <p class="hint">고른 곳을 나만의 시점으로 둘러보고 걷던 자리로 돌아와요.</p>
 <div class="rChoices">${points.map(s=>`<button data-place="${s.id}" style="--paint:${s.color}">${icon(s.id)}<span><b>${s.name}</b><span>${s.where}</span></span><i>${completed[s.id]?'다시 보기':vault[s.id]?'이어서':Math.round(Math.hypot(s.x-position.x,s.z-position.z))+' m'}</i></button>`).join('')}</div>
 <button id="rCombined" data-place="card" ${how<4?'disabled':''}>${how===4?'2027 종합 카드 열기　›':`네 곳을 마치면 종합 카드가 열려요　${how} / 4`}</button>
 <div class="rToggles"><label><input type="checkbox" id="rMotion" ${reduced?'checked':''}> 동작 줄이기</label><button id="rClear" ${!Object.keys(vault).length?'hidden':''}>이 탭의 운세 지우기</button></div>
 <p class="hint">입력·풀이는 이 탭의 메모리에만 남고 새로고침하면 지워져요. 공유는 미리 본 공개 카드만 가능해요.</p></section></div>`
 body.querySelector('#rMotion').onchange=e=>reduce(e.target.checked)
 const erase=body.querySelector('#rClear');erase.onclick=()=>{erase.textContent='모두 지울까요? 한 번 더 눌러요';erase.onclick=clear}
 const map=body.querySelector('.rChart'),c=map.querySelector('canvas');c.width=1024;c.height=1152
 const g=c.getContext('2d'),u=x=>158+7.25*x,v=z=>568+7.25*z
 const draw=(array,ink,width,fill)=>{g.beginPath();for(const [x,z] of array)g.lineTo(u(x),v(z));g.strokeStyle=ink;g.lineWidth=width;if(fill){g.fillStyle=fill;g.fill()}g.stroke()}
 const grad=g.createLinearGradient(0,0,1000,1152);grad.addColorStop(0,'#122b3c');grad.addColorStop(1,'#184051');g.fillStyle=grad;g.fillRect(0,0,1024,1152)
 for(let i=8;i>=0;i--)draw(edge.map(([x,z])=>[x+i*i*.5,z]),'#d0dfdb37',2)
 draw([[-80,-150],...edge,[-80,160]],'#dfce9c',3,'#203933');draw(road,'#e5d1a955',14)
 for(const [x,z,b,d] of piers)draw([[x,z],[b,d]],'#e5d1a9',8)
 for(const z of [-25,27])draw([[-40,z],[62,z]],'#e5d1a944',8)
 for(const x of [-8,3,20,33,45])for(const z of [55,69]){g.fillStyle='#cbb98840';g.fillRect(u(x),v(z),66,62)}
 for(let i=-10;i<22;i++){
  draw([[i*10,-90],[i*10,90]],'#ffe1b916',1.4);draw([[-30,i*10],[150,i*10]],'#ffe1b916',1.4)
 }
 let seed=20270101;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<38000;i++){g.fillStyle=rnd()>.5?'#f4e6c20b':'#100d151c';g.fillRect(rnd()*1024,rnd()*1152,2,2)}
 g.strokeStyle='#d8c9a4';g.textAlign='center';g.fillStyle='#d8c9a4';g.font='32px Georgia';g.fillText('N',108,84)
 draw([[-7,-63],[-10,-53],[-7,-55],[-4,-53],[-7,-63]],'#d8c9a4',2,'#d8c9a444')
 for(const x of [0,120.77]){g.beginPath();g.arc(u(x),v(0),40,0,Math.PI*2);g.stroke();g.font='600 27px system-ui';g.fillText('상생의 손',u(x),v(0)+6)}
 const [a,b]=[Math.min(980,Math.max(44,u(position.x))),Math.min(1100,Math.max(50,v(position.z)))]
 g.beginPath();g.arc(a,b,27,0,Math.PI*2);g.fillStyle='#faf1d1';g.fill();g.fillStyle='#193441';g.fillText('나',a,b+9)
 for(const s of points){
  const button=document.createElement('button');button.dataset.place=s.id;button.tabIndex=-1;button.setAttribute('aria-label',s.name+' 위치')
  button.innerHTML=icon(s.id)+`<span>${s.name}</span>`;button.style.cssText=`--paint:${s.color};left:${u(s.x)/10.24}%;top:${v(s.z)/11.52}%`
  map.append(button)
 }
 body.querySelectorAll('button[data-place]').forEach(b=>b.onclick=()=>choose(b.dataset.place))
}
