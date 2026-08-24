import { createFixtureFactory } from './create-fixture';

interface TestFixture {
  id: string;
  status: 'active' | 'inactive';
}

describe('createFixtureFactory', () => {
  it('기본값에 테스트별 재정의 값을 합성한다', () => {
    // given
    const fixture = createFixtureFactory<TestFixture>(() => ({
      id: 'resource-123',
      status: 'active',
    }));

    // when
    const result = fixture({ status: 'inactive' });

    // then
    expect(result).toEqual({
      id: 'resource-123',
      status: 'inactive',
    });
  });

  it('호출할 때마다 새로운 fixture를 생성한다', () => {
    // given
    const fixture = createFixtureFactory<TestFixture>(() => ({
      id: 'resource-123',
      status: 'active',
    }));

    // when
    const first = fixture();
    const second = fixture();

    // then
    expect(first).not.toBe(second);
    expect(first).toEqual(second);
  });
});
