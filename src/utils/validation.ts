const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (value: string): boolean =>
  EMAIL_PATTERN.test(value.trim());

export const sanitizeVerificationCode = (value: string): string =>
  value.replace(/\D/g, '').slice(0, 6);
