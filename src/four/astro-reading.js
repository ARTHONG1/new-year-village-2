// Tropical zodiac, not the unequal outlines of IAU constellations. The chart
// provider alone decides whether a body can be assigned a sign with confidence.
export const signs = [
  ['양자리','첫 불씨','결과를 알기 전에 일단 작게 시작하는 힘','시작','망설인 일 하나를 골라 오늘 10분만 시작해 보세요.'],
  ['황소자리','깊은 뿌리','손에 익은 감각을 믿고 내 속도를 지키는 힘','돌봄','한 끼만큼은 화면을 끄고 온도와 맛을 느껴 보세요.'],
  ['쌍둥이자리','두 갈래 바람','다른 사람의 말에 질문을 보태 생각을 넓히는 힘','관계','친구의 근황을 듣고 궁금한 점 하나를 더 물어보세요.'],
  ['게자리','고요한 포구','마음을 놓아도 되는 자리를 만들어 주는 힘','돌봄','하루를 마칠 때 가장 편안했던 순간을 한 줄 적어 보세요.'],
  ['사자자리','한낮의 등불','좋아하는 것을 남 앞에서 기꺼이 표현하는 힘','시작','만들어 둔 초안 하나를 믿을 만한 사람에게 보여 주세요.'],
  ['처녀자리','작은 눈금','세세한 차이를 알아채 일상을 다듬는 힘','정돈','자주 미루는 일을 세 단계로 나누고 첫 칸만 지워 보세요.'],
  ['천칭자리','나란한 돛','둘의 입장을 함께 놓고 공평한 기준을 찾는 힘','관계','다음 약속은 서로 원하는 것 하나씩을 반영해 정해 보세요.'],
  ['전갈자리','깊은 물길','겉으로 보이는 까닭보다 한 겹 더 들어가 보는 힘','성장','오래 남은 감정 하나를 골라 그 밑의 바람을 적어 보세요.'],
  ['사수자리','먼 수평선','익숙한 울타리를 넘어 큰 그림을 그리는 힘','성장','안 가 본 길을 걷고 새로 발견한 풍경을 기록해 보세요.'],
  ['염소자리','돌계단','먼 목표를 매일 밟을 수 있는 디딤돌로 바꾸는 힘','정돈','한 달 뒤 목표에서 거꾸로 세어 이번 주 할 일을 정해 보세요.'],
  ['물병자리','새 물결','당연하게 여긴 규칙을 다른 각도에서 보는 힘','시작','늘 하던 일을 한 번만 다른 순서로 해 보고 비교해 보세요.'],
  ['물고기자리','잔잔한 여울','말로 옮기기 어려운 느낌을 천천히 받아들이는 힘','돌봄','잠들기 전 떠오르는 장면을 색이나 짧은 글로 남겨 보세요.']
]

