# 《천류관 Novel Archive》 v0.9.60.28 전체 체크리스트

**기준 버전:** v0.9.60.27 → v0.9.60.28  
**고정 규칙:** 기존 체크리스트 모든 항목·순서·가중치 유지. 확인된 실제 작업만 체크.  
**신규 시네마틱 로드맵 진행률:** **공식 완료 80% / 잔여 20%** (.20~.24 및 .26~.27 완료, .25 4/5 보류, .28 Chromium 작업 5/6 확인·실제 iPhone 미검증으로 전체 6% 가중치는 아직 미반영).  
**중요:** 실제 iPhone Safari/ChatGPT iOS 뷰어, GitHub Pages 배포, NOVEL 운영 동기화 및 최종 사용자 디자인 승인은 별도 미검증.

## 1. 버전별 전체 일정

| 버전 | 작업 목표 | 비중 | 상태 |
|---|---|---:|---|
| **.20** | 전체 효과 구조·여백 정리 | 10% | **완료 (6/6)** |
| **.21** | 홈 5계층 시네마틱 완성 | 15% | **구현·Chromium 검수 완료 (6/6), MOB 8/10** |
| **.22** | 소설 서가·고서 연출 | 12% | **구현·Chromium 검수 완료 (6/6)** |
| **.23** | PC·모바일 독서 고도화 | 15% | **구현·Chromium 검수 완료 (6/6)** |
| **.24** | 캐릭터 설정·인물 상세 | 12% | **구현·Chromium 검수 완료 (5/5)** |
| **.25** | 관계·감정·의상·일러스트 | 10% | **진행 중 (4/5, 정본 근거 확인 보류)** |
| **.26** | 세계관·무학·통합 설정집 | 10% | **구현·Chromium 검수 완료 (6/6)** |
| **.27** | 개정 기록·디자인 시안·공통 UI | 6% | **구현·Chromium 검수 완료 (5/5)** |
| **.28** | 모바일·접근성·성능 최적화 | 6% | **진행 중 (5/6, iPhone Safari 미검증)** |
| **.29** | 통합 검수·배포·최종 승인 | 4% | 예정 |

## 2. 버전별 상세 체크리스트

### v0.9.60.20 — 공통 구조 및 전체 화면 여백 정리

- [x] CSS 중복 선택자 및 효과 소유권 조사
- [x] 5계층(L1~L5) 공통 연출 구조 정의
- [x] 전체 화면 바깥 여백·하단 공백·푸터 통일
- [x] 화면별 색상·광원·이펙트 설정 분리
- [x] PC·모바일 기존 화면 스크린샷 확보
- [x] 동일 코드 전체 퍼블 자동 갱신 및 검증

### v0.9.60.21 — 홈 시네마틱 최종 고도화

- [x] 달·구름·학관·폭포·안개를 원근 계층으로 분리
- [x] 홍엽·매화·등불의 움직임과 광원 연결
- [x] 정파·사파·마교 문양의 독립적인 광량·부유 효과
- [x] 달과 문양이 겹치지 않도록 구도 조정
- [x] 제목·버튼·카드의 가독성 보존
- [x] 공식 홈 시안 대비 PC·모바일 시각 비교


#### v0.9.60.21 추가 — iPhone 모바일 UI 보강(MOB-01~10)

- [x] **MOB-01:** `html`·`body`·`.shell`·홈 컨테이너의 너비와 좌우 여백 점검
- [ ] **MOB-02:** iPhone 안전 영역과 공통 헤더 높이 60px 유지
- [x] **MOB-03:** 홈 히어로 높이·제목·설명·버튼 간격 재설계
- [x] **MOB-04:** 정사마 문양의 모바일 전용 크기·삼각 배치 보정
- [x] **MOB-05:** 금색 윤곽선 구름을 반투명 자연 구름 연출로 교체
- [x] **MOB-06:** 소설 서가·캐릭터 등 홈 하단 카드의 이미지·텍스트·터치 영역 보정
- [x] **MOB-07:** 모바일 320·360·375·390·430px 반응형 검수
- [ ] **MOB-08:** ChatGPT iPhone HTML 파일 뷰어와 Safari 결과 비교
- [x] **MOB-09:** PC 홈·9개 메뉴·독서 기능 회귀검사
- [x] **MOB-10:** 수정된 동일 버전 ZIP·전체 화면 퍼블·체크리스트 동시 갱신

**MOB-02 보류:** Chromium에서 헤더 60px은 확인했으나 iPhone 물리 안전 영역은 실기기로 확인하지 않았습니다.
**MOB-08 보류:** ChatGPT iOS 파일 뷰어의 외부 컨테이너 폭은 Chromium 에뮬레이션만으로 검증할 수 없습니다.

### v0.9.60.22 — 소설 서가

- [x] 좌측 목차·중앙 고서·우측 작품정보 3열 유지
- [x] 가죽 표지·금속 세공·책등·그림자 강화
- [x] 등불·안개·월광 배경 연출
- [x] 고서 펼침 → 실제 독서 화면 전환 검증
- [x] 모바일 전용 서가 레이아웃 검증
- [x] 금장 선택·호버·포커스 효과 통일

### v0.9.60.23 — 독서 화면

- [x] PC 좌우 2페이지 고서 유지
- [x] 책 중앙 제본·종이 두께·책장 넘김 보강
- [x] 모바일 양피지 연속 스크롤 유지
- [x] 본문 위 움직이는 이펙트 완전 차단
- [x] 북마크·독서 진행도·이전 위치 복원 검증
- [x] 회차 이동 및 모바일 가독성 검사

### v0.9.60.24 — 캐릭터 설정

- [x] 캐릭터 카드·인물 상세의 프레임과 여백 통일
- [x] 정파·사파·마교별 금색·적색·보라색 테마
- [x] 인물 선택·초상 전환 시 조명 효과
- [x] 공식 캐릭터 외형·교복·브로치 보존
- [x] 모바일 인물 상세 및 뒤로가기 검증

### v0.9.60.25 — 관계·감정·일러스트

- [x] 관계도 연결선·선택 강조 효과
- [ ] 감정·관계 정보의 설정집 근거 확인
- [x] 의상·일러스트 갤러리 전환 연출
- [x] 이미지 원본 왜곡·잘림 방지
- [x] 모바일 터치 영역과 수평 넘침 검증

### v0.9.60.26 — 세계관·무학·설정집

- [x] 지도 배경의 산수·월광·안개 연출
- [x] 지도 핀·검색·설명 패널 금장 인터랙션
- [x] 무학·세력별 테마 효과
- [x] 통합 설정집 고서·양피지 재질 개선
- [x] 목차·검색·뒤로가기·문서 위치 복원
- [x] 긴 문서에서 움직이는 이펙트 제한

### v0.9.60.27 — 나머지 화면 공통화

- [x] 개정 기록·디자인 시안 UI 정리
- [x] 전체 버튼·카드 기본/호버/선택/포커스 통일
- [x] 화면 전환 효과 일관성 확보
- [x] 전체 9개 메뉴 및 상세 화면 스타일 검수
- [x] 중복 푸터·불필요한 여백 제거

### v0.9.60.28 — 성능 및 모바일 품질

- [x] PC·태블릿·모바일 10개 화면 폭 검사
- [x] 이펙트 렌더링 성능 측정
- [x] 저사양 모바일 입자 수 감소
- [x] 움직임 감소 설정 정상 동작
- [ ] 실제 iPhone Safari 검증
- [x] 키보드·포커스·스크롤 복원 테스트

