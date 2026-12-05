import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Layers,
  Target,
  SlidersHorizontal,
  Check,
  Sparkles,
  LogIn,
  LayoutDashboard,
  RefreshCw,
  Code2,
  MessageSquare,
  FileText,
  BarChart3,
  Bot,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';
import { DOMAINS, DURATION_PRESETS, SKILL_LEVELS, DAILY_HOURS, PHASE_META } from '../data/domains';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';

const FEATURES_LIST = [
  {
    icon: Layers,
    title: 'Personalized 30–120 Day Curriculum',
    desc: 'Structured 4-phase roadmap across 14 engineering & analytics tracks tailored to your skill level and daily pace.',
  },
  {
    icon: Code2,
    title: 'Coding Practice Arena',
    desc: 'Domain-specific coding challenges with sample inputs, complexity hints, and persistent solution scratchpad.',
  },
  {
    icon: MessageSquare,
    title: 'Interview & Aptitude Studio',
    desc: 'Technical Q&A banks, STAR behavioral drafts, timed 10-minute mock interviews, and Quantitative/Logical/Verbal quizzes.',
  },
  {
    icon: FileText,
    title: 'ATS Resume & Project Builder',
    desc: 'Resume optimization checklist, XYZ impact bullet generator, capstone deliverables, and multi-page PDF roadmap export.',
  },
  {
    icon: Bot,
    title: 'CareerBuddy Mentor',
    desc: 'Context-aware placement chatbot available instantly for both guests and registered students.',
  },
  {
    icon: ShieldCheck,
    title: 'Guest-First, Sync Anytime',
    desc: 'Start immediately without an account. Create an account later to sync your roadmap, quizzes, and history across devices.',
  },
];