const lenses = [
  ['삶의 방향','태양은 스스로 선택하고 싶은 삶의 방향으로 읽어요.','남이 정해 준 목표를 지운 뒤에도 해 보고 싶은 일은 무엇인가요?'],
  ['쉼의 조건','달은 하루 끝에 긴장을 풀고 마음을 채우는 방식을 비춰요.','소진된 날 누군가 해 준 일 중 오래 기억에 남은 것은 무엇인가요?'],
  ['생각과 말','수성은 정보를 모으고 내 말로 전하는 과정에 빗대요.','최근 잘 통했던 대화에서 어떤 표현을 다시 써 보고 싶나요?'],
  ['마음의 취향','금성은 애정을 표현하고 소중한 것을 고르는 기준이에요.','가까운 사람에게 받고 싶은 다정함을 먼저 건넨다면 어떤 모습일까요?'],
  ['추진력','화성에서는 행동에 나서거나 경계를 지키는 방식을 살펴요.','지금 바로 할 일과 정중히 거절할 일을 하나씩 꼽는다면요?'],
  ['배움의 반경','목성은 가능성을 넓히고 경험을 나누는 방식으로 읽어요.','최근 배운 것 중 다른 사람에게 직접 가르쳐 보고 싶은 것은 무엇인가요?'],
  ['시간의 뼈대','토성은 오래 지키려는 약속과 그에 따르는 한계를 상징해요.','바쁜 한 주에도 지킬 수 있을 만큼 작은 약속은 무엇인가요?'],
  ['낡은 틀 바꾸기','천왕성은 익숙한 방식을 의심하는 세대의 감각에 빗대요.','주변에서 다들 따르지만 바꿔 보고 싶은 관행은 무엇인가요?'],
  ['함께 꾸는 꿈','해왕성은 한 세대가 공유하는 꿈과 이상에 비유해요.','마음속 이상과 실제로 보고 들은 일을 어떻게 구분하고 있나요?'],
  ['긴 변화','명왕성은 한 세대에 걸쳐 바뀌는 힘의 관계를 상징해요.','혼자 쥐고 있던 결정권을 누구와 나누고 싶나요?'],
  ['첫인상과 출발','상승점은 태어날 때 동쪽 지평선과 황도가 만난 지점이에요. 낯선 곳에 들어서는 태도에 빗대요.','처음 만난 사람에게 보여 주고 싶은 나의 한 면은 무엇인가요?']
]
const axes = [
  [0,'합','두 주제가 같은 방향을 봐요. 한 번의 선택으로 둘 다 돌볼 방법을 찾아보세요.'],
  [60,'육각','두 주제를 이을 작은 기회에 주목해요. 하나를 실천할 때 다른 하나도 살짝 곁들여 보세요.'],
  [90,'사각','두 주제가 서로 다른 요구를 할 때예요. 오늘은 어느 쪽을 먼저 챙길지 순서를 정해 보세요.'],
  [120,'삼각','자연스럽게 이어지는 두 주제예요. 별 노력 없이도 잘됐던 장면을 다시 만들어 보세요.'],
  [180,'대립','한쪽에 기울수록 반대편이 또렷해져요. 둘 중 하나를 버리기보다 서로 다른 시간을 내어 주세요.']
]
export const wrap = x => ((x % 360) + 360) % 360
export const arc = (a,b) => wrap(b-a+180)-180
export const signAt = x => Math.floor(wrap(x)/30)
const deg = x => `${(Math.floor(wrap(x)*100+1e-9)/100).toFixed(2)}°`
export const interval = p => `${deg(p.lon)} → ${deg(p.end)}`

export function points(chart) {
  const result = chart.planets.slice()
  const a = chart.ascendant
  if (chart.time && Number.isFinite(a)) result.push({name:'상승점',lon:a,end:a,sign:signs[signAt(a)][0]})
  return result
}

// A single, explicit orb for all five major aspects. Avoid false precision
// for unknown times, even if the day's midpoint would make an exact aspect.
export function nearest(bodies,i) {
  let best = null
  bodies.forEach((other,j) => {
    if (i===j || j>=10) return
    const dist = Math.abs(arc(bodies[i].lon,other.lon))
    for (const [angle,name,meaning] of axes) {
      const error = Math.abs(angle-dist)
      if (error <= 4 && (!best || error<best.error)) {
        best = {j,angle,error,dist,name,meaning}
      }
    }
  })
  return best
}

export function reading(chart,bodies,i) {
  const body = bodies[i], [topic,intro,question] = lenses[i]
  const s = body.sign ? signs[signAt(body.lon)] : null
  const where = chart.time ? `황경 ${deg(body.lon)}` : `하루의 시작 → 끝 · ${interval(body)}`
  const heading = `${body.name} · ${s ? s[0] : '별자리 경계'}`
  const detail = s ? `${intro} ${s[0]}의 상징은 ${s[2]}이에요.`
    : `${intro} ${chart.time ? '경계에 아주 가까워' : '이날은 경계를 지날 수 있어'} 한 별자리로 정하지 않았어요. 두 해석 중 하나를 억지로 고르기보다 질문 자체에 집중해 보세요.`
  const link = chart.time ? nearest(bodies,i) : null
  const relation = !link ? '' : `${body.name} ↔ ${bodies[link.j].name} · ${link.dist.toFixed(1)}° · ${link.name} (${link.angle}°)\n‘${topic}’ 그리고 ‘${lenses[link.j][0]}’. ${link.meaning}`
  return {topic,heading,detail,question,where,link,relation}
}