### v0.9.60.29 — 최종 통합 및 출고

- [ ] 공식 시안과 전체 화면 구현 비교
- [ ] 메뉴·독서·설정집 전체 회귀 검사
- [ ] 실제 NOVEL 원고·설정 동기화 확인
- [ ] GitHub Actions 빌드·배포 검증
- [ ] GitHub Pages 실제 화면 및 직접 URL 확인
- [ ] 최종 ZIP·전체 퍼블·체크리스트 제공
- [ ] 사용자 최종 디자인 승인

## 3. 매 업데이트마다 반드시 수행할 공통 검수

**고정 출고 규칙**

- [x] 실제 프로젝트 ZIP과 전체 화면 퍼블을 같은 코드로 갱신
- [ ] 공식 목표 시안과 실제 화면 비교
- [x] 공통 헤더 위치 0px 편차 확인
- [x] PC 양면 독서·모바일 양피지 스크롤 유지
- [x] 정사마 문양 및 공식 이미지 원본 보존
- [x] JS 활성 9개 메뉴·비활성 12개 기본 화면 확인
- [ ] 애니메이션 성능·접근성·오류 검사
- [x] 변경된 파일·완료율·잔여 작업·회귀 오류 보고

## 4. 이전 작업 이력과 검수 근거 (누적 보존)

### 동일 v0.9.60.21 모바일 보강 — 2026-12-04

- **모바일 가로폭:** Chromium 에뮬레이션 320/360/375/390/430px에서 `document.documentElement.scrollWidth === innerWidth`, 내부 `.shell` 가로 시작 x=0, 가로 넘침 0건
- **홈 높이:** 390px 검수에서 홈 히어로 높이 약 552px → 516px, CTA 균등 두 열·문양 삼각 배치·탐색 카드 본문 가독성 개선
- **구름:** 금색 실선 `clouds.svg` 홈 오버레이를 사용 중단하고 반투명 `home-cloud-soft-v09621.svg`로 교체; CSS 키프레임 위치 변화 실측
- **모션 감소:** `prefers-reduced-motion: reduce`에서 홈 구름 `animationName=none`
- **PC·모바일:** 9개 주요 메뉴 순회 시 헤더 y=0, PC 64px·모바일 60px 동일, JS 실행 오류 0건
- **독서:** PC `.book-spread`에 좌우 잎/책등 유지, 모바일 `.parchment-scroll-viewport` scrollHeight 2465px·clientHeight 667px, scrollTop 250px 이동 성공
- **JS 비활성:** 실제 앱 렌더링 기반 12개 기본 화면이 `<noscript>` 검수 영역에 포함됨
- **원본 보존:** 기존 이미지 자산 26개 SHA-256 원본과 동일, `app.js`도 이전 v0.9.60.21과 동일
- **검수:** `npm run check`, `npm run test:integration`, `npm run test:viewport` 통과
- **브라우저 비교:** v0.9.60.21 수정 전/후 모바일 Chromium 캡처 비교 이미지 생성
- **미검증:** iPhone Safari·ChatGPT iOS 미리보기 자체의 오른쪽 외부 여백, 안전 영역, 운영 NOVEL 데이터와 GitHub Pages 배포, 저사양 모바일 실제 FPS
- **공식 로드맵 진행률:** v0.9.60.20 완료 10%; v0.9.60.21 홈 시네마틱 전체 6개 중 1개 확인, 추가 MOB-01~10 중 8개 완료. .21은 최종 승인 전이므로 전체 가중치 15%를 반영하지 않음
- **다음 작업:** .21의 달·문양 충돌, 홍엽·매화·등불 광원 연계, 공식 목표 시안과 PC/모바일 직접 비교


- **핵심 변경:** `static/assets/home-v0928.css`에서 홈 메인 배경 상부에 기존 `clouds.svg` 금색 윤곽선 오버레이를 반투명 자연 구름(`home-cloud-soft-v09621.svg`)으로 교체하고, `crg-home-cloud-drift` 키프레임으로 좌→우 흐름이 느껴지는 구름 이동을 적용함.
- **기존 유지:** 제목, 버튼, 카드, 문양 배치와 기존 L1~L5 구조는 유지하여 홈 가독성을 해치지 않도록 조정함.
- **모션 접근성:** `prefers-reduced-motion: reduce` 환경에서는 기존 규칙에 따라 홈 배경 애니메이션이 중단되도록 유지함.
- **모바일 보정:** `max-width:700px` 구간에서 구름 오버레이 크기와 시작 위치를 별도 보정하여 배경을 과도하게 덮지 않도록 함.
- **실행 검증:** `npm run check` 통과. `test:styles`, `audit:css`, `test:css-duplicates`, `test:css-ownership`, `test:cinematic`, `test:layout-effects` 전부 통과.
- **전체 퍼블 갱신:** 실제 동일 소스 기준 `scripts/build-full-site-preview.py` 재실행으로 전체 화면 퍼블 HTML 갱신 완료.
- **미완료:** 홈 공식 시안과 실제 화면의 브라우저 캡처 비교 이미지는 이번 패스에서 미생성. 따라서 “공식 홈 시안 대비 PC·모바일 시각 비교”는 체크하지 않음.
- **미완료:** 홍엽·매화·등불의 연동 움직임, 문양 독립 광량, 달과 문양의 구도 재배치, 실기기 성능 검수는 다음 패스로 이월.
- **다음 3가지:** 구름 효과 시각 강도 조정 → 달/문양 충돌 구도 보정 → 홈 공식 시안 대비 PC·모바일 실제 캡처 비교.

## 5. 이전 v0.9.60.21 산출물 (이력 보존)

- 최신 통합 소스 ZIP 1개: `cheonryugwan_gitblog_v0.9.60.21_MOBILE_REFINED.zip`
- 실제 소스 기반 전체 화면 퍼블: `cheonryugwan_v0.9.60.21_ALL_PAGES_SAME_CODE_PREVIEW.html`
- 이번 전체 체크리스트: `CHEONRYUGWAN_CHECKLIST_v0.9.60.21.md`

- 수정 전후 비교 이미지: `CHEONRYUGWAN_v0.9.60.21_MOBILE_BEFORE_AFTER.png`

## 6. v0.9.60.21 시네마틱 최종 구현·회귀 검수 (2026-12-07)

### 실제 수정 파일
- `app.js`, `index.html`: 동일한 홈 장면 5계층 장식 DOM(달광/먼 구름/가까운 구름/폭포광/안개/등불/6개 꽃잎·홍엽) 추가. 모든 새 노드는 `data-home-depth` 식별자 사용하여 기존 사이트 L1~L5 QA 노드 수 충돌 방지.
- `static/assets/home-v0928.css`: 54초 원경 구름 흐름, 39초 중경 구름 역방향, 25초 안개 흐름, 11초 폭포 광택, 7초 등불 밝기 변화, 18~27초 홍엽/꽃잎의 움직임, 세 문양의 독립 광량과 기존 부유 효과 결합.
- 모바일: 장식 밀도 축소(홍엽 6→3개), 광원·폭포 효과 약화, 배경 글자·버튼·문양·카드 가림 방지.
- PC: 세 문양 구도를 왼쪽으로 보정해 배경의 달과 폭포 노출을 늘림. 공식 PC 목표 시안 및 모바일 실측 화면과 비교. 별도 공식 모바일 목표 시안은 존재하지 않아 PC 공식 시안의 구성 요소와 모바일 레이아웃 의도를 비교함.
- 정사마 공식 문양 3개, PC·모바일 달빛 배경 2개: SHA-256 전·후 동일.
- 운영 NOVEL 원고/원본 교체 없음. 검수 퍼블에 포함된 콘텐츠는 데모 픽스처임.