export default function LandingPage() {
  const { user, roadmap, generating, generateRoadmap, logout } = useAuth();
  const { navigate } = useRouter();

  const [durationDays, setDurationDays] = useState(90);
  const [selectedDomain, setSelectedDomain] = useState('Software Engineer');
  const [skillLevel, setSkillLevel] = useState('Intermediate');
  const [dailyHours, setDailyHours] = useState('2 Hours');
  const [error, setError] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const runGeneration = async () => {
    setError('');
    try {
      const created = await generateRoadmap({
        domain: selectedDomain,
        duration_days: Number(durationDays) || 90,
        skill_level: skillLevel,
        daily_hours: dailyHours,
      });
      if (created) {
        navigate('/dashboard');
      }
    } catch (err) {
      if (import.meta.env.DEV) {
        console.log('[CAREERPATH 90 Generate Error]', err);
      }
      setError(err.message || 'Unable to generate roadmap right now. Please try again.');
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    await runGeneration();
  };

  return (
    <div id="home" className="min-h-screen bg-black text-white bg-grid-mono flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#303030] bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#303030] bg-white text-black font-display text-xs font-extrabold tracking-tighter transition-transform group-hover:scale-105">
              90
            </div>
            <div>
              <span className="font-display text-sm font-extrabold tracking-widest text-white">
                CAREERPATH 90
              </span>
              <span className="ml-2 hidden rounded-full border border-[#303030] bg-[#181818] px-2.5 py-0.5 text-[10px] font-medium text-neutral-300 md:inline-block">
                Placement Operating System
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="text-xs font-medium text-neutral-300 transition-colors hover:text-white"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="text-xs font-medium text-neutral-300 transition-colors hover:text-white"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="text-xs font-medium text-neutral-300 transition-colors hover:text-white"
            >
              About
            </button>
          </nav>

          {/* Right CTA Buttons */}
          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                {roadmap && (
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="btn-primary text-xs py-2 px-4"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    Open Dashboard
                  </button>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="btn-secondary text-xs py-2 px-3.5"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                {roadmap && (
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="text-xs font-medium text-neutral-300 underline-offset-4 hover:text-white hover:underline mr-1"
                  >
                    Resume Guest Roadmap
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => navigate('/signin')}
                  className="btn-secondary text-xs py-2 px-4"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('generator')}
                  className="btn-primary text-xs py-2 px-4"
                >
                  Get Started
                </button>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg border border-[#303030] bg-[#181818] p-2 text-white md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-[#303030] bg-[#0a0a0a] px-4 py-4 space-y-3 md:hidden">
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => scrollToSection('home')}
                className="rounded-lg px-3 py-2 text-left text-xs font-medium text-neutral-200 hover:bg-[#181818]"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('features')}
                className="rounded-lg px-3 py-2 text-left text-xs font-medium text-neutral-200 hover:bg-[#181818]"
              >
                Features
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="rounded-lg px-3 py-2 text-left text-xs font-medium text-neutral-200 hover:bg-[#181818]"
              >
                About
              </button>
            </div>
            <div className="flex flex-col gap-2 border-t border-[#303030] pt-3">
              {user ? (
                <>
                  {roadmap && (
                    <button
                      type="button"
                      onClick={() => navigate('/dashboard')}
                      className="btn-primary text-xs py-2.5 w-full"
                    >
                      Open Dashboard
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={logout}
                    className="btn-secondary text-xs py-2.5 w-full"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  {roadmap && (
                    <button
                      type="button"
                      onClick={() => navigate('/dashboard')}
                      className="btn-secondary text-xs py-2.5 w-full"
                    >
                      Resume Guest Roadmap
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigate('/signin')}
                    className="btn-secondary text-xs py-2.5 w-full"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('generator')}
                    className="btn-primary text-xs py-2.5 w-full"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto flex-1 max-w-7xl w-full px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#181818] px-4 py-1.5 text-[11px] font-medium tracking-wider text-neutral-200">
            <Sparkles className="h-3.5 w-3.5 text-white" />
            NO LOGIN REQUIRED TO START · 14 SPECIALIZED DOMAINS
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.06]">
            Your Career. Your Roadmap.{' '}
            <span className="underline decoration-neutral-500 decoration-2 underline-offset-8">
              Zero Friction.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            Generate your personalized 30, 60, 90, or 120-day placement roadmap in seconds. Practice coding, aptitude, and interviews right away—save to an account only when you want to.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('generator')}
              className="btn-primary px-7 py-3.5 text-sm"
            >
              Build My Roadmap Now
              <ArrowRight className="h-4 w-4" />
            </button>
            {roadmap ? (
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="btn-secondary px-6 py-3.5 text-sm"
              >
                <LayoutDashboard className="h-4 w-4" />
                Open Active Dashboard
              </button>
            ) : (
              <button
                type="button"
                onClick={() => scrollToSection('features')}
                className="btn-secondary px-6 py-3.5 text-sm"
              >
                Explore Features
              </button>
            )}
          </div>
        </motion.div>

        {/* Guest Roadmap Generator Form */}
        <motion.form
          id="generator"
          onSubmit={handleGenerate}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto mt-14 scroll-mt-24 max-w-5xl rounded-3xl border border-[#303030] bg-[#181818] p-6 shadow-2xl sm:p-10"
        >
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#303030] pb-6 sm:flex-row sm:items-center">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
                Instant Guest Generator
              </div>
              <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-white">
                Configure Your Placement Blueprint
              </h2>
              <p className="mt-1 text-xs text-neutral-400">
                No sign-up needed. Generate and launch your interactive dashboard immediately.
              </p>
            </div>
            <div className="rounded-xl border border-[#303030] bg-[#111111] px-4 py-2.5 text-xs text-neutral-300">
              Preview: <span className="font-bold text-white">{durationDays} Days</span> ·{' '}
              <span className="font-bold text-white">{selectedDomain}</span>
            </div>
          </div>

          <div className="space-y-8">
            {/* 1. Career Domain */}
            <div>
              <label className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-300">
                <Layers className="h-3.5 w-3.5 text-white" />
                1. Select Career Domain
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {DOMAINS.map((dom) => {
                  const active = selectedDomain === dom.id;
                  return (
                    <button
                      type="button"
                      key={dom.id}
                      onClick={() => setSelectedDomain(dom.id)}
                      className={`group rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-white bg-white text-black'
                          : 'border-[#303030] bg-[#111111] text-white hover:border-neutral-500 hover:bg-[#141414]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-sm font-semibold ${active ? 'text-black' : 'text-white'}`}>
                          {dom.name}
                        </span>
                        <div
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? 'border-black bg-black text-white'
                              : 'border-[#444444] group-hover:border-white'
                          }`}
                        >
                          {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                        </div>
                      </div>
                      <p className={`mt-1.5 text-[11px] leading-relaxed ${active ? 'text-neutral-700' : 'text-neutral-400'}`}>
                        {dom.tagline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Preparation Duration: 30, 60, 90, 120 days */}
            <div>
              <label className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-300">
                <Clock className="h-3.5 w-3.5 text-white" />
                2. Select Preparation Duration
              </label>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {DURATION_PRESETS.map((item) => {
                  const active = durationDays === item.value;
                  return (
                    <button
                      type="button"
                      key={item.value}
                      onClick={() => setDurationDays(item.value)}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-white bg-white text-black'
                          : 'border-[#303030] bg-[#111111] text-white hover:border-neutral-500'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">{item.label}</span>
                        {active && <Check className="h-4 w-4 text-black" />}
                      </div>
                      <div className={`mt-1 text-[11px] ${active ? 'text-neutral-700' : 'text-neutral-400'}`}>
                        {item.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Skill Level & 4. Daily Study Hours */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div>
                <label className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-300">
                  <Target className="h-3.5 w-3.5 text-white" />
                  3. Select Skill Level
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {SKILL_LEVELS.map((lvl) => {
                    const active = skillLevel === lvl.id;
                    return (
                      <button
                        type="button"
                        key={lvl.id}
                        onClick={() => setSkillLevel(lvl.id)}
                        className={`rounded-2xl border p-3.5 text-left transition-all ${
                          active
                            ? 'border-white bg-white text-black'
                            : 'border-[#303030] bg-[#111111] text-white hover:border-neutral-500'
                        }`}
                      >
                        <div className="text-xs font-bold">{lvl.label}</div>
                        <div className={`mt-1 text-[10px] leading-snug ${active ? 'text-neutral-700' : 'text-neutral-400'}`}>
                          {lvl.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-300">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-white" />
                  4. Select Daily Study Hours
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {DAILY_HOURS.map((hr) => {
                    const active = dailyHours === hr.id;
                    return (
                      <button
                        type="button"
                        key={hr.id}
                        onClick={() => setDailyHours(hr.id)}
                        className={`rounded-2xl border p-3.5 text-left transition-all ${
                          active
                            ? 'border-white bg-white text-black'
                            : 'border-[#303030] bg-[#111111] text-white hover:border-neutral-500'
                        }`}
                      >
                        <div className="text-xs font-bold">{hr.label}</div>
                        <div className={`mt-1 text-[10px] leading-snug ${active ? 'text-neutral-700' : 'text-neutral-400'}`}>
                          {hr.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex flex-col justify-between gap-3 rounded-xl border border-red-500/60 bg-red-950/30 px-4 py-3 text-xs text-red-200 sm:flex-row sm:items-center"
              >
                <span>{error}</span>
                <button
                  type="button"
                  disabled={generating}
                  onClick={runGeneration}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-neutral-200 disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${generating ? 'animate-spin' : ''}`} />
                  {generating ? 'Retrying...' : 'Retry'}
                </button>
              </div>
            )}

            {/* Primary CTA */}
            <div className="flex flex-col items-center justify-between gap-4 border-t border-[#303030] pt-6 sm:flex-row">
              <div className="text-xs text-neutral-400">
                Includes {durationDays} daily modules, coding arena, interview prep, aptitude quizzes, CareerBuddy mentor & PDF export.
              </div>
              <button type="submit" className="btn-primary w-full px-8 py-4 text-sm tracking-wide sm:w-auto">
                GENERATE MY ROADMAP
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.form>

        {/* Features Section */}
        <section id="features" className="mx-auto mt-24 scroll-mt-24 max-w-6xl">
          <div className="mb-10 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
              Platform Capabilities
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Everything Required to Clear Campus Placements
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-neutral-400 sm:text-sm">
              Every module works immediately in Guest mode and syncs seamlessly to PostgreSQL if you create an account.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES_LIST.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="card-mono p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#111111]">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-white">{feat.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* About & 4-Phase Architecture Section */}
        <section id="about" className="mx-auto mt-24 scroll-mt-24 max-w-6xl">
          <div className="rounded-3xl border border-[#303030] bg-[#181818] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#303030] pb-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
                  About CAREERPATH 90
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                  Built Around a Proven Four-Phase Placement Architecture
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                  Instead of scattered tutorials, CAREERPATH 90 sequences your preparation across four focused stages—taking you from core CS fundamentals to shipped projects and final mock interviews.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-300">
                <BarChart3 className="h-4 w-4 text-white" />
                <span>Guest-ready & Account-syncable</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PHASE_META.map((phase) => (
                <div key={phase.phaseNumber} className="rounded-2xl border border-[#303030] bg-[#111111] p-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-white">{phase.code}</span>
                    <span className="rounded-md border border-[#303030] bg-[#181818] px-2 py-0.5 text-neutral-300">
                      {phase.rangeLabel}
                    </span>
                  </div>
                  <div className="mt-3 font-display text-sm font-bold tracking-tight text-white">
                    {phase.title}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#303030] bg-[#0a0a0a] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-neutral-400 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-white text-[10px] font-extrabold text-black">
              90
            </span>
            <span className="font-semibold tracking-wider text-white">CAREERPATH 90</span>
            <span className="text-neutral-500">· Campus Placement Platform</span>
          </div>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => scrollToSection('home')} className="hover:text-white">
              Home
            </button>
            <button type="button" onClick={() => scrollToSection('features')} className="hover:text-white">
              Features
            </button>
            <button type="button" onClick={() => scrollToSection('about')} className="hover:text-white">
              About
            </button>
            {!user && (
              <button type="button" onClick={() => navigate('/signin')} className="hover:text-white">
                Sign In
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
