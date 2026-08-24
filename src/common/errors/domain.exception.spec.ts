import { DomainException, DomainExceptionType } from './domain.exception';

class TestDomainException extends DomainException {
  constructor(context?: Readonly<Record<string, unknown>>) {
    super('TEST_ERROR', DomainExceptionType.InvalidInput, context);
  }
}

describe('DomainException', () => {
  it('에러 코드와 컨텍스트를 보존한다', () => {
    // given
    const context = { resourceId: 'resource-123' };

    // when
    const exception = new TestDomainException(context);

    // then
    expect(exception).toBeInstanceOf(Error);
    expect(exception.name).toBe('TestDomainException');
    expect(exception.code).toBe('TEST_ERROR');
    expect(exception.type).toBe(DomainExceptionType.InvalidInput);
    expect(exception.context).toEqual(context);
  });

  it('생성 후 컨텍스트 변경을 허용하지 않는다', () => {
    // given
    const context = { resourceId: 'resource-123' };

    // when
    const exception = new TestDomainException(context);

    // then
    expect(Object.isFrozen(exception.context)).toBe(true);
  });
});