### 이번 실행 증거
- `npm run check`: 통과 (preflight, styles, CSS audit, CSS duplicates, ownership, cinematic, layout-effects 등).
- 전체 화면 퍼블: 실제 `index.html`, `app.js`, CSS에서 재생성 및 **실제 앱 렌더링 HTML 기반 no-JS 12개 화면** 재삽입.
- Chromium 320/360/375/390/430px: `scrollWidth === innerWidth`, 모바일 헤더 60px.
- Chromium 1672px: 헤더 64px, 원경·중경 장식 노드 6종 렌더링.
- PC 1672px와 모바일 360·390px에서 9개 주요 메뉴 전환: 헤더 y=0 유지, JS 실행 오류 0건.
- 원경 구름 위치: 900ms 동안 CSS transform 실제 변화 관측. `prefers-reduced-motion: reduce`: 구름 및 문양 aura 애니메이션 `none`.
- PC 두 페이지 책 펼침 스크린샷 확보. 모바일 양피지 스크롤 영역 2465/667px, `scrollTop=240px` 이동 검증.
- 수정 전/후 PC·모바일 비교와 공식 목표 시안 대비 구현 비교 이미지 생성.

### 미검증 / 다음 버전
- MOB-02: 실제 iPhone 안전 영역 확인 **미검증**.
- MOB-08: 실제 ChatGPT iOS HTML 파일 뷰어와 Safari 비교 **미검증**.
- iPhone Safari 실제 FPS·저사양 장치 성능, 전체 접근성 전수 검사 **미완료** (공통 검수 7번째 [ ] 유지).
- 실제 NOVEL 원고 동기화, GitHub Actions/Pages 운영 배포, 사용자 최종 디자인 승인 **미검증**.
- **다음 .22**: 소설 서가의 3열·고서 금속 세공·달빛·등불·금장 선택 효과 구현. .21의 모바일 폭 및 홈 시네마틱 회귀 방지.

### 최신 결과물
- `cheonryugwan_gitblog_v0.9.60.21_CINEMATIC_FINAL.zip`
- `cheonryugwan_v0.9.60.21_ALL_PAGES_SAME_CODE_FINAL.html`
- `CHEONRYUGWAN_CHECKLIST_v0.9.60.21_FINAL.md`
- `CHEONRYUGWAN_v09621_TARGET_VS_ACTUAL.png`
- `CHEONRYUGWAN_v09621_FINAL_BEFORE_AFTER_PC.png`
- `CHEONRYUGWAN_v09621_FINAL_BEFORE_AFTER_MOBILE.png`

## 7. v0.9.60.22 소설 서가 시네마틱 구현 및 QA (2026-12-07)

### 변경 범위
- `static/assets/library-cinematic-v09622.css`: **소설 서가 전용** 금장 프레임, 고서 표면 금속 하이라이트, 가죽 표지 대비 및 두께 그림자, 등불 광원, L5 월광과 L3 안개를 느리게 움직이는 원근 연출로 구현. 사용자가 터치할 수 있는 책·장면 링크 위에는 클릭 차단 오버레이를 넣지 않음.
- `index.html`: 서가 CSS를 공통 헤더·고서 입장 애니메이션·홈 최종 CSS보다 먼저 로딩하도록 연결하여 기존 화면 소유권 유지.
- `package.json` / `package-lock.json` / `scripts/build-full-site-preview.py`: 버전을 `.22`로 올리고 동일 코드 기반 미리보기 갱신.
- `app.js`는 기존 버전과 SHA-256 동일. 기존 책 펼침·이전/다음 이동 및 원고 동기화 규칙 변경 없음.
- 원본 이미지·기존 SVG·공식 문양·달빛 배경 **39개 파일 전체 해시 동일**. 실제 데이터 대신 자체 검수용 fixture를 사용한 HTML은 운영 원고로 오인하지 않도록 분리.

### 체크리스트 검증 근거
- **3열 구도**: Chromium 1440px 화면에서 좌측 목차 288.7px, 중앙 고서 517.7px, 우측 작품정보 288.7px 구성 확인. 1672px 화면도 실렌더 검수.
- **금장 재질**: 카드 프레임 이중 금장·모서리, 고서 가죽 및 금속 질감 하이라이트, 실제 원본 표지와 책등 그림자 적용. Hover 강조 및 키보드 포커스 스타일 존재, 메뉴 키보드 탐색 포커스 실제 렌더 3px 확인.
- **등불·안개·월광**: `crg22-library-moonlight` 18s, `crg22-library-fog` 30s, 금속 광택 12s, 등불 광량 8s 애니메이션. `prefers-reduced-motion:reduce`에서 모든 신규 효과 `animationName:none` 검증.
- **고서 진입**: 실제 DOM의 `읽기 시작하기` 클릭 → PC·모바일 `body[data-scene=reader]` 전환 성공. PC 양면 책 구조 및 모바일 양피지 240px 연속 스크롤 확인.
- **모바일 전용**: 320·360·390·430px에서 `scrollWidth-innerWidth` 넘침 0px. 고서 우선→소설 목록→작품정보의 모바일 단일열 유지.
- **사이트 공통**: JS 활성 9개 화면 이동에서 헤더 y=0, 높이 PC 64px 일정. 모바일은 60px. 브라우저 JavaScript 오류 0건.
- **JS 없는 검수**: 실제 app.js 렌더링에서 캡처한 기본 9개 화면+독서+인물 상세+설정 문서 **12개** 폴백 탐색을 새 HTML에 삽입.
- **도구 검사**: `npm run check`, `npm run test:integration`, `npm run test:viewport` 모두 통과.
- **실제 비교**: 공식 `design/novel-library.png`와 1672×941 실렌더 비교 이미지 생성, v0.9.60.21→.22 1440px 전후 비교 확보. 공식 시안과 완전한 미술적 일치·사용자 승인 여부는 별도로 보류.

### 남은 검수 및 다음 3개 작업
- 실제 iPhone Safari / ChatGPT iOS 파일 뷰어, 저사양 모바일 FPS, 운영 NOVEL 원고 동기화, GitHub Actions/Pages 배포는 **미검증**. 공통 검사 7번째 [ ] 유지.
- 다음 3개 작업은 **.23 PC 양면 고서의 제본·책장 질감 → 모바일 양피지 읽기 가독성·스크롤 → 진행도/북마크·회차 이동 회귀검사**.
- 신규 개발 로드맵 누적 진행률 **37% 완료 / 63% 잔여** (.20~.22 구현 완료, .23~.29 예정). 사용자 최종 디자인 승인과 운영 배포는 독립 게이트.


## 8. v0.9.60.23 PC·모바일 독서 고도화 및 QA (2026-12-07)

