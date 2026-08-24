export abstract class DomainException extends Error {
  readonly context: Readonly<Record<string, unknown>>;

  protected constructor(
    readonly code: string,
    context: Readonly<Record<string, unknown>> = {},
  ) {
    super(code);
    this.name = new.target.name;
    this.context = Object.freeze({ ...context });
  }
}
