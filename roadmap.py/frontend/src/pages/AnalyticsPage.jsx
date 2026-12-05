import React, { useEffect, useState } from 'react';
import { Award, Flame, CheckCircle2, TrendingUp, History, HelpCircle } from 'lucide-react';
import CircularProgress from '../components/CircularProgress';
import WeeklyChart from '../components/WeeklyChart';
import RegisteredOnlyGuard from '../components/RegisteredOnlyGuard';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';

export default function AnalyticsPage({ roadmap, analytics, onNavigate }) {
  const { user } = useAuth();
  const [historyData, setHistoryData] = useState({ quiz_history: [], learning_history: [] });

  useEffect(() => {
    let active = true;
    if (!user) return;
    api
      .getLearningHistory()
      .then((res) => {
        if (active && res) setHistoryData(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user]);

  if (!user) {
    return (
      <RegisteredOnlyGuard
        title="Personalized Analytics & History"
        description="Your live guest progress ring and 7-day chart are visible on Overview. Create a free account or sign in to unlock full quiz history, learning timeline logs, and cross-device analytics."
        onBack={() => onNavigate && onNavigate('overview')}
      />
    );
  }

  if (!roadmap) return null;

  const days = roadmap.days || [];
  const totalDays = roadmap.duration_days || days.length;
  const completedDays = days.filter((d) => d.is_completed).length;
  const overallPct = totalDays ? Math.round((completedDays / totalDays) * 100) : 0;

  const readinessScore = analytics?.placement_readiness_score ?? 0;
  const breakdown = analytics?.readiness_breakdown || {
    roadmap_pct: overallPct,
    coding_pct: 0,
    technical_pct: 0,
    aptitude_pct: 0,
    resume_pct: 0,
    mock_pct: 0,
  };

  const phases = [1, 2, 3, 4].map((num) => {
    const pDays = days.filter((d) => d.phase_number === num);
    const done = pDays.filter((d) => d.is_completed).length;
    return {
      num,
      name: pDays[0]?.phase_name || `Phase ${num}`,
      done,
      total: pDays.length,
      pct: pDays.length ? Math.round((done / pDays.length) * 100) : 0,
    };
  });

  const pillars = [
    { label: 'Roadmap Execution (35%)', value: breakdown.roadmap_pct },
    { label: 'Coding Challenges (20%)', value: breakdown.coding_pct },
    { label: 'Technical Q&A (15%)', value: breakdown.technical_pct },
    { label: 'Aptitude Accuracy (10%)', value: breakdown.aptitude_pct },
    { label: 'Resume Readiness (10%)', value: breakdown.resume_pct },
    { label: 'Mock Interviews (10%)', value: breakdown.mock_pct },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-[#303030] pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
          Telemetry &amp; Placement Readiness
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
          Personalized Analytics &amp; History
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Placement Readiness Score */}
        <div className="card-mono flex flex-col items-center justify-between p-6 lg:col-span-4">
          <div className="w-full flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Placement Readiness Score</h2>
              <p className="text-[11px] text-neutral-500">Composite campus interview index</p>
            </div>
            <Award className="h-4 w-4 text-white" />
          </div>

          <CircularProgress
            percentage={readinessScore}
            size={176}
            strokeWidth={11}
            label="Readiness"
            sublabel={readinessScore >= 75 ? 'Interview Ready' : readinessScore >= 40 ? 'Building Momentum' : 'Early Stage'}
          />

          <div className="mt-5 w-full grid grid-cols-2 gap-2 border-t border-[#303030] pt-4 text-center">
            <div className="rounded-xl border border-[#303030] bg-[#111111] p-2.5">
              <div className="flex items-center justify-center gap-1 text-[10px] uppercase text-neutral-500">
                <Flame className="h-3 w-3" /> Streak
              </div>
              <div className="mt-0.5 font-display text-base font-bold text-white">
                {analytics?.current_streak ?? 0} Days
              </div>
            </div>
            <div className="rounded-xl border border-[#303030] bg-[#111111] p-2.5">
              <div className="flex items-center justify-center gap-1 text-[10px] uppercase text-neutral-500">
                <CheckCircle2 className="h-3 w-3" /> Roadmap
              </div>
              <div className="mt-0.5 font-display text-base font-bold text-white">{overallPct}%</div>
            </div>
          </div>
        </div>

        {/* Readiness Breakdown */}
        <div className="card-mono p-6 lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Readiness Pillars</h2>
              <p className="text-[11px] text-neutral-500">Weighted score across all preparation modules</p>
            </div>
            <TrendingUp className="h-4 w-4 text-neutral-400" />
          </div>

          <div className="space-y-4">
            {pillars.map((p) => (
              <div key={p.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-neutral-300">{p.label}</span>
                  <span className="font-mono font-semibold text-white">{Math.round(p.value || 0)}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#111111] border border-[#303030]">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.round(p.value || 0))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phase Completion + Weekly Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-mono p-6 lg:col-span-6 space-y-4">
          <h2 className="text-sm font-semibold text-white">Phase-by-Phase Progress</h2>
          <div className="space-y-3">
            {phases.map((ph) => (
              <div key={ph.num} className="rounded-xl border border-[#303030] bg-[#111111] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">
                    PHASE 0{ph.num} – {ph.name}
                  </span>
                  <span className="text-neutral-400">
                    {ph.done}/{ph.total} days ({ph.pct}%)
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black border border-[#303030]">
                  <div className="h-full rounded-full bg-white" style={{ width: `${ph.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-mono p-6 lg:col-span-6">
          <h2 className="text-sm font-semibold text-white">7-Day Completion Velocity</h2>
          <p className="mt-0.5 text-[11px] text-neutral-500">Milestones completed per day this week</p>
          <div className="mt-4">
            <WeeklyChart data={analytics?.weekly_progress || []} />
          </div>
        </div>
      </div>

      {/* Quiz History + Learning History */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-mono p-6 lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-white" />
            <h2 className="text-sm font-semibold text-white">
              Quiz History ({historyData.quiz_history?.length || 0})
            </h2>
          </div>

          {!historyData.quiz_history?.length ? (
            <div className="rounded-xl border border-[#303030] bg-[#111111] p-5 text-xs text-neutral-400">
              No aptitude quiz attempts recorded yet.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {historyData.quiz_history.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between rounded-xl border border-[#303030] bg-[#111111] px-4 py-3 text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">{q.category} Aptitude</div>
                    <div className="text-[11px] text-neutral-500">
                      {new Date(q.created_at).toLocaleString()}
                    </div>
                  </div>
                  <span className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-black">
                    {q.score}/{q.total} ({q.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-mono p-6 lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-white" />
            <h2 className="text-sm font-semibold text-white">
              Learning History ({historyData.learning_history?.length || 0})
            </h2>
          </div>

          {!historyData.learning_history?.length ? (
            <div className="rounded-xl border border-[#303030] bg-[#111111] p-5 text-xs text-neutral-400">
              Complete roadmap days, coding challenges, or mock interviews to build your learning history.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {historyData.learning_history.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-[#303030] bg-[#111111] px-4 py-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white">{ev.title}</span>
                    {ev.domain && (
                      <span className="rounded border border-[#303030] px-2 py-0.5 text-[10px] text-neutral-400">
                        {ev.domain}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] text-neutral-500">
                    {new Date(ev.created_at).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
