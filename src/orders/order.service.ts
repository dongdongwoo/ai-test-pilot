import { Inject, Injectable } from '@nestjs/common';
import { CLOCK } from '../common/clock/clock';
import type { Clock } from '../common/clock/clock';
import { toDecimal } from '../common/decimal/decimal';
import { CreateOrderInput, Order } from './order';
import {
  OrderNotFoundException,
  OrderValueNotPositiveException,
} from './order.exception';
import { OrderRepository } from './order.repository';

@Injectable()
export class OrderService {
  constructor(
    private readonly orders: OrderRepository,
    @Inject(CLOCK) private readonly clock: Clock,
  ) {}

  async create(input: CreateOrderInput): Promise<Order> {
    const unitPrice = toDecimal(input.unitPrice);
    const quantity = toDecimal(input.quantity);

    this.assertPositive(unitPrice, 'unitPrice');
    this.assertPositive(quantity, 'quantity');

    return this.orders.save({
      unitPrice,
      quantity,
      totalAmount: unitPrice.mul(quantity),
      createdAt: this.clock.now(),
    });
  }

  async findById(id: string): Promise<Order> {
    const order = await this.orders.findById(id);

    if (!order) {
      throw new OrderNotFoundException(id);
    }

    return order;
  }

  private assertPositive(
    value: ReturnType<typeof toDecimal>,
    field: 'unitPrice' | 'quantity',
  ): void {
    if (!value.gt(0)) {
      throw new OrderValueNotPositiveException(field);
    }
  }
}
