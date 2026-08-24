import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { DomainException, DomainExceptionType } from './domain.exception';

@Catch(DomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainException, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const status = this.toHttpStatus(exception.type);

    response.status(status).json({
      statusCode: status,
      code: exception.code,
    });
  }

  private toHttpStatus(type: DomainExceptionType): HttpStatus {
    switch (type) {
      case DomainExceptionType.InvalidInput:
        return HttpStatus.BAD_REQUEST;
      case DomainExceptionType.NotFound:
        return HttpStatus.NOT_FOUND;
      default:
        return assertNever(type);
    }
  }
}

function assertNever(value: never): never {
  throw new TypeError(`Unsupported domain exception type: ${String(value)}`);
}
