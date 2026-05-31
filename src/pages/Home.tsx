import {
  ArrowRight,
  Briefcase,
  CheckSquare,
  FileText,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';

const features = [
  { icon: Briefcase, title: 'Projects', desc: 'Track deadlines and status for every client engagement' },
  { icon: Users, title: 'Clients', desc: 'Keep contact details organized in one place' },
  { icon: CheckSquare, title: 'Tasks', desc: 'Manage to-dos and mark work complete with ease' },
  { icon: FileText, title: 'Invoices', desc: 'Monitor paid and unpaid invoices at a glance' },
];

export function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-bg">
      <div className="auth-glow auth-glow-1" aria-hidden />
      <div className="auth-glow auth-glow-2" aria-hidden />
      <div className="auth-glow auth-glow-3" aria-hidden />
      <div className="auth-grid" aria-hidden />

      {/* Nav */}
      <header className="relative z-10 border-b border-border/60 bg-card/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 lg:px-8">
          <Logo size="sm" linkTo="/" />
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)]"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-20 text-center lg:px-8 lg:py-28">
        <div className="animate-fade-in">
          <div className="mb-8 flex justify-center">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-2xl bg-accent/15 text-accent"
              style={{ boxShadow: 'var(--shadow-glow)' }}
            >
              <Sparkles size={36} />
            </div>
          </div>

          <Logo size="lg" />
          <p className="mx-auto mt-6 max-w-lg text-lg font-medium text-accent">
            Work Smarter, Not Harder
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
            WorkDisk is your all-in-one freelance command center. Manage projects, clients,
            tasks, and invoices from a single beautiful dashboard — built for independent
            professionals who want clarity without complexity.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)]"
            >
              Get Started Free
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-8 py-3.5 text-sm font-semibold text-text transition-all hover:border-accent/40 hover:text-accent"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              Log In
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 border-t border-border/60 bg-card/30 py-20 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-text">
            Everything you need to freelance with confidence
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-text-secondary">
            A clean, focused toolkit designed to keep your work organized and your clients happy.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-[var(--shadow-card)]"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold text-text">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20">
        <div
          className="mx-auto max-w-3xl rounded-2xl border border-border bg-card px-8 py-12 text-center"
          style={{ boxShadow: 'var(--shadow-glow)' }}
        >
          <h2 className="text-2xl font-bold text-text">Ready to take control of your freelance work?</h2>
          <p className="mt-3 text-text-secondary">
            Create your free account and start organizing your projects in minutes.
          </p>
          <Link
            to="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)]"
          >
            Sign Up Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border py-6 text-center text-xs text-text-secondary">
        © {new Date().getFullYear()} WorkDisk. Frontend demo — no backend required.
      </footer>
    </div>
  );
}