// Pair the two luminaries without assuming an unknown Moon sign. Each pair
// has a different way to reconcile intention and rest (fire, earth, air, water).
const rhythms=[
  ['의욕이 돌아오는 순간 바로 몸을 움직여 보세요. 단, 시작과 끝을 미리 정해 두면 쉼이 또 하나의 일이 되지 않아요.','새로운 일을 벌인 날에는 익숙한 저녁을 준비해 보세요. 도전은 한 번에 하나면 충분해요.','아이디어가 떠오르면 믿는 사람에게 먼저 들려주세요. 말로 주고받는 사이에 첫걸음이 작아질 수 있어요.','일단 뛰어들고 싶을수록 돌아올 곳도 정해 두세요. 바쁜 약속 뒤에 혼자 숨 돌릴 시간을 남겨 보는 거예요.'],
  ['계획을 지키느라 지쳤다면 즉흥적으로 나설 짧은 틈을 남겨 보세요. 산책길의 다음 모퉁이만큼은 정하지 않는 식으로요.','손에 익은 작은 습관 하나를 쉼의 신호로 삼아 보세요. 정리를 마친 뒤 늘 같은 잔에 차를 따르는 것도 좋아요.','하루 계획에 안부를 주고받는 시간을 넣어 보세요. 생각을 소리 내어 말하면 막혔던 순서가 풀릴 수도 있어요.','할 일 옆에 그날의 기분도 한 단어씩 적어 보세요. 성과만으로는 보이지 않던 부담이 드러날 수 있어요.'],
  ['생각이 계속 갈라지면 손으로 작은 견본부터 만들어 보세요. 눈앞에 놓고 나면 나누고 싶은 말도 선명해져요.','대화가 많았던 날에는 반복되는 손일로 머리를 쉬게 해 보세요. 내 대답은 그 뒤에 정해도 괜찮아요.','마음에 걸리는 이야기를 다른 말로 한 번 더 풀어 보세요. 해답을 구하기보다 들어 줄 사람을 정하는 게 먼저예요.','의견을 주고받은 뒤 혼자 남겨 둘 문장 하나를 골라 보세요. 남들의 말과 내 느낌을 가르는 연습이에요.'],
  ['마음을 오래 들여다본 다음에는 짧은 행동을 하나 붙여 보세요. 그리운 사람에게 먼저 안부를 보내는 식으로요.','걱정이 커질 때 두 발이 닿는 감각부터 느껴 보세요. 오늘 실제로 돌볼 수 있는 일 하나를 골라요.','먼저 혼자 감정을 적은 뒤 누군가에게 읽어 줘 보세요. 조언보다는 내 말이 어떻게 들렸는지 물어봐요.','다른 사람의 표정을 오래 살핀 날에는 내 마음도 같은 시간만큼 돌봐 주세요. 말없이 쉬는 것도 선택이에요.']
]
export function synthesis(bodies) {
  const [sun,moon]=bodies
  if(!sun.sign || !moon.sign) {
    const firm=sun.sign?`방향을 나타내는 태양은 ${sun.sign}에 있어요.`:moon.sign?`쉼을 상징하는 달은 ${moon.sign}에 있어요.`:'태양과 달 모두 한 별자리로 확정하기 어려워요.'
    return `${firm} 경계에 놓인 자리 대신, 이번 주 가장 하고 싶은 일과 그 뒤 필요한 휴식을 한 쌍으로 적어 보세요.`
  }
  const i=signAt(sun.lon)%4,j=signAt(moon.lon)%4
  const elements=['불','흙','공기','물']
  return `태양 ${sun.sign}(${elements[i]}) · 달 ${moon.sign}(${elements[j]})\n${rhythms[i][j]}`
}

// Use only editorial copy in the public card. No names or chart values.
export function reflection(chart) {
  const sun = chart.planets[0]
  if (!sun.sign) return {theme:'정돈',title:'두 빛의 경계',advice:'두 선택의 장점을 한 가지씩 적고 하루 뒤에 다시 읽어 보세요.'}
  const [,title,,theme,advice] = signs[signAt(sun.lon)]
  return {title,theme,advice}
}

// Keep longitude exact. Place overlapping bodies on different tracks, even
// in a tight conjunction across 0°. Track radii are illustrative, not AU.
export function tracks(bodies) {
  const rows = [], radii = [.117,.089,.064,.083,.075,.103,.088,.077,.079,.058]
  const lanes = [.45,.59,.73,.87,1.01,1.15,1.29,1.43,1.57,1.71]
  const preference = [3,0,1,2,4,5,6,7,8,9]
  for (let i=0;i<10;i++) {
    const p = bodies[i], span = arc(p.lon,p.end)
    const lon = wrap(p.lon+span/2), size = radii[i]
    let r = lanes[i], best = -Infinity
    for (let k=0;k<lanes.length;k++) {
      const d = lanes[k]
      let space = .07
      for (const q of rows) {
        const delta = arc(lon,q.lon)*Math.PI/180
        const sep = Math.hypot(d-q.r*Math.cos(delta),q.r*Math.sin(delta))
        space = Math.min(space,sep-size-q.size)
      }
      const score = space - .005*Math.abs(k-preference[i])
      if (score>best) {r=d;best=score}
    }
    rows.push({r,size,lon,span})
  }
  return rows
}
