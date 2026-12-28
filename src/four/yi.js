import {cast, HZ, initial} from './yi-throw.js'
import {changing, kinds, read, trigrams} from './yi-book.js'
import {pavilion} from './yi-room.js'

const template = `<style>
.yi-wrap{word-break:keep-all;overflow-wrap:anywhere}
#reading .yi-wrap [hidden],.yi-wrap [hidden]{display:none!important}
.yi-wrap .yi-fields input{width:100%;min-width:0}
.yi-wrap .yi-actions{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.yi-wrap .yi-actions .prime{flex:1 1 138px;white-space:nowrap}
.yi-wrap .yi-actions button{font-size:.9em}
.yi-wrap .yi-board{display:flex;flex-direction:column-reverse;gap:6px}
.yi-wrap .yi-row{display:grid;align-items:center;grid-template-columns:1.5em minmax(3em,1fr) 3.3em 7.3em;gap:6px;font-size:.82em;line-height:1.5;font-variant-numeric:tabular-nums}
.yi-row span:last-child{justify-self:end}
.yi-wrap .yi-line{display:block;height:7px;border-radius:1px;background:currentColor}
.yi-wrap .yi-line.yi-yin{background:linear-gradient(to right,currentColor 42%,transparent 42% 58%,currentColor 58%)}
.yi-wrap .yi-moves{color:var(--accent)}
.yi-wrap .yi-empty{opacity:.38}
.yi-empty .yi-line{height:1px}
.yi-wrap .yi-pair{display:flex;align-items:center;gap:14px}
.yi-wrap .yi-symbol{flex:0 0 53px;display:flex;flex-direction:column-reverse;gap:4px;color:var(--gold)}
.yi-wrap .yi-symbol .yi-line{height:5px}
.yi-wrap .yi-pair h3{margin:0}
.yi-wrap .yi-pair .hint{margin:4px 0 0}
.yi-wrap .yi-sub{color:var(--gold);font-size:.91em}
.yi-wrap [data-yi-live]:empty{display:none}
#reading .yi-wrap [data-yi-result] p{margin:0 0 6px}
#reading .yi-wrap [data-yi-result] h2{margin-bottom:1px}
#reading .yi-wrap .yi-pair h3{margin:0}
#reading .yi-wrap .yi-actions .prime{width:auto}
#reading .yi-wrap .yi-actions [data-yi-reset]{padding-inline:8px}
</style>
<div class="yi-wrap stack">
 <div class="yi-fields stack">
  <h2>무엇을 묻고 싶나요?</h2>
  <label class="stack">마음에 둔 질문 · 선택
    <input id="yiQuestion" data-yi-question type="text" maxlength="100" placeholder="새 일을 어떻게 시작할까?" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
  </label>
 </div>
 <div class="yi-actions">
  <button data-yi-throw class="prime" type="button"></button>
  <button data-yi-view type="button"></button>
  <button data-yi-reset hidden type="button">다시 묻기</button>
 </div>
 <p class="hint" data-yi-tip>탁자를 누르거나 버튼으로 여섯 번 던져요. 질문은 이 화면에서만 쓰고, 마음속으로만 물어도 좋아요.</p>
 <p class="yi-sub" role="status" data-yi-live></p>
 <div class="stack" data-yi-result hidden></div>
 <div class="stack slab">
  <div class="eyebrow" data-yi-progress></div>
  <div class="yi-board" data-yi-lines></div>
  <div class="hint">글자 3점 · 달 2점　/　◆ 변효<br>탁자 왼쪽 엽전부터 기록해요.</div>
 </div>
 <details><summary>엽전으로 괘를 읽는 법</summary>
 <p>멈춘 세 면의 합으로 아래부터 한 줄씩 그립니다. 홀수는 이어진 양, 짝수는 끊어진 음입니다. 첫 세 줄은 아래 괘, 다음 세 줄은 위 괘예요.</p>
 <p>7 소양과 8 소음은 그대로, 6 노음은 양으로, 9 노양은 음으로 바뀝니다. 바뀌기 전이 본괘, 달라지는 줄이 변효, 모두 뒤집은 모습이 지괘입니다.</p>
 <p>문왕 64괘의 자연 이미지와 효의 자리를 일상에 빗댄 풀이입니다. 고전 효사의 직역이나 미래의 예고가 아닌 오락과 자기 성찰로 즐겨 주세요.</p></details>
</div>`

function element(parent,tag,text,cls) {
  const el=document.createElement(tag)
  if(cls) el.className=cls
  if(text) el.textContent=text
  parent.append(el)
  return el
}
function stroke(parent, value) {
  element(parent,'span','','yi-line'+(value%2?'':' yi-yin')).setAttribute('aria-hidden','true')
}
function part(parent,h,title) {
  const head=element(parent,'div','','yi-pair')
  const symbol=element(head,'div','','yi-symbol')
  for(let i=0;i<6;i++) stroke(symbol,(h.bits>>i)&1)
  const label=element(head,'div')
  element(label,'div',`${title} · 제${h.number}괘`,'eyebrow')
  element(label,'h3',h.name)
  element(label,'div',`위 ${trigrams[h.upper]} · 아래 ${trigrams[h.lower]}`,'hint')
  element(parent,'p',h.text)
  element(parent,'p',h.advice,'yi-sub')
}

