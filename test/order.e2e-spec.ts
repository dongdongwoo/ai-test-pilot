import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { configureApp } from '../src/app.config';
import { AppModule } from '../src/app.module';
import { OrderResponseDto } from '../src/orders/dto/order-response.dto';
import { OrderErrorCode } from '../src/orders/order.exception';

describe('Order API (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  it('주문을 생성하고 식별자로 다시 조회한다', async () => {
    // given
    const requestBody = {
      unitPrice: '12.5',
      quantity: '2',
    };

    // when
    const createResponse = await request(app.getHttpServer())
      .post('/orders')
      .send(requestBody);
    const createdOrder = createResponse.body as OrderResponseDto;
    const findResponse = await request(app.getHttpServer()).get(
      `/orders/${createdOrder.id}`,
    );

    // then
    expect(createResponse.status).toBe(201);
    expect(createdOrder).toMatchObject({
      unitPrice: '12.5',
      quantity: '2',
      totalAmount: '25',
    });
    expect(findResponse.status).toBe(200);
    expect(findResponse.body).toEqual(createdOrder);
  });

  it('0인 단가로 주문 생성을 요청하면 도메인 에러를 반환한다', async () => {
    // given
    const requestBody = {
      unitPrice: '0',
      quantity: '2',
    };

    // when
    const response = await request(app.getHttpServer())
      .post('/orders')
      .send(requestBody);

    // then
    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      statusCode: 400,
      code: OrderErrorCode.ValueNotPositive,
    });
  });

  it('허용된 최대 자릿수의 합계를 정확히 저장한다', async () => {
    // given
    const maximumValue = '9999999999.9999999999';

    // when
    const response = await request(app.getHttpServer()).post('/orders').send({
      unitPrice: maximumValue,
      quantity: maximumValue,
    });

    // then
    expect(response.status).toBe(201);
    expect(response.body as OrderResponseDto).toMatchObject({
      unitPrice: maximumValue,
      quantity: maximumValue,
      totalAmount: '99999999999999999998.00000000000000000001',
    });
  });

  it('존재하지 않는 주문을 조회하면 찾을 수 없음 에러를 반환한다', async () => {
    // given
    const missingOrderId = '00000000-0000-4000-8000-000000000099';

    // when
    const response = await request(app.getHttpServer()).get(
      `/orders/${missingOrderId}`,
    );

    // then
    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      statusCode: 404,
      code: OrderErrorCode.NotFound,
    });
  });

  afterAll(async () => {
    await app.close();
  });
});
