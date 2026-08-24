import {
  DomainException,
  DomainExceptionType,
} from '../common/errors/domain.exception';

export enum OrderErrorCode {
  ValueNotPositive = 'ORDER_VALUE_NOT_POSITIVE',
  NotFound = 'ORDER_NOT_FOUND',
}

export class OrderValueNotPositiveException extends DomainException {
  constructor(field: 'unitPrice' | 'quantity') {
    super(OrderErrorCode.ValueNotPositive, DomainExceptionType.InvalidInput, {
      field,
    });
  }
}

export class OrderNotFoundException extends DomainException {
  constructor(orderId: string) {
    super(OrderErrorCode.NotFound, DomainExceptionType.NotFound, { orderId });
  }
}
