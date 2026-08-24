export enum DomainExceptionType {
  InvalidInput = 'INVALID_INPUT',
  NotFound = 'NOT_FOUND',
}

export abstract class DomainException extends Error {
  readonly context: Readonly<Record<string, unknown>>;

  protected constructor(
    readonly code: string,
    readonly type: DomainExceptionType,
    context: Readonly<Record<string, unknown>> = {},
  ) {
    super(code);
    this.name = new.target.name;
    this.context = Object.freeze({ ...context });
  }
}
