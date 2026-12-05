import React, { useState } from 'react';
import { User, RefreshCw, Layers, Check, BookmarkCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { DOMAINS, SKILL_LEVELS, DAILY_HOURS } from '../data/domains';
import { api } from '../api/client';

export default function SettingsPage({ onNavigate }) {
  const {
    user,
    setUser,
    roadmap,
    allRoadmaps,
    activateRoadmap,
    generateRoadmap,
    logout,
    setSaveModalOpen,
  } = useAuth();
  const { navigate } = useRouter();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [profileMsg, setProfileMsg] = useState('');

  const [domain, setDomain] = useState(roadmap?.domain || 'Software Engineer');
  const [durationDays, setDurationDays] = useState(roadmap?.duration_days || 90);
  const [skillLevel, setSkillLevel] = useState(roadmap?.skill_level || 'Intermediate');
  const [dailyHours, setDailyHours] = useState(roadmap?.daily_hours || '2 Hours');
  const [regenLoading, setRegenLoading] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileMsg('');
    const updated = await api.updateProfile({ full_name: fullName.trim() });
    setUser(updated);
    setProfileMsg('Profile saved to database.');
  };

  const handleCreateRoadmap = async (e) => {
    e.preventDefault();
    setRegenLoading(true);
    try {
      await generateRoadmap({
        domain,
        duration_days: Number(durationDays) || 90,
        skill_level: skillLevel,
        daily_hours: dailyHours,
      });
      onNavigate('roadmap');
    } finally {
      setRegenLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#303030] pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
          Workspace Configuration
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">Settings</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Account Settings or Guest Sync Card */}
        {user ? (
          <form onSubmit={handleSaveProfile} className="card-mono p-6 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-white" />
              <h2 className="text-sm font-semibold text-white">Student Profile</h2>
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-neutral-400">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-mono text-xs"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-neutral-400">Email</label>
              <input type="email" value={user?.email || ''} disabled className="input-mono text-xs opacity-60" />
            </div>

            {profileMsg && <div className="text-xs text-white">{profileMsg}</div>}

            <div className="flex items-center justify-between pt-2">
              <button type="submit" className="btn-primary py-2 px-4 text-xs">
                Save Profile
              </button>
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  navigate('/');
                }}
                className="btn-secondary py-2 px-4 text-xs"
              >
                Sign Out
              </button>
            </div>
          </form>
        ) : (
          <div className="card-mono p-6 lg:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <BookmarkCheck className="h-4 w-4 text-white" />
                <h2 className="text-sm font-semibold text-white">Guest Mode Active</h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                Your roadmap, completed days, coding attempts, and quiz scores are currently saved in this browser&apos;s localStorage. Create a free account or sign in anytime to back them up and sync across devices.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button type="button" onClick={() => setSaveModalOpen(true)} className="btn-primary py-2 px-4 text-xs">
                Save My Progress
              </button>
              <button type="button" onClick={() => navigate('/signin')} className="btn-secondary py-2 px-4 text-xs">
                Sign In
              </button>
            </div>
          </div>
        )}

        {/* Generate / Switch Domain */}
        <form onSubmit={handleCreateRoadmap} className="card-mono p-6 lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4 text-white" />
            <h2 className="text-sm font-semibold text-white">Generate New Personalized Roadmap</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-neutral-400">Target Domain</label>
              <select value={domain} onChange={(e) => setDomain(e.target.value)} className="input-mono text-xs">
                {DOMAINS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-neutral-400">Duration (Days)</label>
              <select
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="input-mono text-xs"
              >
                {[30, 60, 90, 120].map((d) => (
                  <option key={d} value={d}>
                    {d} Days
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-neutral-400">Skill Level</label>
              <select value={skillLevel} onChange={(e) => setSkillLevel(e.target.value)} className="input-mono text-xs">
                {SKILL_LEVELS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-neutral-400">Daily Learning Hours</label>
              <select value={dailyHours} onChange={(e) => setDailyHours(e.target.value)} className="input-mono text-xs">
                {DAILY_HOURS.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" disabled={regenLoading} className="btn-primary text-xs">
            {regenLoading ? 'Generating...' : 'Generate & Switch Active Roadmap'}
          </button>
        </form>
      </div>

      {/* Saved Roadmaps History (Registered Users) */}
      {user && (
        <div className="card-mono p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-white" />
            <h2 className="text-sm font-semibold text-white">Your Saved Roadmaps ({allRoadmaps.length})</h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {allRoadmaps.map((rm) => (
              <div
                key={rm.id}
                className={`rounded-xl border p-4 ${
                  rm.is_active ? 'border-white bg-[#141414]' : 'border-[#303030] bg-[#111111]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{rm.domain}</span>
                  {rm.is_active && (
                    <span className="inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 text-[10px] font-bold text-black">
                      <Check className="h-3 w-3" /> Active
                    </span>
                  )}
                </div>
                <div className="mt-1 text-[11px] text-neutral-400">
                  {rm.duration_days} Days · {rm.skill_level} · {rm.daily_hours}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-neutral-500">
                    {rm.completed_days}/{rm.duration_days} completed
                  </span>
                  {!rm.is_active && (
                    <button
                      type="button"
                      onClick={async () => {
                        await activateRoadmap(rm.id);
                        onNavigate('overview');
                      }}
                      className="text-xs font-semibold text-white underline-offset-4 hover:underline"
                    >
                      Activate →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
