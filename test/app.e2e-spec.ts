import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { configureApp } from './../src/app.config';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  it('GET / 요청에 상태 확인 응답을 반환한다', async () => {
    // given
    const httpServer = app.getHttpServer();

    // when
    const response = await request(httpServer).get('/');

    // then
    expect(response.status).toBe(200);
    expect(response.text).toBe('Hello World!');
  });

  afterEach(async () => {
    await app.close();
  });
});
