# 천류관 Novel Archive v0.9.60.17

업데이트 v0.9.60.17: 홈 최종 보정/전체 코드 동일 퍼블리싱 완료. 세부는 `docs/CHECKLIST_v0.9.60.17.md` 참조.

기존 v0.8.1 소스에 v0.8.2~v0.8.4 예정 UI 개편을 묶어 적용했습니다.

- 소설 목록: 편집형 서고, 권별 카드, 회차 행
- 리더: 테마 전환, 키보드 안내, 공통 컬러 개선
- 인물: 도감 배너·카드 그리드, 프로필·관계 화면 배너
- 화첩: 갤러리 배너 및 공통 디자인
- 실제 원고·캐릭터 설정은 NOVEL 공개 소스만 사용
- 검증: npm run check / npm run test:integration

운영 경로: Portfolio/novel/cheonryugwan/ (기존 폴더 덮어쓰기)


## v0.9.0
모바일 메뉴, 접근성 및 반응형 보완을 묶음 반영. 실제 운영 배포와 시각 검수는 별도 확인 필요.


## v0.9.1 공식 시안 기반 소설 서가
`docs/design/novel-library.png`를 기준으로 3영역 서가를 구현했습니다. 원고 내용은 `content.json`에서만 읽습니다. 실제 브라우저/운영 배포 검증은 별도입니다.


### v0.9.2 변경
공식 `docs/design/reader-main.png`와 `reader-controls.png`를 기준으로 고서 리더 장정·한지·책등·배경을 개선하고, 회차 목차 드로어를 추가했습니다. 운영 데이터는 변경하지 않았습니다.


## v0.9.4
공식 세계관 시안 기반 3열 고서형 인터랙티브 지도 레이아웃을 추가했습니다. docs/UPDATE_CHECKLIST.md 참고.

## v0.9.5
독서 설정 패널, 브라우저 환경 설정 저장, 모바일 독서 도구 배치 개선. `docs/UPDATE_CHECKLIST.md` 참고.


## v0.9.6 운영 원고 검사
`NOVEL_EXPECT_ACADEMY_CHAPTERS=14 npm run build` 실행 시 원고가 14화 미만이거나 회차 번호가 빠져 있으면 빌드가 실패합니다. 운영 GitHub Actions의 build step에 환경 변수를 지정하세요. 배포 후 `content.json`의 `revision`, `audit.academyChapters`, `audit.academyMissing`를 확인합니다.


## v0.9.7 미리보기 전달 개선
- [x] 14화 검수용 데이터와 운영 원고 분리 유지
- [x] 경량 독립형 HTML 미리보기 제작
- [x] 미리보기 소스 검사 추가
- [ ] 실제 브라우저 클릭 검수
- [ ] Private NOVEL 14화 운영 배포 검증


## v0.9.8 디자인 고도화
- [x] 공식 시안 기반 서가·고서·세계관 재질/입체감 보강
- [ ] 실제 브라우저와 공식 PNG 시각 비교
- [ ] 실제 14화/운영 배포 검증
- 상세: docs/DESIGN_FIDELITY_v0.9.8.md


## v0.9.10 배포 복구
전체 프로젝트 디렉터리를 덮어쓰기하고 `npm run check`로 스크립트 파일 누락을 검사하세요. 자세한 내용은 `docs/DEPLOYMENT_FIX_v0.9.10.md`를 참조하세요.

## v0.9.15 디자인 업데이트
- 공식 `docs/design/world-atlas.png` 기준 세계관 탐색 3영역 시각 개선.
- 지도 선택 시 관련 공개 CANON 기록 표시, 지리 정보는 임의로 확정하지 않음.
- 상세 상태: `docs/DESIGN_CHECKLIST_v0.9.15.md`.

## v0.9.28 홈 시안 반영
- 홈 CSS: `static/assets/home-v0928.css` (배포 시 `assets/home-v0928.css`)
- 홈 캐릭터 일러스트 제거: `app.js`의 `home()`
- 누적 체크리스트: `docs/DESIGN_CHECKLIST_v0.9.28.md`