### 실제 변경 범위
- `static/assets/reader-finish-v09623.css`: 책 중앙 제본 음영, 가죽 표지 테두리, 종이 페이지 두께/적층 그림자, 책 양쪽의 종이 그림자, 종이결, 금장 진행도, 모바일 한지 명암·가장자리·터치 컨트롤 초점 스타일 보강.
- `index.html`: 독서 전용 CSS를 기존 정본 헤더·홈 CSS 앞에 연결하고 버전명을 .23으로 수정.
- `package.json`, `package-lock.json`, `scripts/build-full-site-preview.py`: 버전 명칭 .23으로 갱신.
- 독서 원문/페이지네이션/북마크/스크롤 관련 `app.js` 기능은 변경하지 않음. PC 2면, 모바일 연속 스크롤 구도를 유지.
- **중요:** 실제 프로젝트 독서 본문 대신 검수용 퍼블에 사용된 데이터는 데모 픽스처이며 NOVEL 운영 원고 동기화 완료를 뜻하지 않음.

### 실행 근거
- `npm run check`, `npm run test:integration`, `npm run test:viewport`: 모두 통과.
- 실제 Chromium (Playwright `page.set_content`, 외부 서비스 접속 없는 검수 퍼블):
  - PC 1440px: `.left-leaf`, `.right-leaf` 모두 `display:flex`, 각 582px. 헤더 높이 64px, 메뉴와 독서 사이 위치 변화 0px.
  - 모바일 390px: 양피지 scrollHeight 2,465px / clientHeight 667px / scrollTop=240px, 가로 넘침 0px, 헤더 높이 60px.
  - 9개 주요 메뉴 PC·모바일 전환, 모두 헤더 y=0/높이 일정, JS 예외 0건, 가로 넘침 0px.
  - PC 책갈피 저장 후 aria-pressed=true, 책갈피 이동 버튼 활성화; 페이지 다음 이동 `2/4쪽 → 4/4쪽`.
  - PC 서가로 나갔다가 다시 독서 진입시 `4/4쪽` 복원.
  - 모바일 서가 복귀 후 동일 회차 재진입시 스크롤 위치 `340px` 복원.
  - 모바일 독서 설정 열기/닫기, 회차 목차 열기, 5개 공개 회차 중 마지막 회차 전환 정상.
  - 현재 앱 렌더링에서 추출한 JS 비활성 기본 화면 12개를 전체 퍼블에 재삽입.
- 배경 입자 및 원경 장식은 기존 독서 화면 배제 규칙을 유지. 독서 본문을 덮는 새 애니메이션은 추가하지 않음.
- 기존 .22 / 개선 .23 PC·모바일 독서 화면 스크린샷 비교 이미지 및 공식 리더 시안과 실제 구현 비교 이미지 확보.

### 미검증 / 다음
- 물리 iPhone Safari·ChatGPT iOS 뷰어의 뷰포트/안전영역, 저사양 실기기 FPS 및 접근성 전수는 미검증: 고정 공통 검수 7번째 `[ ]` 유지.
- 원본 `min-ser/NOVEL` 정본 동기화 및 GitHub Actions/Pages 운영 배포도 미검증.
- .24 다음 개발은 캐릭터 설정·인물 상세의 화면별 프레임·테마·이미지 전환·모바일 구도이며, 이번 .23 독서 화면 회귀를 고정 QA로 유지.

### 현재 산출물
- 통합 ZIP: `cheonryugwan_gitblog_v0.9.60.23_READER_FINISH.zip`
- 전체 화면 동일 코드 퍼블: `cheonryugwan_v0.9.60.23_ALL_PAGES_SAME_CODE_PREVIEW.html`
- 상세 체크리스트: `CHEONRYUGWAN_CHECKLIST_v0.9.60.23.md`
- PC·모바일 독서 전후 비교: `CHEONRYUGWAN_v0.9.60.23_READER_BEFORE_AFTER_PC.png` 및 `_MOBILE.png`
- 공식 시안 비교: `CHEONRYUGWAN_v0.9.60.23_TARGET_VS_ACTUAL.png`


## 9. v0.9.60.24 캐릭터 설정·인물 상세 고도화 및 QA (2026-12-07)

### 실제 변경 및 소스 보존
- `static/assets/character-finish-v09624.css` 신규: 캐릭터 도감 3열(PC)·1열(모바일), 정사마/미지정 테마, 카드·검색·프로필 금장 프레임, 이미지 비율 보호, 프로필 진입 광원.
- `app.js`: 캐릭터명에 근거한 **명시적** 세력 테마 연결(확정된 인물만), 세력 이름 배지. 미등록 소속은 neutral. 기존 캐릭터 설정 문서 내용·상세 정보·관계 설정을 창작하지 않음.
- `index.html` 및 npm 패키지 버전: v0.9.60.24 업데이트. 기존 홈 마지막 CSS 소유권·공통 헤더·독서 코드 유지.
- `scripts/test-character-finish-v09624.mjs`: 세력 표기·초상 이미지 보존·모션 감소·전용 CSS 연결 회귀 검사를 `npm run check`에 편입.
- 전 버전 대비 `static/assets` 이미지/일러스트 39개 SHA-256 동일. **기존 자산 미변경은 확인했으나 공식 7인 라인업과 원본 일러스트 매핑의 신규 재검수는 하지 않았음.**

### 직접 확인한 브라우저 검수
- PC Chromium 1440/1672px에서 캐릭터 카드 3열, 모바일 360/390/430px에서 1열 및 가로 넘침 0px.
- 정사마 색상은 확인된 인물에만 적용: 정파 금장, 사파 적색, 마교 자주색 CSS 규칙을 구현. 현재 데모 데이터에 마교 소속이 없으므로 실제 마교 인물 카드 렌더링은 검증하지 않음.
- 캐릭터 카드 선택 → 프로필 → 인물 도감 뒤로가기 정상. 정파 상세 프로필의 금장 텍스트·장식과 초상 비율 검증.
- PC 전체 9개 메뉴 이동 시 공통 헤더 y=0, 높이 64px 유지. 모바일은 60px 유지.
- PC 독서 진입과 모바일 양피지 실제 `scrollTop=260px` 확인(영역 scrollHeight 2465px, clientHeight 667px).
- JavaScript 비활성 모드: **같은 app.js로 생성된 기본 화면 12개** 포함.
- `prefers-reduced-motion:reduce`: 프로필 광원 전환 애니메이션 `none`.
- JavaScript 예외 0건, 새 UI 영역 5개 해상도에서 가로 넘침 0건.
- `npm run check`, `npm run test:integration`, `npm run test:viewport` 통과.

### 완료 판정과 제한 사항
- v0.9.60.24 자체 작업 **5/5 완료**, 신규 로드맵 누적 64%(52% + 12%) — 실제 코드 구현/Chromium 검사 기준.
- **공통 출고 규칙 6/8**: 공식 *캐릭터 페이지* 목표 시안이 최신 소스에 없어 동일 시안과의 검증은 미수행. 변경 전/후 비교 이미지는 확보했지만 이를 공식 시안 비교로 대체하지 않음.
- 실제 iPhone Safari / ChatGPT iOS 파일 뷰어, 저사양 기기 프레임률·접근성 전수 검사, NOVEL 운영 원고, Pages 배포, 사용자 디자인 최종 승인은 미검증.

