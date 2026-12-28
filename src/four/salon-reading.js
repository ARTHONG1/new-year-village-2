// A slot is a permanent physical position, not an index in a shrinking deck.
// These prompts are in draw order. Each column is a different way of reading
// a picture: threshold, feeling, evidence, practice, intention, boundary.
export const topics = [
  { name: '신년', positions: [
    ['올해의 문턱', '2027년에 들고 갈 것과 내려둘 것을 나눠 보세요.', '작년과 다른 첫 선택을 해 볼 곳', '올해도 곁에 두고 싶은 사람', '지난해의 오해에서 벗어날 단서', '새 달력에 먼저 확보해 둘 시간', '지난해에 끝내 못다 한 시도', '새해까지 가져오지 않을 부담'],
    ['갈림길', '한 해의 계획이 흔들릴 때를 떠올려 보세요.', '일정을 비우면 생기는 다른 길', '도움을 청할 수 있는 사이', '계획표에 적지 않았던 전제', '기운이 떨어질 때 지킬 생활 리듬', '다시 기운이 도는 일', '일이 몰리면 뒤로 미뤄도 되는 약속'],
    ['첫 달의 실천', '1월의 첫 한 주에 시험할 일로 좁혀 보세요.', '처음이라서 가볍게 시작할 일', '새해 인사에 담을 진심', '결정 전에 확인할 날짜 하나', '첫 주부터 반복할 작은 습관', '혼자 해 볼 짧은 실험', '나를 위해 비워 둘 저녁 한 번'],
  ] },
  { name: '연애', positions: [
    ['내 마음', '상대의 속마음보다 내가 바라는 관계에 집중해요.', '전에 해 보지 않은 표현', '곁에 있을 때 느끼고 싶은 감정', '사실과 짐작을 가르는 기준', '함께 보내고 싶은 일상의 모습', '먼저 다가가고 싶었던 순간', '내가 편안하게 느끼는 거리'],
    ['둘 사이의 거리', '자주 어긋나는 장면을 한 번 되짚어 보세요.', '익숙한 만남의 방식에서 벗어날 틈', '말을 끊지 않고 들어 볼 대목', '상대에게 직접 물어볼 오해', '서로 무리하지 않을 연락 간격', '두 사람이 함께 즐길 활동', '배려라는 이름으로 참았던 일'],
    ['다음 한마디', '서로의 선택을 존중하는 말로 바꿔 보세요.', '부담 없이 건넬 첫 인사', '고마웠다고 전할 구체적인 순간', '추궁하지 않고 확인할 질문', '함께 정하고 싶은 다음 약속', '나부터 제안해 볼 작은 변화', '부드럽지만 분명히 말할 한계'],
  ] },
  { name: '금전', positions: [
    ['돈이 가는 곳', '최근 결제 세 건에서 공통점을 찾아봐요.', '새 관심사에 처음 쓴 돈', '기분을 달래려고 한 결제', '가격표와 실제 결제액의 차이', '매달 같은 날 나가는 지출', '일을 쉽게 해 준 구입품', '이미 쓰지 않는 정기 결제'],
    ['놓치기 쉬운 조건', '다음 결제 전에 한 번 더 살필 부분이에요.', '처음 한 달만 싼 조건', '거절이 어려워 부담한 비용', '작게 적힌 약정과 해지 조건', '월 단위로 합쳐 본 유지비', '시작할 때만 필요했던 도구', '쉬고 싶을 때 늘어나는 소비'],
    ['지갑을 위한 습관', '이번 주 지출 기록을 보고 정할 일이에요.', '무료로 먼저 체험해 볼 일', '사람을 만날 때 편안한 예산', '결제 전에 비교해 볼 두 가격', '매주 결제 내역을 볼 요일', '돈 대신 시간을 써 볼 일', '하루 더 기다렸다 살 물건'],
  ] },
  { name: '직업', positions: [
    ['가지고 있는 힘', '최근 가장 뿌듯했던 일에서 찾아보세요.', '낯선 일을 시작하는 태도', '동료의 참여를 이끈 배려', '복잡한 문제를 정리한 방식', '반복하며 익힌 손기술', '먼저 나서서 바꿔 본 절차', '잡음을 줄이고 집중한 순간'],
    ['막히는 지점', '같은 곳에서 자꾸 멈춘다면 살필 지점이에요.', '처음부터 완벽해야 한다는 생각', '서로 다르게 기대하는 역할', '아직 합의하지 않은 완료 기준', '실제로 쓸 수 있는 시간과 도구', '힘을 너무 일찍 쓰는 구간', '혼자 떠안고 있는 몫'],
    ['다음 발판', '다음 근무일에 작게 시험해 보세요.', '낯선 직무를 맛볼 작은 과제', '피드백을 부탁할 동료', '일을 맡기 전에 확인할 질문', '작업물에 남길 구체적인 수치', '한 시간 안에 만들 첫 시안', '덜어 내도 될 회의나 절차'],
  ] },
  { name: '고민', positions: [
    ['고민의 뿌리', '지금 선택하기 어려운 이유부터 들여다봐요.', '처음 가는 길에 대한 망설임', '실망시키고 싶지 않은 사람', '사실로 여기고 있던 추측', '빠듯한 시간이나 비용', '둘 다 포기하기 싫은 목표', '지쳤다는 몸의 신호'],
    ['다른 관점', '친구가 같은 고민을 한다고 생각해 보세요.', '아직 떠올리지 않은 세 번째 선택', '듣고 싶었던 위로의 말', '반대의 증거가 될 만한 경험', '이미 곁에 있는 도움과 자원', '실패해도 남는 경험', '오늘 당장 답하지 않아도 될 이유'],
    ['작은 실험', '돌이킬 수 있는 작은 선택부터 해 보세요.', '하루 동안만 시험할 대안', '믿는 사람에게 먼저 꺼낼 말', '직접 확인하면 사라질 걱정', '시도에 쓸 시간의 상한선', '바로 시작할 수 있는 첫 단계', '쉬고 나서 다시 결정할 일'],
  ] },
  { name: '오늘의 카드', positions: [
    ['오늘의 나침반', '오늘 밤 돌아봤을 때 기억하고 싶은 순간은 뭘까요?', '아직 해 보지 않은 사소한 일', '짧은 안부를 전할 사람', '오늘 안에 바로잡을 작은 오해', '나를 챙길 끼니나 산책 시간', '해가 지기 전에 끝내고 싶은 일', '오늘은 쉬어 가도 되는 일'],
  ] },
]

