import { Clock } from '../common/clock/clock';
import {
  FIXED_NOW,
  ORDER_ID,
  createOrderDtoFixture,
  orderFixture,
} from '../../test/fixtures/order.fixture';
import {
  OrderErrorCode,
  OrderNotFoundException,
  OrderValueNotPositiveException,
} from './order.exception';
import { OrderRepository } from './order.repository';
import { OrderService } from './order.service';

describe('OrderService', () => {
  let clock: jest.Mocked<Clock>;
  let repository: jest.Mocked<Pick<OrderRepository, 'findById' | 'save'>>;
  let service: OrderService;

  beforeEach(() => {
    clock = {
      now: jest.fn().mockReturnValue(FIXED_NOW),
    };
    repository = {
      findById: jest.fn(),
      save: jest.fn(),
    };
    service = new OrderService(repository as unknown as OrderRepository, clock);
  });

  it('단가와 수량으로 합계를 계산해 주문을 저장한다', async () => {
    // given
    const input = createOrderDtoFixture();
    const expectedOrder = orderFixture();
    repository.save.mockResolvedValue(expectedOrder);

    // when
    const result = await service.create(input);

    // then
    expect(result).toBe(expectedOrder);
    expect(repository.save).toHaveBeenCalledTimes(1);
    const savedOrder = repository.save.mock.calls[0][0];
    expect(savedOrder.unitPrice.equals('12.5')).toBe(true);
    expect(savedOrder.quantity.equals('2')).toBe(true);
    expect(savedOrder.totalAmount.equals('25')).toBe(true);
    expect(savedOrder.createdAt).toBe(FIXED_NOW);
  });

  it('단가가 0이면 주문 생성을 거부한다', async () => {
    // given
    const input = createOrderDtoFixture({ unitPrice: '0' });

    // when
    const action = service.create(input);

    // then
    await expect(action).rejects.toThrow(OrderValueNotPositiveException);
    await expect(action).rejects.toMatchObject({
      code: OrderErrorCode.ValueNotPositive,
    });
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('수량이 0이면 주문 생성을 거부한다', async () => {
    // given
    const input = createOrderDtoFixture({ quantity: '0' });

    // when
    const action = service.create(input);

    // then
    await expect(action).rejects.toThrow(OrderValueNotPositiveException);
    await expect(action).rejects.toMatchObject({
      code: OrderErrorCode.ValueNotPositive,
    });
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('식별자에 해당하는 주문을 반환한다', async () => {
    // given
    const expectedOrder = orderFixture();
    repository.findById.mockResolvedValue(expectedOrder);

    // when
    const result = await service.findById(ORDER_ID);

    // then
    expect(result).toBe(expectedOrder);
    expect(repository.findById).toHaveBeenCalledWith(ORDER_ID);
  });

  it('식별자에 해당하는 주문이 없으면 예외를 발생시킨다', async () => {
    // given
    repository.findById.mockResolvedValue(null);

    // when
    const action = service.findById(ORDER_ID);

    // then
    await expect(action).rejects.toThrow(OrderNotFoundException);
    await expect(action).rejects.toMatchObject({
      code: OrderErrorCode.NotFound,
    });
  });
});
