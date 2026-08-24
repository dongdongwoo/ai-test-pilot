import Decimal from 'decimal.js';

Decimal.set({
  precision: 40,
  rounding: Decimal.ROUND_HALF_UP,
});

export type DecimalValue = Decimal.Value;

export function toDecimal(value: DecimalValue): Decimal {
  return new Decimal(value);
}