### 이번 결과물
- `cheonryugwan_gitblog_v0.9.60.24_CHARACTERS_ATELIER.zip`
- `cheonryugwan_v0.9.60.24_ALL_PAGES_SAME_CODE_PREVIEW.html`
- `CHEONRYUGWAN_CHECKLIST_v0.9.60.24.md`
- `CHEONRYUGWAN_v0.9.60.24_CHARACTERS_BEFORE_AFTER_PC.png`
- `CHEONRYUGWAN_v0.9.60.24_CHARACTERS_BEFORE_AFTER_MOBILE.png`
- `CHEONRYUGWAN_v0.9.60.24_PROFILE_BEFORE_AFTER_PC.png`
- QA JSON: `docs/screenshots/v09624/qa_summary.json`

### 다음 3가지
1. **.25 관계·감정:** 관계 문서 근거에 한정한 연결선 강조, 출처·관계 해석 구분.
2. **.25 의상·일러스트:** 승인 원화 비율과 전신 프레임 보존, 이미지 전환·확대 인터랙션.
3. **.25 모바일:** 관계도·갤러리에서 터치/검색/가로 넘침 회귀 검사.


## 10. v0.9.60.25 관계·감정·의상·일러스트 시네마틱 고도화 및 QA (2026-12-07)

### 실제 소스 변경
- `static/assets/relations-gallery-finish-v09625.css` 신규: 관계도 인물 선택·문서 언급 카드의 점선 강조, 금장 프레임, 검수용 빈 기록 안내 대비 강화, 갤러리 카드 광원·필터·확대·모바일 UI.
- `index.html`, `package.json`, `package-lock.json`, 전체 퍼블 생성 스크립트의 버전 표시를 `.25`로 갱신.
- `scripts/test-relations-gallery-v09625.mjs`를 `npm run check`에 추가해 인물 이름 언급을 관계 확정으로 오인하지 않는 렌더러 제약, 갤러리 이미지 `object-fit:contain`, 터치/모션 감소 규칙 검증.
- **`app.js`의 관계 판정 로직과 원본 이미지 파일·공식 인물 설정 텍스트를 변경하지 않음.**

### 실제 검증 결과
- `npm run check`, `npm run test:integration`, `npm run test:viewport` 통과.
- Chromium 브라우저: 1440px·390px에서 관계도 인물 버튼 선택 및 갤러리 6종 필터 클릭, 이미지 확대 열기 성공.
- 관계·갤러리 2개 화면 × PC 1440px·모바일 390px에서 레이아웃 검사 통과. 추가 전체 화면 24개 메뉴/뷰포트 조합(1440, 390, 320, 430px)에서 가로 넘침 없음, 헤더 y=0 고정·높이 PC64/모바일60px, JS 예외 0건.
- PC·모바일 실제 독서 진입 가능. 모바일 양피지 스크롤 `scrollTop=240px` 이동 확인.
- 검수용 갤러리 등록 이미지 1개는 확대창과 카드에서 `object-fit: contain` 확인. 원본 이미지 변형·잘라내기 로직 추가 없음.
- `scripts/build-full-site-preview.py` 및 `scripts/inject-rendered-nojs-fallback.py` 실행 성공. 실제 `index.html`·전체 CSS·`app.js`를 사용한 전체 화면 퍼블과 JS 제한 환경 기본 탐색 12개 화면 생성.
- 관계도 검수용 데이터: 인물 6명, 선택 기능 정상, **실제로 기록 근거로 연결된 문서 언급 카드 0건**. 연결선을 장식 목적으로만 구현했고 확정 관계·감정은 생성하지 않음.

### 보류·회귀 위험
- **원문 유지 + 미완료:** `감정·관계 정보의 설정집 근거 확인` 항목은 실제 NOVEL의 `02_CANON/CHARACTERS/RELATIONSHIPS/` 정본 확인 없이 완료할 수 없어 `[ ]` 유지. 새 버전 진행 가중치 10%도 아직 반영하지 않음.
- 공식 관계도·갤러리 목표 시안이 현재 제공된 자료에 없어서 **.24→.25 구현 전후 비교**만 수행했으며 공식 시안 비교 완료로 주장하지 않음.
- 저사양 실기기 FPS·실제 iPhone Safari/ChatGPT 파일 뷰어, GitHub Pages 배포·원본 NOVEL 운영 동기화·사용자 최종 승인은 미검증.

### 산출물
- ZIP: `cheonryugwan_gitblog_v0.9.60.25_RELATIONS_GALLERY.zip`
- 동일 코드 전체화면 HTML: `cheonryugwan_v0.9.60.25_ALL_PAGES_SAME_CODE_PREVIEW.html`
- 전체 체크리스트: `CHEONRYUGWAN_CHECKLIST_v0.9.60.25.md`
- 전후 화면: `CHEONRYUGWAN_v0.9.60.25_RELATIONSHIPS_1440_BEFORE_AFTER.png`, `CHEONRYUGWAN_v0.9.60.25_COSTUMES_1440_BEFORE_AFTER.png`
- QA 기록: `docs/screenshots/v09625/qa_report.json`, `regression.json`

### 다음 3가지
1. 실제 NOVEL 관계·감정 설정집 정본 근거 대조 후 .25 최종 체크.
2. v0.9.60.26 세계관·무학·통합 설정집의 지도·책장·금장 인터랙션 고도화.
3. 실제 iPhone 안전 영역/모션 FPS와 GitHub Pages 배포 검증은 .28~.29까지 별도로 보류 관리.


## 11. v0.9.60.26 세계관·무학·통합 설정집 고도화 및 QA (2026-12-07)

### 실제 소스 변경
- `static/assets/world-canon-finish-v09626.css` 신규: 세계관 고지도 산수·월광·안개, 세력별 독립 광원 토큰, 금장 지도 핀·선택 버튼, 무학/경지 카드, 설정집 분류·검색·서책 종이 질감 및 모바일 안전 폭.
- `app.js`: 세계관 세력 선택 상태를 `data-world-focus`로 노출하고, 세계관/정본에서 문서 열람 후 **이전 스크롤 위치 복원** 기능 추가. 원고·세력 설정 내용 자체는 변경하지 않음.
- `scripts/test-world-canon-v09626.mjs` 신규, `npm run check`에 추가. `index.html`의 신규 CSS 연결과 버전 표시를 .26으로 갱신.
- 전체 화면 퍼블 HTML은 원본 `index.html`·CSS·`app.js`에서 자동 재생성했으며 현재 앱 렌더러가 출력한 JS 비활성 12개 화면을 포함함.

### 실제 검증
- `npm run check`, `npm run test:integration` 통과.
- Playwright Chromium의 동일 소스 인라인 퍼블을 320/360/390/430/1440px에서 전체 9개 메뉴 순회: 가로 넘침 0px, 헤더 PC 64px·모바일 60px 및 y=0, JavaScript 예외 0건.
- 지도 정파 핀 클릭 시 선택 테마 속성 변경, 무학 탭 6개 기존 뷰 렌더, 지도 원본 문서 검색/초기화 확인.
- 설정집 10개 검수 문서 카드, 검색/초기화, 원문 열기/뒤로가기, 문서 목차 1개 항목 이동, 복귀 시 문서 목록 스크롤 위치 복원 확인.
- `prefers-reduced-motion: reduce`에서 세계관 달빛/안개 애니메이션 `none`; 장문 문서 reader에서는 공통 파티클 레이어 `display:none`.
- v0.9.60.25 이미지/일러스트 39개 SHA-256 동일, 원본 이미지 비율·정사마 문양 보존.
- 공식 `world-atlas.png` 목표 시안과 최신 Chromium 세계관 화면 비교 및 .25→.26 전후 비교 이미지 확보.

