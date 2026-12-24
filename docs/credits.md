# 외부 에셋 출처

아래 표는 OpenGameArt에서 받았고, 2026-12-24에 각 페이지에서 **CC0**를 확인했다. `tools/fxpack.py`로 크기와 명암을 바꿔 `fx/`에 두고 `index.html`의 `FXB`에 넣었다. 색은 게임에서 입힌다.

| 이름 | 쓰는 곳 | 원본 | 작가 |
|---|---|---|---|
| hit | 강한 타격 | [Hit Animation](https://opengameart.org/content/hit-animation-frame-by-frame) | Sinestesia |
| spk | 약한 타격·패링·칼 맞댐 | [Spark effect](https://opengameart.org/content/spark-effect) | kurohina |
| rad | 패링·역패링·질풍참 | [Radial lightning effect](https://opengameart.org/content/radial-lightning-effect) | 13rice |
| zap, blast, spike | 가드 · 폭발 · 바닥 찍기 | [Gothicvania Magic Pack 9](https://opengameart.org/content/gothicvania-magic-pack-9) | ansimuz |
| wheel, fring, ring | 이탈 · 백열 · 충격 고리 | [Pixel FX Pack](https://opengameart.org/content/pixel-fx-pack) (Pixel FX Designer로 제작) | CodeManu |

## 검객 그림 (CC0)

`tools/heropack.py`로 칼자국을 지우고 색을 바꿔 `index.html`의 `HERO`에 넣었다. 확인일 2026-12-24.

| 검객 | 원본 | 작가 | CC0 근거 |
|---|---|---|---|
| 류진 | [Fantasy Warrior](https://luizmelo.itch.io/fantasy-warrior) | LuizMelo | 묶음의 License.txt |
| 세라 | [Martial Hero 2](https://luizmelo.itch.io/martial-hero-2) | LuizMelo | 원본 페이지의 라이선스 칸과 작가 답글(검색으로 확인, 파일은 없음) |
| 무혁 | [Martial Hero 3](https://luizmelo.itch.io/martial-hero-3) | LuizMelo | 묶음의 License.txt |
| 하루 | [Medieval Warrior Pack 3](https://luizmelo.itch.io/medieval-warrior-pack-3) | LuizMelo | 묶음의 License.txt |
| 리안 | [Huntress](https://luizmelo.itch.io/huntress) | LuizMelo | 묶음의 라이선스 글 |
| 묵하 | [Martial Hero](https://luizmelo.itch.io/martial-hero) | LuizMelo | 묶음의 License.txt |
| 소야 | [Player 5](https://opengameart.org/content/player-5) | khaledpng | 오픈게임아트 페이지 |
| 가온 | [Hero Knight](https://luizmelo.itch.io/hero-knight) | LuizMelo | 묶음의 라이선스 글 |
| 벼리 | [Medieval King Pack 2](https://luizmelo.itch.io/medieval-king-pack-2) | LuizMelo | 묶음의 라이선스 글 |

itch.io는 자동 접속을 막아서, 그림 파일은 이 묶음을 그대로 담은 공개 GitHub 저장소에서 받았다.

## MIT

| 이름 | 쓰는 곳 | 원본 | 저작권 |
|---|---|---|---|
| blk, pry, crit, thun, smash | 막기 · 패링 · 카운터 · 류진 필살 · 무혁/벼리 내려찍기 | [pixelfx](https://github.com/patch-gg/pixelfx) shield-block, parry, crit-hit, thunderclap, hammer-smash | Copyright (c) 2026 Patch, Copyright (c) 2026 Hugo Duprez |

`tools/fxpack_px.py`로 변환했다. 라이선스 전문은 `docs/licenses/pixelfx.txt`와 `index.html`의 `FXB` 아래 주석에 있다. 배포되는 파일은 index.html이므로 그 주석을 지우면 안 된다.

## 규칙

새 에셋은 CC0나 MIT만 넣는다. MIT는 저작권 문구를 index.html 안에도 넣는다. 저장소가 공개라 재배포 금지 에셋은 무료여도 올리지 않는다.
