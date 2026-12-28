import * as T from 'three'
import {points,reading,reflection,signAt,signs,synthesis,wrap} from './astro-reading.js'
import {observatory} from './astro-vault.js'
import {planetarium} from './astro-chart.js'

const duration=4.3
const step=(a,b,t)=>T.MathUtils.smootherstep(t,a,b)
const mix=T.MathUtils.lerp
const clamp=T.MathUtils.clamp

// No chart value enters HTML, a URL or a data attribute. Selector indices
// are the fixed order of the ephemeris and the twelve tropical signs.
function resultPanel(panel,chart,bodies,select,turn,restart) {
  panel.innerHTML=`<div class="stack astro-sheet">
    <div class="line"><button type="button" data-astro-left aria-label="천구를 왼쪽으로 30도 회전">↶</button>
      <select id="astroPick" data-astro-pick aria-label="천체 또는 별자리 고르기" style="flex:1;min-width:0"></select>
      <button type="button" data-astro-right aria-label="천구를 오른쪽으로 30도 회전">↷</button></div>
    <div class="hint">하늘을 끌어 돌리고, 천체나 황도 띠를 눌러 보세요.</div>
    <div class="hint" data-astro-uncertain hidden></div>
    <div aria-live="polite" aria-atomic="true">
      <div class="eyebrow" data-astro-topic></div><h2 data-astro-title></h2>
      <p class="hint" data-astro-position></p><p data-astro-detail></p>
      <p class="slab" data-astro-link style="white-space:pre-line"></p>
      <p data-astro-question></p>
    </div>
    <div class="stack"><h3>열 천체와 상승점</h3>
      <div data-astro-bodies style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px"></div>
      <div class="hint" data-astro-time></div>
    </div>
    <div><h3>나아갈 때와 쉴 때</h3><p data-astro-pair style="white-space:pre-line"></p></div>
    <details><summary>열두 별자리 펼치기</summary><div data-astro-signs style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px"></div></details>
    <div class="slab"><div class="eyebrow">올해의 작은 실천 · 태양의 자리</div><h3 data-astro-metaphor></h3><p data-astro-advice></p></div>
    <details><summary>하늘을 그린 기준</summary>
      <p data-astro-note></p>
      <p>지구에서 본 황경을 춘분점 0°부터 반시계로 표시했어요. 30°씩 나눈 열대황도 열두 구간은 실제 별자리의 모양이나 넓이와 달라요. 숫자는 0.01° 아래를 버렸어요.</p>
      <p>시각이 분명하면 주요 각 0·60·90·120·180° 중 차이가 4° 이내로 가장 가까운 천체 한 쌍을 이어 봐요. 해당하는 짝이 없으면 선을 잇지 않아요.</p>
      <p>중심은 지구를 상징해요. 원 궤도와 천체 크기·거리, 뒤쪽 별들은 위치를 구별하기 위한 연출이에요. 점성술 풀이는 미래 예측이 아닌 오락과 자기 성찰을 위한 이야기예요.</p>
    </details>
    <button type="button" data-astro-retake>출생 정보 다시 입력</button></div>`
  const get=k=>panel.querySelector(`[data-astro-${k}]`)
  const put=(k,s)=>{get(k).textContent=s}
  const pick=get('pick'),buttons=[]
  function choices(isSign,groupName,labels) {
    const group=document.createElement('optgroup');group.label=groupName;pick.append(group)
    const parent=get(isSign?'signs':'bodies')
    labels.forEach((name,i)=>{
      const o=document.createElement('option');o.textContent=name;o.value=String(buttons.length);group.append(o)
      const b=document.createElement('button');b.type='button';b.style.paddingInline='4px'
      b.textContent=name;b.setAttribute(isSign?'data-astro-sign':'data-astro-body',String(i))
      b.onclick=()=>select(i,isSign);parent.append(b);buttons.push(b)
    })
  }
  choices(false,'천체와 상승점',bodies.map(p=>p.name))
  choices(true,'황도 열두 자리',signs.map(s=>s[0]))
  pick.onchange=()=>{
    const n=pick.selectedIndex
    select(n>=bodies.length?n-bodies.length:n,n>=bodies.length)
  }
  get('left').onclick=()=>turn(Math.PI/6)
  get('right').onclick=()=>turn(-Math.PI/6)
  get('retake').onclick=restart
  put('note',chart.note);put('pair',synthesis(bodies))
  if(!chart.time||bodies.length===10) {
    get('uncertain').hidden=false
    put('uncertain',chart.time?'상승궁이 분명하지 않아 상승점은 표시하지 않아요.':'시각 미상 · 하루의 황경 범위만 보며 상승점은 추정하지 않아요.')
  }
  put('time',!chart.time?'천체는 하루의 처음과 끝 황경을 잇는 짧은 호의 가운데에 두었어요. 정확한 시각이 필요한 각도 풀이는 생략했어요.':
    bodies.length===10?'상승점을 제외한 천체 열 곳의 위치를 볼 수 있어요.':'하늘색 쐐기는 동쪽 지평선의 상승점이에요.')
  const summary=reflection(chart)
  put('metaphor',summary.title);put('advice',summary.advice)
  return function show(i,isSign) {
    pick.selectedIndex=isSign?bodies.length+i:i
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===pick.selectedIndex)))
    let entry
    if(isSign) {
      const [heading,topic,theme,,advice]=signs[i]
      const members=bodies.filter(p=>p.sign&&signAt(p.lon)===i).map(p=>p.name)
      entry={heading,topic,where:`황경 ${30*i}° 이상 · ${30*(i+1)}° 미만`,
        detail:`이 구간은 ${theme}을 상징해요.`,
        relation:members.length?`이 구간에 놓인 지점 · ${members.join(' · ')}`:'이 구간에 확실히 놓인 천체나 상승점은 없어요. 비어 있는 자리가 부족함을 뜻하지는 않아요.',question:advice}
    } else entry=reading(chart,bodies,i)
    put('title',entry.heading);put('topic',entry.topic);put('position',entry.where)
    put('detail',entry.detail);put('link',entry.relation);put('question',entry.question)
    get('link').hidden=!entry.relation
    panel.scrollTop=0
    return entry.link?.j??null
  }
}