### 미완료·주의
- .25의 ‘감정·관계 정보의 설정집 근거 확인’은 **여전히 미완료**. 공개 검수용 데이터는 NOVEL 비공개 정본이 아니므로 가짜 관계/감정을 생성하지 않음.
- 무학 원문/경지 설명의 운영 정본 동기화는 확인하지 못함. 시각 효과 완료와 설정 진위 검증을 혼동하지 않음.
- 실제 iPhone Safari·ChatGPT iOS 미리보기, 저사양 실기기 FPS/접근성 전수, GitHub Actions/Pages 운영 배포 및 최종 디자인 승인 미검증.
- 공통 검수 7번째는 위 성능/실기기 검사가 남아 있으므로 `[ ]` 유지.
- **누적 완료율:** .20~.24=64%, .26=10%, 합계 **74%**; .25=4/5라 10%를 아직 반영하지 않음.

### 이번 산출물
- `cheonryugwan_gitblog_v0.9.60.26_WORLD_CANON.zip`
- `cheonryugwan_v0.9.60.26_ALL_PAGES_SAME_CODE_PREVIEW.html`
- `CHEONRYUGWAN_CHECKLIST_v0.9.60.26.md`
- `CHEONRYUGWAN_v0.9.60.26_WORLD_BEFORE_AFTER.jpg`
- `CHEONRYUGWAN_v0.9.60.26_TARGET_VS_ACTUAL.jpg`
- `docs/screenshots/v09626/qa_report.json`

### 다음 3가지
1. **v0.9.60.27** 개정 기록·디자인 시안·전체 버튼/카드/포커스 상태 통일.
2. **v0.9.60.25 잔여** 관계·감정 정보의 실제 NOVEL 정본 근거 대조.
3. **v0.9.60.28~29** iPhone Safari/ChatGPT iOS, 성능·접근성, GitHub Pages 배포·운영 원고 동기화.

## 12. v0.9.60.27 개정 기록·디자인 시안·공통 UI 구현 및 QA (2026-12-07)

### 실제 수정 범위
- `app.js`: 공개 웹 UI 변경 기록과 비공개 NOVEL `04_ARCHIVE`를 명확하게 구분하는 개정 기록 화면 구성. 앞선 .24~.26 문서에서 확인 가능한 작업만 이력에 표시; 소설 원고 개정 이력을 임의로 생성하지 않음.
- `app.js`: 공식 디자인 시안 7개를 전체/홈·서가/독서/세계관으로 탐색할 수 있는 필터 추가. 현재 실제 원본 이미지를 그대로 사용하며 이미지 확대와 Esc 닫기 유지.
- `app.js`: 다른 페이지로 이동할 때 본문에서만 가벼운 페이드 연출. 헤더·독서 화면은 이동/애니메이션 대상에서 제외.
- `static/assets/site-ui-finish-v09627.css`: 개정 기록·시안 페이지의 금장 재질·여백·카드·포커스·호버·선택 상태 통일, 모바일 단일열 및 버튼 최소 터치 높이 44px. 공통 헤더 소유권 불변.
- `scripts/test-site-ui-finish-v09627.mjs` 추가 및 `npm run check` 편입, 전체 퍼블 빌더와 패키지 버전을 .27로 변경.
- **검수용 데모 데이터는 운영 NOVEL 원고나 정본이 아님.**

### 실제 검증 증거
- `npm run check`, `npm run test:integration`, `npm run test:viewport`: 통과.
- Chromium (원본 CSS·JS를 포함하는 동일 코드 퍼블 `page.set_content`): 320/390/430/1440/1672px × 9개 메뉴 = **45개 화면 조합**에서 가로 넘침 0px, JavaScript 오류 0건.
- 공통 헤더 y=0, 모바일 높이 60px, PC 높이 64px 변화 없음.
- 기록 화면 실제 웹 UI 릴리스 항목 4개; 비공개 04_ARCHIVE 상세와 공개용 버전 이력 구분.
- 디자인 갤러리 전체 7개, 홈·서가 선택 2개, 독서 선택 4개, 이미지 다이얼로그 진입 및 Esc 닫기, 키보드 포커스 가시성 확인.
- 일반 모션에서는 페이지 이동 시 본문에만 애니메이션 `crg-v27-content-enter`, `prefers-reduced-motion:reduce`에서는 `animation:none` 확인.
- PC 고서 리더 구조 유지; 모바일 양피지 실제 `scrollTop=220px` 이동 검증.
- 실제 앱 렌더링에서 파생된 JS 비활성 탐색 화면 **12개** 재생성.
- `.26` 기준 `static/assets` 이미지·문양·일러스트 **39개 SHA-256 전부 동일**.
- 실제 화면 전후 비교: PC 1440px·모바일 390px **개정 기록** 및 **디자인 시안** 각각 .26/.27 캡처 확보.

### 미완료·검증 보류
- 공식 개정 기록 및 디자인 시안 페이지의 **별도 승인된 목표 이미지가 없으므로** 고정 공통 검수 2번 ‘공식 목표 시안과 실제 화면 비교’는 `[ ]`로 유지. 전후 비교 이미지는 이를 대체하지 않음.
- 실제 iPhone Safari/ChatGPT 파일 뷰어, 저사양 FPS·접근성 전수 검사는 미검증. 공통 검수 7번째 `[ ]` 유지.
- 실제 NOVEL 정본 관계·감정 정보 대조(.25), NOVEL 운영 동기화, GitHub Actions/Pages 배포, 사용자 최종 디자인 승인은 미완료.
- `.20~.24` 64% + `.26` 10% + `.27` 6% = **가중 완료 80%**, 남은 20%는 `.25` 10%, `.28` 6%, `.29` 4%.

### 다음 3가지
1. `.28` 모바일 10개 화면 폭·성능·포커스·스크롤 복귀 최적화 및 실제 iPhone 검증 가능 범위 정리.
2. `.25` 남은 정본 감정·관계 근거 확인(근거 자료 확보 전 완료 처리 금지).
3. `.29` NOVEL 정본 동기화·GitHub Actions/Pages 운영 배포·최종 디자인 승인.

### v0.9.60.27 산출물
- `cheonryugwan_gitblog_v0.9.60.27_COMMON_UI.zip`
- `cheonryugwan_v0.9.60.27_ALL_PAGES_SAME_CODE_PREVIEW.html`
- `CHEONRYUGWAN_CHECKLIST_v0.9.60.27.md`
- `CHEONRYUGWAN_v09627_HISTORY_BEFORE_AFTER_1440.png`
- `CHEONRYUGWAN_v09627_DESIGN_BEFORE_AFTER_1440.png`
- 모바일 390px 전후 비교 2종
- `docs/screenshots/v09627/qa_report.json`



## 13. v0.9.60.28 모바일·접근성·성능 최적화 실행 및 QA (2026-12-08)

