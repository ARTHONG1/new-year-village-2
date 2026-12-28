import {study} from './saju-study.js'
import {colors, columns, explainColumn, letters, names, readChart, silk, sound} from './saju-reading.js'

const duration = 6.5
const resultMarkup = `<style>
  .saju-grid {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;direction:rtl}
  #reading .saju-grid .saju-col {direction:ltr;display:grid;gap:4px;justify-items:center;align-content:center;min-width:0;line-height:1.25;padding:7px 0}
  #reading .saju-grid .saju-col[aria-pressed="true"] {border-color:var(--gold);background:#ae813328}
  .saju-col strong {font-family:serif;font-size:1.5rem;font-weight:600}
  .saju-col small {font-size:12px}
  .saju-bars {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;align-items:end}
  .saju-bars div {text-align:center;font-size:14px;font-weight:600}
  .saju-bars i {display:flex;align-items:end;height:36px;margin:2px 5px 4px;border-bottom:1px solid #cfb18666}
  .saju-bars b {width:100%;height:var(--value);background:linear-gradient(to right,#ffffff22,#ffffff00),currentColor;border-radius:3px 3px 0 0}
  [data-saju-explain] {white-space:pre-line}
  #reading [data-saju-result] :is(h2,h3,p) {margin:0}
  #reading [data-saju-result] h2 {margin-top:3px}
  #reading [data-saju-result] .slab {padding:12px;gap:7px}
  #reading [data-saju-result] .hint {line-height:1.55}
</style>
<div data-saju-result class="stack">
  <div><div class="eyebrow" data-saju-heading></div><h2 tabindex="-1"></h2></div>
  <div class="saju-grid" aria-label="연주부터 오른쪽에서 왼쪽으로" role="group"></div>
  <div class="saju-bars" role="group" aria-label="확인한 글자의 오행 분포"></div>
  <p class="hint" data-saju-count></p>
  <div class="slab stack"><h3 data-saju-relation></h3><p data-saju-prompt></p><p data-saju-advice></p></div>
  <div class="line"><button type="button" data-saju-gift class="prime"></button></div>
  <p class="hint" data-saju-choice></p>
  <div class="line"><button type="button" data-saju-replay>다시 펼치기</button><button type="button" data-saju-reset>다시 입력하기</button></div>
  <h3 data-saju-portrait-title></h3><p data-saju-portrait></p>
  <p data-saju-tones></p><p class="hint">한지나 위의 네 기둥을 눌러 각 글자의 뜻을 살펴보세요.</p>
  <details><summary>역법과 풀이 기준</summary><p data-saju-note></p><p>천간과 지지에 대표 오행을 하나씩 붙여 세었어요. 계절별 강약이나 지장간까지 고려한 용신이 아니라, 한자에 담긴 상징을 빌린 오락·자기 성찰용 풀이예요. 올해는 입춘 뒤 정미년(丁未年)의 천간 정화(丁火)와 나의 일간을 견주었어요.</p></details>
</div>`

