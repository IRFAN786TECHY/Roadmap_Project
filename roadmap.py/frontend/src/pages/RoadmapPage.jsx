import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  CheckCircle2,
  Circle,
  ChevronRight,
  Code2,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { progressService } from '../services/progressService';

const PHASES = [
  { num: 0, label: 'All Phases' },
  { num: 1, label: 'Phase 01 · Foundation' },
  { num: 2, label: 'Phase 02 · Skill Development' },
  { num: 3, label: 'Phase 03 · Practical Projects' },
  { num: 4, label: 'Phase 04 · Placement Prep' },
];

export default function RoadmapPage({ roadmap, onSelectDay, onToggleDay }) {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [phaseFilter, setPhaseFilter] = useState(0);
  const [statusFilter, setStatusFilter] = useState('all');
  const [downloading, setDownloading] = useState(false);

  const days = roadmap?.days || [];

  const filteredDays = useMemo(() => {
    const q = search.trim().toLowerCase();
    return days.filter((d) => {
      if (phaseFilter !== 0 && d.phase_number !== phaseFilter) return false;
      if (statusFilter === 'completed' && !d.is_completed) return false;
      if (statusFilter === 'pending' && d.is_completed) return false;
      if (!q) return true;
      const hay = [
        `day ${d.day_number}`,
        d.topic,
        d.phase_name,
        d.mini_assignment,
        ...(d.objectives || []),
        ...(d.interview_questions || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [days, search, phaseFilter, statusFilter]);

  const groupedByPhase = useMemo(() => {
    const map = new Map();
    for (const d of filteredDays) {
      if (!map.has(d.phase_number)) {
        map.set(d.phase_number, {
          phase_number: d.phase_number,
          phase_name: d.phase_name,
          items: [],
        });
      }
      map.get(d.phase_number).items.push(d);
    }
    return Array.from(map.values()).sort((a, b) => a.phase_number - b.phase_number);
  }, [filteredDays]);

  if (!roadmap) return null;

  const completedCount = days.filter((d) => d.is_completed).length;

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      const blob = await progressService.downloadRoadmapPdf(roadmap, Boolean(user));
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `CAREERPATH-90-${roadmap.domain.replace(/\s+/g, '-')}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-neutral-900 pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
            Day 1 – Day {roadmap.duration_days} Curriculum
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            {roadmap.domain} Roadmap
          </h1>
          <p className="mt-1 text-xs text-neutral-400">
            {completedCount} of {roadmap.duration_days} days completed · {roadmap.skill_level} · {roadmap.daily_hours}/day
          </p>
        </div>

        <button onClick={handleDownloadPdf} disabled={downloading} className="btn-primary text-xs self-start sm:self-auto">
          <Download className="h-3.5 w-3.5" />
          {downloading ? 'Generating PDF...' : 'Download Roadmap as PDF'}
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-neutral-900 bg-[#0e0e0e] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search topics, objectives, interview questions..."
            className="input-mono py-2.5 pl-10 text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['all', 'pending', 'completed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                statusFilter === st
                  ? 'border-white bg-white text-black font-semibold'
                  : 'border-[#303030] bg-[#141414] text-neutral-400 hover:border-white hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Phase Tabs */}
      <div className="flex flex-wrap gap-2">
        {PHASES.map((p) => (
          <button
            key={p.num}
            onClick={() => setPhaseFilter(p.num)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
              phaseFilter === p.num
                ? 'border-white bg-white text-black font-semibold'
                : 'border-[#303030] bg-[#141414] text-neutral-400 hover:border-white hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Phase Sections & Timeline */}
      {groupedByPhase.length === 0 ? (
        <div className="card-mono p-10 text-center text-sm text-neutral-400">
          No roadmap days match your current search or filter criteria.
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByPhase.map((group) => {
            const allPhaseDays = days.filter((d) => d.phase_number === group.phase_number);
            const firstDay = allPhaseDays[0]?.day_number ?? 1;
            const lastDay = allPhaseDays[allPhaseDays.length - 1]?.day_number ?? 1;
            const phaseDone = allPhaseDays.filter((d) => d.is_completed).length;

            return (
              <section key={group.phase_number} className="space-y-3">
                <div className="flex flex-col justify-between gap-2 rounded-2xl border border-neutral-800/80 bg-[#111111] px-5 py-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
                      PHASE 0{group.phase_number} – {group.phase_name}
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500">
                      Day {firstDay}–{lastDay} · {phaseDone}/{allPhaseDays.length} days completed
                    </div>
                  </div>
                  <div className="h-1.5 w-full max-w-[180px] overflow-hidden rounded-full bg-neutral-900">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-300"
                      style={{
                        width: `${allPhaseDays.length ? Math.round((phaseDone / allPhaseDays.length) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {group.items.map((day) => (
                    <div
                      key={day.day_number}
                      className={`group rounded-2xl border p-5 transition-all ${
                        day.is_completed
                          ? 'border-neutral-700 bg-[#141414] hover:border-accent/60'
                          : 'border-neutral-800/90 bg-[#181818] hover:border-accent/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleDay(day.day_number, !day.is_completed);
                            }}
                            className="mt-0.5 shrink-0 text-neutral-400 hover:text-accent"
                            title={day.is_completed ? 'Mark incomplete' : 'Mark completed'}
                          >
                            {day.is_completed ? (
                              <CheckCircle2 className="h-5 w-5 text-accent" />
                            ) : (
                              <Circle className="h-5 w-5 text-neutral-600 hover:text-accent" />
                            )}
                          </button>
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                              Day {day.day_number} · {day.estimated_hours}
                            </div>
                            <button
                              onClick={() => onSelectDay(day)}
                              className={`mt-0.5 text-left font-display text-sm font-bold tracking-tight transition-colors ${
                                day.is_completed ? 'text-neutral-300' : 'text-white group-hover:text-neutral-200'
                              }`}
                            >
                              {day.topic}
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => onSelectDay(day)}
                          className="shrink-0 rounded-lg border border-neutral-800 bg-[#111111] p-1.5 text-neutral-400 hover:border-neutral-600 hover:text-white"
                          title="Inspect day"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-neutral-400">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="h-3 w-3" /> {(day.objectives || []).length} objectives
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Code2 className="h-3 w-3" /> {(day.coding_exercises || []).length} exercises
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <HelpCircle className="h-3 w-3" /> {(day.interview_questions || []).length} Qs
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-neutral-800/70 pt-3">
                        <button
                          onClick={() => onSelectDay(day)}
                          className="text-xs font-medium link-accent"
                        >
                          View Details →
                        </button>
                        <button
                          onClick={() => onToggleDay(day.day_number, !day.is_completed)}
                          className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all ${
                            day.is_completed
                              ? 'border border-white/50 bg-white/10 text-white hover:bg-white/20'
                              : 'bg-white text-black hover:bg-neutral-200'
                          }`}
                        >
                          {day.is_completed ? 'Completed ✓' : 'Mark as Completed'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