// No question, position, card name or raw reading goes into the public keepsake.
const lenses = [
  ['시작', '첫 물결', '낯설지만 궁금했던 일 하나를 오늘 15분만 해 보세요.'],
  ['관계', '두 잔의 온기', '고마웠던 순간을 한 가지 떠올려 그 사람에게 전해 보세요.'],
  ['정돈', '맑은 유리', '사실과 짐작을 두 칸에 나눠 적고 하나만 확인해 보세요.'],
  ['성장', '겹친 나이테', '익히고 싶은 일에 매주 같은 요일 한 시간을 비워 두세요.'],
  ['성장', '작은 불씨', '이번 주에 끝낼 수 있는 작은 시도를 하나 정해 보세요.'],
  ['돌봄', '달의 여백', '미뤄도 되는 일 하나를 덜고 조용한 저녁을 지켜 보세요.'],
]
const majorLens = [0, 4, 2, 1, 3, 3, 1, 4, 5, 5, 0, 2, 5, 0, 3, 5, 2, 0, 2, 4, 2, 3]
function lens(id) {
  return id < 22 ? majorLens[id] : [4, 1, 2, 3][Math.floor((id - 22) / 14)]
}
export function readPosition(topic, index, id) {
  const [title, prompt, ...angles] = topics[topic].positions[index]
  const kind = lens(id)
  return { title, prompt, focus: angles[kind], theme: lenses[kind][0] }
}
export function keepsake(id) {
  const [theme, title, advice] = lenses[lens(id)]
  return { theme, title, advice }
}
export function newSpread(topic = 0, random = Math.random) {
  const order = Array.from({ length: 78 }, (_, i) => i)
  for (let i = 77; i > 0; --i) {
    const j = Math.floor(random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return { topic, order, picks: [], cursor: 38, paged: false, question: '' }
}
export function available(state, slot, step = 1) {
  let i = (slot + 78) % 78
  while (state.picks.includes(i)) i = (i + step + 78) % 78
  return i
}
export function pick(state, slot) {
  if (!Number.isInteger(slot) || slot < 0 || slot > 77 || state.picks.includes(slot) ||
      state.picks.length >= topics[state.topic].positions.length) return false
  state.picks.push(slot)
  state.cursor = available(state, slot)
  return true
}
