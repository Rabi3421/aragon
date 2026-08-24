import {
  isValidEmail,
  sanitizeVerificationCode,
} from '../src/utils/validation';

describe('validation', () => {
  test.each([
    ['alex@example.com', true],
    [' alex@example.com ', true],
    ['alex@example', false],
    ['alex @example.com', false],
    ['', false],
  ])('validates %p as %p', (email, expected) => {
    expect(isValidEmail(email)).toBe(expected);
  });

  test('keeps only the first six verification-code digits', () => {
    expect(sanitizeVerificationCode('1a2-345678')).toBe('123456');
  });
});
