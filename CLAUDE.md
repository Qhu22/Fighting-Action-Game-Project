# 패링 대전 · 픽셀 검객

단일 HTML 도트 패링 대전 게임. 게임 전체가 `index.html` 하나에 있다(빌드 없음). 브라우저로 열면 바로 실행된다.
배포: GitHub Pages. `main`에 푸시하면 `.github/workflows/pages.yml`이 index.html·manifest·아이콘·videos·sfx만 올린다(tools 제외). 예전 Netlify(`parry-duel-pixel.netlify.app`)는 크레딧 초과로 중단.

## 작업 방식 (사용자 선호)
- 답은 한국어로, 짧고 모바일에서 읽기 쉽게.
- 개선안·대규모 패치는 **16인 페르소나 회의**(요청 시 64인)로 진행한다. 페르소나마다 조사와 논리 검증이 들어간 구체적이고 밀도 높은 안건을 낸다. 형식만 채우는 칸은 금지.
- 다른 게임의 에셋은 복제하지 않는다. 연출 문법만 빌린다.

## 코드 구조 (index.html)
- `// ===== SIM-START` ~ `// ===== SIM-END`: 60Hz 결정론 시뮬. 렌더·오디오를 참조하면 안 된다(Node 하네스가 이 구간만 뽑아 돌림).
  - `CHS` 검객 데이터(std/ryu/sera/muh/haru/rian/muk/soya/gaon/byeo), `kitOf`/`KIT(f)`, `mkF`, `mkS`, `setCh(S,[a,b])`, `PL(S,x1,x2,{a,b})`.
  - 고유 규칙: `arm` 철갑, `rh` 다단, `tip` 간합, `cnt` 세라 반격 자세, `reuse`/`pbehind` 하루, `bk` 리안 백스텝.
  - 봇: `AIS` 성격, 숙련도 `k`(난이도 DIFF 입문 .05 ~ 고수 .72).
  - 강의 `LESSONS`(l1~l10, s1·s2 마무리 쇼케이스).
- 렌더: `CHRD` 외형, `lookOf(f)`, `drawSprite`, 마무리 연출 `FX`.
  - **마무리는 `FX.sig`(검객 고유 일섬)로 확정**: `SG` 표(류진 雷閃 · 세라 月下 · 무혁 崩山 · 하루 百影 · 리안 天穿 · 묵하 一筆 · 소야 消燈 · 가온 終拍 · 벼리 千鍛), 시간축 0.06초 백섬 → 1.4초 흑백 → 화면 분할(`SGB=1400`). 구 연출(zoom, issen 등)은 코드만 남아 있고 선택지에는 없다. 예외: 하이라이트의 '최후의 1F'는 `photo`.
- 게임 층: `ROSTER`, `CHUI`, `selScr`, 아케이드 `ARCB`/`arcOpp`, 도움말 도감 `dexHTML`, 마무리 카드 `finUI`.
- 디버그: `window.__dbg`.

## 검증 (변경 후 반드시)
```
node tools/sim2.js            # 봇 대전 통계 + 마지막 줄 'det true' (결정론)
node tools/lcheck.js > /tmp/lc.txt && diff tools/lc_baseline.txt /tmp/lc.txt   # 강의 회귀: 모두 done true, 의도한 차이만
node tools/matrix.js 300000   # 9x9 상성 매트릭스. 인자는 대진당 프레임 수, 약 30초 (목표 45~56%). IDS=muk,ryu 로 일부만
node tools/mech.js            # 고유 규칙 단위 테스트
python3 tools/err.py          # 페이지 오류 (Playwright, 결과 [] 이면 정상)
python3 tools/rec.py s1 s2    # 강의 영상 재녹화 → videos/<id>.mp4 (ffmpeg 필요)
```
포스터는 `ffmpeg -ss 1.5 -i videos/<id>.mp4 -frames:v 1 -q:v 4 videos/<id>.jpg`.
Playwright는 로컬 서버 없이 route 가로채기로 파일을 서빙한다(`tools/pw_common.py`).

