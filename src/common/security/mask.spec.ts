import { mask } from './mask';

describe('mask', () => {
  it('지정한 앞뒤 문자만 남기고 나머지를 마스킹한다', () => {
    // given
    const value = 'sample-value';

    // when
    const result = mask(value, {
      visiblePrefixLength: 2,
      visibleSuffixLength: 3,
    });

    // then
    expect(result).toBe('sa*******lue');
  });

  it('빈 문자열은 그대로 반환한다', () => {
    // given
    const value = '';

    // when
    const result = mask(value, {
      visiblePrefixLength: 0,
      visibleSuffixLength: 0,
    });

    // then
    expect(result).toBe('');
  });

  it('한 글자도 가릴 수 없는 설정은 거부한다', () => {
    // given
    const value = 'short';
    const options = {
      visiblePrefixLength: 2,
      visibleSuffixLength: 3,
    };

    // when
    const action = () => mask(value, options);

    // then
    expect(action).toThrow(RangeError);
  });
});
