import { createDatabaseOptions } from './database.config';

const DATABASE_ENVIRONMENT = {
  DATABASE_HOST: '127.0.0.1',
  DATABASE_PORT: '5432',
  DATABASE_USER: 'test_runner',
  DATABASE_NAME: 'ai_test_pilot_test',
};

describe('createDatabaseOptions', () => {
  const originalEnvironment = { ...process.env };

  beforeEach(() => {
    Object.assign(process.env, DATABASE_ENVIRONMENT);
  });

  afterEach(() => {
    process.env = { ...originalEnvironment };
  });

  it('환경변수로 동기화가 비활성화된 PostgreSQL 설정을 만든다', () => {
    // given
    delete process.env.DATABASE_PASSWORD;

    // when
    const result = createDatabaseOptions();

    // then
    expect(result).toMatchObject({
      type: 'postgres',
      host: '127.0.0.1',
      port: 5432,
      username: 'test_runner',
      database: 'ai_test_pilot_test',
      synchronize: false,
    });
  });

  it('필수 환경변수가 없으면 설정 생성을 거부한다', () => {
    // given
    delete process.env.DATABASE_HOST;

    // when
    const action = () => createDatabaseOptions();

    // then
    expect(action).toThrow(TypeError);
  });

  it('유효하지 않은 포트 번호를 거부한다', () => {
    // given
    process.env.DATABASE_PORT = '70000';

    // when
    const action = () => createDatabaseOptions();

    // then
    expect(action).toThrow(RangeError);
  });
});
