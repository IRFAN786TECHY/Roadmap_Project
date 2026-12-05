import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { hasGuestData } from '../services/progressService';

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export default function SignInPage() {
  const { signin, roadmap } = useAuth();
  const { navigate } = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!EMAIL_RE.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!password) {
      errs.password = 'Please enter your password.';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const hadGuest = hasGuestData();
      const { migration } = await signin(email.trim(), password, rememberMe);
      if (migration?.status === 'conflict' || hadGuest || roadmap) {
        navigate('/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setSubmitError(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to sync your saved roadmaps, quiz history, and placement analytics across devices."
    >
      {submitError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-500/60 bg-red-950/30 px-4 py-3 text-xs font-medium text-red-200"
        >
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="signin-email" className="mb-1.5 block text-xs font-medium text-neutral-300">
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-neutral-500" />
            <input
              id="signin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
              }}
              placeholder="student@university.edu"
              className="input-mono pl-10"
              required
            />
          </div>
          {fieldErrors.email && <p className="mt-1.5 text-[11px] text-red-300">{fieldErrors.email}</p>}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="signin-password" className="text-xs font-medium text-neutral-300">
              Password
            </label>
            <button
              type="button"
              onClick={() => navigate('/forgot-password')}
              className="text-[11px] font-medium text-neutral-300 underline-offset-4 hover:text-white hover:underline"
            >
              Forgot Password?
            </button>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-neutral-500" />
            <input
              id="signin-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
              }}
              placeholder="Enter your password"
              className="input-mono pl-10 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-3 rounded p-1 text-neutral-400 hover:text-white"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {fieldErrors.password && <p className="mt-1.5 text-[11px] text-red-300">{fieldErrors.password}</p>}
        </div>

        <label className="flex items-center gap-2.5 text-xs text-neutral-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 rounded border-[#303030] bg-[#111111] accent-white"
          />
          Remember me for 30 days
        </label>

        <button type="submit" disabled={submitting} className="btn-primary w-full mt-2">
          {submitting ? 'Signing In...' : 'Sign In'}
          {!submitting && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      <div className="mt-6 space-y-3 border-t border-[#303030] pt-5 text-center text-xs text-neutral-400">
        <div>
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="font-semibold text-white underline-offset-4 hover:underline"
          >
            Create Free Account
          </button>
        </div>
        <div>
          <button
            type="button"
            onClick={() => navigate(roadmap ? '/dashboard' : '/')}
            className="text-neutral-400 underline-offset-4 hover:text-white hover:underline"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
