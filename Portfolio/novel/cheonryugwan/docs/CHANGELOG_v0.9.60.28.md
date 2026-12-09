# 《천류관 Novel Archive》 v0.9.60.28 변경 이력

**배포 단계:** Chromium 로컬 구현·테스트 검증, 운영 Pages 배포 미검증  
**날짜:** 2026-12-08 (KST)

## 범위
- 모바일 360~2560px 10개 폭 및 9개 화면 조합(총 90) 회귀 검사
- 글로벌 모션 OFF / OS reduced-motion 설정과 Reader 제어 동기화
- 일반 모바일 CSS 애니메이션 간소화, Save-Data/저메모리 자동 품질 모드
- 독서 진입 후 남는 대기 장식 애니메이션 차단
- 포커스 가시화, 터치 영역, 하단 안전영역 준비
- 이전 v0.9.60.27 UI 구현 원본과 39개 이미지 해시 보존

## 실제 변경
1. `static/assets/performance-accessibility-v09628.css` 신규.
2. `app.js`에 `crg28SyncPreferences` 추가: 저장된 모션 설정을 페이지 전체로 동기화. 저메모리·저속 데이터 환경에서 장식 부하 축소.
3. `index.html` 버전 및 CSS 등록, 패키지 버전, 퍼블 빌드 스크립트 변경.
4. `scripts/test-performance-accessibility-v09628.mjs`, `scripts/qa-v09628-browser.py` 신설.
5. 실제 브라우저 캡처 및 JSON QA 기록, 체크리스트/로드맵 동시 갱신.

## 검수
- `npm run check` 통과(기존 전수 정적 검사 + v28 새 검사).
- `npm run test:integration` 통과(14개 샘플 회차; 실운영 동기화 아님).
- `npm run test:viewport` 통과(정적 선택자 검사).
- Chromium 실렌더 10개 뷰포트 × 9개 화면 조합: 90/90 가로 넘침 0, 헤더 좌표 정상.
- 수동/자동 UI 상호작용: 모바일 메뉴, PC 양면/모바일 양피지, 키보드 포커스, motion OFF, OS reduce, 2GB 모의 프로필, JS OFF 12개 화면: Chromium QA 11/11 통과.
- 390px 홈 활성 CSS 애니메이션 24(v27)→13(v28)개(단일 진단). Headless rAF 평균 16.67ms 동일. 실제 FPS 향상을 주장하지 않음.
- `.27` ZIP의 원화/문양/배경 39개 SHA-256 변동 없음.

## 미완료 및 후속
- .28 실제 iPhone Safari/ChatGPT iOS 파일 뷰어, 노치/안전영역, 물리 GPU 프레임률.
- .25 정본 관계·감정 데이터 증거 대조.
- .29 공식 시안 전수 비교 및 사용자 승인, NOVEL 운영 동기화, GitHub Actions/Pages 검증.

**공식 가중치 진행률**: 이전 완료 80% 유지, .28 미검증 1건 때문에 6% 전액을 아직 완료 가중치에 반영하지 않음.
