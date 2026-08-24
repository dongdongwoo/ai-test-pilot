import Decimal from 'decimal.js';
import { toDecimal } from './decimal';

describe('toDecimal', () => {
  it('부동소수점 오차 없이 소수 값을 계산한다', () => {
    // given
    const firstValue = '0.1';
    const secondValue = '0.2';

    // when
    const result = toDecimal(firstValue).plus(secondValue);

    // then
    expect(result.equals('0.3')).toBe(true);
  });

  it('프로젝트 표준 정밀도와 반올림 정책을 적용한다', () => {
    // given
    const expectedPrecision = 40;
    const expectedRounding = Decimal.ROUND_HALF_UP;

    // when
    const precision = Decimal.precision;
    const rounding = Decimal.rounding;

    // then
    expect(precision).toBe(expectedPrecision);
    expect(rounding).toBe(expectedRounding);
  });
});
