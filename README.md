# 새해마을2 · 포항 호미곶

[해맞이광장 산책](https://arthong1.github.io/new-year-village-2/) — WebGL 2가 필요합니다. 바닷가에서 바로 시작합니다. 데스크톱은 WASD·방향키로 이동, 드래그로 주변 보기, Q/E로 회전, Page Up/Down으로 위아래 보기, Shift로 빠르게 걷기. 터치는 왼쪽 아래를 밀어 이동하고 다른 손으로 화면을 끌어 둘러봅니다. 시작점에서 뒤로 돌면 광장, 북쪽으로 가면 등대와 전망 데크입니다.

## 코드와 확인 방법

- `npm ci`, `npm run build`, `npm test`, `npm run dev` → http://127.0.0.1:5192/ . 빌드 산출물도 저장소에 포함해 GitHub Pages에서 정적으로 서비스합니다.
- 로컬 Chrome과 playwright-core가 있으면 `node tools/check.mjs` 또는 뒤에 배포 URL을 지정해 브라우저 검사를 실행합니다. 모바일은 화면·터치 모의입니다.
- Three.js (MIT, [고지](licenses.txt))를 로컬 번들로 사용합니다. 질감은 캔버스와 데이터 배열, 건축과 손은 절차적 메시, 바다와 하늘은 GLSL입니다. 실행에 사진, 사전 제작 모델, 음원, 지도 타일, 회원가입이나 백엔드가 필요하지 않습니다.

## 측정 기준과 한계

지도 기준점은 육지 손(36.0767677, 129.5687222). +X는 동, +Z는 남, 1단위는 1m. 위경도를 국소 평면에 근사한 뒤 경계와 배치를 단순화했습니다. 지도는 측량도나 실시간 현장도가 아닙니다. 바다 손(+120.77, +1.79), 등대(+41, −63), 광장 길이 약 290m. 청동 왼손 5.5m, 오른손 8.5m, 등대 26.4m. 두 손의 정확한 회전·세부 곡면, 조위, 데크 폭과 난간, 상점·수목, 조명과 재질은 추정 또는 연출입니다. 해는 방위각 약 119°, 고도 약 3.7°로 고정한 겨울 아침 구도이며 날짜별 천문·조석 계산이나 측량용 복원은 아닙니다. 광장 주변 실외만 걸을 수 있습니다.

- 지도 데이터 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) ([ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)). 단순화한 지도 좌표 데이터도 ODbL 1.0으로 제공합니다. [왼손](https://www.openstreetmap.org/node/14408250753) · [오른손](https://www.openstreetmap.org/node/6700461631) · [등대](https://www.openstreetmap.org/way/1583534235) · [광장](https://www.openstreetmap.org/way/645627492) · [해안](https://www.openstreetmap.org/way/22493521) · [전망대](https://www.openstreetmap.org/way/1350544859)
- [대한민국 정책브리핑](https://www.korea.kr/news/reporterView.do?newsId=148817799) — 손의 좌우·높이와 재료, 등대.
- 한국관광공사 [광장 사진과 소개](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=94539) · [등대](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=80971) — 실루엣·주변 배치와 팔각 등대의 건축 정보.
- [Noë Rose Travels 현장 영상](https://www.youtube.com/watch?v=z9y4MWhRo1E) 일부 프레임 및 [체인지TV](https://www.youtube.com/watch?v=nGRS3fHbrHo) 검색 전사문 — 수평선과 데크, 일출 시점 참고. 사진과 영상은 배포물에 들어 있지 않습니다.
