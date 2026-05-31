import type { ReactNode } from 'react';
import { Logo } from './Logo';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg px-4 py-12">
      {/* Radial glow layers */}
      <div className="auth-glow auth-glow-1" aria-hidden />
      <div className="auth-glow auth-glow-2" aria-hidden />
      <div className="auth-glow auth-glow-3" aria-hidden />
      <div className="auth-grid" aria-hidden />

      <div className="relative z-10 w-full max-w-md animate-fade-in">
        <div className="mb-8 flex justify-center">
          <Logo size="md" linkTo="/" />
        </div>

        <div
          className="rounded-2xl border border-border bg-card/90 p-8 backdrop-blur-sm"
          style={{ boxShadow: 'var(--shadow-card), var(--shadow-glow)' }}
        >
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-text">{title}</h1>
            {subtitle && (
              <p className="mt-2 text-sm text-text-secondary">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
