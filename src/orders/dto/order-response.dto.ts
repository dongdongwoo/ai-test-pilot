import { Order } from '../order';

export class OrderResponseDto {
  id!: string;
  unitPrice!: string;
  quantity!: string;
  totalAmount!: string;
  createdAt!: string;

  static from(order: Order): OrderResponseDto {
    return {
      id: order.id,
      unitPrice: order.unitPrice.toString(),
      quantity: order.quantity.toString(),
      totalAmount: order.totalAmount.toString(),
      createdAt: order.createdAt.toISOString(),
    };
  }
}
