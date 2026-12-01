# 《천류관 Gitblog》 v0.9.60 — 실제 통합 적용 결과

기준 프로젝트: `cheonryugwan_gitblog_v0.9.59.4.6_target_library_finish.zip` (원본 바이트 정상 복사·ZIP CRC 검증 후 작업).

## 적용한 소스 변경
- 기존 v0.9.60 CSS 패치를 **실제 통합 프로젝트**에 적용 (`static/assets/target-library-fidelity-v0960.css`).
- CSS 범위 선택자를 실제 DOM의 `body[data-scene="novel"]`에 맞게 전수 보정. 기존 패치의 존재하지 않는 `#novel`로 인해 스타일이 무효화되던 문제 해결.
- 운영 `index.html`의 CSS 경로를 서버가 지원하는 `assets/target-library-fidelity-v0960.css`로 변경하고 버전 타이틀 갱신.
- `publishing/index.html`에 동일 CSS를 inline 삽입. 공식 시안 비교용 `visual-review-v0960.html` 포함.
- 개발 서버(`scripts/dev.mjs`)가 검수용 페이지와 `publishing/index.html`을 직접 제공하도록 경로 추가. 운영 콘텐츠/원고는 변경하지 않음.
- 기존 로컬 정적 CSS 검사의 오래된 HTML 인라인 마커 의존성을 제거하고 실제 외부 CSS/DOM 기준으로 보강.
- 기존 고서 컷아웃/등불/소품 이미지 및 `app.js` 원고·읽기 라우팅·문양·시네마틱 효과 보존.

## 자동검사
- `python -m unittest discover -s tests -v` (패치 원본 3건) 통과.
- `npm run check` 통과.
- `npm run test:integration` 가상 14화 fixture 통과. 실제 공개 원고를 빌드하거나 게시했다는 뜻이 아님.
- `npm run test:viewport` CSS 구조 기반 정적 검사로 보강 후 수행.

## 검증의 한계 (완료 아님)
- 실제 Chromium 스크린샷: 이 환경에서 Chromium이 빈 페이지에서도 시간 제한을 넘어 정상 동작하지 않아 불가.
- PC 1440/1920 및 모바일 360/390/430 브라우저 시각 검수, 실제 클릭/터치 상호작용, iPhone Safari, GitHub Pages 배포는 미검증.
- `static/content.json`은 원본 ZIP 안의 미동기화 상태다. 정상 운영 페이지에는 Private NOVEL 원고를 인증된 CI에서 동기화해야 한다. 별도 미리보기 fixture는 운영 데이터가 아니다.
- 공식 원화와 시각적 일치/사용자 승인 완료로 표시하지 않는다.
