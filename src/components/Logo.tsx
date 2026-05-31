import { HardDrive } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  linkTo?: string;
}

const sizes = {
  sm: { icon: 20, title: 'text-base', tagline: 'text-[10px]' },
  md: { icon: 24, title: 'text-xl', tagline: 'text-xs' },
  lg: { icon: 32, title: 'text-3xl', tagline: 'text-sm' },
};

export function Logo({ size = 'md', showTagline = false, linkTo }: LogoProps) {
  const s = sizes[size];

  const content = (
    <div className="flex items-center gap-3">
      <div
        className="flex items-center justify-center rounded-xl bg-accent/15 text-accent transition-shadow hover:shadow-[var(--shadow-glow)]"
        style={{ width: s.icon + 16, height: s.icon + 16 }}
      >
        <HardDrive size={s.icon} />
      </div>
      <div>
        <span className={`font-bold tracking-tight text-text ${s.title}`}>WorkDisk</span>
        {showTagline && (
          <p className={`text-text-secondary ${s.tagline}`}>Freelance Dashboard</p>
        )}
      </div>
    </div>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} className="inline-block transition-opacity hover:opacity-90">
        {content}
      </Link>
    );
  }

  return content;
}
