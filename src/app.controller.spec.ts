import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('루트 상태 확인 메시지를 반환한다', () => {
      // given
      const expectedMessage = 'Hello World!';

      // when
      const result = appController.getHello();

      // then
      expect(result).toBe(expectedMessage);
    });
  });
});
