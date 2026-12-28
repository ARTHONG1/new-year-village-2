import * as T from 'three'
import { cards } from './deck.js'
import { salon } from './salon-room.js'
import { cardTable } from './salon-cards.js'
import { topics, newSpread, pick, available, readPosition, keepsake } from './salon-reading.js'

const mix = T.MathUtils.lerp
const ease = x => T.MathUtils.smootherstep(x, 0, 1)
const duration = 2.65, flipTime = 1.47

// The question stays in this room's in-memory state only. It never seeds the
// shuffle, goes into HTML, or contributes to the keepsake for the other rooms.
export function mount(ctx) {
  const { state, canvas, camera, panel, signal } = ctx
  const first = !state.order
  if (first) Object.assign(state, newSpread())
  const lights = salon(ctx), table = cardTable(ctx)
  const topic = () => topics[state.topic]
  const complete = () => state.picks.length === topic().positions.length
  const cardId = i => state.order[state.picks[i]]
  const by = name => panel.querySelector(`[data-tarot-${name}]`)
  let intro = first && !ctx.reduced ? 0 : 1, turn = 1, zoom = null, pressed
  let x = 0, y = 0, targetX = 0, targetY = 0, hand = false
  let size = 1, aspect = 0
  const oldCursor = canvas.style.cursor
  for (const slot of state.picks) table.deal(slot)
  function add(root, tag, text, style) {
    const e = document.createElement(tag)
    if (style) e.className = style
    if (text) e.textContent = text
    root.append(e)
    return e
  }
  function control(root, text, key, value) {
    const b = add(root, 'button', text)
    b.type = 'button'; b.setAttribute(`data-tarot-${key}`, value)
    return b
  }
  function cursor(slot, dir = 1) {
    if (turn < 1 || complete()) return
    state.cursor = available(state, slot, dir)
    const page = Math.floor(state.cursor / 13)
    by('number').value = state.cursor + 1
    by('number').setAttribute('aria-valuetext', `${state.cursor + 1}번 카드`)
    by('pick').textContent = `${state.cursor + 1}번 카드 뽑기`
    by('page').textContent = state.paged ? `${page * 13 + 1}–${page * 13 + 13}번` : '전체 78장'
    by('pages').textContent = state.paged ? '전체 펼치기' : '13장씩 보기'
    by('pages').setAttribute('aria-pressed', String(state.paged))
  }
  function showCard(root, i) {
    const card = cards[cardId(i)]
    const reading = readPosition(state.topic, i, cardId(i))
    const article = add(root, 'article', '', 'slab stack')
    article.dataset.tarotCard = i
    add(article, 'p', `${i + 1} · ${reading.title}　/　${state.picks[i] + 1}번`, 'eyebrow')
    const heading = add(article, 'div', '', 'line')
    add(heading, 'h3', card.name)
    if (complete()) {
      const b = control(heading, zoom === i ? '전체 보기' : '그림 확대', 'zoom', i)
      b.setAttribute('aria-pressed', String(zoom === i))
      b.setAttribute('aria-label', `${card.name} ${b.textContent}`)
    }
    add(article, 'p', card.meaning)
    add(article, 'p', reading.prompt, 'hint')
    add(article, 'strong', reading.focus)
    add(article, 'p', card.action)
  }
  function render() {
    const n = state.picks.length, count = topic().positions.length
    panel.innerHTML = `<style>
      #reading .salonGrid{display:grid;gap:6px;grid-template-columns:repeat(3,minmax(0,1fr))}
      #reading .salonGrid button{padding:6px 2px;white-space:nowrap;font-size:13px}
      #reading .salonGrid button[aria-pressed=true]{color:var(--gold);border-color:var(--accent);background:#b6414933}
      #reading .salonRange{display:grid;align-items:center;grid-template-columns:43px minmax(50px,1fr) 43px;gap:10px}
      #reading .salonRange input{padding:0;margin:0;accent-color:var(--accent);cursor:pointer}
      #reading .salonRange button{font-size:20px;padding:0}
      #reading .salonNote{white-space:pre-wrap;overflow-wrap:anywhere}
      #reading .salonSpread .line{justify-content:space-between;align-items:center}
      #reading .salonSpread article strong{font-size:15px;color:var(--gold);line-height:1.52}
      #reading .salonSpread article:has([aria-pressed=true]){outline:1px solid var(--accent)}
    </style><div class="stack salonSpread"></div>`
    const root = panel.lastElementChild
    panel.scrollTop = 0
    if (turn < 1) {
      const status = add(root, 'p', `${topic().name} · ${n} / ${count}`, 'eyebrow')
      status.setAttribute('role', 'status')
      add(root, 'h2', `${topic().positions[n - 1][0]} 카드를 펼쳐요`)
      add(root, 'p', topic().positions[n - 1][1])
      return
    }
    if (complete()) {
      root.dataset.tarotResult = ''
      const overview = add(root, 'div', '', 'line')
      add(overview, 'p', `${topic().name} · ${count}장 풀이`, 'eyebrow')
      control(overview, '다시 뽑기', 'reset', '')
      const title = add(root, 'h2', count === 1 ? '오늘의 나침반' : '세 장을 이어 읽으면')
      title.tabIndex = -1; title.setAttribute('role', 'status')
      if (count === 3) {
        const [first, middle, last] = state.picks.map((slot, i) => readPosition(state.topic, i, state.order[slot]))
        add(root, 'p', `첫 장의 화두는 ‘${first.focus}’입니다. ‘${middle.focus}’까지 떠올린 다음, ‘${last.focus}’에 마음을 두어 보세요.`)
      }
      if (state.question.trim()) {
        const note = add(root, 'details')
        add(note, 'summary', '내 질문 돌아보기')
        add(note, 'p', state.question.trim(), 'salonNote')
      }
      for (let i = 0; i < count; ++i) showCard(root, i)
      const summary = keepsake(cardId(count - 1))
      add(root, 'p', `${summary.title} · ${summary.advice}`, 'hint')
    } else {
      if (!n) {
        add(root, 'h2', '무엇을 물어볼까요?')
        const grid = add(root, 'div', '', 'salonGrid')
        for (const [i, { name }] of topics.entries()) {
          const b = control(grid, name, 'topic', i)
          b.setAttribute('aria-pressed', String(state.topic === i))
        }
      }
      const progress = add(root, 'p', `${topic().name} · ${n + 1} / ${count}　${topic().positions[n][0]}`, 'eyebrow')
      progress.setAttribute('role', 'status')
      add(root, 'p', topic().positions[n][1])
      if (!n) {
        const label = add(root, 'label', '나만의 질문 · 선택')
        const input = add(label, 'input')
        Object.assign(input, { id: 'salonQuestion', type: 'text', maxLength: 180, value: state.question, autocomplete: 'off', spellcheck: false, enterKeyHint: 'done' })
        input.setAttribute('autocorrect', 'off'); input.setAttribute('autocapitalize', 'off')
        input.dataset.tarotQuestion = ''
        input.placeholder = '마음속으로만 물어도 좋아요'
      }
      add(root, 'p', '카드를 누르거나 번호를 골라 뽑으세요.', 'hint')
      const row = add(root, 'div', '', 'salonRange')
      row.innerHTML = `<button type="button" data-tarot-move="-1" aria-label="이전 카드">‹</button>
        <input id="salonNumber" aria-label="카드 번호" data-tarot-number type="range" min="1" max="78" step="1">
        <button type="button" data-tarot-move="1" aria-label="다음 카드">›</button>`
      control(root, '', 'pick', '').className = 'prime'
      const pages = add(root, 'div', '', 'line')
      control(pages, '', 'pages', '')
      control(pages, '‹', 'jump', -1).setAttribute('aria-label', '이전 13장')
      add(pages, 'span', '', 'hint').dataset.tarotPage = ''
      control(pages, '›', 'jump', 1).setAttribute('aria-label', '다음 13장')
      cursor(state.cursor)
      if (n) {
        add(root, 'h3', '먼저 펼친 카드')
        for (let i = n - 1; i >= 0; --i) showCard(root, i)
        control(root, '주제부터 다시 고르기', 'reset', '')
      } else {
        add(root, 'p', topic().positions.map(([title]) => title).join('　→　'), 'hint')
        add(root, 'p', '질문은 이 체험에서만 보이며 카드 선택에 영향을 주지 않아요.', 'hint')
      }
    }
    add(root, 'p', '정방향으로만 읽어요. 미래의 예언보다 재미와 자기 성찰을 위한 풀이예요.', 'hint')
  }
  function finish() {
    turn = 1
    ctx.skip(false)
    render()
    if (complete()) ctx.done(keepsake(cardId(state.picks.length - 1)))
    const next = complete() ? panel.querySelector('h2') : by('pick')
    next?.focus({ preventScroll: true })
  }
  function skip() {
    intro = 1; ctx.skip(false)
    if (turn < 1) finish()
  }
  function choose(slot) {
    if (turn < 1 || complete()) return
    // Sync even a fast panel choice made before the first frame of the fan.
    table.layout()
    if (!pick(state, slot)) return
    intro = 1; zoom = null
    table.deal(slot)
    turn = 0
    if (ctx.reduced) finish()
    else { ctx.skip(true); render() }
  }
  function enlarge(i) {
    if (!complete() || turn < 1) return
    zoom = zoom === i ? null : i
    for (const b of panel.querySelectorAll('[data-tarot-zoom]')) {
      const k = Number(b.dataset.tarotZoom)
      b.textContent = k === zoom ? '전체 보기' : '그림 확대'
      b.setAttribute('aria-pressed', String(k === zoom))
      b.setAttribute('aria-label', `${cards[cardId(k)].name} ${b.textContent}`)
    }
  }
  function page(dir) {
    state.paged = true
    const base = ((Math.floor(state.cursor / 13) + dir + 6) % 6) * 13
    cursor(base + 6, dir)
  }
  panel.addEventListener('click', e => {
    const b = e.target.closest('button')
    if (!b || turn < 1) return
    const d = b.dataset
    if ('tarotTopic' in d) {
      state.topic = Number(d.tarotTopic)
      render()
      panel.querySelector(`[data-tarot-topic="${state.topic}"]`).focus({ preventScroll: true })
    } else if ('tarotPick' in d) choose(state.cursor)
    else if ('tarotMove' in d) cursor(state.cursor + Number(d.tarotMove), Number(d.tarotMove))
    else if ('tarotJump' in d) page(Number(d.tarotJump))
    else if ('tarotPages' in d) { state.paged = !state.paged; cursor(state.cursor) }
    else if ('tarotZoom' in d) enlarge(Number(d.tarotZoom))
    else if ('tarotReset' in d) {
      ctx.reset()
      Object.assign(state, newSpread(state.topic))
      zoom = null; table.clear(); render()
      panel.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true })
    }
  }, { signal })
  panel.addEventListener('input', e => {
    if (e.target === by('question')) state.question = e.target.value
    else if (e.target === by('number')) {
      const slot = Number(e.target.value) - 1
      cursor(slot, slot < state.cursor ? -1 : 1)
    }
  }, { signal })
  panel.addEventListener('keydown', e => {
    if (e.isComposing || e.key !== 'Enter') return
    if (e.target === by('number')) { e.preventDefault(); choose(state.cursor) }
    else if (e.target === by('question')) { e.preventDefault(); e.target.blur() }
  }, { signal })
  function locate(e) {
    const rect = canvas.getBoundingClientRect()
    targetX = 2 * (e.clientX - rect.left) / rect.width - 1
    targetY = 1 - 2 * (e.clientY - rect.top) / rect.height
    if (turn < 1 || intro < .86) return null
    return table.atPoint(targetX, targetY)
  }
  canvas.addEventListener('pointerdown', e => {
    if (pressed || e.button !== 0 || !e.isPrimary) return
    const hit = locate(e)
    if (!hit) return
    pressed = { id: e.pointerId, hit, x: e.clientX, y: e.clientY }
    canvas.setPointerCapture(e.pointerId)
    if (hit.slot != null) cursor(hit.slot)
  }, { signal })
  canvas.addEventListener('pointermove', e => {
    if (!e.isPrimary || (pressed && e.pointerId !== pressed.id)) return
    const hit = locate(e)
    if (hit?.slot != null && state.cursor !== hit.slot && !pressed) cursor(hit.slot)
    if (hand !== Boolean(hit)) {
      hand = Boolean(hit); canvas.style.cursor = hand ? 'pointer' : oldCursor
    }
  }, { signal })
  canvas.addEventListener('pointerup', e => {
    if (pressed?.id !== e.pointerId) return
    const { x, y, hit } = pressed
    pressed = null
    if (Math.abs(e.clientX - x) > 36 && !complete()) page(e.clientX < x ? 1 : -1)
    else if (Math.hypot(e.clientX - x, e.clientY - y) < 20) {
      if (hit.slot != null) choose(hit.slot)
      else enlarge(hit.index)
    }
  }, { signal })
  canvas.addEventListener('lostpointercapture', () => { pressed = null }, { signal })
  canvas.addEventListener('pointerleave', () => { targetX = targetY = 0 }, { signal })
  let wheel = 0
  canvas.addEventListener('wheel', e => {
    if (complete() || turn < 1 || e.ctrlKey) return
    e.preventDefault()
    wheel += (e.deltaX || e.deltaY) * (e.deltaMode === 1 ? 16 : 1)
    if (Math.abs(wheel) >= 34) {
      const d = Math.sign(wheel)
      cursor(state.cursor + d, d); wheel = 0
    }
  }, { signal, passive: false })
  function tick(t, dt, w, h) {
    if (ctx.reduced) { if (intro < 1 || turn < 1) skip(); t = 0 }
    if (intro < 1) {
      intro = Math.min(1, intro + dt / duration)
      if (intro === 1) ctx.skip(false)
    }
    if (turn < 1) {
      turn = Math.min(1, turn + dt / flipTime)
      if (turn === 1) finish()
    }
    if (aspect !== w / h) {
      aspect = w / h; size = Math.max(1, 1.54 / aspect)
      camera.fov = 42; camera.updateProjectionMatrix()
    }
    const entry = ease((intro - .18) / .72), door = ease((intro - .05) / .47)
    const open = ease((intro - .57) / .43), taken = state.picks.length
    const result = complete() ? ease((turn - .5) * 2) : 0
    const playing = taken ? (taken > 1 ? 1 : ease(turn / .66)) * (1 - result) : 0
    const alpha = 1 - Math.exp(-dt * 6)
    x += (targetX - x) * alpha; y += (targetY - y) * alpha
    const tx = ctx.reduced ? 0 : x, ty = ctx.reduced ? 0 : y
    const d = (8.53 + .88 * playing - .58 * result) * size
    const a = .755 + .13 * playing + .14 * result
    const z = .22 + .4 * playing + .16 * result
    const level = .34 + 1.2 * result
    const front = 10.5, doorZ = front - Math.min(5.5, 7.97 / aspect)
    camera.position.set(entry * (.25 * tx + .045 * Math.sin(t * .48)),
      mix(2.46, Math.sin(a) * d + level + .18 * ty, entry), mix(front, Math.cos(a) * d + z, entry))
    camera.lookAt(0, mix(2.38, level, entry), mix(doorZ, z, entry))
    camera.updateMatrixWorld()
    lights(t, door, doorZ)
    table.tick(t, open, turn, complete(), zoom, aspect, tx, ty)
  }
  render(); ctx.skip(intro < 1)
  if (complete()) ctx.done(keepsake(cardId(state.picks.length - 1)))
  return { tick, skip, dispose() { canvas.style.cursor = oldCursor } }
}