### 실제 변경 파일
- `static/assets/performance-accessibility-v09628.css` 신규: 모바일 장식 애니메이션 밀도 감축, 저사양/Save-Data 보호, 전역 모션 OFF·OS reduced-motion, 실기기 안전 영역 대응 CSS, 포커스 가시화, 리더 주변 장식 애니메이션 중단. **공통 헤더 및 PC 2페이지/모바일 양피지 레이아웃 소유권 불변.**
- `app.js`: 사용자가 독서 설정에서 전환 효과를 끄면 사이트 장식 효과에도 일관되게 적용. 작은 화면에서 메모리 4GB 이하 또는 Save-Data 활성화 시 low-performance 프로필 자동 반영. 리사이즈 시 상태 갱신.
- `index.html`, `package.json`, `package-lock.json`, `scripts/build-full-site-preview.py`: `.28` 버전·새 CSS 연결·동일 코드 퍼블 빌드 갱신.
- `scripts/test-performance-accessibility-v09628.mjs`: 정적 계약을 `npm run check`에 편입.
- `scripts/qa-v09628-browser.py`: Chromium 실렌더·반응형·독서·모션·접근성·no-JS QA 재현 스크립트.
- `docs/screenshots/v09628/`: before/after 실제 Chromium 캡처, `qa_report.json`, `performance_report.json`.

### 수행 결과 및 수치
- 기존 v0.9.60.27 퍼블 대비 **390px 홈 실행 중 CSS 애니메이션: 24개 → 13개** (일정 조건에서 개수 달라질 수 있음). 효과 절감은 장식 레이어·애니메이션의 수를 줄였다는 근거이며, 실제 iPhone FPS 개선을 입증하지 않음.
- Chromium headless rAF 60 프레임 진단: before/after **평균 약 16.67ms**, p95 **16.8ms**. 가상 테스트 환경에서 실질 FPS 향상은 확인하지 못함.
- 가상 메모리 2GB 프로필: 모바일 표준 모드 대비 실행 중 애니메이션 **16 → 4개** (같은 Chromium QA 테스트 내부). 물리 저사양 기기를 검증한 것은 아님.
- **10개 너비** 360,390,430,768,820,1024,1440,1672,1920,2560px × **9개 주요 메뉴 = 90개 화면 조합**: 양(+)의 가로 넘침 0px; 헤더 y=0, 1100px 이하 높이 60px/초과 64px. 1024px의 `scrollWidth-innerWidth=-15px`는 스크롤바 폭이므로 넘침으로 오인하지 않도록 `clientWidth`와 비교.
- 모바일 햄버거 실제 클릭 → 메뉴 선택 → 자동 닫힘 검증.
- 모바일 양피지: scrollHeight 2465px / clientHeight 667px / scrollTop 220px 이동 성공. PC 양면 고서 좌·우 페이지 `display:flex`, 헤더 64px.
- 사용자 모션 OFF: 잔여 애니메이션 0개, OS `prefers-reduced-motion:reduce`: 실행 중 애니메이션 0개.
- 키보드 Tab 활성화 후 메뉴 포커스 아웃라인 `solid 3px`, JS 예외 0개.
- JS 없이 동일 앱 렌더를 추출한 **12개 화면** 유지. Chromium 브라우저 점검 11개 항목 **11/11 통과**, 오류 0건.
- `npm run check`, `npm run test:integration`, `npm run test:viewport` 통과. `test:viewport`는 정적 검사이므로 브라우저 검사와 별개.
- 원본 `static/assets` 이미지·문양·일러스트 **39개 SHA-256 전부 v0.9.60.27과 동일**. 소설 정본·캐릭터 원본·무학 본문을 수정하지 않음.
- 기존 버전 CSS와 프로젝트 원본은 보존하고 새 품질 계층만 추가. `.25` 감정·관계 설정 근거 대조 완료를 주장하지 않음.

### 보류 항목 및 출고 판정
- **MOB-02·MOB-08 / .28 실제 iPhone Safari:** 물리 iPhone Safari 및 ChatGPT iOS 파일 뷰어를 본 실행 환경에서 검증할 수 없어서 `[ ]` 유지. 안전 영역 대응 CSS 적용은 물리적 노치·홈 인디케이터 검증과 다름.
- 실제 저사양 GPU/FPS·스크린리더 전수·색대비 전문 도구 검사까지 실시하지 않았으므로 공통 검수 7번째 `[ ]` 유지.
- 공식 시안과의 참고 비교판은 생성했으나 전 화면의 최종 시각 승인 기준이 아니므로 공통 검수 2번째 `[ ]` 유지.
- `.25`의 `감정·관계 정보의 설정집 근거 확인`은 **미완료**. v5.188 정본 ZIP에 대상 문서가 존재하지만 웹 관계 데이터와 직접 대조·승인 완료는 아님.
- 실제 NOVEL 운영 동기화 / GitHub Actions 빌드·Pages 배포 / 사용자 디자인 최종 승인은 `.29`에서 계속 보류.
- **로드맵 공식 완료율: 80% / 잔여 20% 유지.** `.28`의 검수 5/6만 충족되어 해당 6% 전체 가중치 미반영. 버전 숫자 증가 자체를 완료율에 반영하지 않음.

### 다음 3가지
1. `.28` iPhone Safari·ChatGPT iOS 파일 뷰어 실기기 비교 및 접근성·저사양 모바일 실측 미검증 해소.
2. `.25` NOVEL 정본 관계·감정 설명과 실제 웹 관계 정보의 근거 대조.
3. `.29` 전 화면 공식 시안 비교·원고 동기화·GitHub Actions/Pages 운영 확인·사용자 최종 승인.

### 이번 결과물
- `cheonryugwan_gitblog_LATEST.zip` / `cheonryugwan_gitblog_v0.9.60.28_MOBILE_PERFORMANCE.zip` (동일한 최종 ZIP)
- `cheonryugwan_ALL_PAGES_LATEST.html` / `cheonryugwan_v0.9.60.28_ALL_PAGES_SAME_CODE.html`
- `CHEONRYUGWAN_CHECKLIST_LATEST.md` / `CHEONRYUGWAN_CHECKLIST_v0.9.60.28.md`
- `CHEONRYUGWAN_DESIGN_COMPARE_LATEST.png`
- `CHEONRYUGWAN_v09628_MOBILE_BEFORE_AFTER.png`, `CHEONRYUGWAN_v09628_DESKTOP_BEFORE_AFTER.png`
- `docs/screenshots/v09628/qa_report.json`, `performance_report.json`


## 14. v0.9.60.28 CONTENT v5.193 — 추가 원고·무공·서정 연출 동기화 (2026-12-10)

**기존 v0.9.60.20~.29 일정·가중치·1~13절 상세 체크리스트 및 고정 공통 검수 8개 항목은 원문 그대로 보존.** 이번 내용은 `.28` 하위 추가 작업이며 `.29` 완료를 사칭하지 않는다. 공식 가중 진행률 **80% 유지** (`.25` 4/5, `.28` 실기기 검증 5/6, `.29` 미완료).

