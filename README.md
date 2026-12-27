# 새해마을2 · 포항 호미곶

[2027 새해마을2 입장](https://arthong1.github.io/new-year-village-2/) · [혼자 걷기](https://arthong1.github.io/new-year-village-2/?solo) — WebGL 2와 하드웨어 가속이 필요합니다.

**남자 또는 여자 캐릭터를 누르면 바로 3인칭으로 걷습니다.** 겨울옷을 입은 캐릭터나 그 아래 버튼을 눌러도 됩니다. 왼쪽 위의 ‘나’ 옆에는 자동으로 뽑힌 다섯 자리 숫자가 표시됩니다. 새로고침하면 다시 선택할 수 있고, 다음 입장에서는 번호가 바뀔 수 있습니다. 뒤로 돌면 광장, 북쪽에는 등대와 전망 데크가 있습니다.

| 동작 | PC | 휴대폰 |
|---|---|---|
| 걷기 | WASD·방향키, Shift로 빠르게 | 왼쪽 아래 패드 밀기 |
| 둘러보기 | 드래그, Q/E, Page Up/Down | 다른 손가락으로 화면 끌기 |
| 3인칭 거리 | 마우스 휠 | 패드 밖에서 두 손가락으로 확대·축소 |
| 손 흔들기 / 새해 인사 | G / H 또는 아래 버튼 | 오른쪽 아래 버튼 |
| 풍경 보기 / 3인칭 | V 또는 오른쪽 위 버튼 | 오른쪽 위 버튼 |

- 친구와 각자 기기에서 **같은 공개 주소**를 열고 같은 번호의 광장에 있는지 확인하세요. 인원은 나를 포함합니다. 24명이 차면 다음 광장에 배정되므로 같은 방은 보장되지 않습니다. 가상의 접속자는 넣지 않습니다.
- 같은 광장에서 약 13m 안에 있고 중간에 장애물이 없는 사람에게 정해진 인사를 보냅니다. 인사를 받으면 잠시 나타나는 ‘○○○○○님께 답인사’로 그 사람에게만 답합니다. 답하지 않아도 되고, 이동이 멈추거나 자동으로 상대를 따라가지 않습니다.
- **풍경**을 누르면 내 화면에서만 인물과 머리 위 표시가 사라집니다. 아직 걷거나 회전하지 않았다면 일출용 망원 구도(PC 21°, 세로 약 36°)로 봅니다. 첫 이동·시선 조작 후 0.88초 동안 보행 시야(54° / 64°)로 넓어집니다. 카메라는 벽과 수목에 가까이 가면 당겨집니다.
- 연결 전이나 통신이 끊겨도 계속 걸을 수 있습니다. 탭을 숨기면 퇴장하고, 돌아오면 자동으로 연결합니다. 직전 번호를 약 35초간 메모리에 두어 빠른 복귀를 시도합니다. 서버 절전·재시작이나 장시간 중단 시 바뀔 수 있습니다. 다른 사람을 보려면 두 기기에서 화면을 켜 두세요.
- 회원가입·직접 쓴 채팅·실명·GPS·사진을 받지 않습니다. 캐릭터 선택 후에만 전용 WebSocket을 엽니다. 선택값·가상 좌표·바라보는 몸 방향·동작 코드·임시 접속 상태를 처리합니다. 복귀용 임의 토큰은 숫자 닉네임과 다르고 브라우저 메모리에만 두며 다른 참가자에게 보내지 않습니다. 개인 기록 DB나 영구 대화 이력은 두지 않습니다. 호스팅 사업자의 접속 처리는 별도입니다.

## 정동진 태양 시계

- 공간은 **포항 호미곶**입니다. 태양은 요청에 따라 **강릉 정동진 해변**(북위 37.690120°, 동경 129.034412°) 기준입니다. 왼쪽 위는 한국 표준시(UTC+9)와 한국 날짜 기준 오늘의 예상 일출·일몰입니다. 진입 시각이나 기기의 표시 시간대에 맞춰 해를 다시 띄우지 않습니다. 해외에서도 같은 순간에는 같은 해가 보입니다.
- 프레임마다 기기의 UTC 시각을 사용합니다. 절전, 탭 복귀, WebGL 복구 뒤에는 즉시 당시 시각을 반영합니다. 하늘·물·바람의 움직임도 실제 초 단위로 공유합니다. CPU에서 천문 계산, GPU에서는 짧은 주기의 위상과 하루의 비율을 분리하여 큰 타임스탬프의 정밀도 손실을 피합니다. 다중 파동의 각 주파수는 2,400초 동안 정수 바퀴가 되도록 반올림했습니다. 태양은 이 주기를 사용하지 않습니다.
- [NOAA의 태양 계산 방식](https://gml.noaa.gov/grad/solcalc/calcdetails.html)에 따라 적위·균시차와 시간각으로 방위·고도를 계산합니다. [미 해군천문대의 해수면 기준](https://aa.usno.navy.mil/faq/RST_defs)인 태양 중심 −50′(굴절 34′, 반경 16′)을 통과할 때를 매일 구합니다. 원반의 윗변부터 수평선에 나타나며 안내 분은 반올림합니다. 조명과 장면은 반올림 전 시각을 사용합니다. [정동진 좌표 참고](https://qcl.purpleo.kr/article/8942) · [한국천문연구원 설명](https://www.kasi.re.kr/kor/publication/post/newsMaterial/32193?cPage=5) · [2027년 새해 정동진 USNO 대조](https://aa.usno.navy.mil/api/rstt/oneday?date=2027-01-01&coords=37.69012,129.034412&tz=9).
- 기기의 자동 날짜·시간을 켜 주세요. 원격 시간 서버, 위치 권한, 날씨 API나 실시간 카메라는 사용하지 않습니다. 실제 가시 시각은 관측 높이·기상·굴절·지형에 따라 달라집니다. 구름·해무·파도·별·야간 조명은 절차적 연출이지 현장 실측·별자리 지도·조석 예보가 아닙니다. 일몰은 광장 쪽이라 건물·지형에 먼저 가려질 수 있습니다.

## 개발과 검증

- Node.js 24 기준 `npm ci && npm run build && npm test`. `npm run dev`로 http://127.0.0.1:5192/ 를, 다른 터미널에서 `npm run square`로 로컬 Wrangler 4.157.0과 방 서버(127.0.0.1:8787)를 실행합니다. 첫 실행 시 npx가 Wrangler 설치를 물을 수 있습니다. 서버 없이 실행할 때는 `http://127.0.0.1:5192/?solo`를 사용하세요.
- `npm run review`로 번들·라이선스·출처를 포함한 단일 HTML을 `.shots/sunrise/호미곶_일출_검토.html`에 만듭니다. 이 문서를 파일로 열거나 `?solo`를 붙이면 캐릭터·조작·시계는 작동하지만 방에 연결하지 않습니다.
- `src/traveler.js`는 겨울 여행자의 몸과 의상을 절차적으로 만들며 `src/avatar.js`에서 관절을 움직이고 카메라를 배치합니다. `src/social.js`와 `server/room.js`가 `src/together.js`의 규칙을 공유합니다. 충돌 지형을 수정하면 `node tools/layout.mjs --write`로 `server/layout.json`도 갱신합니다. `npm test`에서 양쪽 화질과 서버의 지형, 형상, 시계, 방 분리 및 복귀 규칙을 확인합니다.
- 개발용 Chrome과 `playwright-core`가 있으면 `node tools/together.mjs`로 두 개의 독립된 브라우저 프로필을 연결합니다. `node tools/crowd.mjs`는 로컬에서만 한 개의 렌더러와 추가 시험 소켓으로 24인 입장·25번째 방 분리·회전 성능을 확인합니다. `node tools/crowd.mjs sunrise`는 같은 환경에서 일출 구도만 대조하며, 시계 모의에 영향받는 프레임은 측정하지 않습니다. 스마트폰 화면·터치는 데스크톱 모의입니다. `__homi`의 검토용 제어는 WebDriver에서만 노출하며 날짜를 바꾸는 공개 URL은 없습니다.
- 단독 회귀는 아래처럼 공개 세션과 격리합니다. `realtime`은 실제 시계와 모의 날짜 대조, `performance`는 3인칭 보행·회전 프레임, `motion`은 일정한 시간 간격의 파도 픽셀 변화를 검사합니다.

```sh
URL='http://127.0.0.1:5192/?solo'
node tools/check.mjs "$URL" winter/walk
node tools/recovery.mjs "$URL" .shots/winter/recovery.json
node tools/realtime.mjs "$URL" .shots/winter/sun
node tools/views.mjs winter-views all "$URL"
node tools/performance.mjs "$URL" winter-performance
node tools/motion.mjs winter-sea test "$URL"
```

## 배포 구조

- 정적 `index.html`과 버전이 붙은 `coast.js`를 GitHub Pages에 함께 올립니다. Three.js (MIT, [고지](licenses.txt))는 로컬 번들입니다. 질감은 캔버스·데이터 배열, 건축·손·캐릭터는 절차적 메시, 바다·하늘·니트는 GLSL입니다. 외부 모델·사진·음원·지도 타일 요청이 없습니다.
- 멀티플레이만 전용 Cloudflare Worker와 SQLite 형식 Durable Object의 WebSocket 절전 기능을 사용합니다. `/health`는 서비스·프로토콜 표시용, `/v1/coast`는 접속 경로입니다. 한 객체 안에서 방을 분리하며 전체 동시 소켓을 240개로 제한합니다. 이는 코드상의 상한일 뿐 감당 가능한 인원이나 무료 사용량 보장이 아닙니다. 사용 중인 계정의 한도·요금을 확인하세요.
- 서버 수정 시 해당 계정에서 `npx wrangler@4.157.0 deploy --config server/wrangler.toml --dry-run` 확인 후 `--dry-run` 없이 전용 Worker를 먼저 배포합니다. 배포 도메인이 달라지면 `src/social.js`의 주소와 `server/worker.js`의 허용 Origin을 함께 맞추고 재빌드합니다. 로컬만 5192 포트의 localhost/127.0.0.1을 허용합니다. 별도 키를 프런트에 넣지 않습니다.

## 측정 기준과 한계

지도 기준점은 육지 손(36.0767677, 129.5687222). +X는 동, +Z는 남, 1단위는 1m. 위경도를 국소 평면에 근사한 뒤 경계와 배치를 단순화했습니다. 지도는 측량도나 실시간 현장도가 아닙니다. 바다 손(+120.77, +1.79), 등대(+41, −63), 광장 길이 약 290m. 청동 왼손 5.5m, 오른손 8.5m, 등대 26.4m. 두 손의 정확한 회전·세부 곡면, 조위, 데크 폭과 난간, 상점·수목, 조명과 재질은 추정 또는 연출입니다. 평소 기준 입장점은 (78.8, −20.16), 풍경 시점의 눈높이는 1.62m, 기준 해수면은 −2.7m입니다. 전날 일몰 이후부터 일출 45분 후까지는 당일 일출 방향에 맞춰 기존 해안 산책로에서 손바닥에 해가 가리지 않는 입장 지점을 한 번 고릅니다. 입장 지점에 다른 사람이 있으면 주변 빈자리로 배정합니다. 이후 자동으로 해를 추적하거나 이동을 강제하지 않습니다. 광장 주변 실외만 걸을 수 있습니다.

태양 방향을 직접광·해무·구름·청동·유리·수면에 공유합니다. 코드로 그린 하늘을 큐브 환경으로 적분하고 매 프레임 변하는 직접광과 별도로 갱신합니다. 바다는 여덟 방향성 파동과 짧은 파장의 이동 경사장, 원거리 필터를 씁니다. 해안선과 손목의 포말은 인스턴스의 젖은 면적을 근사한 거리장과 손목까지의 거리로 제어합니다. 반사에 쓰는 손과 암초는 수면 대칭 카메라로 투영한 저해상도 실루엣으로, 모든 건물이나 갈매기까지 추적하는 광선 추적 방식은 아닙니다.

- 지도 데이터 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) ([ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)). 단순화한 지도 좌표 데이터도 ODbL 1.0으로 제공합니다. [왼손](https://www.openstreetmap.org/node/14408250753) · [오른손](https://www.openstreetmap.org/node/6700461631) · [등대](https://www.openstreetmap.org/way/1583534235) · [광장](https://www.openstreetmap.org/way/645627492) · [해안](https://www.openstreetmap.org/way/22493521) · [전망대](https://www.openstreetmap.org/way/1350544859)
- 일출 실루엣과 물빛 대조용: [영남일보](https://www.yeongnam.com/mnt/file/202312/2023123001001012700042461.jpg) · [한국관광공사](https://tong.visitkorea.or.kr/cms/resource/56/3035456_image2_1.jpg). 화면을 구성하는 에셋으로 사용하지 않습니다.
- [대한민국 정책브리핑](https://www.korea.kr/news/reporterView.do?newsId=148817799) — 손의 좌우·높이와 재료, 등대.
- 한국관광공사 [광장 사진과 소개](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=94539) · [등대](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=80971) — 실루엣·주변 배치와 팔각 등대의 건축 정보.
- [Noë Rose Travels 현장 영상](https://www.youtube.com/watch?v=z9y4MWhRo1E) 일부 프레임 및 [체인지TV](https://www.youtube.com/watch?v=nGRS3fHbrHo) 검색 전사문 — 수평선과 데크, 일출 시점 참고. 사진과 영상은 배포물에 들어 있지 않습니다.
