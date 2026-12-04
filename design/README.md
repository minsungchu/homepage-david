# 디자인 시안과 백브리핑

시안을 완벽하게 만든 뒤 개발하지 않는다. 개발하면서 시안과 달라진 부분은 **그때그때 Figma에 되돌려 반영(백브리핑)** 한다.

## 기준 파일

- **Figma (살아있는 시안)**: https://www.figma.com/design/UU0hTid3kzQX2V0UhADdaZ — fileKey `UU0hTid3kzQX2V0UhADdaZ`, 페이지 `디자인 시안`
- `design/mockup.html`: 최초 HTML 시안 스냅샷(83d5f0e). **수정하지 않는다.** 이후 변경은 Figma에만 반영한다.

| 화면 프레임 | node | 컴포넌트 | node |
|---|---|---|---|
| 01 홈 | `4:27` | Nav (Active 변형) | `3:63` |
| 02 커리큘럼 | `4:83` | Nav/Item | `3:6` |
| 03 시험평가 | `4:250` | BookCard | `3:172` |
| 04 연혁 | `4:400` | ExamBadge | `3:70` |
| | | FilterChip | `3:75` |
| | | Segment/Item | `3:84` |
| | | SegmentControl | `3:112` |
| | | ChartMarker | `3:129` |

색상 변수: 컬렉션 `Color` (violet/50~900, ink, muted, line, bg, white, subject/hanja·english·math). 폰트: Figma는 Noto Sans KR 대체, 코드는 Pretendard.

## 백브리핑 규칙

UI를 바꾸는 작업이 끝나기 전(커밋 전)에:

1. 바꾼 화면을 실제로 띄워 Figma 프레임과 비교한다.
2. 차이마다 판단한다.
   - **의도한 변경**(구현하며 더 나은 안을 찾음, 데이터 구조상 필요 등) → Figma에 반영한다.
   - **실수·누락** → 코드를 시안에 맞춘다.
3. Figma 반영은 해당 프레임/컴포넌트를 직접 수정한다(`use_figma`). 반복 요소는 컴포넌트에서 고쳐 모든 화면에 퍼지게 한다. 색은 `Color` 변수와 코드 토큰을 함께 바꾼다.
4. 아래 로그에 한 줄 남긴다. Figma에 아직 반영하지 못했으면 `반영`을 `대기`로 두고, 다음 UI 작업 때 먼저 처리한다.
5. 새 화면이나 컴포넌트가 생기면 Figma에도 프레임/컴포넌트를 추가하고 위 표에 node를 적는다.

## 백브리핑 로그

| 날짜 | 화면/컴포넌트 | 변경 내용 | 이유 | 반영 |
|---|---|---|---|---|
| 2026-12-04 | 전체 | Figma 시안 생성 (HTML 시안 이식, 프로토타입 연결) | 기준선 | 완료 |
