# 패링 대전 · 픽셀 검객

아홉 검객이 패링과 콤보로 겨루는 도트 픽셀 1:1 검술 대전 게임.
빌드 없이 `index.html` 하나로 돌아간다. AI 대전 · 아케이드 · 연습 · 강의 영상 · P2P 온라인 대전.

## 플레이
- 온라인: GitHub Pages (`main`에 푸시하면 자동 배포, `.github/workflows/pages.yml`)
- 로컬: `index.html`을 브라우저로 열기 (온라인 대전은 웹 호스팅에서만 동작)

## 구조
- `index.html` — 게임 전체 (효과음 base64 내장)
- `videos/` — 강의 영상, `sfx/` — 효과음 원본, `icon-*.png`, `manifest.webmanifest` — PWA
- `tools/` — 검증·녹화 스크립트 (배포에는 포함되지 않음). 자세한 내용은 `CLAUDE.md`
