# 《천류관 Novel Archive》 v0.9.60.19 — 전 화면 시네마틱 연출 체크리스트

기준 버전: `v0.9.60.18` → `v0.9.60.19`  
최초 공식 홈 목표 시안: `docs/design/home-target-v09612.png`  
범위: 홈 한정이 아닌 9개 주요 메뉴 + PC/모바일 독서 화면의 공통 시각 연출  
원칙: `index.html` + 실제 CSS + `app.js`와 동일한 전체 화면 퍼블 동시 갱신

## 1. 구현 작업 (9/9)

- [x] 모든 주요 메뉴에 공통 야간 산수 배경을 적용하고 화면별 광원 색상 조정
- [x] 달빛의 미세한 광량 변화 / 별빛 광점의 은은한 변화
- [x] 원경 안개층의 느린 이동 (기존 홈 안개 효과 중복 최소화)
- [x] 정파·사파·마교 공식 원화/부유 효과 유지
- [x] 붉은 홍엽 및 옅은 꽃잎 10개의 속도·각도·시차 분리(PC), 모바일 5개로 축소
- [x] 홈 배경의 아주 작은 원근 시차
- [x] 홈/세계관의 폭포 주변 미세한 수면광 반사
- [x] 서가·세계관·설정집의 금장 하이라이트를 절제한 hover 반응으로 통일
- [x] CSS 감소 모션 설정에서 효과 정지하고 독서 본문 위에는 파티클 미표시

## 2. 동일 코드 퍼블·회귀 검증

- [x] `npm run check` 통과 (시네마틱 전용 회귀 검사 포함)
- [x] `npm run test:integration` 통과 (검수용 14편)
- [x] `npm run test:viewport` 통과 (정적 검사)
- [x] 실제 Chromium 1672×941에서 홈/소설/캐릭터/관계/의상/세계관/설정집/개정/시안 9개 화면 표시 및 JS 오류 0건
- [x] PC 공통 헤더 좌표 9/9 동일: x=1, y=0, 높이 64px
- [x] 모바일 360/390/430px 모두 가로 넘침 0, 헤더 y=0 유지
- [x] PC 양면 고서 독서 유지, 모바일 양피지 독서 화면 유지
- [x] 스크립트 OFF로 추출한 12개 페이지의 #hash 탐색 작동
- [x] `prefers-reduced-motion: reduce`에서 낙엽/안개/문양 모두 animation=none
- [x] 낙엽과 안개의 계산된 transform 값이 실제 시간에 따라 변하는 것 확인
- [x] 장식 레이어 pointer-events:none, 독서 화면에서는 공통 파티클 컨테이너 display:none

## 3. 판정

| 단계 | 결과 |
|---|---|
| 이번 시네마틱 코드 구현 | **100% (9/9)** |
| Chromium 자동검수 | **기준 범위 통과** |
| 공식 목표 시안 완전 일치 / 사용자 시각 승인 | **미완료** |
| iPhone Safari·ChatGPT 모바일 파일 뷰어 | **미검증** |
| 실제 NOVEL 정본 연결 / GitHub Pages 운영 배포 | **미검증** |

> 시네마틱 구현 완료(9/9)와 디자인 최종 승인, 운영 서비스 검증은 별도 완료 조건입니다.
> 검수 퍼블의 예시 콘텐츠는 운영 원고를 대체하지 않습니다.

## 4. 변경 파일

- `index.html`: 공통 시네마틱 장식 DOM 1개(꽃잎 10개, 광원, 폭포) 및 CSS 링크 추가
- `static/assets/site-cinematic-v09619.css`: 전 화면 공통 배경·파트별 색·모션·접근성
- `scripts/test-cinematic-v09619.mjs`: DOM/CSS 중복·헤더·독서·모션 회귀 검사
- `package.json`, `package-lock.json`: v0.9.60.19 및 검사 스크립트
- `scripts/build-full-site-preview.py`: 동일 소스 검수본 버전 갱신
- `publishing/index.html`: 이전 v0.9.60.7 고정 미리보기 대신 전체 퍼블 연결
- `publishing/all-pages-preview.html`: 실제 index/CSS/app.js 동기화된 인터랙티브 검수
- `docs/screenshots/v09619/`: 실제 PC/모바일·독서 캡처 및 Chromium QA JSON
- `docs/CHANGELOG_v0.9.60.19.md`: 업데이트 이력

## 5. 다음 남은 작업 (시네마틱 범위 이후)

- [ ] 실제 iPhone Safari/ChatGPT 파일 뷰어에서 연출 프레임·터치·성능 검수
- [ ] 공식 목표 시안과 전 화면 디자인 간 차이 최종 승인
- [ ] 실제 min-ser/NOVEL 공개 허용 정본 동기화
- [ ] GitHub Actions/Pages 실배포 및 정적 자산 URL 검수
