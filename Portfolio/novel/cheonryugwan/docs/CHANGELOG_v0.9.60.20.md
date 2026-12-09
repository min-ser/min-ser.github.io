# v0.9.60.20 — Global Effect Layer & Spacing Ownership

- 기준: v0.9.60.19. 공식 이미지·원고 원본 변경 없음.
- L1–L5 식별 계층 및 scene별 광원·안개·낙엽 opacity preset을 신규 `site-layout-effects-v09620.css`로 이관.
- 실제 동적 연출은 `site-cinematic-v09619.css`에서 유지하되 중복 pseudo mist/light를 별도 독립 요소로 전환, CSS keyframe이 preset opacity를 덮지 않도록 수정.
- 홈 `home-v0928.css`의 외부 전용 body background를 제거해 전 화면 공통 배경 소유권을 일치시킴.
- 공통 footer 높이와 본문 외곽 padding 토큰을 통일하고 독서 모드에서는 제외.
- 고정 헤더, PC/모바일 독서의 스크롤 동작, 정사마 원화 SHA-256을 보존.
- Browser QA: desktop 1440/1672, mobile 360/390/430, 9 menus where specified; basic noJS 12 routes.
- 실제 iOS 및 성능/FPS, GitHub Actions/Pages 배포 미검증.

- 운영 빌드 검증 `npm run build`는 비공개 NOVEL checkout 없이 `NOVEL_SOURCE_DIR` 누락으로 차단됨(기존 정본 동기화 상태 유지).