## v2.2 (14차 회의)
- 전진 연참 `STR={gS:'gS2',gS2:'gS3'}`: 앞+J 연타 3연격(헛쳐도 이어짐). 급강하 찍기 `aD.dive` + 바닥 튕김(`f.gb`, 이벤트 bounce). 띄우기 gU ky -17.
- 공중 연격 보너스: 피격자가 공중이면 피해 감소 6%/타, 게이지 1.5배.
- 역패링: `rpn 2`(3타째부터), `rpw 9`, 상대 기술 시작(칼 번쩍 + !) 뒤 누르면 성공, 이르면 `rpc` 10F 재시도·두 번째는 잠김.
- 리안 리메이크: 사각 제거, 휘감아 끌기(gS3 kx -7), 창끝 띄우기, 창막(sN), 낙창, 간합 게이지 `tipm`.
- 온라인: `NET` 모듈(P2P PeerJS + 결정론 락스텝, `netHin`/`netAfter`). 방 코드 4글자, 빠른 매칭은 대기 칸 3개. `#local` 해시 = 같은 브라우저 두 탭(BroadcastChannel) 테스트. 브라우저 테스트 예: 두 탭에서 #local 열고 방 만들기/참가.
- Claude 미리보기 화면은 WebRTC를 막으므로 온라인은 일반 웹 호스팅에서만 된다.

## 남은 일
- Netlify 무료 크레딧 초과로 배포가 건너뛰어짐("account credit usage exceeded"). 크레딧이 풀리거나 GitHub Pages로 옮겨 배포.
- 넷코드 다음 단계: 롤백(GGPO식), 재접속, 관전.


## v2.3 (15차 64인 회의)
- 연격: J 연타 4타 (STR gN/gS→gS2→gS3→gS4), J 입력 12F 버퍼(f.qt), K 10F 버퍼(f.kt), 히트스톱 중 누름 기억(f.lat/f.latq)
- 추격 도약 aC: 올려베기·승천베기 적중 뒤 J → 낙하 예측 비행, 콤보당 1회 · 공중 연격 ASTR aC→aN→aF→aD
- 역패링 링: 2타째 피격 시 f.rq=C.rqf(28) → 12F 예고 → 금색 16F(C.rpw) 안에 L = rpDo(). 일찍 1회 8F 쉬고, 2회 잠금
- 첫 화면 #intro 컷 연출(합성음), 메뉴 뒤엔 검객 숨김, 경기·강의 외엔 입력 0
- 강의 페이지 = 총정리 영상 videos/guide.mp4 (g1~g6 녹화 후 ffmpeg concat) + 도감 + 조작 + 효과음. 시뮬레이터 UI는 #simKit에 숨김(녹화 도구용)
- 영상 다시 만들기: python3 tools/rec.py g1 g2 g3 g4 g5 g6 → concat → CHAP 시각 갱신
- 온라인 버전 키 pds23