export function mount(ctx) {
  const {state,panel,canvas,signal} = ctx
  state.lines ??= []
  const room=pavilion(ctx)
  const poses=()=>state.lines.at(-1)?.poses ?? initial()
  room.show(poses())
  panel.innerHTML=template
  const find=sel=>panel.querySelector(sel), question=find('[data-yi-question]')
  const toss=find('[data-yi-throw]'), view=find('[data-yi-view]'), reset=find('[data-yi-reset]')
  const board=find('[data-yi-lines]'), result=find('[data-yi-result]'), live=find('[data-yi-live]')
  const on=(el,key,fn)=>el.addEventListener(key,fn,{signal})
  let active=null, carry=0
  question.value=state.question || ''
  on(question,'input',()=>{state.question=question.value})
  on(question,'keydown',e=>{if(e.key==='Enter' && !e.isComposing){e.preventDefault();question.blur()}})
  function updateView() {
    view.textContent=state.near?'바다 보기':'탁자 보기'
  }
  function render(announce=false) {
    const count=state.lines.length, end=count===6
    const last=state.lines.at(-1)
    find('.yi-fields').hidden=!!count || !!active
    find('[data-yi-tip]').hidden=!!count || !!active
    reset.hidden=!count || !!active
    toss.hidden=end
    toss.disabled=!!active
    if(!end) toss.textContent=active?'엽전이 도는 중…':`엽전 던지기 · ${count+1}/6`
    result.hidden=!end
    result.replaceChildren()
    updateView()
    live.textContent=active?`${count+1}효 · 세 엽전이 멈출 때까지 기다려요.`:last?`${count}효　${last.faces.join(' + ')} = ${last.value} · ${kinds[last.value]}${changing(last.value)?' ◆':''}`:''
    find('[data-yi-progress]').textContent=`아래에서 위로　${count} / 6효`
    board.replaceChildren()
    for(let i=0;i<6;i++) {
      const line=state.lines[i], moves=changing(line?.value)
      const row=element(board,'div','','yi-row'+(!line?' yi-empty':moves?' yi-moves':''))
      row.dataset.yiLine=i+1
      element(row,'span',`${i+1}효`)
      stroke(row,line?.value || 1)
      element(row,'span',line?`${kinds[line.value]}${moves?' ◆':''}`:'')
      if(line) {
        row.dataset.faces=line.faces.join('')
        element(row,'span',line.faces.map(x=>x===3?'글':'달').join(' · ')+`　${line.value}`)
      }
    }
    if(end) {
      const {base,next,changes}=read(state.lines.map(l=>l.value))
      element(result,'h2',base.title)
      if(state.question?.trim()) {
        const note=element(result,'details')
        element(note,'summary','나만의 질문 보기')
        element(note,'p',state.question)
      }
      part(result,base,'본괘 · 지금')
      const motion=element(result,'div','','stack slab')
      motion.dataset.yiChanges=changes.length
      element(motion,'h3',changes.length?`변효 ${changes.length}개 · 움직이는 자리`:'변효 없음 · 고요한 수면')
      if(!next) element(motion,'p',`여섯 줄 모두 그대로라 별도의 지괘가 없습니다. 지금은 ${base.name}의 뜻을 조금 더 지켜보세요. 일주일 뒤 같은 질문을 떠올리면 무엇이 다르게 보일까요?`)
      for(const c of changes) {
        element(motion,'div',`${c.line}효 ${c.label} · ${c.role}　${c.turn}`,'yi-sub')
        element(motion,'p',c.text)
      }
      if(next) part(result,next,'지괘 · 바뀐 뒤')
      element(result,'p','정해진 미래가 아닌, 마음을 비춰 보는 오락용 풀이예요.','hint')
      if(announce) {
        const {theme,title,advice}=base
        ctx.done({theme,title,advice})
      }
    }
    panel.scrollTop=0
  }
  function progress(steps) {
    if(!active) return
    const settled=active.run(steps)
    state.flight.steps=active.steps
    room.show(active.coins)
    if(!settled) return
    const line=active.record()
    state.lines.push(line)
    room.show(line.poses)
    active=null
    delete state.flight
    ctx.skip(false)
    render(true)
  }
  function launch(aim) {
    if(active || state.lines.length>=6) return
    question.blur()
    state.near=true
    const seed=Math.floor(Math.random()*4294967296)
    active=cast(seed,poses(),aim)
    state.flight={seed,aim,steps:0}
    carry=0
    if(ctx.reduced) progress()
    else {ctx.skip(true);render()}
  }
  on(toss,'click',()=>launch(0))
  on(view,'click',()=>{state.near=!state.near;updateView()})
  on(reset,'click',()=>{
    if(active) return
    ctx.reset()
    state.lines=[]
    state.question=question.value=''
    state.near=false
    room.show(poses())
    render()
  })
  function point(e) {
    const r=canvas.getBoundingClientRect()
    return [(e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1]
  }
  on(canvas,'pointermove',e=>room.aim(...point(e)))
  on(canvas,'pointerleave',()=>room.aim(0,0))
  on(canvas,'click',e=>{
    const [x,y]=point(e)
    if(Number.isFinite(x) && (state.near || y>-.21)) launch(Math.max(-1,Math.min(1,x)))
  })
  if(state.flight) {
    const {seed,aim,steps}=state.flight
    active=cast(seed,poses(),aim)
    active.run(steps)
    room.show(active.coins)
    if(ctx.reduced) progress()
    else ctx.skip(true)
  }
  render()
  return {
    tick(t,dt,w,h) {
      room.tick(t,dt,w,h)
      if(active) {
        carry+=dt*HZ
        const steps=Math.floor(carry)
        carry-=steps
        progress(steps)
      }
    },
    skip(){room.snap();progress()}
  }
}
