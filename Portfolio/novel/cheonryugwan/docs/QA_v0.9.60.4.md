# v0.9.60.4 브라우저 및 코드 검증

- `npm run check`: 통과
- `npm run test:integration`: 통과. **검수용 14편**, 실제 정본 원고 통과를 뜻하지 않음
- `npm run test:viewport`: 통과. 정적 검사
- Chromium `set_content` 기반 독립 HTML 실제 렌더: **360 / 390 / 430 / 1440 / 1920px**
- 테스트 데이터: 기존 공개 검수용 설정 10건 + 복귀·목차 검증용 임시 설정 1건
- 11건 목록→인물 6건 분류→검색 결과 1건→본문 목차 4개→설정집 복귀→세계관 기록 목록→설정집 복귀 테스트 통과
- 위 5개 뷰포트에서 JS 런타임 오류 0, 가로 스크롤 오버플로 0
- 실제 운영 NOVEL 데이터·원본 정본·GitHub Pages 배포·iPhone Safari 검증은 실시하지 않음
- 이전 공식 `novel-library.png`와 현재 `canon/world` 렌더 비교는 다른 화면이므로 시안 일치 판정이 아님

실제 캡처는 `docs/screenshots/v09604/`에 수록.
