import React from 'react';
import { Lock, LogIn, UserPlus, ArrowLeft } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

export default function RegisteredOnlyGuard({
  title = 'Account Feature',
  description = 'Sign in or create a free account to unlock saved roadmaps, cross-device sync, quiz history, and personalized analytics.',
  onBack,
}) {
  const { navigate } = useRouter();

  return (
    <div className="mx-auto my-8 max-w-xl rounded-3xl border border-[#303030] bg-[#181818] p-8 text-center">
      <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#303030] bg-[#111111]">
        <Lock className="h-5 w-5 text-white" />
      </div>
      <h2 className="font-display text-xl font-bold text-white">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-neutral-400">{description}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => navigate('/signup')} className="btn-primary text-xs">
          <UserPlus className="h-3.5 w-3.5" />
          Create Free Account
        </button>
        <button type="button" onClick={() => navigate('/signin')} className="btn-secondary text-xs">
          <LogIn className="h-3.5 w-3.5" />
          Sign In
        </button>
      </div>

      {onBack && (
        <div className="mt-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Guest Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
