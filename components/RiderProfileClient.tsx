'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useTixKo } from '@/components/TixKoProvider';
import { StationShell } from '@/components/StationShell';
import {
  BranchDot,
  CurvedStitchedPocket,
  EventPhoto,
  PerforationDivider,
} from '@/components/TicketUI';
import { BRANCHES, BranchCode, EVENT_PHOTOS } from '@/lib/tixko-data';

export function RiderProfileClient() {
  const { profile, tickets, updateProfile } = useTixKo();
  const [roleView, setRoleView] = useState<'student' | 'organizer'>(profile.role);

  const [fullName, setFullName] = useState(profile.fullName);
  const [studentNumber, setStudentNumber] = useState(profile.studentNumber);
  const [collegeProgram, setCollegeProgram] = useState(profile.collegeProgram);
  const [homeBranch, setHomeBranch] = useState<BranchCode>(profile.homeBranch);
  const [accessibleBranches, setAccessibleBranches] = useState<BranchCode[]>(
    profile.accessibleBranches
  );
  const [savedStudent, setSavedStudent] = useState(false);

  const [orgName, setOrgName] = useState(profile.orgName);
  const [orgEmail, setOrgEmail] = useState(profile.orgEmail);
  const [orgCollege, setOrgCollege] = useState(profile.orgCollege);
  const [savedOrg, setSavedOrg] = useState(false);

  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join('') || 'MS';

  const shortProgram = collegeProgram.split('•').pop()?.trim() || 'BSIT 3-1';

  const toggleAccessibleBranch = (code: BranchCode) => {
    const next = accessibleBranches.includes(code)
      ? accessibleBranches.filter((c) => c !== code)
      : [...accessibleBranches, code];
    setAccessibleBranches(next);
    updateProfile({ accessibleBranches: next });
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim() || profile.fullName,
      studentNumber: studentNumber.trim() || profile.studentNumber,
      collegeProgram: collegeProgram.trim() || profile.collegeProgram,
      homeBranch,
      accessibleBranches,
    });
    setSavedStudent(true);
    setTimeout(() => setSavedStudent(false), 2500);
  };

  const handleSaveOrg = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      orgName: orgName.trim() || profile.orgName,
      orgEmail: orgEmail.trim() || profile.orgEmail,
      orgCollege: orgCollege.trim() || profile.orgCollege,
    });
    setSavedOrg(true);
    setTimeout(() => setSavedOrg(false), 2500);
  };

  const recentStamps = tickets.filter((t) => t.status === 'past' || t.status === 'upcoming').slice(0, 3);

  return (
    <StationShell mode="student">
      {/* Page Header + Role Switcher */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs font-medium text-light-primary">
            PASSENGER &amp; ORGANIZER IDENTITY
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-light-on-background">
            Personal Transit Profile
          </h1>
        </div>

        <div
          className="inline-flex p-1 rounded-full bg-white/85 backdrop-blur-xl border border-white shadow-sm self-start"
          role="tablist"
          aria-label="Profile role view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={roleView === 'student'}
            onClick={() => setRoleView('student')}
            className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              roleView === 'student'
                ? 'bg-station-ink text-on-station-ink'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Student Rider
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={roleView === 'organizer'}
            onClick={() => setRoleView('organizer')}
            className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              roleView === 'organizer'
                ? 'bg-station-ink text-on-station-ink'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Organizer Council
          </button>
        </div>
      </section>

      {/* Student Rider Profile View */}
      {roleView === 'student' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 cols: Curved-Lip Stitched Glass ID Folder + Accessible Campuses */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative pt-2">
              <div className="mx-8 -mb-8 rounded-t-2xl overflow-hidden border border-white/60 shadow-md relative h-16">
                <EventPhoto src={EVENT_PHOTOS[0].url} alt="PUP Sta. Mesa Main Campus" />
                <div className="absolute inset-0 bg-station-ink/85 px-4 pt-2 flex items-start justify-between gap-2">
                  <span className="font-headline text-sm font-semibold text-on-station-ink truncate">
                    {BRANCHES[homeBranch].name} • Home Line
                  </span>
                  <span className="font-mono text-xs text-signal-yellow tabular-nums shrink-0">
                    {shortProgram}
                  </span>
                </div>
              </div>

              <div className="mx-4 -mb-8 rounded-t-2xl overflow-hidden border border-white/70 shadow-lg relative h-16">
                <EventPhoto src={EVENT_PHOTOS[3].url} alt="Verified Iskolar Pass" />
                <div className="absolute inset-0 bg-station-ink/85 px-5 pt-2 flex items-start justify-between gap-2">
                  <span className="font-headline text-base font-semibold text-on-station-ink truncate">
                    {studentNumber}
                  </span>
                  <span className="font-mono text-xs text-signal-yellow shrink-0">VERIFIED</span>
                </div>
              </div>

              <CurvedStitchedPocket>
                <div className="px-6 pb-6 pt-2 flex flex-col gap-5">
                  <div className="flex items-center gap-3.5">
                    <span className="w-12 h-12 rounded-full bg-light-secondary text-light-on-secondary inline-flex items-center justify-center font-headline text-lg font-semibold border-2 border-white/50 shrink-0">
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <span className="font-headline text-2xl font-bold text-white block truncate">
                        {fullName}
                      </span>
                      <span className="font-mono text-xs text-white/85 block truncate">
                        {profile.email}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-white/35 pt-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-station-ink/25 text-white">
                      CCIS • {BRANCHES[homeBranch].shortName.toUpperCase()}
                    </span>
                    <span className="font-mono text-xs text-signal-yellow tabular-nums">
                      100% SHOW RATE
                    </span>
                  </div>
                </div>
              </CurvedStitchedPocket>
            </div>

            {/* Folder-Tab Accessible Campus Branches Card */}
            <div className="flex flex-col">
              <div className="inline-flex items-center gap-2 self-start ml-4 px-4 py-1.5 rounded-t-xl bg-white/85 backdrop-blur-xl border border-b-0 border-white">
                <span className="w-2.5 h-2.5 rounded-full bg-light-secondary" />
                <span className="font-mono text-xs font-medium text-light-on-surface">
                  ACCESSIBLE CAMPUS LINES
                </span>
              </div>
              <div className="bg-white/85 backdrop-blur-xl rounded-2xl rounded-tl-none border border-white shadow-lg p-5 flex flex-col gap-3">
                <p className="text-sm text-light-on-surface-variant">
                  Select the PUP branches you are willing to travel to for cross-campus events.
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['M', 'Q', 'T', 'S'] as BranchCode[]).map((code) => {
                    const checked = accessibleBranches.includes(code);
                    return (
                      <label
                        key={code}
                        className={`flex items-center gap-2.5 p-3 rounded-lg bg-light-surface-container-low/80 border cursor-pointer transition-colors ${
                          checked ? 'border-light-primary' : 'border-light-outline-variant/60'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAccessibleBranch(code)}
                          className="rounded text-light-primary focus:ring-light-primary"
                        />
                        <BranchDot branch={code} size="sm" />
                        <span className="text-xs font-semibold text-light-on-surface">
                          {BRANCHES[code].shortName}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Right 7 cols: Folder-Tab Profile Details + Perforated Boarding History */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col">
              <div className="inline-flex items-center gap-2 self-start ml-4 px-4 py-1.5 rounded-t-xl bg-white/85 backdrop-blur-xl border border-b-0 border-white">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary" />
                <span className="font-mono text-xs font-medium text-light-on-surface">
                  STUDENT CREDENTIALS
                </span>
              </div>
              <form
                onSubmit={handleSaveStudent}
                className="bg-white/85 backdrop-blur-xl rounded-2xl rounded-tl-none border border-white shadow-xl overflow-hidden flex flex-col"
              >
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="student-name" className="text-xs font-semibold text-light-on-surface">
                      Full Name
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="student-number" className="text-xs font-semibold text-light-on-surface">
                      Student Number
                    </label>
                    <input
                      id="student-number"
                      type="text"
                      value={studentNumber}
                      onChange={(e) => setStudentNumber(e.target.value)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 font-mono text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="student-college" className="text-xs font-semibold text-light-on-surface">
                      College &amp; Program
                    </label>
                    <input
                      id="student-college"
                      type="text"
                      value={collegeProgram}
                      onChange={(e) => setCollegeProgram(e.target.value)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="student-branch" className="text-xs font-semibold text-light-on-surface">
                      Home Campus Branch
                    </label>
                    <select
                      id="student-branch"
                      value={homeBranch}
                      onChange={(e) => setHomeBranch(e.target.value as BranchCode)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    >
                      <option value="M">M • PUP Sta. Mesa (Main)</option>
                      <option value="Q">Q • PUP Quezon City</option>
                      <option value="T">T • PUP Taguig</option>
                      <option value="S">S • PUP San Juan</option>
                    </select>
                  </div>
                </div>

                <PerforationDivider />

                <div className="px-6 py-4 bg-light-surface-container-low/60 flex items-center justify-between gap-3 flex-wrap">
                  {savedStudent ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-success">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>PASS PREFERENCES SAVED</span>
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-light-on-surface-variant">
                      SYNCED TO ALL BRANCHES
                    </span>
                  )}
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm whitespace-nowrap"
                  >
                    Save Preferences
                  </button>
                </div>
              </form>
            </div>

            {/* Perforated Recent Boarding Stamps */}
            <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white shadow-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-light-outline-variant/60 flex items-center justify-between">
                <h2 className="font-headline text-xl font-semibold text-light-on-surface">
                  Recent Boarding Stamps
                </h2>
                <Link href="/tickets" className="text-xs font-semibold text-light-primary hover:underline">
                  View All Passes
                </Link>
              </div>
              <div className="divide-y divide-light-outline-variant/60">
                {recentStamps.map((stamp) => (
                  <div
                    key={stamp.id}
                    className="px-6 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <BranchDot branch={stamp.branch} size="md" />
                      <div className="min-w-0">
                        <span className="font-headline text-base font-semibold text-light-on-surface block truncate">
                          {stamp.eventTitle}
                        </span>
                        <span className="text-sm text-light-on-surface-variant truncate block">
                          {stamp.venue} • {stamp.shortDate}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs font-medium px-3 py-1 rounded-full shrink-0 ${
                        stamp.status === 'past'
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-light-primary-container text-light-on-primary-container'
                      }`}
                    >
                      {stamp.status === 'past' ? 'BOARDED' : 'UPCOMING'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Organizer Council Profile View */}
      {roleView === 'organizer' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-5 bg-station-ink text-on-station-ink rounded-2xl p-6 shadow-2xl flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-signal-yellow">VERIFIED ORGANIZER</span>
              <span className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-mono text-xs font-medium">
                ACTIVE
              </span>
            </div>
            <div>
              <h2 className="font-headline text-2xl font-bold text-on-station-ink">{orgName}</h2>
              <p className="text-sm text-white/75 mt-1">{orgCollege}</p>
            </div>
            <div className="border-t border-dashed border-white/25 pt-4 flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-white/80">{profile.orgCode}</span>
              <Link
                href="/organizer"
                className="px-4 py-2 rounded-full bg-signal-yellow text-on-signal-yellow text-xs font-semibold hover:opacity-90 whitespace-nowrap"
              >
                Open Control Tower
              </Link>
            </div>
          </aside>

          <form
            onSubmit={handleSaveOrg}
            className="lg:col-span-7 bg-white/85 backdrop-blur-xl rounded-2xl border border-white shadow-xl p-6 flex flex-col gap-5"
          >
            <h2 className="font-headline text-xl font-semibold text-light-on-surface">
              Organization Profile Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="org-name" className="text-xs font-semibold text-light-on-surface">
                  Organization Name
                </label>
                <input
                  id="org-name"
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="org-email" className="text-xs font-semibold text-light-on-surface">
                  Official Contact Email
                </label>
                <input
                  id="org-email"
                  type="email"
                  value={orgEmail}
                  onChange={(e) => setOrgEmail(e.target.value)}
                  className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="org-college" className="text-xs font-semibold text-light-on-surface">
                  College &amp; Host Campus
                </label>
                <input
                  id="org-college"
                  type="text"
                  value={orgCollege}
                  onChange={(e) => setOrgCollege(e.target.value)}
                  className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              {savedOrg ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-success">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ORGANIZATION DETAILS UPDATED</span>
                </span>
              ) : (
                <span className="font-mono text-xs text-light-on-surface-variant">
                  VERIFIED COUNCIL STATION
                </span>
              )}
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                Save Organization
              </button>
            </div>
          </form>
        </section>
      )}
    </StationShell>
  );
}
