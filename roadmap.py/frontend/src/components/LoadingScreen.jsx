import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({
  title = 'Architecting Your Placement Roadmap',
  subtitle = 'Synthesizing daily topics, exercises, interview prompts, and projects...',
}) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md px-6">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-[#111111] p-8 text-center">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-700 bg-[#181818]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
          className="h-5 w-5 rounded-full border-2 border-[#303030] border-t-white"
        />
      </div>
      <h3 className="font-display text-lg font-semibold tracking-tight text-white">{title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-neutral-400">{subtitle}</p>
      <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-neutral-900">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          className="h-full w-1/2 rounded-full bg-white"
        />
      </div>
      </div>
    </div>
  );
}
