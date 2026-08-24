import { validate } from 'class-validator';
import { CreateOrderDto } from './create-order.dto';

describe('CreateOrderDto', () => {
  it('정수부와 소수부가 각각 10자리인 값을 허용한다', async () => {
    // given
    const dto = Object.assign(new CreateOrderDto(), {
      unitPrice: '9999999999.9999999999',
      quantity: '9999999999.9999999999',
    });

    // when
    const errors = await validate(dto);

    // then
    expect(errors).toHaveLength(0);
  });

  it('정수부가 10자리를 초과하면 거부한다', async () => {
    // given
    const dto = Object.assign(new CreateOrderDto(), {
      unitPrice: '10000000000',
      quantity: '1',
    });

    // when
    const errors = await validate(dto);

    // then
    expect(errors).not.toHaveLength(0);
  });

  it('소수부가 10자리를 초과하면 거부한다', async () => {
    // given
    const dto = Object.assign(new CreateOrderDto(), {
      unitPrice: '1.00000000001',
      quantity: '1',
    });

    // when
    const errors = await validate(dto);

    // then
    expect(errors).not.toHaveLength(0);
  });
});
