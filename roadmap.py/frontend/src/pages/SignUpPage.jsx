import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { hasGuestData } from '../services/progressService';

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function getPasswordStrength(pw) {
  if (!pw) return { score: 0, label: '' };
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Za-z]/.test(pw) && /\d/.test(pw)) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) score += 1;
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  return { score, label: labels[Math.max(0, score - 1)] || 'Too short' };
}

export default function SignUpPage() {
  const { signup, roadmap } = useAuth();
  const { navigate } = useRouter();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const strength = getPasswordStrength(password);
  const hasGuest = hasGuestData();

  const validate = () => {
    const errs = {};
    if (fullName.trim().length < 2) {
      errs.fullName = 'Full name must be at least 2 characters.';
    }
    if (!EMAIL_RE.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (password.length < 8) {
      errs.password = 'Password must be at least 8 characters.';
    } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      errs.password = 'Password must include at least one letter and one number.';
    }
    if (confirmPassword !== password) {
      errs.confirmPassword = 'Passwords do not match.';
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
      await signup(fullName.trim(), email.trim(), password);
      navigate(hasGuest || roadmap ? '/dashboard' : '/');
    } catch (err) {
      setSubmitError(err.message || 'Unable to create your account right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create Free Account"
      subtitle={
        hasGuest
          ? 'Your existing guest roadmap, completed days, and quiz scores will be saved automatically.'
          : 'Save multiple roadmaps, track quiz & learning history, and sync progress across devices.'
      }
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
          <label htmlFor="signup-name" className="mb-1.5 block text-xs font-medium text-neutral-300">
            Full Name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-neutral-500" />
            <input
              id="signup-name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: '' }));
              }}
              placeholder="Aarav Sharma"
              className="input-mono pl-10"
              required
            />
          </div>
          {fieldErrors.fullName && <p className="mt-1.5 text-[11px] text-red-300">{fieldErrors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="signup-email" className="mb-1.5 block text-xs font-medium text-neutral-300">
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-neutral-500" />
            <input
              id="signup-email"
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
          <label htmlFor="signup-password" className="mb-1.5 block text-xs font-medium text-neutral-300">
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-neutral-500" />
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
              }}
              placeholder="Min 8 chars, letter + number"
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
          {password && (
            <div className="mt-2 flex items-center gap-2">
              <div className="grid flex-1 grid-cols-4 gap-1">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1 rounded-full ${
                      strength.score >= step ? 'bg-white' : 'bg-[#303030]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-medium text-neutral-400">{strength.label}</span>
            </div>
          )}
          {fieldErrors.password && <p className="mt-1.5 text-[11px] text-red-300">{fieldErrors.password}</p>}
        </div>

        <div>
          <label htmlFor="signup-confirm" className="mb-1.5 block text-xs font-medium text-neutral-300">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-neutral-500" />
            <input
              id="signup-confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (fieldErrors.confirmPassword) setFieldErrors((p) => ({ ...p, confirmPassword: '' }));
              }}
              placeholder="Re-enter your password"
              className="input-mono pl-10"
              required
            />
          </div>
          {fieldErrors.confirmPassword && (
            <p className="mt-1.5 text-[11px] text-red-300">{fieldErrors.confirmPassword}</p>
          )}
        </div>

        <button type="submit" disabled={submitting} className="btn-primary w-full mt-2">
          {submitting ? 'Creating Account...' : 'Create Account'}
          {!submitting && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      <div className="mt-6 space-y-3 border-t border-[#303030] pt-5 text-center text-xs text-neutral-400">
        <div>
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/signin')}
            className="font-semibold text-white underline-offset-4 hover:underline"
          >
            Sign In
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
