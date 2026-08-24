import { ArgumentsHost, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { DomainExceptionFilter } from './domain-exception.filter';
import { DomainException, DomainExceptionType } from './domain.exception';

class TestDomainException extends DomainException {
  constructor(type: DomainExceptionType) {
    super('TEST_ERROR', type);
  }
}

describe('DomainExceptionFilter', () => {
  it.each([
    [DomainExceptionType.InvalidInput, HttpStatus.BAD_REQUEST],
    [DomainExceptionType.NotFound, HttpStatus.NOT_FOUND],
  ])('%s 예외를 HTTP %s 응답으로 변환한다', (type, expectedStatus) => {
    // given
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const response = { status } as unknown as Response;
    const host = {
      switchToHttp: () => ({
        getResponse: () => response,
      }),
    } as ArgumentsHost;
    const filter = new DomainExceptionFilter();

    // when
    filter.catch(new TestDomainException(type), host);

    // then
    expect(status).toHaveBeenCalledWith(expectedStatus);
    expect(json).toHaveBeenCalledWith({
      statusCode: expectedStatus,
      code: 'TEST_ERROR',
    });
  });
});
