# 새해마을2 · 포항 호미곶

[해맞이광장 산책](https://arthong1.github.io/new-year-village-2/) — WebGL 2가 필요합니다. 바닷가에서 바로 시작합니다. 데스크톱은 WASD·방향키로 이동, 드래그로 주변 보기, Q/E로 회전, Page Up/Down으로 위아래 보기, Shift로 빠르게 걷기. 터치는 왼쪽 아래를 밀어 이동하고 다른 손으로 화면을 끌어 둘러봅니다. 시작점에서 뒤로 돌면 광장, 북쪽으로 가면 등대와 전망 데크입니다.

## 정동진 태양 시계

- 공간은 **포항 호미곶**입니다. 태양은 요청에 따라 **강릉 정동진 해변**(북위 37.690120°, 동경 129.034412°) 기준입니다. 왼쪽 위는 한국 표준시(UTC+9)와 한국 날짜 기준 오늘의 예상 일출·일몰입니다. 진입 시각이나 기기의 표시 시간대에 맞춰 해를 다시 띄우지 않습니다. 해외에서도 같은 순간에는 같은 해가 보입니다.
- 프레임마다 기기의 UTC 시각을 사용합니다. 절전, 탭 복귀, WebGL 복구 뒤에는 즉시 당시 시각을 반영합니다. 하늘·물·바람의 움직임도 실제 초 단위로 공유합니다. CPU에서 천문 계산, GPU에서는 짧은 주기의 위상과 하루의 비율을 분리하여 큰 타임스탬프의 정밀도 손실을 피합니다. 다중 파동의 각 주파수는 2,400초 동안 정수 바퀴가 되도록 반올림했습니다. 태양은 이 주기를 사용하지 않습니다.
- [NOAA의 태양 계산 방식](https://gml.noaa.gov/grad/solcalc/calcdetails.html)에 따라 적위·균시차와 시간각으로 방위·고도를 계산합니다. [미 해군천문대의 해수면 기준](https://aa.usno.navy.mil/faq/RST_defs)인 태양 중심 −50′(굴절 34′, 반경 16′)을 통과할 때를 매일 구합니다. 원반의 윗변부터 수평선에 나타나며 안내 분은 반올림합니다. 조명과 장면은 반올림 전 시각을 사용합니다. [정동진 좌표 참고](https://qcl.purpleo.kr/article/8942) · [한국천문연구원 설명](https://www.kasi.re.kr/kor/publication/post/newsMaterial/32193?cPage=5) · [2027년 새해 정동진 USNO 대조](https://aa.usno.navy.mil/api/rstt/oneday?date=2027-01-01&coords=37.69012,129.034412&tz=9).
- 기기의 자동 날짜·시간을 켜 주세요. 원격 시간 서버, 위치 권한, 날씨 API나 실시간 카메라는 사용하지 않습니다. 실제 가시 시각은 관측 높이·기상·굴절·지형에 따라 달라집니다. 구름·해무·파도·별·야간 조명은 절차적 연출이지 현장 실측·별자리 지도·조석 예보가 아닙니다. 일몰은 광장 쪽이라 건물·지형에 먼저 가려질 수 있습니다.

## 코드와 확인 방법

- `npm ci`, `npm run build`, `npm test`, `npm run dev` → http://127.0.0.1:5192/ . 빌드 산출물도 저장소에 포함해 GitHub Pages에서 정적으로 서비스합니다.
- `npm run review`로 번들·라이선스·출처를 포함한 단일 HTML을 `.shots/sunrise/호미곶_일출_검토.html`에 만듭니다. 열면 21°(세로 약 36°)에서 시작하고 첫 입력과 동시에 이동·회전하면서 0.88초에 걸쳐 54°(세로 64°)로 넓어집니다.
- 로컬 Chrome과 playwright-core가 있으면 `node tools/check.mjs`, `node tools/recovery.mjs`로 조작, 접근, WebGL 복구를 검사합니다. `node tools/views.mjs final all`로 3개 화면비의 고정 시점을, `node tools/performance.mjs`와 `node tools/motion.mjs final`로 각각 실제 프레임 시간과 일정한 시간 간격의 파도 픽셀 변화를 기록합니다. 모바일은 화면·터치 모의입니다. `node tools/realtime.mjs [URL] [결과 폴더]`는 실제 시계 진행과 날짜별 브라우저 시각 모의를 나누어 검사합니다. `__homi`의 검토용 파도 위상과 렌즈 제어는 WebDriver에서만 노출합니다. 일출의 날짜를 바꾸는 공개 URL 옵션은 없습니다.
- Three.js (MIT, [고지](licenses.txt))를 로컬 번들로 사용합니다. 질감은 캔버스와 데이터 배열, 건축과 손은 절차적 메시, 바다와 하늘은 GLSL입니다. 실행에 사진, 사전 제작 모델, 음원, 지도 타일, 회원가입이나 백엔드가 필요하지 않습니다.

## 측정 기준과 한계

지도 기준점은 육지 손(36.0767677, 129.5687222). +X는 동, +Z는 남, 1단위는 1m. 위경도를 국소 평면에 근사한 뒤 경계와 배치를 단순화했습니다. 지도는 측량도나 실시간 현장도가 아닙니다. 바다 손(+120.77, +1.79), 등대(+41, −63), 광장 길이 약 290m. 청동 왼손 5.5m, 오른손 8.5m, 등대 26.4m. 두 손의 정확한 회전·세부 곡면, 조위, 데크 폭과 난간, 상점·수목, 조명과 재질은 추정 또는 연출입니다. 평소 초기 시점은 (78.8, −20.16), 눈높이는 1.62m, 기준 해수면은 −2.7m입니다. 전날 일몰 이후부터 일출 45분 후까지는 당일 일출 방향에 맞춰 기존 해안 산책로에서 손바닥에 해가 가리지 않는 입장 지점을 한 번 고릅니다. 접속 후에는 시점과 위치를 자동으로 바꾸지 않습니다. 광장 주변 실외만 걸을 수 있습니다.

태양 방향을 직접광·해무·구름·청동·유리·수면에 공유합니다. 코드로 그린 하늘을 큐브 환경으로 적분하고 매 프레임 변하는 직접광과 별도로 갱신합니다. 바다는 여덟 방향성 파동과 짧은 파장의 이동 경사장, 원거리 필터를 씁니다. 해안선과 손목의 포말은 인스턴스의 젖은 면적을 근사한 거리장과 손목까지의 거리로 제어합니다. 반사에 쓰는 손과 암초는 수면 대칭 카메라로 투영한 저해상도 실루엣으로, 모든 건물이나 갈매기까지 추적하는 광선 추적 방식은 아닙니다.

- 지도 데이터 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) ([ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)). 단순화한 지도 좌표 데이터도 ODbL 1.0으로 제공합니다. [왼손](https://www.openstreetmap.org/node/14408250753) · [오른손](https://www.openstreetmap.org/node/6700461631) · [등대](https://www.openstreetmap.org/way/1583534235) · [광장](https://www.openstreetmap.org/way/645627492) · [해안](https://www.openstreetmap.org/way/22493521) · [전망대](https://www.openstreetmap.org/way/1350544859)
- 일출 실루엣과 물빛 대조용: [영남일보](https://www.yeongnam.com/mnt/file/202312/2023123001001012700042461.jpg) · [한국관광공사](https://tong.visitkorea.or.kr/cms/resource/56/3035456_image2_1.jpg). 화면을 구성하는 에셋으로 사용하지 않습니다.
- [대한민국 정책브리핑](https://www.korea.kr/news/reporterView.do?newsId=148817799) — 손의 좌우·높이와 재료, 등대.
- 한국관광공사 [광장 사진과 소개](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=94539) · [등대](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=80971) — 실루엣·주변 배치와 팔각 등대의 건축 정보.
- [Noë Rose Travels 현장 영상](https://www.youtube.com/watch?v=z9y4MWhRo1E) 일부 프레임 및 [체인지TV](https://www.youtube.com/watch?v=nGRS3fHbrHo) 검색 전사문 — 수평선과 데크, 일출 시점 참고. 사진과 영상은 배포물에 들어 있지 않습니다.
