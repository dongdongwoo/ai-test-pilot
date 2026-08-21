# 코딩 컨벤션 (Good/Bad 예시 중심)

> 원칙: 린터가 잡는 규칙은 여기 없다. 여기엔 판단이 필요한 패턴만 예시로 남긴다.
> AI는 산문보다 예시를 모방한다 — 규칙 추가 시 반드시 Good/Bad 쌍으로 작성할 것.

## 금액 계산

```typescript
// BAD — 부동소수점 오차. 금융 코드에서 사고의 근원
const fee = order.amount * 0.015;
const total = price * quantity;

// GOOD — decimal로 생성부터 연산까지
const fee = toDecimal(order.amount).mul('0.015');
const total = toDecimal(price).mul(quantity);
// number 변환은 API 응답 직렬화 등 표시 직전에만: total.toFixed(0)
```

## 에러 처리

```typescript
// BAD — 문자열 throw, 일반 Error, 컨텍스트 없음
throw new Error('failed');
throw 'invalid order';

// GOOD — 코드 체계를 가진 커스텀 예외 + 컨텍스트
throw new OrderException(ErrorCode.ORDER_NOT_CANCELABLE, {
  orderId: order.id,
  currentStatus: order.status,
});
```

## 시간 다루기

```typescript
// BAD — 로직 내부에서 현재 시각 직접 생성 (테스트 불가능, 정산 시점 버그의 원인)
if (order.expiresAt < new Date()) { ... }

// GOOD — 시간을 인자/의존성으로 주입
cancelIfExpired(order: Order, now: Date) {
  if (order.expiresAt < now) { ... }
}
```

## 레이어 책임

```typescript
// BAD — controller에 비즈니스 판단
@Post('cancel')
async cancel(@Param('id') id: string) {
  const order = await this.repo.findById(id);
  if (order.status !== 'PENDING') throw new BadRequestException(); // ← 도메인 판단
  ...
}

// GOOD — controller는 위임만, 판단은 service
@Post('cancel')
async cancel(@Param('id') id: string) {
  return this.orderService.cancel(id); // 취소 가능 여부는 service가 판단
}
```

## 외부 호출

```typescript
// BAD — service에서 직접 fetch, 타임아웃 없음
const res = await fetch(`${PRICE_API}/quote/${symbol}`);

// GOOD — adapter 경유, 타임아웃·에러 매핑은 adapter 책임
const quote = await this.priceClient.getQuote(symbol);
```

## 주석

```typescript
// BAD — 코드를 다시 말하는 주석
// 주문을 조회한다
const order = await this.repo.findById(id);

// GOOD — 왜를 설명하는 주석 (필요한 곳에만)
// 정산 마감(D+1 15:00) 이후 취소는 규정상 수기 처리 대상이라 여기서 차단
if (isAfterSettlementCutoff(order, now)) { ... }
```

## 네이밍 (판단 기준만)

- boolean은 is/has/can 접두사, 부수효과 있는 함수는 동사가 그 효과를 드러내게 (get은 순수 조회 전용)
- DTO는 동작+Dto (CreateOrderDto), 파일은 kebab-case
- 나머지 표기 규칙은 ESLint naming-convention 룰이 강제 — 여기 안 적음
