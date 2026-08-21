---
description: 지정한 파일에 대한 단위 테스트를 팀 규칙에 맞춰 생성
---

다음 대상에 대한 단위 테스트를 작성하세요: $ARGUMENTS

작업 순서:

1. 대상 파일을 읽고 public 메서드와 분기 로직을 파악한다
2. test/fixtures/ 에 기존 팩토리 함수가 있는지 확인하고 재사용한다 (없으면 생성)
3. .claude/rules/testing.md 규칙에 따라 작성한다:
   - given / when / then 구조
   - 정상 경로 + 경계값 + 예외 경로 필수 포함
   - repository/외부 API만 mock
   - 실데이터 하드코딩 금지
4. `npm run test -- <해당 파일>` 로 전체 통과를 확인한다
5. 커버하지 못한 케이스가 있다면 사유와 함께 명시한다
