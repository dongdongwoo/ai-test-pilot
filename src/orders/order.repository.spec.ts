import { Repository } from 'typeorm';
import { ORDER_ID, orderFixture } from '../../test/fixtures/order.fixture';
import { OrderEntity } from './order.entity';
import { OrderRepository } from './order.repository';

describe('OrderRepository', () => {
  let entities: jest.Mocked<
    Pick<Repository<OrderEntity>, 'create' | 'findOneBy' | 'save'>
  >;
  let repository: OrderRepository;

  beforeEach(() => {
    entities = {
      create: jest.fn(),
      findOneBy: jest.fn(),
      save: jest.fn(),
    };
    repository = new OrderRepository(
      entities as unknown as Repository<OrderEntity>,
    );
  });

  it('주문을 entity로 변환해 저장한다', async () => {
    // given
    const order = orderFixture();
    const newOrder = {
      unitPrice: order.unitPrice,
      quantity: order.quantity,
      totalAmount: order.totalAmount,
      createdAt: order.createdAt,
    };
    const entity = Object.assign(new OrderEntity(), newOrder);
    entities.create.mockReturnValue(entity);
    entities.save.mockResolvedValue(Object.assign(entity, { id: ORDER_ID }));

    // when
    const result = await repository.save(newOrder);

    // then
    expect(entities.create).toHaveBeenCalledWith(newOrder);
    expect(entities.save).toHaveBeenCalledWith(entity);
    expect(result.id).toBe(ORDER_ID);
  });

  it('식별자에 해당하는 주문이 없으면 null을 반환한다', async () => {
    // given
    entities.findOneBy.mockResolvedValue(null);

    // when
    const result = await repository.findById(ORDER_ID);

    // then
    expect(entities.findOneBy).toHaveBeenCalledWith({ id: ORDER_ID });
    expect(result).toBeNull();
  });
});
