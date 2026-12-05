import React, { useState, useEffect } from 'react';
import { Code2, CheckCircle2, Eye, EyeOff, Terminal, Play } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { progressService } from '../services/progressService';

export default function CodingPracticePage({ domain, onProgressChange }) {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [code, setCode] = useState('');
  const [showSolution, setShowSolution] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await progressService.getCodingChallenges(domain, Boolean(user));
        if (!active) return;
        setChallenges(res.items || []);
        if (res.items?.length) {
          setActiveId(res.items[0].id);
          setCode(res.items[0].user_code || res.items[0].starter_code || '');
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [domain, user]);

  const current = challenges.find((c) => c.id === activeId) || challenges[0];

  const handleSelect = (item) => {
    setActiveId(item.id);
    setCode(item.user_code || item.starter_code || '');
    setShowSolution(false);
    setFeedback('');
  };

  const handleMarkSolved = async () => {
    if (!current) return;
    setSaving(true);
    setFeedback('');
    try {
      await progressService.solveCodingChallenge(current.id, code, domain, Boolean(user));
      setChallenges((prev) =>
        prev.map((c) => (c.id === current.id ? { ...c, solved: true, user_code: code } : c))
      );
      setFeedback('Solution recorded and Readiness Score updated.');
      if (onProgressChange) onProgressChange();
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="card-mono p-8 text-xs text-neutral-400">Loading coding challenges...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-neutral-900 pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
            Daily Coding Challenge · {domain}
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            Coding Practice Arena
          </h1>
        </div>
        <div className="rounded-xl border border-neutral-800 bg-[#141414] px-4 py-2 text-xs text-neutral-300">
          Solved: <span className="font-bold text-white">{challenges.filter((c) => c.solved).length}</span> /{' '}
          {challenges.length}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Challenge List */}
        <div className="space-y-2.5 lg:col-span-4">
          {challenges.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => handleSelect(ch)}
              className={`w-full rounded-2xl border p-4 text-left transition-all ${
                current?.id === ch.id
                  ? 'border-white bg-[#1f1f1f]'
                  : 'border-[#303030] bg-[#131313] hover:border-neutral-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  {idx === 0 ? "Today's Challenge" : `Challenge 0${idx + 1}`} · {ch.difficulty}
                </span>
                {ch.solved && <CheckCircle2 className="h-4 w-4 text-accent" />}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">{ch.title}</div>
              <div className="mt-1 text-[11px] text-neutral-400">{ch.topic}</div>
            </button>
          ))}
        </div>

        {/* Active Challenge Workspace */}
        {current && (
          <div className="card-mono p-6 lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-900 pb-4">
              <div>
                <span className="rounded-md border border-neutral-700 bg-[#111111] px-2 py-0.5 text-[10px] font-semibold uppercase text-neutral-300">
                  {current.difficulty}
                </span>
                <h2 className="mt-2 font-display text-xl font-bold text-white">{current.title}</h2>
              </div>
              <button
                onClick={() => setShowSolution((s) => !s)}
                className="btn-secondary py-2 px-3 text-xs"
              >
                {showSolution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showSolution ? 'Hide Reference Approach' : 'Reference Approach'}
              </button>
            </div>

            <p className="text-sm leading-relaxed text-neutral-300">{current.prompt}</p>

            {/* Sample Input / Output */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-neutral-800 bg-[#111111] p-3.5">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  Sample Input
                </div>
                <pre className="mt-1.5 font-mono text-xs text-neutral-200 whitespace-pre-wrap">
                  {current.sample_input}
                </pre>
              </div>
              <div className="rounded-xl border border-neutral-800 bg-[#111111] p-3.5">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  Expected Output
                </div>
                <pre className="mt-1.5 font-mono text-xs text-neutral-200 whitespace-pre-wrap">
                  {current.sample_output}
                </pre>
              </div>
            </div>

            {showSolution && (
              <div className="rounded-xl border border-neutral-700 bg-[#111111] p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white">
                  <Code2 className="h-4 w-4" /> Optimal Approach & Complexity
                </div>
                <p className="text-xs leading-relaxed text-neutral-300">{current.solution_hint}</p>
              </div>
            )}

            {/* Code Editor Scratchpad */}
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-neutral-400">
                <span className="flex items-center gap-1.5 font-medium">
                  <Terminal className="h-3.5 w-3.5" /> Solution Scratchpad
                </span>
                <span>{user ? 'Persisted to your account' : 'Saved locally (Guest mode)'}</span>
              </div>
              <textarea
                rows={10}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                className="w-full rounded-xl border border-neutral-800 bg-[#0b0b0b] p-4 font-mono text-xs leading-relaxed text-neutral-100 outline-none focus:border-accent focus:ring-2 focus:ring-accent/25"
              />
            </div>

            {feedback && (
              <div className="rounded-xl border border-neutral-700 bg-[#111111] px-4 py-2.5 text-xs text-white">
                {feedback}
              </div>
            )}

            <div className="flex items-center justify-end gap-3">
              <button onClick={handleMarkSolved} disabled={saving} className="btn-primary text-xs">
                <Play className="h-3.5 w-3.5" />
                {saving ? 'Saving...' : current.solved ? 'Update Saved Solution ✓' : 'Submit & Mark Solved'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
