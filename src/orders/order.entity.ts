import Decimal from 'decimal.js';
import {
  Check,
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ValueTransformer,
} from 'typeorm';
import { toDecimal } from '../common/decimal/decimal';

const decimalTransformer: ValueTransformer = {
  to(value: Decimal): string {
    return value.toString();
  },
  from(value: string): Decimal {
    return toDecimal(value);
  },
};

@Entity({ name: 'orders' })
@Check('CHK_orders_unit_price_positive', '"unit_price" > 0')
@Check('CHK_orders_quantity_positive', '"quantity" > 0')
@Check(
  'CHK_orders_total_amount_consistent',
  '"total_amount" = "unit_price" * "quantity"',
)
export class OrderEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({
    name: 'unit_price',
    type: 'numeric',
    precision: 20,
    scale: 10,
    transformer: decimalTransformer,
  })
  unitPrice!: Decimal;

  @Column({
    type: 'numeric',
    precision: 20,
    scale: 10,
    transformer: decimalTransformer,
  })
  quantity!: Decimal;

  @Column({
    name: 'total_amount',
    type: 'numeric',
    precision: 40,
    scale: 20,
    transformer: decimalTransformer,
  })
  totalAmount!: Decimal;

  @Column({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
