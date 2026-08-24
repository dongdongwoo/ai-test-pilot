import { IsDecimal, IsString, Matches } from 'class-validator';

const ORDER_DECIMAL_PATTERN = /^(?:0|[1-9]\d{0,9})(?:\.\d{1,10})?$/;

export class CreateOrderDto {
  @IsString()
  @IsDecimal(
    { decimal_digits: '0,10', force_decimal: false },
    { message: 'unitPrice must be a decimal string' },
  )
  @Matches(ORDER_DECIMAL_PATTERN, {
    message: 'unitPrice must have at most 10 integer and 10 decimal digits',
  })
  unitPrice!: string;

  @IsString()
  @IsDecimal(
    { decimal_digits: '0,10', force_decimal: false },
    { message: 'quantity must be a decimal string' },
  )
  @Matches(ORDER_DECIMAL_PATTERN, {
    message: 'quantity must have at most 10 integer and 10 decimal digits',
  })
  quantity!: string;
}
