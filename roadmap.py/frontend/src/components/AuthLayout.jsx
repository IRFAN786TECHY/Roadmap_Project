import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

export default function AuthLayout({ title, subtitle, children }) {
  const { navigate } = useRouter();

  return (
    <div className="min-h-screen bg-black text-white bg-grid-mono flex flex-col justify-between px-4 py-8 sm:px-6">
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#303030] bg-white text-black font-display text-xs font-extrabold">
            90
          </div>
          <span className="font-display text-sm font-extrabold tracking-widest text-white">
            CAREERPATH 90
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#303030] bg-[#181818] px-3.5 py-2 text-xs font-medium text-neutral-300 transition-colors hover:border-white hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </button>
      </div>

      {/* Card */}
      <main className="mx-auto my-10 w-full max-w-md rounded-3xl border border-[#303030] bg-[#181818] p-7 shadow-2xl sm:p-9">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white">{title}</h1>
          {subtitle && <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{subtitle}</p>}
        </div>
        {children}
      </main>

      <footer className="mx-auto w-full max-w-5xl text-center text-[11px] text-neutral-500">
        Guest progress on this device is automatically preserved and synced when you sign in.
      </footer>
    </div>
  );
}
