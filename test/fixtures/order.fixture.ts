import { toDecimal } from '../../src/common/decimal/decimal';
import { CreateOrderDto } from '../../src/orders/dto/create-order.dto';
import { Order } from '../../src/orders/order';
import { createFixtureFactory } from './create-fixture';

export const ORDER_ID = '00000000-0000-4000-8000-000000000001';
export const FIXED_NOW = new Date('2026-08-24T00:00:00.000Z');

export const orderFixture = createFixtureFactory<Order>(() => ({
  id: ORDER_ID,
  unitPrice: toDecimal('12.5'),
  quantity: toDecimal('2'),
  totalAmount: toDecimal('25'),
  createdAt: FIXED_NOW,
}));

export const createOrderDtoFixture = createFixtureFactory<CreateOrderDto>(
  () => ({
    unitPrice: '12.5',
    quantity: '2',
  }),
);
