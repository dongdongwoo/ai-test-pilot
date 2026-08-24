export type FixtureFactory<T extends object> = (overrides?: Partial<T>) => T;

export function createFixtureFactory<T extends object>(
  defaults: () => T,
): FixtureFactory<T> {
  return (overrides = {}) => ({
    ...defaults(),
    ...overrides,
  });
}
