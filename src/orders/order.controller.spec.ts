import {
  ORDER_ID,
  createOrderDtoFixture,
  orderFixture,
} from '../../test/fixtures/order.fixture';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';

describe('OrderController', () => {
  let orderService: jest.Mocked<Pick<OrderService, 'create' | 'findById'>>;
  let controller: OrderController;

  beforeEach(() => {
    orderService = {
      create: jest.fn(),
      findById: jest.fn(),
    };
    controller = new OrderController(orderService as unknown as OrderService);
  });

  it('주문 생성 결과를 응답 DTO로 반환한다', async () => {
    // given
    const dto = createOrderDtoFixture();
    orderService.create.mockResolvedValue(orderFixture());

    // when
    const result = await controller.create(dto);

    // then
    expect(orderService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({
      id: ORDER_ID,
      unitPrice: '12.5',
      quantity: '2',
      totalAmount: '25',
      createdAt: '2026-08-24T00:00:00.000Z',
    });
  });

  it('식별자에 해당하는 주문을 응답 DTO로 반환한다', async () => {
    // given
    orderService.findById.mockResolvedValue(orderFixture());

    // when
    const result = await controller.findById(ORDER_ID);

    // then
    expect(orderService.findById).toHaveBeenCalledWith(ORDER_ID);
    expect(result.id).toBe(ORDER_ID);
  });
});
