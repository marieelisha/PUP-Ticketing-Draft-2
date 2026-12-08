'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Ticket,
  GraduationCap,
  Megaphone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useTixKo } from '@/components/TixKoProvider';
import { StationShell } from '@/components/StationShell';
import {
  BarcodeStrip,
  BranchDot,
  CurvedStitchedPocket,
  EventPhoto,
  PerforationDivider,
} from '@/components/TicketUI';
import { BRANCHES, BranchCode, EVENT_PHOTOS } from '@/lib/tixko-data';

export function StationGate() {
  const router = useRouter();
  const { events, profile, authenticateGate, setActiveBranch } = useTixKo();

  const [role, setRole] = useState<'student' | 'organizer'>(profile.role);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState(profile.fullName);
  const [homeBranch, setHomeBranch] = useState<BranchCode>(profile.homeBranch);
  const [email, setEmail] = useState(
    profile.role === 'organizer' ? profile.orgEmail : profile.email
  );
  const [password, setPassword] = useState('iskolar2026');
  const [showPassword, setShowPassword] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const branchCounts = useMemo(() => {
    const published = events.filter((e) => e.status === 'PUBLISHED');
    return {
      M: published.filter((e) => e.branch === 'M').length,
      Q: published.filter((e) => e.branch === 'Q').length,
      T: published.filter((e) => e.branch === 'T').length,
      S: published.filter((e) => e.branch === 'S').length,
    };
  }, [events]);

  const handleRoleChange = (nextRole: 'student' | 'organizer') => {
    setRole(nextRole);
    setEmail(nextRole === 'student' ? profile.email : profile.orgEmail);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    authenticateGate({
      role,
      mode,
      fullName,
      email,
      homeBranch,
    });
    if (role === 'organizer') {
      router.push('/organizer');
    } else {
      router.push('/');
    }
  };

  const handleBranchQuickJump = (branch: BranchCode) => {
    setActiveBranch(branch);
    router.push('/');
  };

  const submitLabel =
    role === 'student'
      ? mode === 'signin'
        ? 'Enter Departure Board'
        : 'Issue Iskolar Pass'
      : mode === 'signin'
        ? 'Open Control Tower'
        : 'Register Organizer Station';

  return (
    <StationShell mode="gate" footerRight="MIND THE CAPACITY">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
        {/* Left: Headline + Curved-Lip Stitched Glass Folder Pocket + Branch Strip */}
        <section className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-medium text-light-primary">
              ALL PUP BRANCHES • ZERO GOOGLE FORMS
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-light-on-background text-balance">
              One transit pass for every PUP campus event.
            </h1>
            <p className="text-base text-light-on-surface-variant max-w-prose">
              Discover seminars, workshops, and performances across Sta. Mesa, Quezon City,
              Taguig, and San Juan with instant seat-locked reference codes.
            </p>
          </div>

          {/* True Curved-Lip Translucent Stitched Glass Folder Pocket */}
          <div className="relative pt-2">
            <div className="mx-8 -mb-8 rounded-t-2xl overflow-hidden border border-white/60 shadow-md relative h-16">
              <EventPhoto
                src={EVENT_PHOTOS[1].url}
                alt="Tanghalang PUP Acoustic Night"
              />
              <div className="absolute inset-0 bg-station-ink/85 px-4 pt-2 flex items-start justify-between gap-2">
                <span className="font-headline text-sm font-semibold text-on-station-ink truncate">
                  Tanghalang PUP • Acoustic Night
                </span>
                <span className="font-mono text-xs text-signal-yellow tabular-nums shrink-0">
                  DEC 14
                </span>
              </div>
            </div>

            <div className="mx-4 -mb-8 rounded-t-2xl overflow-hidden border border-white/70 shadow-lg relative h-16">
              <EventPhoto
                src={EVENT_PHOTOS[2].url}
                alt="Taguig Robotics & PCB Lab"
              />
              <div className="absolute inset-0 bg-station-ink/85 px-5 pt-2 flex items-start justify-between gap-2">
                <span className="font-headline text-base font-semibold text-on-station-ink truncate">
                  Taguig Robotics &amp; PCB Lab
                </span>
                <span className="font-mono text-xs text-signal-yellow tabular-nums shrink-0">
                  DEC 16
                </span>
              </div>
            </div>

            <CurvedStitchedPocket>
              <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/40 shrink-0">
                      <EventPhoto
                        src={EVENT_PHOTOS[0].url}
                        alt="CCIS Tech Summit"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-white/85 block">
                        Centralized Campus Wallet
                      </span>
                      <span className="font-headline text-xl font-bold text-white tabular-nums">
                        4 Branches • Live Slots
                      </span>
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                    <Ticket className="w-5 h-5 text-white" aria-hidden="true" />
                  </span>
                </div>

                <div className="border-t border-dashed border-white/35 pt-3 flex items-center justify-between">
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-station-ink/25 text-white">
                    INSTANT TXK-CODE
                  </span>
                  <span className="font-mono text-xs text-signal-yellow">
                    0 OVERBOOKINGS
                  </span>
                </div>
              </div>
            </CurvedStitchedPocket>
          </div>

          {/* Compact Live Branch Departure Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(['M', 'Q', 'T', 'S'] as BranchCode[]).map((code) => {
              const info = BRANCHES[code];
              const count = branchCounts[code];
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleBranchQuickJump(code)}
                  className={`text-left bg-white/85 backdrop-blur-xl rounded-xl border border-white ${info.topAccentClass} p-3 shadow-sm flex flex-col gap-1 hover:shadow-md transition-shadow`}
                >
                  <div className="flex items-center gap-1.5">
                    <BranchDot branch={code} size="sm" />
                    <span className="text-xs font-semibold text-light-on-surface-variant whitespace-nowrap truncate">
                      {info.shortName}
                    </span>
                  </div>
                  <span className="font-headline text-base font-semibold text-light-on-surface tabular-nums">
                    {count} {count === 1 ? 'Event' : 'Events'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Folder-Tab + Ticket-Notched Frosted Glass Station Gate Card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="lg:col-span-6 flex flex-col"
        >
          <div className="inline-flex items-center gap-2 self-start ml-4 px-4 py-1.5 rounded-t-xl bg-white/85 backdrop-blur-xl border border-b-0 border-white">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary" />
            <span className="font-mono text-xs font-medium text-light-on-surface">
              GATE 01 • PASSENGER ACCESS
            </span>
          </div>

          <div className="bg-white/85 backdrop-blur-xl text-light-on-surface rounded-2xl rounded-tl-none border border-white shadow-xl overflow-hidden flex flex-col">
            <div className="p-6 md:p-7 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                    Station Gate
                  </h2>
                  <span className="text-sm text-light-on-surface-variant">
                    Sign in or issue a new campus pass
                  </span>
                </div>
                <span
                  className={`font-mono text-xs font-medium px-3 py-1 rounded-full ${
                    role === 'student'
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'bg-light-secondary-container text-light-on-secondary-container'
                  }`}
                >
                  {role === 'student' ? 'STUDENT' : 'ORGANIZER'}
                </span>
              </div>

              {/* Role Switcher */}
              <div
                className="grid grid-cols-2 gap-1.5 p-1 bg-light-surface-container/80 rounded-full border border-light-outline-variant/60"
                role="tablist"
                aria-label="Account role"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === 'student'}
                  onClick={() => handleRoleChange('student')}
                  className={`py-2 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-colors duration-100 whitespace-nowrap ${
                    role === 'student'
                      ? 'bg-station-ink text-on-station-ink'
                      : 'bg-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>PUP Student</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === 'organizer'}
                  onClick={() => handleRoleChange('organizer')}
                  className={`py-2 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-colors duration-100 whitespace-nowrap ${
                    role === 'organizer'
                      ? 'bg-station-ink text-on-station-ink'
                      : 'bg-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Event Organizer</span>
                </button>
              </div>

              {/* Mode Tabs */}
              <div className="flex gap-5 border-b border-light-outline-variant/60 pb-2.5">
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className={`text-sm font-semibold pb-1 transition-colors ${
                    mode === 'signin'
                      ? 'text-light-primary border-b-2 border-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className={`text-sm font-semibold pb-1 transition-colors ${
                    mode === 'signup'
                      ? 'text-light-primary border-b-2 border-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  Issue New Pass
                </button>
              </div>

              {/* Form */}
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {mode === 'signup' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-light-on-surface">
                        Full Name
                      </span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Mikaela Santos"
                        className="w-full px-4 py-2.5 rounded-lg bg-white/90 text-light-on-surface border border-light-outline-variant text-sm focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-light-on-surface">
                        Home Branch
                      </span>
                      <select
                        value={homeBranch}
                        onChange={(e) => setHomeBranch(e.target.value as BranchCode)}
                        className="w-full px-4 py-2.5 rounded-lg bg-white/90 text-light-on-surface border border-light-outline-variant text-sm focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                      >
                        <option value="M">PUP Sta. Mesa</option>
                        <option value="Q">PUP Quezon City</option>
                        <option value="T">PUP Taguig</option>
                        <option value="S">PUP San Juan</option>
                      </select>
                    </label>
                  </div>
                )}

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-light-on-surface">
                    {role === 'student' ? 'PUP Webmail' : 'Organizer Email'}
                  </span>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 absolute left-3.5 text-light-on-surface-variant" aria-hidden="true" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        role === 'student'
                          ? 'mikaela.santos@iskolarngbayan.pup.edu.ph'
                          : 'ccis.council@pup.edu.ph'
                      }
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/90 text-light-on-surface border border-light-outline-variant text-sm focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  <span className="text-xs text-light-on-surface-variant">
                    {role === 'student'
                      ? 'Verified @iskolarngbayan.pup.edu.ph unlocks cross-branch passes.'
                      : 'Colleges, student orgs, and verified external partners.'}
                  </span>
                </label>

                <label className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-light-on-surface">
                      Passcode
                    </span>
                    <button
                      type="button"
                      onClick={() => setResetNotice(true)}
                      className="text-xs font-semibold text-light-primary hover:underline"
                    >
                      Forgot passcode?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 absolute left-3.5 text-light-on-surface-variant" aria-hidden="true" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      className="w-full pl-10 pr-12 py-2.5 rounded-lg bg-white/90 text-light-on-surface border border-light-outline-variant text-sm focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </label>

                {resetNotice && (
                  <div className="p-3 rounded-lg bg-light-primary-container text-light-on-primary-container text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Passcode reset instructions sent to {email || 'your PUP webmail'}.</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-1 w-full inline-flex items-center justify-between px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity shadow-md"
                >
                  <span>{submitLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <PerforationDivider />

            <div className="px-6 md:px-7 py-3.5 bg-light-surface-container-low/70 flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-light-on-surface-variant">
                GATE 01 • INSTANT SEAT LOCK
              </span>
              <BarcodeStrip height="h-5" />
            </div>
          </div>
        </motion.section>
      </div>
    </StationShell>
  );
}