## v2.3.2
- 효과음 48개를 index.html 안에 base64(SFXB)로 넣음. index.html을 바로 열면(file://) fetch가 막혀 합성음만 나던 문제 해결. sfx/ 폴더는 원본 보관용


## v2.4 (16차 회의 · docs/meeting-16.md)
- **화면 고정**: 확대·축소·이동 없음(멀미 의견). 흔들림만 `SHKMAX=2`. `cam`을 다시 넣지 말 것
- 새 검객 넷. 특정 작품 캐릭터를 본뜨지 않은 자체 창작: 묵하 `muk`(먹자국), 소야 `soya`(등불), 가온 `gaon`(장단), 벼리 `byeo`(달굼)
  - 놓인 물건 `S.ent`(trap/lamp) → `putEnt`/`entStep`/`trapHit`, 장단 `f.bc`(`onBeat`), 달굼 `f.ht`, 등불 `f.lamp`
  - 필살 종류 `CP(f).ult` → 시뮬 표 `ULS`, 렌더 `UVB`(뒤)/`UVF`(앞)/`UVC`(글자), 소리 `ultCue`/`ultHitFx`
  - 자세는 기술의 `pose` → `MPX`. 새 pose를 쓰면 `MPX`에도 꼭 추가
- 아케이드: 시작할 때 `arcDraw()`로 상대 넷을 뽑음(원래 둘 + 새 둘), 마지막은 그림자 나
- 선택 화면 `.scr.sel`: 게임 화면 높이(cqh)에 맞춰 카드가 줄어듦
- 총정리 영상 `guide.mp4`는 처음 다섯 명만 다룸
- 온라인 버전 키 pds24


## v2.5
- 외부 CC0 도트 이펙트: `FXB`(명암 4단계 띠) → `fxTint`(색 입힘) → `fxAdd`/`fxSpr`, 이벤트 연결은 `fxEv`, 검객 색은 `fxCol`. 시뮬은 그대로라 온라인 키 pds24 유지
- 출처와 추가 규칙은 docs/credits.md(CC0만), 변환은 tools/fxpack.py


## v2.6
- 캐릭터 다시 그림(렌더만, 시뮬·온라인 키 그대로). 머리는 `HEADS` 글자 도트 그림(한 글자 = 한 점), 옷차림은 `FITS`(leg·skirt·slv·gt 등), 명암은 `limb`의 `lit`/`shd`
- `drawSprite`: 몸을 `sbA`에 그림 → `bodyOff`가 달빛 테두리와 1칸 외곽선을 자동으로 만들어 찍음 → 무기는 그 위에 바로. 외곽선을 손으로 그리지 말 것
- 고정색은 `A_()`로 감싸야 그림자 보스(`SHADOWP.shd`)에서 어두워짐
- 눈빛은 공격할 때 1점만(얼굴을 덮지 않게)


## v2.7 (17차 검토 · docs/meeting-17.md)
- 자세(렌더만, 시뮬·온라인 키 `pds24` 그대로): 검객별 대기 `IDL`, 막기 각도 `GDA`, 고유 변형 `own(p,f,w,ft)`. 새 검객을 넣으면 셋 다 추가
- 칼자국은 `pslash`(4색 도트, ImageData 한 번에 그림) + 검객별 `SLP`. canvas `arc`/`fill`로 매끈하게 그리지 말 것. `SLA`에는 틱마다 한 번만 넣는다
- 이펙트 표 `FXB`는 `[w,n,png,h]`. `fxSpr`는 두 층이고, `FXBK`에 적힌 장수만큼 몸 뒤에 그린다. 피격자를 덮는 그림은 뒤 층으로
- 외부 그림은 CC0나 MIT만. pixelfx(MIT) 저작권 문구가 `FXB` 옆 주석과 docs/licenses/pixelfx.txt에 있으니 지우지 말 것. 변환은 tools/fxpack_px.py
- 외부 캐릭터 후보와 라이선스는 docs/meeting-17.md의 표


## v2.8 (외부 검객 그림 + 고유 기술)
- 검객은 외부 CC0 도트 `HERO`로 그린다(`heroImg` 색 입힘, `heroFr` 상태→장면). `drawSprite` 앞쪽의 옛 그림(`rig` 뒤 몸·무기)은 그림이 아직 안 읽혔을 때만 쓰임. `rig`/`MPX`는 칼자국 위치 계산에 계속 필요
- 팀 색은 원본의 `#ff00f0`/`#ff00e0` 자리에 들어감. 변환은 tools/heropack.py, 출처는 docs/credits.md
- 고유 기술(시뮬): `alt`/`ac` → `ALT` 표(lamp·ht3·el·mn·far). 류진 `el` 축전→`BOLT`, 세라 `mn` 달빛→`sS2`, 무혁 `gi` 되갚음+`QK`, 하루 `SHD`, 리안 `sN2` 투창(`S.ent` k:'shot'), 가온 `cl` 서리(맞은 쪽에 쌓임, `ice`), 벼리 `ht` 불씨+`bn` 화상
- 놓는 기술을 새로 넣으면 `drawEnt`(그림)·`SKP`/`SKC`(소리·색)·`fxEv`에도 추가
- 가온의 장단과 벼리의 달구기는 없앰. 필살 종류는 frost/flame
- 온라인 버전 키 pds25
- 강의 영상(`guide.mp4`)은 옛 그림이라 다시 찍어야 함
