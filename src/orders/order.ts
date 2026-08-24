import Decimal from 'decimal.js';

export interface Order {
  id: string;
  unitPrice: Decimal;
  quantity: Decimal;
  totalAmount: Decimal;
  createdAt: Date;
}

export interface CreateOrderInput {
  unitPrice: string;
  quantity: string;
}

export type NewOrder = Omit<Order, 'id'>;
