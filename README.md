# 새해마을2 · 포항 호미곶

[해맞이광장 산책](https://arthong1.github.io/new-year-village-2/) — WebGL 2가 필요합니다. 바닷가에서 바로 시작합니다. 데스크톱은 WASD·방향키로 이동, 드래그로 주변 보기, Q/E로 회전, Page Up/Down으로 위아래 보기, Shift로 빠르게 걷기. 터치는 왼쪽 아래를 밀어 이동하고 다른 손으로 화면을 끌어 둘러봅니다. 시작점에서 뒤로 돌면 광장, 북쪽으로 가면 등대와 전망 데크입니다.

## 코드와 확인 방법

- `npm ci`, `npm run build`, `npm test`, `npm run dev` → http://127.0.0.1:5192/ . 빌드 산출물도 저장소에 포함해 GitHub Pages에서 정적으로 서비스합니다.
- 새 일출은 **로컬 검토용**입니다. 공개 링크는 배포 승인이 있기 전까지 이전 버전입니다. `npm run review`로 번들·라이선스·출처를 포함한 단일 HTML을 `.shots/sunrise/호미곶_일출_검토.html`에 만듭니다. 열면 21°(세로 약 36°)에서 시작하고 첫 입력과 동시에 이동·회전하면서 0.88초에 걸쳐 54°(세로 64°)로 넓어집니다.
- 로컬 Chrome과 playwright-core가 있으면 `node tools/check.mjs`, `node tools/recovery.mjs`로 조작, 접근, WebGL 복구를 검사합니다. `node tools/views.mjs final all`로 3개 화면비의 고정 시점을, `node tools/performance.mjs`와 `node tools/motion.mjs final`로 각각 실제 프레임 시간과 일정한 시간 간격의 파도 픽셀 변화를 기록합니다. 모바일은 화면·터치 모의입니다. `__homi`의 검토용 시간과 렌즈 제어는 WebDriver에서만 노출합니다.
- Three.js (MIT, [고지](licenses.txt))를 로컬 번들로 사용합니다. 질감은 캔버스와 데이터 배열, 건축과 손은 절차적 메시, 바다와 하늘은 GLSL입니다. 실행에 사진, 사전 제작 모델, 음원, 지도 타일, 회원가입이나 백엔드가 필요하지 않습니다.

## 측정 기준과 한계

지도 기준점은 육지 손(36.0767677, 129.5687222). +X는 동, +Z는 남, 1단위는 1m. 위경도를 국소 평면에 근사한 뒤 경계와 배치를 단순화했습니다. 지도는 측량도나 실시간 현장도가 아닙니다. 바다 손(+120.77, +1.79), 등대(+41, −63), 광장 길이 약 290m. 청동 왼손 5.5m, 오른손 8.5m, 등대 26.4m. 두 손의 정확한 회전·세부 곡면, 조위, 데크 폭과 난간, 상점·수목, 조명과 재질은 추정 또는 연출입니다. 해는 방위각 약 118.1°, 고도 약 3.55°에서 시작해 최대 약 9.05°까지 천천히 떠오릅니다. 초기 시점은 (78.8, −20.16), 눈높이는 1.62m, 기준 해수면은 −2.7m입니다. 겨울 아침의 빛과 구도를 위한 연출로, 날짜별 천문·조석 계산이나 측량용 복원은 아닙니다. 광장 주변 실외만 걸을 수 있습니다.

태양 방향을 직접광·해무·구름·청동·유리·수면에 공유합니다. 코드로 그린 하늘을 큐브 환경으로 적분하고 매 프레임 변하는 직접광과 별도로 갱신합니다. 바다는 여덟 방향성 파동과 짧은 파장의 이동 경사장, 원거리 필터를 씁니다. 해안선과 손목의 포말은 인스턴스의 젖은 면적을 근사한 거리장과 손목까지의 거리로 제어합니다. 반사에 쓰는 손과 암초는 수면 대칭 카메라로 투영한 저해상도 실루엣으로, 모든 건물이나 갈매기까지 추적하는 광선 추적 방식은 아닙니다.

- 지도 데이터 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) ([ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)). 단순화한 지도 좌표 데이터도 ODbL 1.0으로 제공합니다. [왼손](https://www.openstreetmap.org/node/14408250753) · [오른손](https://www.openstreetmap.org/node/6700461631) · [등대](https://www.openstreetmap.org/way/1583534235) · [광장](https://www.openstreetmap.org/way/645627492) · [해안](https://www.openstreetmap.org/way/22493521) · [전망대](https://www.openstreetmap.org/way/1350544859)
- 일출 실루엣과 물빛 대조용: [영남일보](https://www.yeongnam.com/mnt/file/202312/2023123001001012700042461.jpg) · [한국관광공사](https://tong.visitkorea.or.kr/cms/resource/56/3035456_image2_1.jpg). 화면을 구성하는 에셋으로 사용하지 않습니다.
- [대한민국 정책브리핑](https://www.korea.kr/news/reporterView.do?newsId=148817799) — 손의 좌우·높이와 재료, 등대.
- 한국관광공사 [광장 사진과 소개](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=94539) · [등대](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=80971) — 실루엣·주변 배치와 팔각 등대의 건축 정보.
- [Noë Rose Travels 현장 영상](https://www.youtube.com/watch?v=z9y4MWhRo1E) 일부 프레임 및 [체인지TV](https://www.youtube.com/watch?v=nGRS3fHbrHo) 검색 전사문 — 수평선과 데크, 일출 시점 참고. 사진과 영상은 배포물에 들어 있지 않습니다.
