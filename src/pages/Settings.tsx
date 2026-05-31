import { Save, User } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { FormField, inputClass } from '../components/Modal';
import { useApp } from '../context/AppContext';

export function Settings() {
  const { profile, updateProfile } = useApp();
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [email, setEmail] = useState(profile.email);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({ displayName, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="animate-fade-in mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Settings</h1>
        <p className="mt-1 text-text-secondary">Manage your profile information</p>
      </div>

      <div
        className="rounded-xl border border-border bg-card p-6"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-2xl font-bold text-accent">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text">{displayName}</h2>
            <p className="text-sm text-text-secondary">{email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <FormField label="Display Name">
            <input
              className={inputClass}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
              placeholder="Your display name"
            />
          </FormField>
          <FormField label="Email">
            <input
              className={inputClass}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="your@email.com"
            />
          </FormField>

          <div className="mt-6 flex items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)]"
            >
              <Save size={16} />
              Save Changes
            </button>
            {saved && (
              <span className="text-sm font-medium text-success animate-fade-in">Profile saved!</span>
            )}
          </div>
        </form>
      </div>

      <div
        className="rounded-xl border border-border bg-card p-6"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="flex items-center gap-3">
          <User size={20} className="text-text-secondary" />
          <div>
            <h3 className="text-sm font-semibold text-text">About WorkDisk</h3>
            <p className="mt-1 text-sm text-text-secondary">
              A freelance dashboard for managing projects, clients, tasks, and invoices.
              All data is stored locally in your browser session.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
