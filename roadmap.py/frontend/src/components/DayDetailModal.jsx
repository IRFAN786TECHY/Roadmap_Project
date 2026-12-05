import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Circle,
  BookOpen,
  Code2,
  HelpCircle,
  ClipboardCheck,
  ExternalLink,
  Clock,
  ChevronLeft,
  ChevronRight,
  Save,
} from 'lucide-react';

export default function DayDetailModal({
  day,
  totalDays,
  onClose,
  onToggleComplete,
  onNavigateDay,
}) {
  const [notes, setNotes] = useState(day?.user_notes || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNotes(day?.user_notes || '');
  }, [day]);

  if (!day) return null;

  const handleCompleteToggle = async () => {
    setSaving(true);
    try {
      await onToggleComplete(day.day_number, !day.is_completed, notes);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveNotes = async () => {
    setSaving(true);
    try {
      await onToggleComplete(day.day_number, day.is_completed, notes);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-neutral-800 bg-[#0d0d0d]"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-neutral-900 px-6 py-5">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
                <span>PHASE 0{day.phase_number} · {day.phase_name}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {day.estimated_hours}
                </span>
              </div>
              <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white">
                Day {day.day_number}: {day.topic}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigateDay(day.day_number - 1)}
                disabled={day.day_number <= 1}
                className="rounded-lg border border-neutral-800 bg-[#181818] p-2 text-neutral-300 hover:border-neutral-600 disabled:opacity-30"
                title="Previous day"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigateDay(day.day_number + 1)}
                disabled={day.day_number >= totalDays}
                className="rounded-lg border border-neutral-800 bg-[#181818] p-2 text-neutral-300 hover:border-neutral-600 disabled:opacity-30"
                title="Next day"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                onClick={onClose}
                className="rounded-lg border border-neutral-800 bg-[#181818] p-2 text-neutral-400 hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            {/* Learning Objectives */}
            <section className="rounded-2xl border border-neutral-800/80 bg-[#141414] p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                <BookOpen className="h-4 w-4 text-white" />
                Daily Learning Objectives
              </div>
              <ul className="space-y-2">
                {(day.objectives || []).map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Practical Coding Exercises */}
            <section className="rounded-2xl border border-neutral-800/80 bg-[#141414] p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                <Code2 className="h-4 w-4 text-white" />
                Practical Coding Exercises
              </div>
              <div className="space-y-2.5">
                {(day.coding_exercises || []).map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-neutral-800/80 bg-[#181818] px-4 py-3 text-sm text-neutral-200"
                  >
                    <span className="mr-2 font-mono text-xs text-neutral-500">0{idx + 1}.</span>
                    {ex}
                  </div>
                ))}
              </div>
            </section>

            {/* Interview Preparation Questions */}
            <section className="rounded-2xl border border-neutral-800/80 bg-[#141414] p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                <HelpCircle className="h-4 w-4 text-white" />
                Interview Preparation Questions
              </div>
              <div className="space-y-2.5">
                {(day.interview_questions || []).map((q, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-neutral-800/80 bg-[#181818] px-4 py-3 text-sm text-neutral-200"
                  >
                    <span className="mr-2 text-xs font-semibold text-neutral-400">Q{idx + 1}.</span>
                    {q}
                  </div>
                ))}
              </div>
            </section>

            {/* Mini Assignment */}
            <section className="rounded-2xl border border-neutral-800/80 bg-[#141414] p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                <ClipboardCheck className="h-4 w-4 text-white" />
                Mini Assignment
              </div>
              <p className="text-sm leading-relaxed text-neutral-300">{day.mini_assignment}</p>
            </section>

            {/* Recommended Learning Resources */}
            <section className="rounded-2xl border border-neutral-800/80 bg-[#141414] p-5">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                Recommended Learning Resources
              </div>
              <div className="space-y-2">
                {(day.resources || []).map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-neutral-800 bg-[#181818] px-4 py-2.5 text-xs text-neutral-200 transition-colors hover:border-accent hover:text-white"
                  >
                    <div>
                      <span className="font-medium">{res.title}</span>
                      {res.type && (
                        <span className="ml-2 rounded border border-neutral-700 px-1.5 py-0.5 text-[10px] text-neutral-400">
                          {res.type}
                        </span>
                      )}
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 text-neutral-500" />
                  </a>
                ))}
              </div>
            </section>

            {/* Personal Study Notes */}
            <section className="rounded-2xl border border-neutral-800/80 bg-[#141414] p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                  Study Notes
                </span>
                <button
                  onClick={handleSaveNotes}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-[#181818] px-2.5 py-1 text-[11px] font-medium text-neutral-200 hover:border-white/50"
                >
                  <Save className="h-3 w-3" /> Save Notes
                </button>
              </div>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write key takeaways, edge cases, or links to your code..."
                className="input-mono text-xs"
              />
            </section>
          </div>

          {/* Sticky Footer */}
          <div className="flex items-center justify-between border-t border-neutral-900 bg-[#080808] px-6 py-4">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              {day.is_completed ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  <span className="text-white font-medium">Completed</span>
                </>
              ) : (
                <>
                  <Circle className="h-4 w-4 text-neutral-600" />
                  <span>In Progress</span>
                </>
              )}
            </div>
            <button
              onClick={handleCompleteToggle}
              disabled={saving}
              className={day.is_completed ? 'btn-secondary' : 'btn-primary'}
            >
              {day.is_completed ? 'Mark as Incomplete' : 'Mark as Completed'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
