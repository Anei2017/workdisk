const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | null {
  if (!email.trim()) return 'Email is required';
  if (!EMAIL_REGEX.test(email.trim())) return 'Please enter a valid email address';
  return null;
}

export type PasswordStrength = 'weak' | 'fair' | 'good' | 'strong';

export interface PasswordCheck {
  label: string;
  passed: boolean;
}

export function getPasswordChecks(password: string): PasswordCheck[] {
  return [
    { label: 'At least 8 characters', passed: password.length >= 8 },
    { label: 'One uppercase letter', passed: /[A-Z]/.test(password) },
    { label: 'One lowercase letter', passed: /[a-z]/.test(password) },
    { label: 'One number', passed: /\d/.test(password) },
  ];
}

export function getPasswordStrength(password: string): PasswordStrength {
  const checks = getPasswordChecks(password);
  const passed = checks.filter((c) => c.passed).length;
  if (passed <= 1) return 'weak';
  if (passed === 2) return 'fair';
  if (passed === 3) return 'good';
  return 'strong';
}

export function validatePassword(password: string): string | null {
  if (!password) return 'Password is required';
  const checks = getPasswordChecks(password);
  const failed = checks.filter((c) => !c.passed);
  if (failed.length > 0) return 'Password does not meet strength requirements';
  return null;
}
