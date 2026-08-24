import { SystemClock } from './system-clock';

describe('SystemClock', () => {
  it('현재 시각을 반환한다', () => {
    // given
    const clock = new SystemClock();
    const before = Date.now();

    // when
    const result = clock.now();

    // then
    const after = Date.now();
    expect(result.getTime()).toBeGreaterThanOrEqual(before);
    expect(result.getTime()).toBeLessThanOrEqual(after);
  });
});
