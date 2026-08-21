---
description: 팀 컨벤션에 맞춰 신규 API 엔드포인트 스캐폴딩 생성
---

다음 요구사항에 대한 API 엔드포인트를 생성하세요: $ARGUMENTS

작업 순서:

1. 먼저 src/ 에서 유사한 기존 엔드포인트를 1개 찾아 구조를 파악한다 (그 구조를 그대로 따른다)
2. 다음 파일 세트를 생성한다:
   - controller (라우팅·요청 검증만, 비즈니스 로직 금지)
   - service (도메인 로직)
   - repository 메서드 (필요 시)
   - request/response DTO (validation 데코레이터 포함)
   - service 단위 테스트 (.spec.ts, given/when/then 구조)
3. AGENTS.md와 .claude/rules/ 의 컨벤션을 모두 준수한다
4. 완료 후 `npm run lint && npm run typecheck` 를 실행해 통과를 확인한다
5. 생성한 파일 목록과 사람이 검토해야 할 포인트(도메인 규칙 가정 등)를 요약한다

주의: 수수료·정산 등 도메인 규칙이 요구사항에 명시되지 않았다면 추측하지 말고 질문할 것.
