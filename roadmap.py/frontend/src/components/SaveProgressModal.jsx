import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookmarkCheck, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';

export default function SaveProgressModal() {
  const { user, saveModalOpen, setSaveModalOpen } = useAuth();
  const { navigate } = useRouter();

  // Logged-in users never see this modal
  if (user) return null;

  return (
    <AnimatePresence>
      {saveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="save-modal-title">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSaveModalOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[#303030] bg-[#181818] p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSaveModalOpen(false)}
              className="absolute right-5 top-5 rounded-lg p-1.5 text-neutral-400 hover:bg-[#222222] hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#303030] bg-[#111111]">
              <BookmarkCheck className="h-5 w-5 text-white" />
            </div>

            <h2 id="save-modal-title" className="font-display text-xl font-bold tracking-tight text-white">
              Don&apos;t lose your placement progress!
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-neutral-300">
              Create a free account to save your roadmap and continue your learning journey anytime.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSaveModalOpen(false);
                  navigate('/signup');
                }}
                className="btn-primary w-full py-3 text-xs"
              >
                <UserPlus className="h-4 w-4" />
                Create Free Account
              </button>

              <button
                type="button"
                onClick={() => {
                  setSaveModalOpen(false);
                  navigate('/signin');
                }}
                className="btn-secondary w-full py-3 text-xs"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </button>

              <button
                type="button"
                onClick={() => setSaveModalOpen(false)}
                className="w-full rounded-xl py-2.5 text-xs font-medium text-neutral-400 transition-colors hover:bg-[#222222] hover:text-white"
              >
                Continue as Guest
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
