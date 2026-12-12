import { describe, expect, it } from 'vitest';
import { isScrolled } from './scroll';

describe('isScrolled', () => {
  it('is false at the top and at the threshold', () => {
    expect(isScrolled(0)).toBe(false);
    expect(isScrolled(8)).toBe(false);
  });

  it('is true past the threshold', () => {
    expect(isScrolled(9)).toBe(true);
  });

  it('accepts a custom threshold', () => {
    expect(isScrolled(10, 20)).toBe(false);
    expect(isScrolled(21, 20)).toBe(true);
  });
});
