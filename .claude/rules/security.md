# 보안 규칙 (금융 도메인)

> 결정론적으로 막을 수 있는 것은 settings.json deny 목록과 CI 시크릿 스캔이 담당한다.
> 여기엔 판단이 필요한 규칙만 남긴다.

## Never (settings.json이 1차 차단, 이 문서는 판단 기준)

- .env·credentials·인증서 파일 접근, 개인정보의 코드·로그·테스트 포함
- 인증·서명·암호화 직접 구현 — 승인 라이브러리만 (<예: node:crypto, jose>)

## 판단이 필요한 규칙

```typescript
// BAD — 쿼리 문자열 조합
const rows = await db.query(`SELECT * FROM orders WHERE user_id = '${userId}'`);

// GOOD — 파라미터 바인딩만
const rows = await db.query('SELECT * FROM orders WHERE user_id = $1', [
  userId,
]);
```

```typescript
// BAD — 로그에 원본 식별 정보
logger.info('settlement done', { account: user.accountNumber });

// GOOD — 공통 마스킹 유틸 경유
logger.info('settlement done', {
  account: mask(user.accountNumber, {
    visiblePrefixLength: 0,
    visibleSuffixLength: 4,
  }),
});
```

- 사용자 입력은 DTO validation을 통과한 뒤에만 사용. controller에서 raw body 직접 사용 금지
- 외부 요청에는 타임아웃과 재시도 정책을 반드시 명시 (adapter 레이어 책임)
- API 응답에 내부 식별자·credential 계열 필드가 실리는지 응답 DTO에서 화이트리스트로 관리

## 민감 경로 (수정 = Ask first)

- `src/common/security/**` — 민감정보 마스킹 정책

이 경로 수정이 필요하면 변경 계획 제시 → 명시적 승인 → 진행. 승인 없이 코드를 쓰지 않는다.
