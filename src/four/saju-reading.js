// Reading follows the four columns of the calendar, not a second date conversion.
// Reference for terms: 한국민족문화대백과사전 「사주」 (E0025957).
export const columns = ['연주', '월주', '일주', '시주']
export const names = ['목', '화', '토', '금', '수']
export const silk = ['청록', '주홍', '금빛 미색(매화)', '흰빛 미색(학)', '쪽빛']
export const colors = ['#62ccac', '#ff907c', '#e7ba67', '#f4efe4', '#88aafa']
const stems = '甲乙丙丁戊己庚辛壬癸'
const branches = '子丑寅卯辰巳午未申酉戌亥'
const sounds = '갑을병정무기경신임계자축인묘진사오미신유술해'
const branchElements = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4]
export function letters(pair) {
  if (!pair) return []
  return [...pair].map((glyph, i) => {
    const n = (i ? branches : stems).indexOf(glyph)
    return {glyph, sound: sounds[n + (i ? 10 : 0)], element: i ? branchElements[n] : n >> 1}
  })
}
export function sound(pair) {
  return letters(pair).map(l => l.sound).join('')
}

const portraits = [
  ['곧게 뻗는 소나무', '한 방향으로 오래 자라는 나무예요. 가지가 많아진다면 가장 멀리 뻗고 싶은 한 줄기부터 골라 봐요.'],
  ['담을 넘는 덩굴', '기댈 데를 만나면 멀리 뻗는 덩굴이에요. 혼자 해내던 일에 누가 손을 보태면 더 즐거울까요?'],
  ['등대 너머 첫 해', '여럿을 한꺼번에 비추는 햇살이에요. 내 이야기를 꺼내기 전에 아직 말이 없는 사람의 표정을 살펴봐요.'],
  ['창가의 등잔', '바로 옆자리를 덥히는 작은 불빛이에요. 넓게 알리기보다 한 사람에게 마음을 전할 때를 떠올려 봐요.'],
  ['파도를 받는 언덕', '파도가 몇 번을 덮쳐도 자리를 지키는 언덕이에요. 바꾸고 싶지 않은 일상의 기준 하나를 찾아봐요.'],
  ['씨앗을 품은 밭', '품은 것을 천천히 기르는 흙이에요. 아직 싹이 보이지 않아도 어제와 다르게 해 본 일을 짚어 봐요.'],
  ['돌을 가르는 끌', '단단한 돌에도 첫 선을 내는 쇠예요. 결정을 내리기 전 그 선 너머에 남길 것을 살펴봐요.'],
  ['손끝의 은비녀', '다듬을수록 고운 빛이 나는 은이에요. 작은 흠을 고치다 놓친 큰 그림은 없는지 한 걸음 물러나 봐요.'],
  ['포구로 드는 물결', '여러 물길을 받아들이는 바다예요. 밀려드는 제안 중 내 시간을 내어 줄 만한 것을 하나만 골라 봐요.'],
  ['솔잎에 맺힌 이슬', '작은 틈에 맺혀 흙을 적시는 물이에요. 무심코 적어 둔 한 줄에서 다시 해 볼 일을 찾아봐요.']
]
// 丁 is fire. Each public sentence is self-contained, never interpolated from a chart.
const encounters = [
  ['목생화 · 나무가 불을 키워요', '그동안 길러 온 솜씨를 바깥으로 내보일 차례로 읽어 봐요.', '성장', '첫 불씨', '이번 주에 배운 한 가지를 친구에게 직접 보여 주세요.'],
  ['화와 화 · 두 불빛이 만나요', '앞서거니 뒤서거니 할 동료를 떠올려 보세요. 같은 목표라도 각자 맡는 몫은 다를 수 있어요.', '관계', '나란한 등불', '마음이 맞는 한 사람과 작은 일을 나눠 맡아 보세요.'],
  ['화생토 · 불이 흙을 남겨요', '무언가 내놓는 일보다 나를 길러 주는 배움에 시간을 내 보세요.', '시작', '따뜻한 씨밭', '미뤄 둔 공부에 쓸 첫 15분을 달력에 표시해 보세요.'],
  ['화극금 · 불이 쇠를 다듬어요', '부담스러운 기준도 내가 정한 마감선으로 바꾸면 솜씨를 빛내는 틀이 될 수 있어요.', '정돈', '다듬은 은빛', '마무리할 일 하나에 끝낼 시각과 완료 기준을 적어 보세요.'],
  ['수극화 · 물이 불길을 조절해요', '불을 끄기보다 세기를 맞춘다고 생각해 봐요. 일을 더 맡기 전에 쉴 자리를 먼저 내어 주세요.', '돌봄', '저녁 물결', '다음 약속을 잡기 전에 비워 둘 저녁을 하루 골라 보세요.']
]
// The twelve solar terms that start a month, beginning with 寅.
const openings = ['입춘', '경칩', '청명', '입하', '망종', '소서', '입추', '백로', '한로', '입동', '대설', '소한']
const seasons = [
  '봄의 문턱', '꽃이 피는 봄', '봄에서 여름으로 가는 길', '여름 초입', '한여름', '여름에서 가을로 가는 길',
  '가을 초입', '열매 맺는 가을', '가을에서 겨울로 가는 길', '겨울 초입', '한겨울', '겨울에서 봄으로 가는 길'
]
export function explainColumn(pair, i) {
  if (!pair) return `${columns[i]}를 확정할 수 없어 두 글자를 모두 비워 두었어요. 오행을 셀 때도 이 자리는 뺐어요.`
  const [a, b] = letters(pair)
  const month = (branches.indexOf(b.glyph) + 10) % 12
  const basis = [
    '태어난 해의 기둥이에요. 새해가 시작되는 기준은 양력 1월 1일이 아니라 입춘이에요.',
    `월지 ${b.sound}(${b.glyph})에 해당하는 달은 ${openings[month]}에 시작해요. 계절로 보면 ${seasons[month]}이에요.`,
    `일간은 태어난 날의 윗글자예요. 여기서는 ${a.sound}(${a.glyph})의 성질로 나를 비춰 봐요.`,
    '태어난 시각의 기둥이에요. 하루를 열두 구간으로 나눠 아래 글자를 정해요.'
  ][i]
  return `천간 ${a.sound}(${a.glyph}) · ${names[a.element]} / 지지 ${b.sound}(${b.glyph}) · ${names[b.element]}\n${basis}`
}
const qualities = [
  '목은 새 가지를 내듯 일을 여는 힘', '화는 불씨를 나누듯 사람을 잇는 힘', '토는 뿌리를 받치듯 기반을 다지는 힘',
  '금은 칼날을 벼리듯 꼭 필요한 것을 가리는 힘', '수는 잔잔한 물처럼 들은 말을 깊이 품는 힘'
]
export function readChart({pillars, elements}) {
  const stem = pillars[2]?.[0]
  const day = stem ? stems.indexOf(stem) : -1
  const [headline, portrait] = portraits[day] ?? ['비워 둔 한 칸', '일주가 분명하지 않아 일간의 비유는 생략했어요. 확실한 글자만 살펴볼까요?']
  const [relation, prompt, theme, title, advice] = encounters[day >> 1] ?? [
    '아직 정하지 않은 방향', '일간을 모르니 올해의 불과 어떤 관계인지 단정하지 않을게요.', '시작', '빈 종이', '새 종이에 올해 처음 해 보고 싶은 일 한 가지를 적어 보세요.'
  ]
  const total = elements.reduce((a, b) => a + b, 0)
  const least = Math.min(...elements), most = Math.max(...elements)
  const tied = count => names.filter((_, i) => elements[i] === count).join('·')
  const distribution = total ? `확인한 ${total}자 중 가장 많은 오행은 ${tied(most)}(${most}자), 가장 적은 오행은 ${tied(least)}(${least}자)예요.` : '확인된 글자가 없어요.'
  const tones = total ? qualities.filter((_,i) => elements[i] === most).join(', ') + '을 상징해요. 어떤 순간에 이 힘을 썼는지 돌아보세요.' : ''
  const gift = total ? elements.indexOf(least) : null
  const choice = gift === null ? '' : `가장 적게 나온 오행에 한 올을 보태는 뜻으로 ${names[gift]}의 ${silk[gift]} 비단을 골랐어요.` +
    (elements.lastIndexOf(least) === gift ? '' : ' 수가 같으면 목·화·토·금·수 순서에서 먼저 나온 색을 써요.')
  return {headline, portrait, relation, prompt, distribution, tones, choice, gift, total, summary: {theme, title, advice}}
}