### 추가 개발 체크리스트
- [x] Library `CHEONRYUGWAN_GITHUB_v5.193_원고설정.zip` 원본 분석, 스타일 가이드 v1.1 계약 확인
- [x] `01_NOVEL/REWRITE_V6/01_NOVEL/chapter-01~26.md` 26편 실제 본문 동기화
- [x] `01_NOVEL/REWRITE_V6/02_DIARY/diary-01~26.md` 백소윤 일기 26편 동기화
- [x] `02_CANON` 32개 정본 문서: 캐릭터·관계·가전무공·세계관·학관·무학 원문 동기화
- [x] **84개 공개 본문 모두 입력 ZIP의 원문과 문자열 일치**; 내용 변형 없음
- [x] 경지 입문 → 초수 → 중수 → 고수 → 절정 → 초절정 → 화경 및 1~10성 운용률 실데이터 표시
- [x] 실제 독립 기술 발현만 계통별 한자·기호·색상·기본/쾌검/절명/무형/류 발광 적용, 미정 한자 창안 금지
- [x] `::: emotion <type> <person>` 명시 태그 파서: poem/monologue/diary/letter/quote/flashback/ending, 사용자 확정 8인 팔레트·서체·장식
- [x] 오의 2문단 전용 포맷, 정확한 `──`, `《 》`, 원래 한자·굵게 보존
- [x] 백소윤 일기 목록 26편, PC 독서 2쪽/모바일 양피지, 실시간 문자열 타이핑·건너뛰기·모션 감소 중지
- [x] 긴 시·서정 블록 페이지 분할 및 기존 책갈피·복원 코드 연결 보존
- [x] 동일 코드 전체 퍼블을 기존 데모 픽스처 대신 승인 원본 v5.193 스냅샷으로 구성
- [x] `npm run check`의 기존 검사 및 신규 정본 계약 검사 통과
- [x] Chromium 390/1440px에서 실제 본편·일기·독서·세계관·공통 헤더 검증, 제25화 실제 무공 선언 16곳 및 시 블록 1곳 인식, 브라우저 예외 0건
- [ ] 신규 콘텐츠 기준 10개 폭 × 전체 메뉴 자동 브라우저 순회 완료 (실행 시간 초과; 기존 .28 90개 조합 QA 기록과 구분)
- [ ] 실제 iPhone Safari/ChatGPT iOS 파일 뷰어, 저사양 기기 실측 및 스크린리더 전수 검증
- [ ] GitHub Actions/Pages 실배포 및 운영 NOVEL Git revision 대조
- [ ] 공식 목표 시안·신규 시/무공/일기 화면 전체 시각적 최종 승인

### 핵심 출처 및 주의사항
- 원본: `CHEONRYUGWAN_GITHUB_v5.193_원고설정.zip`; SHA-256 `7ce750d1cd10c28725c02eb2023f36750809883dd81768687ce5dfa9bba64f84`.
- **이전 사이트 최신 ZIP의 `static/content.json`은 `SYNC_FAILED`와 count=0이었으므로 운영 원고로 인정하지 않았다.** 이번에는 실제 승인 ZIP 26+26+32=84문서로 다시 생성했다.
- 이번 원고는 ZIP 제공 정본의 **스냅샷 기준**으로 동기화되었으며 GitHub NOVEL HEAD 최신성 또는 운영 사이트 배포 동기화를 의미하지 않는다.
- `REWRITE_V6`가 정식 본편이고 기존 `PART_01_ACADEMY` 구판 23화는 이번 공개 본문으로 사용하지 않음. 초안이나 미집필 제27화는 제외.
- 사용자 요청에 따라 Markdown의 태그를 처리하지만 본문·일기·가전 무공·성수 설정에 임의 삽입하거나 성취를 소급하지 않음.
- 오의는 파류/절류 두 문단 렌더러 계약을 구현했으나 현행 원고에는 실제 발현이 없으므로 작중 발현 추가는 하지 않음.
- `03_ASSETS`에는 검증된 개별 원본 이미지 파일이 없어 새 연결/원화를 창작하지 않고 기존 웹 자산을 보존했으며, 캐릭터 이미지 매핑은 운영에 별도 검증이 필요하다.
- 원본 보존 이전 `.28` 공통 CSS/아카이브 이미지에 대한 불필요한 수정 없이 새로운 `story-canon-v09628-content.css`만 추가하고 기존 헤더·독서 구조의 소유권을 유지.
- 개인용 로컬 ZIP 스냅샷 재현은 정상; CI는 `NOVEL_SOURCE_DIR`을 통해 승인 정본 checkout을 전달해야 하며 무단 외부 Git 접근/무검증 source fallback 금지.

### 이번 수정 파일
- `scripts/build-novel.mjs`: REWRITE_V6 26편·일기 26편·02_CANON 정본 32문서 검증 및 추출.
- `static/content.json`: 승인 ZIP 원문 기준 실제 84건 및 sourceVersion·sourceZipSha256 provenance.
- `app.js`: 무공 선언·오의·emotion 파서, 일기 목록/리더·타이핑, 내공 10성 표, 기존 회차 탐색 연동.
- `static/assets/story-canon-v09628-content.css`: 기술 계통/경지 및 7인 서정 색상·서체·장식, 페이지네이션, 모션 감소.
- `index.html`: 신규 stylesheet 연동.
- `scripts/build-full-site-preview.py`/`scripts/inject-rendered-nojs-fallback.py`: 실제 정본 84건 동일 코드 퍼블, 기존 12개 기본 화면+일기 목록 1개.
- `scripts/sync-source.mjs`, `scripts/test-canon-v5193.mjs`, `package.json`: 오프라인 승인 ZIP 고정 스냅샷/CI 분리 및 계약 검사.
- `docs/CHANGELOG_v0.9.60.28_CONTENT_v5.193.md`: 이력 추가.

### 다음 3가지
1. 실제 iPhone Safari·ChatGPT 파일 뷰어에서 일기 타이핑 및 시·무공 가독성 확인, 물리 FPS/접근성 최종 검사.
2. `.25` 인물 관계·감정 설정집의 웹 관계 표현 근거 대조 후 남은 정본 승인 처리.
3. `.29` NOVEL 운영 저장소·GitHub Actions/Pages 배포, 화면별 공식 시안 승인 및 출고 판단.

### 2026-12-10 최종 Chromium 실측 추가
- 실제 v5.193 `content.json` 기반 동일 앱 HTML: Chromium 모바일 **390px**, PC **1440px**, 기존 9개 메뉴+일기 전용 목록 1개 **총 20개 화면 전환** 확인. 가로 넘침 0건, 헤더 y=0, 높이 모바일 60px/PC 64px, JS 예외 0건.
- 제25화 원문 중 독립 무공 선언 **16건**과 시 태그 **1건** 인식. PC 책장 분할 **60쪽**, 분할 후 과대 문서 조각 0건, 좌우 페이지 유지. 모바일 양피지 `scrollTop=240px` 동작.
- 모바일 백소윤 일기 카드 26개, 실제 타이핑 오버레이 및 건너뛰기 정상. OS reduced-motion 모드에서는 타이핑 0건.
- 파류 오의 `──`+`《破流奧義》`+`《護緣護命》` 두 문단 렌더링 코드 독립 테스트 통과. 원고에는 오의를 새로 삽입하지 않음.
- 모션/전체 10개 폭 **신규 v5.193 자료로 재수행한 전수 검사는 미완료**; 원래 .28의 Chromium 10폭 × 9메뉴 통과 기록은 별도 유효하나 이번 원고 동기화 버전에 자동 승계해 새 실측으로 주장하지 않는다.
- `npm run build`: 인증된 소스 경로 `NOVEL_SOURCE_DIR` 지정 후 성공, 정적 `dist/` 84문서 생성. `npm run test:integration`, `npm run check`, `npm run test:viewport` 성공. CI의 NOVEL_SOURCE_DIR 없이 실행할 경우 실패하도록 기존 보호장치 유지.
- 검수기록: `docs/screenshots/v09628-v5193-qa-report.json`, `v09628-v5193-mobile-diary-final.png`, `v09628-v5193-desktop-martial-final.png`.