export function mount(ctx) {
  const {canvas,panel,camera,signal,state,reduced}=ctx
  const instrument=observatory(ctx)
  let chartView,show,bodies,drag=null,elapsed=0,clock=0,phase='birth'
  let spin=state.spin??0,tilt=state.tilt??0,turn=0
  const rotate=a=>{spin=(spin+a)%(2*Math.PI);state.spin=spin}
  function pick(i,isSign) {
    state.index=i;state.sign=isSign
    const peer=show(i,isSign)
    chartView.choose(i,isSign,peer)
  }
  function finish() {
    if(phase!=='flight')return
    phase='result';state.phase=phase;state.elapsed=duration;elapsed=duration;ctx.skip(false)
    show=resultPanel(panel,state.chart,bodies,pick,rotate,restart)
    pick(state.index,state.sign)
    ctx.done(reflection(state.chart))
  }
  function fly(resume=false) {
    drag=null;phase='flight'
    bodies=points(state.chart)
    chartView??=planetarium(ctx);chartView.load(bodies)
    if(!resume) {
      state.index=0;state.sign=false;state.phase=phase;state.elapsed=0
      // Start with the selected Sun near upper left, whatever the season.
      state.spin=spin=(127-wrap(bodies[0].lon))*Math.PI/180
      state.tilt=tilt=0
    }
    elapsed=state.elapsed??0
    if(reduced||state.phase==='result'||elapsed>=duration) {finish();return}
    panel.innerHTML=`<div class="eyebrow">개인 천문관</div><h2>고리 너머로</h2>
      <p role="status">황동 고리가 한 줄로 맞춰지면 태어난 날의 황도가 머리 위에 펼쳐져요.</p>
      <p class="hint">하늘에서 천체를 골라 그 자리가 들려주는 이야기를 읽어 보세요.</p>`
    panel.scrollTop=0;ctx.skip(true)
  }
  function restart() {
    drag=null;phase='birth';state.phase=phase;elapsed=0;state.elapsed=0;turn=0
    if(state.chart)ctx.reset()
    delete state.chart
    ctx.skip(false)
    if(chartView)chartView.frame(0)
    show=null;bodies=null
    ctx.birth(chart=>{if(signal.aborted)return;state.chart=chart;fly()})
  }
  if(state.chart)fly(true);else restart()
  canvas.addEventListener('pointerdown',e=>{
    if(phase==='flight'||drag||e.button!==0)return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,spin,tilt,turn,moved:false}
    canvas.setPointerCapture(e.pointerId)
  },{signal})
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerId!==drag?.id)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!drag.moved&&dx*dx+dy*dy<25)return
    drag.moved=true
    if(phase==='birth')turn=drag.turn+dx*.008
    else if(phase==='result') {
      state.spin=spin=drag.spin-dx*5/Math.max(1,canvas.clientWidth)
      state.tilt=tilt=clamp(drag.tilt+dy*.004,-.58,.47)
    }
  },{signal})
  canvas.addEventListener('pointerup',e=>{
    if(e.pointerId!==drag?.id)return
    const click=!drag.moved;drag=null
    if(phase==='result'&&click) {
      const hit=chartView.pick(e)
      if(hit)pick(hit.index,hit.sign)
    }
  },{signal})
  const cancel=e=>{if(e.pointerId===drag?.id)drag=null}
  canvas.addEventListener('pointercancel',cancel,{signal})
  canvas.addEventListener('lostpointercapture',cancel,{signal})
  function tick(t,dt,w,h) {
    const aspect=w/h
    if(!reduced)clock=t
    if(phase==='flight') {
      elapsed+=dt;state.elapsed=elapsed
      if(elapsed>=duration)finish()
    }
    const a=step(0,1.52,elapsed),flyIn=step(1.05,3.64,elapsed)
    const up=step(2.81,duration,elapsed),open=step(3.02,duration,elapsed)
    instrument(clock,a,flyIn,turn)
    if(chartView)chartView.frame(open,spin,tilt,aspect,clock)
    const padding=Math.max(1,1/Math.max(.5,aspect))
    const fov=2*Math.atan(mix(.384,.359,up)*padding)*180/Math.PI
    if(Math.abs(camera.fov-fov)>.001){camera.fov=fov;camera.updateProjectionMatrix()}
    const drift=reduced?0:.12*Math.sin(.22*clock)
    camera.position.set((.38+drift)*(1-a),.86*(1-a),mix(6.36,-2.3,flyIn))
    camera.rotation.set(mix(-.171*(1-a),Math.atan2(6.9,.9),up),(.059+drift*.15)*(1-a),0,'YXZ')
    camera.updateMatrixWorld()
  }
  return {tick,skip:finish,dispose(){
    if(drag&&canvas.hasPointerCapture(drag.id))canvas.releasePointerCapture(drag.id)
    drag=null
  }}
}
