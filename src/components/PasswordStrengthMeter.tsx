import { getPasswordChecks, getPasswordStrength, type PasswordStrength } from '../utils/validation';

interface PasswordStrengthMeterProps {
  password: string;
}

const strengthColors: Record<PasswordStrength, string> = {
  weak: 'bg-danger',
  fair: 'bg-warning',
  good: 'bg-accent-dim',
  strong: 'bg-success',
};

const strengthLabels: Record<PasswordStrength, string> = {
  weak: 'Weak',
  fair: 'Fair',
  good: 'Good',
  strong: 'Strong',
};

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  if (!password) return null;

  const strength = getPasswordStrength(password);
  const checks = getPasswordChecks(password);
  const filled = { weak: 1, fair: 2, good: 3, strong: 4 }[strength];

  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i <= filled ? strengthColors[strength] : 'bg-border'
            }`}
          />
        ))}
        <span className="ml-2 text-xs font-medium text-text-secondary">
          {strengthLabels[strength]}
        </span>
      </div>
      <ul className="space-y-1">
        {checks.map(({ label, passed }) => (
          <li
            key={label}
            className={`flex items-center gap-2 text-xs transition-colors ${
              passed ? 'text-success' : 'text-text-secondary'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${passed ? 'bg-success' : 'bg-border'}`} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
