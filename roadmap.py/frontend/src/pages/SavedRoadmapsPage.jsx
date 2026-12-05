import React from 'react';
import { Check, Layers, Plus, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import RegisteredOnlyGuard from '../components/RegisteredOnlyGuard';

export default function SavedRoadmapsPage({ onNavigate }) {
  const { user, allRoadmaps, activateRoadmap } = useAuth();
  const { navigate } = useRouter();

  if (!user) {
    return (
      <RegisteredOnlyGuard
        title="Saved Roadmaps Require an Account"
        description="As a guest, your current roadmap is saved in this browser. Create a free account or sign in to store and switch between multiple roadmaps across devices."
        onBack={() => onNavigate('overview')}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#303030] pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
            Account Library
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            Saved Roadmaps ({allRoadmaps.length})
          </h1>
          <p className="mt-1 text-xs text-neutral-400">
            Switch between your saved placement tracks without losing any progress.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/#generator')}
          className="btn-primary text-xs self-start sm:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          Generate New Roadmap
        </button>
      </div>

      {allRoadmaps.length === 0 ? (
        <div className="card-mono p-10 text-center">
          <Layers className="mx-auto h-8 w-8 text-neutral-500" />
          <p className="mt-3 text-sm font-semibold text-white">No saved roadmaps yet</p>
          <p className="mt-1 text-xs text-neutral-400">
            Generate your first personalized roadmap to start tracking daily progress.
          </p>
          <button
            type="button"
            onClick={() => navigate('/#generator')}
            className="btn-primary mt-5 text-xs"
          >
            Create Roadmap <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allRoadmaps.map((rm) => {
            const pct = rm.duration_days ? Math.round((rm.completed_days / rm.duration_days) * 100) : 0;
            return (
              <div
                key={rm.id}
                className={`rounded-2xl border p-5 transition-all ${
                  rm.is_active
                    ? 'border-white bg-[#181818]'
                    : 'border-[#303030] bg-[#111111] hover:border-neutral-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-white">{rm.domain}</span>
                  {rm.is_active && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-black">
                      <Check className="h-3 w-3" /> Active
                    </span>
                  )}
                </div>

                <div className="mt-2 text-xs text-neutral-400">
                  {rm.duration_days} Days · {rm.skill_level} · {rm.daily_hours}/day
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] text-neutral-300">
                    <span>Progress</span>
                    <span>
                      {rm.completed_days}/{rm.duration_days} days ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-black border border-[#303030]">
                    <div className="h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#303030] pt-3">
                  <span className="text-[11px] text-neutral-500">
                    {new Date(rm.created_at).toLocaleDateString()}
                  </span>
                  {rm.is_active ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('roadmap')}
                      className="text-xs font-semibold text-white underline-offset-4 hover:underline"
                    >
                      Open Track →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={async () => {
                        await activateRoadmap(rm.id);
                        onNavigate('overview');
                      }}
                      className="rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold text-black hover:bg-neutral-200"
                    >
                      Activate
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
