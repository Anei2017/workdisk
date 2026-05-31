import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthDivider, GoogleSignInButton } from '../components/GoogleSignInButton';
import { AuthLayout } from '../components/AuthLayout';
import { FormField, inputClass } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../utils/validation';

export function Login() {
  const { login, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from ?? '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setErrors({});
    setGoogleLoading(true);
    try {
      await signInWithGoogle(rememberMe);
      navigate(from, { replace: true });
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : 'Google sign in failed' });
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = !password ? 'Password is required' : null;
    if (emailError || passwordError) {
      setErrors({ email: emailError ?? undefined, password: passwordError ?? undefined });
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await login(email, password, rememberMe);
      navigate(from, { replace: true });
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : 'Login failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your WorkDisk account">
      <form onSubmit={handleSubmit}>
        {errors.form && (
          <div className="mb-4 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
            {errors.form}
          </div>
        )}

        <GoogleSignInButton
          onClick={handleGoogleSignIn}
          disabled={loading || googleLoading}
          label={googleLoading ? 'Signing in...' : 'Continue with Google'}
        />

        <AuthDivider />

        <FormField label="Email">
          <input
            className={`${inputClass} ${errors.email ? 'border-danger focus:border-danger focus:ring-danger/30' : ''}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            autoComplete="email"
          />
          {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
        </FormField>

        <FormField label="Password">
          <div className="relative">
            <input
              className={`${inputClass} pr-10 ${errors.password ? 'border-danger focus:border-danger focus:ring-danger/30' : ''}`}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary transition-colors hover:text-text"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-danger">{errors.password}</p>}
        </FormField>

        <div className="mb-6 flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-text-secondary">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-border bg-bg accent-accent"
            />
            Remember me
          </label>
          <button
            type="button"
            onClick={() => alert('Password reset is UI-only in this demo. No email will be sent.')}
            className="text-sm font-medium text-accent transition-colors hover:text-accent/80"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading || googleLoading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)] disabled:opacity-60"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          Log In
        </button>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-medium text-accent hover:underline">
            Sign up
          </Link>
        </p>

        <div className="mt-4 rounded-lg border border-border bg-bg/50 px-4 py-3 text-xs text-text-secondary">
          <span className="font-medium text-text">Demo account:</span>{' '}
          demo@workdisk.dev / Demo1234!
        </div>
      </form>
    </AuthLayout>
  );
}