export function mount(ctx) {
  const {canvas, panel, state, signal, reduced} = ctx
  const art = study(ctx)
  const find = selector => panel.querySelector(selector)
  const text = (key, content) => {find('[data-saju-' + key + ']').textContent = content}
  function select(i) {
    if (!state.chart || state.elapsed !== duration || i < 0) return
    state.selected = i
    panel.querySelectorAll('.saju-col').forEach((button, n) => button.setAttribute('aria-pressed', n === i ? 'true' : 'false'))
    text('explain',explainColumn(state.chart.pillars[i],i))
  }
  function result(announce) {
    canvas.style.cursor = 'pointer'
    ctx.skip(false)
    const chart = state.chart, r = readChart(chart)
    const day = chart.pillars[2]
    panel.innerHTML = resultMarkup
    find('h2').textContent = r.headline
    text('heading',day ? `일간 ${sound(day)[0]}(${day[0]}) · 2027 정미년` : '확인한 글자 · 2027 정미년')
    text('count',r.distribution + (r.total < 8 ? ' 미정인 자리는 세지 않았어요.' : ''))
    text('relation',r.relation); text('prompt',r.prompt); text('advice',r.summary.advice)
    text('choice',r.choice); text('tones',r.tones); text('note',chart.note)
    text('portrait-title',day ? `일주 ${sound(day)}(${day}) · ${r.headline}` : '비워 둔 자리'); text('portrait',r.portrait)
    const gift = find('[data-saju-gift]')
    if (r.gift !== null) gift.textContent = `${silk[r.gift]} 비단으로 복주머니 만들기`
    else gift.remove()
    if (reduced) find('[data-saju-replay]').remove()
    for (let i = 0; i < 4; i++) {
      const pair = chart.pillars[i]
      const b = document.createElement('button'); b.type = 'button'; b.className = 'saju-col'; b.dataset.sajuColumn = i
      const title = document.createElement('small'); title.textContent = columns[i]; b.append(title)
      const list = letters(pair)
      for (let j = 0; j < 2; j++) {
        const a = document.createElement('strong')
        a.textContent = list[j]?.glyph ?? '·'; if (pair) a.style.color = colors[list[j].element]
        b.append(a)
      }
      const caption = document.createElement('small'); caption.textContent = pair ? sound(pair) : '미정'; b.append(caption)
      b.setAttribute('aria-label',`${columns[i]} ${pair ? sound(pair) : '미정'} 글자 풀이`)
      find('.saju-grid').append(b)
    }
    const explanation = document.createElement('div'); explanation.dataset.sajuExplain = ''; explanation.className = 'hint'
    explanation.setAttribute('aria-live','polite'); find('.saju-grid').after(explanation)
    chart.elements.forEach((count,i) => {
      const cell = document.createElement('div'), bar = document.createElement('i')
      bar.append(document.createElement('b')); bar.setAttribute('aria-hidden','true')
      cell.style.color = colors[i]; cell.style.setProperty('--value',count*100/Math.max(...chart.elements,1)+'%')
      cell.append(bar, `${names[i]} ${count}`); cell.setAttribute('aria-label',`${names[i]} ${count}자`)
      find('.saju-bars').append(cell)
    })
    select(state.selected ?? 2)
    if (announce) {
      ctx.done(r.summary)
      find('h2')?.focus({preventScroll:true})
    }
    panel.scrollTop = 0
  }
  function skip() {
    if (!state.chart || state.elapsed === duration) return
    state.elapsed = duration
    result(true)
  }
  function begin() {
    art.prepare(state.chart.pillars)
    if (state.elapsed === duration) return result(false)
    if (reduced) return skip()
    canvas.style.cursor = 'default'
    ctx.skip(true)
    panel.innerHTML = `<div class="stack" data-saju-writing><span class="eyebrow">한지에 새기는 사주</span><h2 role="status" tabindex="-1">비단 끈을 풀어요</h2><p>한 장의 종이를 집으로 치면 태어난 해와 달, 날과 시각은 집을 받치는 네 기둥이에요. 한 기둥에 두 글자씩, 오른쪽부터 적어요.</p><p class="hint">시각이나 절기 경계가 불분명한 자리는 비워 두어요.</p></div>`
    find('h2').focus({preventScroll:true}); panel.scrollTop = 0
  }
  function form() {
    canvas.style.cursor = 'default'
    ctx.skip(false)
    state.elapsed = 0; state.selected = 2
    delete state.chart
    art.prepare([null,null,null,null])
    ctx.birth(({pillars, elements, note}) => {
      if (signal.aborted) return
      state.chart = {pillars,elements,note}
      begin()
    })
    panel.scrollTop = 0
  }
  // Delegation keeps retries from retaining nodes or private readings through old closures.
  panel.addEventListener('click', e => {
    const b = e.target.closest('button')
    if (!b || !state.chart) return
    if (b.hasAttribute('data-saju-column')) select(Number(b.dataset.sajuColumn))
    if (b.hasAttribute('data-saju-gift')) {
      const {gift} = readChart(state.chart)
      if (gift !== null) ctx.gift(gift)
    }
    if (b.hasAttribute('data-saju-reset')) {ctx.reset(); form()}
    if (b.hasAttribute('data-saju-replay')) {state.elapsed = 0; begin()}
  },{signal})
  canvas.addEventListener('click', e => {
    if (state.elapsed === duration) select(art.column(e))
  },{signal})
  const originalCursor = canvas.style.cursor
  if (state.chart) begin(); else form()
  return {
    skip,
    dispose() { canvas.style.cursor = originalCursor },
    tick(t,dt,w,h) {
      if (state.chart && state.elapsed < duration) {
        const next = state.elapsed + dt
        if (next >= duration) skip()
        else {
          state.elapsed = next
          const caption = next < .5 ? '비단 끈을 풀어요' : next < 2.18 ? '두루마리가 열려요' : next < 5.98 ? '한 글자씩 먹이 스며요' : '낙관을 찍어요'
          const title = find('h2')
          if (title && title.textContent !== caption) title.textContent = caption
        }
      }
      art.draw(t,dt,w,h,state.elapsed,state.elapsed === duration ? state.selected : -1)
    }
  }
}
