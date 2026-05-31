import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  accent?: boolean;
}

export function MetricCard({ title, value, icon: Icon, trend, accent }: MetricCardProps) {
  return (
    <div
      className="group rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-accent/30 hover:shadow-[var(--shadow-card)]"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-text">{value}</p>
          {trend && (
            <p className="mt-1 text-xs text-accent">{trend}</p>
          )}
        </div>
        <div
          className={`rounded-lg p-2.5 transition-colors ${
            accent
              ? 'bg-accent/15 text-accent'
              : 'bg-border/50 text-text-secondary group-hover:bg-accent/10 group-hover:text-accent'
          }`}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}
