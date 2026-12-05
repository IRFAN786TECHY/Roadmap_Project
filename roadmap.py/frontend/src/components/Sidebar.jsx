import React, { useState } from 'react';
import {
  LayoutDashboard,
  Map,
  CheckSquare,
  Code2,
  MessageSquare,
  FolderGit2,
  FileText,
  BarChart3,
  Layers,
  Settings,
  LogOut,
  LogIn,
  BookmarkCheck,
  Menu,
  X,
  Plus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'roadmap', label: 'My Roadmap', icon: Map },
  { id: 'daily-tasks', label: 'Daily Tasks', icon: CheckSquare },
  { id: 'coding-practice', label: 'Coding Practice', icon: Code2 },
  { id: 'interview-prep', label: 'Interview Preparation', icon: MessageSquare },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'resume-builder', label: 'Resume Builder', icon: FileText },
  { id: 'saved-roadmaps', label: 'Saved Roadmaps', icon: Layers, registeredOnly: true },
  { id: 'analytics', label: 'Progress Analytics', icon: BarChart3, registeredOnly: true },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activePage, onNavigate, onNewRoadmap }) {
  const { user, roadmap, logout, setSaveModalOpen } = useAuth();
  const { navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const sidebarBody = (
    <div className="flex h-full flex-col justify-between bg-[#0a0a0a] border-r border-[#303030] px-4 py-5">
      <div className="overflow-y-auto pr-0.5">
        {/* Brand Logo */}
        <div className="mb-6 flex items-center justify-between px-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#303030] bg-white text-black font-display text-xs font-extrabold tracking-tighter transition-transform group-hover:scale-105">
              90
            </div>
            <div>
              <div className="font-display text-xs font-extrabold tracking-widest text-white">
                CAREERPATH 90
              </div>
              <div className="text-[10px] font-medium uppercase tracking-widest text-neutral-500">
                {user ? 'Synced Account' : 'Guest Workspace'}
              </div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-[#181818] hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Active Domain Pill */}
        {roadmap && (
          <div className="mb-5 rounded-xl border border-[#303030] bg-[#181818] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                Active Track
              </span>
              <span className="rounded-full border border-[#303030] bg-[#111111] px-2 py-0.5 text-[10px] font-semibold text-white">
                {roadmap.duration_days}D
              </span>
            </div>
            <div className="mt-1 truncate text-xs font-semibold text-white">{roadmap.domain}</div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-400">
              <span>{roadmap.skill_level}</span>
              <span>
                {roadmap.completed_days}/{roadmap.duration_days} days
              </span>
            </div>
          </div>
        )}

        {/* Nav Links */}
        <nav className="space-y-1" aria-label="Dashboard sections">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-all ${
                  active
                    ? 'bg-white text-black font-semibold'
                    : 'text-neutral-400 hover:bg-[#181818] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-black' : 'text-neutral-500'}`} />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.registeredOnly && !user && (
                  <span className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                    active ? 'border-black/20 text-black' : 'border-[#303030] text-neutral-500'
                  }`}>
                    Pro
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* New Roadmap Button */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNewRoadmap();
          }}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#303030] bg-[#181818] px-3 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-white hover:bg-[#222222]"
        >
          <Plus className="h-3.5 w-3.5" />
          New Roadmap
        </button>
      </div>

      {/* User / Guest Footer */}
      <div className="mt-5 border-t border-[#303030] pt-4">
        {user ? (
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-white">{user.full_name}</div>
              <div className="truncate text-[11px] text-neutral-500">{user.email}</div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              title="Sign out"
              aria-label="Sign out"
              className="rounded-lg border border-[#303030] bg-[#181818] p-2 text-neutral-400 transition-colors hover:border-white hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSaveModalOpen(true);
              }}
              className="btn-primary w-full py-2.5 text-xs"
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              Save My Progress
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/signin');
              }}
              className="btn-secondary w-full py-2 text-xs"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#303030] bg-black/90 px-4 py-3 backdrop-blur-md lg:hidden">
        <button type="button" onClick={() => handleNav('overview')} className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-black font-display text-xs font-extrabold">
            90
          </div>
          <span className="font-display text-xs font-extrabold tracking-widest text-white">
            CAREERPATH 90
          </span>
        </button>
        <div className="flex items-center gap-2">
          {!user && (
            <button
              type="button"
              onClick={() => setSaveModalOpen(true)}
              className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-black"
            >
              Save Progress
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg border border-[#303030] bg-[#181818] p-2 text-white"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Desktop fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebarBody}</aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 h-full w-72 max-w-[85vw]">{sidebarBody}</div>
        </div>
      )}
    </>
  );
}
