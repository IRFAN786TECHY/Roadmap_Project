import React, { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Save,
  Clock,
  Award,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { progressService } from '../services/progressService';

const TABS = [
  { id: 'technical', label: 'Technical Questions' },
  { id: 'hr', label: 'HR Interview Prep' },
  { id: 'aptitude', label: 'Aptitude Practice' },
  { id: 'mock', label: 'Mock Interview' },
];

export default function InterviewPrepPage({ domain, onProgressChange }) {
  const { user } = useAuth();
  const isAuth = Boolean(user);
  const [activeTab, setActiveTab] = useState('technical');

  // Technical state
  const [techQuestions, setTechQuestions] = useState([]);
  const [techSearch, setTechSearch] = useState('');
  const [techDiff, setTechDiff] = useState('All');
  const [expandedTech, setExpandedTech] = useState({});

  // HR state
  const [hrQuestions, setHrQuestions] = useState([]);
  const [hrDrafts, setHrDrafts] = useState({});
  const [hrSavedId, setHrSavedId] = useState(null);

  // Aptitude state
  const [aptCategory, setAptCategory] = useState('All');
  const [aptQuestions, setAptQuestions] = useState([]);
  const [aptAnswers, setAptAnswers] = useState({});
  const [aptResult, setAptResult] = useState(null);

  // Mock Interview state
  const [mockHistory, setMockHistory] = useState([]);
  const [mockPrompts, setMockPrompts] = useState([]);
  const [mockRoundType, setMockRoundType] = useState('Technical');
  const [mockActive, setMockActive] = useState(false);
  const [mockSeconds, setMockSeconds] = useState(600);
  const [mockNotes, setMockNotes] = useState('');
  const [mockRating, setMockRating] = useState(4);

  useEffect(() => {
    let active = true;
    async function loadAll() {
      const [techRes, hrRes, aptRes, mockRes] = await Promise.allSettled([
        progressService.getTechnicalQuestions(domain, isAuth),
        progressService.getHrQuestions(isAuth),
        progressService.getAptitudeQuiz('All'),
        progressService.getMockInterviews(domain, isAuth),
      ]);
      if (!active) return;
      if (techRes.status === 'fulfilled') setTechQuestions(techRes.value.items || []);
      if (hrRes.status === 'fulfilled') {
        const items = hrRes.value.items || [];
        setHrQuestions(items);
        const drafts = {};
        items.forEach((it) => {
          drafts[it.id] = it.user_answer || '';
        });
        setHrDrafts(drafts);
      }
      if (aptRes.status === 'fulfilled') setAptQuestions(aptRes.value.items || []);
      if (mockRes.status === 'fulfilled') {
        setMockHistory(mockRes.value.history || []);
        setMockPrompts(mockRes.value.prompts || []);
      }
    }
    loadAll();
    return () => {
      active = false;
    };
  }, [domain, isAuth]);

  useEffect(() => {
    if (!mockActive) return;
    const id = setInterval(() => {
      setMockSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [mockActive]);

  const handleToggleTech = async (qId) => {
    await progressService.toggleTechnicalQuestion(qId, isAuth);
    setTechQuestions((prev) => prev.map((q) => (q.id === qId ? { ...q, practiced: !q.practiced } : q)));
    if (onProgressChange) onProgressChange();
  };

  const handleSaveHr = async (qId) => {
    await progressService.saveHrAnswer(qId, hrDrafts[qId] || '', isAuth);
    setHrSavedId(qId);
    setTimeout(() => setHrSavedId(null), 2000);
    if (onProgressChange) onProgressChange();
  };

  const handleAptCategory = async (cat) => {
    setAptCategory(cat);
    setAptAnswers({});
    setAptResult(null);
    const res = await progressService.getAptitudeQuiz(cat);
    setAptQuestions(res.items || []);
  };

  const handleSubmitAptitude = async () => {
    let correct = 0;
    aptQuestions.forEach((q) => {
      if (aptAnswers[q.id] === q.correct_index) correct += 1;
    });
    const total = aptQuestions.length || 1;
    const res = await progressService.submitAptitudeAttempt(
      {
        category: aptCategory,
        score: correct,
        total,
      },
      isAuth
    );
    setAptResult({ correct, total, percentage: Math.round((correct / total) * 100), saved: res });
    if (onProgressChange) onProgressChange();
  };

  const handleFinishMock = async () => {
    const scorePct = Math.round((mockRating / 5) * 100);
    const created = await progressService.submitMockInterview(
      {
        domain,
        round_type: mockRoundType,
        score: scorePct,
        notes: mockNotes,
        duration_minutes: Math.max(1, Math.round((600 - mockSeconds) / 60)),
      },
      isAuth
    );
    setMockHistory((prev) => [created, ...prev]);
    setMockActive(false);
    setMockNotes('');
    setMockSeconds(600);
    if (onProgressChange) onProgressChange();
  };

  const filteredTech = techQuestions.filter((q) => {
    if (techDiff !== 'All' && q.difficulty !== techDiff) return false;
    if (!techSearch.trim()) return true;
    const hay = `${q.question} ${q.topic} ${q.answer}`.toLowerCase();
    return hay.includes(techSearch.toLowerCase());
  });

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-neutral-900 pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
          Placement Rounds · {domain}
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
          Interview Preparation Studio
        </h1>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === t.id
                ? 'border-white bg-white text-black'
                : 'border-[#303030] bg-[#141414] text-neutral-400 hover:border-white hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: TECHNICAL QUESTIONS */}
      {activeTab === 'technical' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-neutral-900 bg-[#0e0e0e] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-neutral-500" />
              <input
                type="text"
                value={techSearch}
                onChange={(e) => setTechSearch(e.target.value)}
                placeholder="Search technical questions..."
                className="input-mono py-2 pl-10 text-xs"
              />
            </div>
            <div className="flex gap-2">
              {['All', 'Core', 'Intermediate', 'Advanced'].map((d) => (
                <button
                  key={d}
                  onClick={() => setTechDiff(d)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    techDiff === d
                      ? 'border-white bg-white text-black font-semibold'
                      : 'border-[#303030] bg-[#141414] text-neutral-400 hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredTech.map((q) => {
              const open = !!expandedTech[q.id];
              return (
                <div key={q.id} className="card-mono p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => handleToggleTech(q.id)}
                        className="mt-0.5 text-neutral-400 hover:text-white"
                        title="Mark as practiced"
                      >
                        {q.practiced ? (
                          <CheckCircle2 className="h-5 w-5 text-accent" />
                        ) : (
                          <Circle className="h-5 w-5 text-neutral-600" />
                        )}
                      </button>
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                          {q.topic} · {q.difficulty}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-white">{q.question}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => setExpandedTech((p) => ({ ...p, [q.id]: !p[q.id] }))}
                      className="shrink-0 rounded-lg border border-neutral-800 bg-[#111111] px-3 py-1.5 text-[11px] font-medium text-neutral-300 hover:text-white"
                    >
                      {open ? (
                        <span className="inline-flex items-center gap-1">
                          Hide <ChevronUp className="h-3.5 w-3.5" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          Answer <ChevronDown className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </button>
                  </div>
                  {open && (
                    <div className="mt-4 rounded-xl border border-neutral-800 bg-[#111111] p-4 text-xs leading-relaxed text-neutral-300">
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: HR INTERVIEW PREP */}
      {activeTab === 'hr' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-neutral-800 bg-[#111111] p-5 text-xs text-neutral-300">
            <span className="font-semibold text-white">STAR Framework:</span> Structure every behavioral answer with{' '}
            <span className="text-white font-medium">Situation</span> →{' '}
            <span className="text-white font-medium">Task</span> →{' '}
            <span className="text-white font-medium">Action</span> →{' '}
            <span className="text-white font-medium">Result</span> (quantified metric). Your personal drafts are persisted to PostgreSQL.
          </div>

          {hrQuestions.map((hq) => (
            <div key={hq.id} className="card-mono p-5 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                    {hq.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-white">{hq.question}</h3>
                  <p className="mt-1 text-xs text-neutral-400">Tip: {hq.tip}</p>
                </div>
              </div>
              <textarea
                rows={3}
                value={hrDrafts[hq.id] || ''}
                onChange={(e) => setHrDrafts((p) => ({ ...p, [hq.id]: e.target.value }))}
                placeholder="Draft your personalized STAR response..."
                className="input-mono text-xs"
              />
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-neutral-500">
                  {hrSavedId === hq.id ? 'Saved to database ✓' : 'Auto-persisted on save'}
                </span>
                <button onClick={() => handleSaveHr(hq.id)} className="btn-secondary py-1.5 px-3 text-xs">
                  <Save className="h-3.5 w-3.5" /> Save Answer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: APTITUDE PRACTICE */}
      {activeTab === 'aptitude' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {['All', 'Quantitative', 'Logical Reasoning', 'Verbal'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleAptCategory(cat)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    aptCategory === cat
                      ? 'border-white bg-white text-black font-semibold'
                      : 'border-[#303030] bg-[#141414] text-neutral-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {aptResult && (
              <div className="rounded-xl border border-white/40 bg-[#141414] px-4 py-2 text-xs font-semibold text-white">
                Score: {aptResult.correct}/{aptResult.total} ({aptResult.percentage}%)
              </div>
            )}
          </div>

          <div className="space-y-4">
            {aptQuestions.map((aq, idx) => {
              const selected = aptAnswers[aq.id];
              return (
                <div key={aq.id} className="card-mono p-5 space-y-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                    Q{idx + 1} · {aq.category}
                  </div>
                  <div className="text-sm font-semibold text-white">{aq.question}</div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(aq.options || []).map((opt, optIdx) => {
                      const isPicked = selected === optIdx;
                      const isCorrect = aptResult && optIdx === aq.correct_index;
                      const isWrongPicked = aptResult && isPicked && optIdx !== aq.correct_index;
                      return (
                        <button
                          key={optIdx}
                          disabled={!!aptResult}
                          onClick={() => setAptAnswers((p) => ({ ...p, [aq.id]: optIdx }))}
                          className={`rounded-xl border px-4 py-2.5 text-left text-xs transition-all ${
                            isCorrect
                              ? 'border-white bg-white text-black font-semibold'
                              : isWrongPicked
                              ? 'border-neutral-600 bg-neutral-900 text-neutral-400 line-through'
                              : isPicked
                              ? 'border-white bg-white/15 text-white font-semibold'
                              : 'border-[#303030] bg-[#111111] text-neutral-300 hover:border-white/70'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {aptResult && (
                    <div className="rounded-xl border border-neutral-800 bg-[#111111] p-3 text-xs text-neutral-300">
                      <span className="font-semibold text-white">Explanation: </span>
                      {aq.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-end gap-3">
            {aptResult ? (
              <button onClick={() => handleAptCategory(aptCategory)} className="btn-secondary text-xs">
                <RotateCcw className="h-3.5 w-3.5" /> Retake Quiz
              </button>
            ) : (
              <button onClick={handleSubmitAptitude} className="btn-primary text-xs">
                Submit Aptitude Test
              </button>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: MOCK INTERVIEW */}
      {activeTab === 'mock' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="card-mono p-6 lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Simulated Mock Interview</h2>
                <p className="text-xs text-neutral-400">Timed 10-minute structured round with self-evaluation</p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-neutral-800 bg-[#111111] px-3.5 py-2 font-mono text-sm font-bold text-white">
                <Clock className="h-4 w-4 text-neutral-400" />
                {formatTimer(mockSeconds)}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Technical', 'System Design', 'Behavioral / HR'].map((rt) => (
                <button
                  key={rt}
                  onClick={() => setMockRoundType(rt)}
                  disabled={mockActive}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    mockRoundType === rt
                      ? 'border-white bg-white text-black font-semibold'
                      : 'border-[#303030] bg-[#111111] text-neutral-400'
                  }`}
                >
                  {rt}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-neutral-800 bg-[#111111] p-4 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Round Prompts ({mockRoundType})
              </div>
              {(mockPrompts.filter((p) => p.round_type === mockRoundType).length
                ? mockPrompts.filter((p) => p.round_type === mockRoundType)
                : mockPrompts
              ).map((p, i) => (
                <div key={i} className="text-xs text-neutral-200 leading-relaxed">
                  • {p.prompt}
                </div>
              ))}
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-neutral-300">
                Your Spoken Outline / Key Points & Reflection
              </label>
              <textarea
                rows={4}
                value={mockNotes}
                onChange={(e) => setMockNotes(e.target.value)}
                placeholder="Outline your architecture, complexity tradeoffs, or STAR points..."
                className="input-mono text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-400">Self-Rating:</span>
                {[1, 2, 3, 4, 5].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMockRating(r)}
                    className={`h-8 w-8 rounded-lg border text-xs font-bold ${
                      mockRating === r
                        ? 'border-white bg-white text-black'
                        : 'border-[#303030] bg-[#111111] text-neutral-400'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                {!mockActive ? (
                  <button
                    onClick={() => {
                      setMockSeconds(600);
                      setMockActive(true);
                    }}
                    className="btn-primary text-xs"
                  >
                    <Play className="h-3.5 w-3.5" /> Start 10m Round
                  </button>
                ) : (
                  <button onClick={handleFinishMock} className="btn-primary text-xs">
                    Complete & Save Session
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Past Sessions */}
          <div className="card-mono p-6 lg:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <Award className="h-4 w-4 text-white" />
              <h3 className="text-sm font-semibold text-white">Saved Mock Sessions</h3>
            </div>
            {mockHistory.length === 0 ? (
              <div className="rounded-xl border border-neutral-800 bg-[#111111] p-5 text-xs text-neutral-500">
                No mock interviews logged yet. Start a 10-minute round to boost your Readiness Score.
              </div>
            ) : (
              <div className="space-y-3">
                {mockHistory.map((m) => (
                  <div key={m.id} className="rounded-xl border border-neutral-800 bg-[#111111] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">{m.round_type}</span>
                      <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-black">
                        {m.score}%
                      </span>
                    </div>
                    {m.notes && <p className="mt-1.5 text-xs text-neutral-400 line-clamp-2">{m.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
