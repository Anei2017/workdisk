interface StatusBadgeProps {
  status: string;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'accent';
}

const variants: Record<string, string> = {
  default: 'bg-border/60 text-text-secondary',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/15 text-warning',
  danger: 'bg-danger/15 text-danger',
  accent: 'bg-accent/15 text-accent',
};

export function StatusBadge({ status, variant = 'default' }: StatusBadgeProps) {
  const label = status.replace(/_/g, ' ');
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${variants[variant]}`}
    >
      {label}
    </span>
  );
}

export function projectStatusVariant(status: string): StatusBadgeProps['variant'] {
  return status === 'active' ? 'accent' : 'success';
}

export function taskStatusVariant(status: string): StatusBadgeProps['variant'] {
  return status === 'DONE' ? 'success' : 'warning';
}

export function invoiceStatusVariant(status: string): StatusBadgeProps['variant'] {
  return status === 'paid' ? 'success' : 'danger';
}
