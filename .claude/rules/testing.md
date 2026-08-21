# 테스트 작성 규칙

## 구조

- 파일명 `<대상>.spec.ts`, 대상 파일 옆에 배치
- given / when / then 3단 구성, it은 기대 동작을 문장으로

```typescript
// GOOD
describe('FeeCalculator', () => {
  it('최소 금액 미만 주문에는 수수료를 부과하지 않는다', () => {
    // given
    const order = orderFixture({ amount: toDecimal('999') });
    // when
    const fee = calculator.calculate(order, FIXED_NOW);
    // then
    expect(fee.isZero()).toBe(true);
  });
});
```

## 필수 커버

정상 경로 1건 + 경계값(0, 최소/최대, 빈 배열) + 예외 경로(어떤 예외가 나는지까지 검증).

```typescript
// BAD — 예외가 "난다"만 확인
await expect(service.cancel(id)).rejects.toThrow();

// GOOD — 어떤 예외인지까지
await expect(service.cancel(id)).rejects.toThrow(OrderException);
await expect(service.cancel(id)).rejects.toMatchObject({ code: ErrorCode.ORDER_NOT_CANCELABLE });
```

## fixture / mock

- 테스트 데이터는 test/fixtures/ 팩토리 함수로. 실계좌·실명 등 실데이터 하드코딩 절대 금지
- 시간은 고정 상수(FIXED_NOW) 주입 — new Date() 직접 호출 금지
- mock은 repository·외부 client만. 도메인 객체는 실제 사용
- mock 리턴값은 실제 응답 스키마와 동일한 형태 유지

```typescript
// BAD — 도메인 로직까지 mock (테스트가 아무것도 검증 안 함)
jest.spyOn(calculator, 'calculate').mockReturnValue(toDecimal('0'));

// GOOD — 경계(repository)만 mock, 계산 로직은 실제로 돈다
repo.findById.mockResolvedValue(orderFixture({ amount: toDecimal('999') }));
```
