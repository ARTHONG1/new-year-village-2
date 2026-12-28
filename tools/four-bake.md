# 네 가지 운세 · 표면과 연꽃 축 재생성

`새해마을2` 루트에서 공용 Python(Blender 5.2.6 LTS, NumPy 2.5.5)으로 실행한다. Blender가 없는 방문자도 생성한 JS만으로 볼 수 있다.

```sh
"$HOME/Library/VibeCoding/AgentTools/procedural-3d/.venv/bin/python" tools/four-bake.py
"$HOME/Library/VibeCoding/AgentTools/procedural-3d/.venv/bin/python" tools/four-bake.py --check
node --check src/four/fired.js
```

첫 명령은 `src/four/fired.js`만 쓴다. `--check`는 쓰지 않고 전부 다시 계산해 바이트 단위로 비교한다. 시드는 270104, 각 표면은 아래 순서로 0~5를 더한다. Cycles CPU 두 스레드, 1샘플. 플랫폼·Blender·NumPy·zlib 버전을 바꾸면 출력 바이트가 달라질 수 있다.

- `relief`: 각 재질마다 `normal`과 `orm`이 PNG 데이터 URI다. 둘 다 **선형** 데이터, UV 반복, 이미지 업로드 시 `flipY=true`. 노멀은 접선 공간 +Y. ORM의 R은 국소 가시성(AO), G는 거칠기, B는 255다. 재질의 금속성·색·동적 조명은 포함하지 않는다.
- `brass` 192×160: U 방향으로 돌고 V 양 끝에 닳은 테두리와 이중 홈이 있는 황동 눈금띠. `wood` 240×128: U가 월넛 장결 방향. `end` 160×160: 나이테와 방사형 갈라짐. `paper`, `stone`, `cloth` 각 192×192: 한지의 닥섬유와 종이발 자국, 물이 고인 해안 돌, 교대로 물리는 경사·위사와 사선 주름.
- 주기적인 높이장에서 가장자리 바깥 두 칸까지 메시를 만든 뒤 Cycles로 밀집 메시의 노멀을 평면에 투영한다. AO는 같은 높이장에서 8방향 6거리의 지평각을 계산하고, 거칠기는 마모·섬유·젖은 정도 등의 함수로 구한다. 색조 매핑 없이 팔레트 PNG로 저장한다. 생성 시 축별 노멀과 음의 경사 상관도, 벡터 길이, 타일 이음부 변화량을 검사한다.
- `spindle`: 팔엽 연꽃 받침과 봉오리를 깎은 장식축이다. 정밀 원형의 단면 오차가 큰 곳부터 고리 42개를 골라 둘레를 32등분한다. `position`·`normal`은 XYZ, `uv`는 UV, `index`는 삼각형 인덱스의 평탄 배열이다. 축은 +Y, 높이 0~1, 최대 반지름 0.5. 밑면 중심에 원점을 두며 양 끝 단면의 UV와 옆면 이음부 정점은 분리한다. 내보내기 정밀도로 반올림한 후 면 방향과 노멀·UV를 검사한다.

이 모듈은 600 KiB 이하 데이터 전용이다. 최초 입장 번들이 아니라 체험을 여는 경로에서만 가져온다. 재질과 메시를 여러 소품에 쓸 때는 디코드한 이미지와 지오메트리를 재사용한다.
