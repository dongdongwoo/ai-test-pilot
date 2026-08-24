export interface MaskOptions {
  visiblePrefixLength: number;
  visibleSuffixLength: number;
  maskCharacter?: string;
}

export function mask(value: string, options: MaskOptions): string {
  if (value.length === 0) {
    return value;
  }

  const {
    visiblePrefixLength,
    visibleSuffixLength,
    maskCharacter = '*',
  } = options;

  validateLength(visiblePrefixLength, 'visiblePrefixLength');
  validateLength(visibleSuffixLength, 'visibleSuffixLength');

  const characters = Array.from(value);
  const visibleLength = visiblePrefixLength + visibleSuffixLength;

  if (visibleLength >= characters.length) {
    throw new RangeError('Masking must hide at least one character');
  }

  if (Array.from(maskCharacter).length !== 1) {
    throw new RangeError('maskCharacter must be exactly one character');
  }

  const prefix = characters.slice(0, visiblePrefixLength);
  const suffix =
    visibleSuffixLength === 0
      ? []
      : characters.slice(characters.length - visibleSuffixLength);
  const hiddenLength = characters.length - visibleLength;

  return [
    ...prefix,
    ...Array<string>(hiddenLength).fill(maskCharacter),
    ...suffix,
  ].join('');
}

function validateLength(value: number, name: string): void {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`${name} must be a non-negative integer`);
  }
}