## v0.9.29 스타일 구조 정리

`docs/CODE_CLEANUP_v0.9.29.md` 참고. `npm run test:styles`로 CSS 참조 및 계층 순서를 검증합니다.


## v0.9.49 운영 서가 디자인

고서형 서가의 1차 운영 스타일은 `static/assets/goso-library-v0949.css`에 반영됨. 세부 진행률은 `docs/UPDATE_CHECKLIST.md` 참조. 특수효과 개발은 v0.10.x부터 진행.


## v0.9.51 동일 소스 미리보기
`design-previews/v0.9.51_unified.html`은 운영 `index.html`, `app.js`, CSS를 인라인한 검수본입니다. 더미 원고는 `design-previews/demo-content-v0951.json`에 분리되어 있고 운영 `static/content.json`에는 포함되지 않습니다.


## v0.9.51 동일 소스 미리보기
`design-previews/v0.9.51_unified.html`은 운영 `index.html`, `app.js`, CSS를 인라인한 검수본입니다. 더미 원고는 `design-previews/demo-content-v0951.json`에 분리되어 있고 운영 `static/content.json`에는 포함되지 않습니다.


## v0.9.55 누적 퍼블리싱
- `publishing/index.html`: 모바일에서 JavaScript 없이 동작하는 전체 화면 퍼블리싱 검수본 (홈 유지, 서가/독서 고도화, 더미 데이터)
- `static/assets/goso-archive-v0955.css`: 신규 고서 디자인 토큰/스타일. 운영 앱에도 연결됨.
- 실제 운영 데이터 및 app.js는 보존. 독립 퍼블리싱과 운영 앱의 DOM 구조는 여전히 일부 상이하며 통합 검증 필요.


## v0.9.59.4 디자인 업데이트
- 고서, 고지도, 한지 설정집, 화첩과 관계도 전면 디자인 레이어: `static/assets/archive-complete-v09594.css`
- 통합 설정집 운영 뷰: `app.js`의 `canonManuscript()`
- 검수: `docs/UPDATE_CHECKLIST.md`, `docs/DESIGN_UNFINISHED.md`, `docs/screenshots/`

## v0.9.60 — 공식 소설 서가 정합성 통합본
- 운영: `npm run preview` 후 `/` 진입. **운영 원고 데이터는 Private NOVEL 동기화 필요.**
- 비운영 검수: `npm run preview` 후 `/visual-review-v0960.html` 진입, 좌측 공식 시안과 우측 조작형 `publishing/index.html` 미리보기 비교.
- 검사: `npm run check`, `npm run test:integration`, `npm run test:viewport`.
- 시각적 일치 여부 및 실제 브라우저/모바일 렌더링은 아직 승인되지 않았으며, changelog에 검증 한계를 기재.

## v0.9.60.4 추가 변경점

통합 설정집은 `kind=canon`으로 공개된 모든 문서를 분류/검색할 수 있습니다. 문서 목차는 실제 제목에서 자동으로 작성되며, 세계관·설정집 복귀 경로를 보존합니다. 테스트 자료는 운영 원고를 대체하지 않습니다. 자세한 내용: `docs/CHANGELOG_v0.9.60.4.md`, `docs/CHECKLIST_v0.9.60.4.md`.

## v0.9.60.4 추가 변경점

통합 설정집은 `kind=canon`으로 공개된 모든 문서를 분류/검색할 수 있습니다. 문서 목차는 실제 제목에서 자동으로 작성되며, 세계관·설정집 복귀 경로를 보존합니다. 테스트 자료는 운영 원고를 대체하지 않습니다. 자세한 내용: `docs/CHANGELOG_v0.9.60.4.md`, `docs/CHECKLIST_v0.9.60.4.md`.

## v0.9.60.5 UI 개선

독서 북마크 이동, 읽기 쪽 슬라이더, 회차 경계/모바일 조작, 세계관 원문 탐색 검색을 개선했습니다. `docs/CHECKLIST_v0.9.60.5.md`, `docs/QA_v0.9.60.5.json` 참조. 운영 원고는 별도로 동기화해야 합니다.

## v0.9.60.6 Mobile Parchment Reader

모바일(900px 이하) 소설 본문은 페이지를 자르지 않고 하나의 세로 양피지에서 연속 스크롤합니다. PC의 양면 고서와 페이지 이동은 유지됩니다. 모바일 진행률과 책갈피는 PC 페이지 북마크와 분리하여 브라우저에 저장됩니다. `docs/CHECKLIST_v0.9.60.6.md` 및 `docs/QA_v0.9.60.6.json` 참조. 퍼블리싱 검수용 데이터는 운영 원고가 아닙니다.

## v0.9.60.7 Shared Header / Premium Parchment

글로벌 헤더는 `site-header-canonical-v09607.css`가 최종 결정합니다. 이전 CSS의 페이지별 헤더 높이 덮어쓰기는 이 공통 규칙보다 우선되지 않습니다. PC 64px / 1100px 이하 60px. `mobile-parchment-premium-v09607.css`는 모바일 전용 외형만 변경하며 본문 저장/페이지 기능은 유지합니다. 브라우저 검증 기록은 `docs/QA_v0.9.60.7.json` 및 `docs/screenshots/v09607/` 참고.

정적 퍼블리싱 `publishing/index.html`도 동일한 `site-header-canonical-v09607.css` 원문을 인라인으로 포함합니다(독립 실행/무JS 배포 경로 보호). `docs/QA_v0.9.60.7.json`에서 390/1440px 정적 퍼블리싱 해시탐색 회귀 결과를 확인하세요.


## v0.9.60.8 — 공식 소설 서가 목표 시안 정밀 보정 (2026-11-28)

- 개발 기준: v0.9.60.7 전체 프로젝트
- 수정 화면: `novel` 서가. 다른 페이지와 공통 헤더는 기존 동작 보존
- 서가 3열 비율·고서 크기·등불·원화 소품·달빛/폭포 배경·금장 프레임 재정렬
- 목표 시안의 '주요 키워드'를 실제 DOM 정보 패널에 추가
- 실제 원화는 `static/assets/library-cover-cutout-v09596.webp`, `library-stilllife-v09596.webp`, `archive-moonlit-valley-v09593.webp`를 유지
- 검수: `docs/CHECKLIST_v0.9.60.8.md`, `docs/screenshots/v09608/`
- 검수용 단독 HTML은 운영 원고가 아닌 SAMPLE 콘텐츠로 명시
- 운영 NOVEL Git 동기화·GitHub Actions/Pages 실제 배포 및 모바일 Safari 실기기 검증은 별도

### 홈 디자인 목표 v0.9.60.12
- 공식 시안: `docs/design/home-target-v09612.png`
- 실제 홈: `index.html` + `app.js` + `static/assets/home-v0928.css`
- 검수: `docs/CHECKLIST_v0.9.60.12.md`, `docs/screenshots/v09612/`
- 독서·헤더 공통 구조는 그대로 유지하며 기존 파일을 덮어써 실행합니다.


### v0.9.60.15 전체 페이지 퍼블리싱 검수

- `publishing/all-pages-preview.html`: 하나의 HTML에서 **홈/소설/캐릭터/관계/의상/세계관/설정집/개정기록/디자인 시안** 탐색. JavaScript 없이도 작동하며 10MB 미만으로 최적화.
- `index.html`: 정상 브라우저에서는 기존 SPA, 원고 동기화 실패 시에도 각 화면 기본 레이아웃을 표시. JavaScript 없는 경우 홈 버튼에서 전체 검수 HTML로 연결.
- 미리보기의 회차·설정 내용은 **검수용 fixture**이며 운영 원고와 무관. 운영 시 `npm run build`로 실제 NOVEL 데이터를 연결해야 함.
