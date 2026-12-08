'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, MapPin, Menu, X } from 'lucide-react';
import { useTixKo } from '@/components/TixKoProvider';
import { BRANCHES } from '@/lib/tixko-data';

export function StationShell({
  children,
  mode = 'student',
  footerRight = 'MIND THE CAPACITY',
  footerLeft = 'TixKo • Centralized PUP Event Ticketing',
}: {
  children: React.ReactNode;
  mode?: 'student' | 'organizer' | 'gate';
  footerRight?: string;
  footerLeft?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, searchQuery, setSearchQuery, activeBranch } = useTixKo();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pathname !== '/') {
      router.push('/');
    }
  };

  const branchName =
    activeBranch === 'all' ? 'PUP Sta. Mesa' : BRANCHES[activeBranch].name;

  const firstName = profile.fullName.split(' ')[0] || 'Mikaela';
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <div className="relative z-10 min-h-screen flex flex-col justify-between">
      {/* Full-Width Dark Station Header Bar */}
      <header className="sticky top-0 z-30 w-full bg-station-ink text-on-station-ink border-b border-white/10 shadow-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href={mode === 'organizer' ? '/organizer' : '/'}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap"
          >
            <span className="w-8 h-8 rounded-lg bg-signal-yellow text-on-signal-yellow inline-flex items-center justify-center font-mono text-xs font-semibold">
              TK
            </span>
            <span className="font-headline text-xl font-semibold text-on-station-ink tracking-tight">
              TixKo
            </span>
          </Link>

          {/* Integrated Search & Branch Pill */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center flex-1 max-w-lg bg-white/10 border border-white/20 rounded-full p-1 pl-4 gap-2"
          >
            <Search className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search campus events..."
              aria-label="Search campus events"
              className="w-full bg-transparent border-0 p-0 text-sm text-on-station-ink placeholder:text-white/55 focus:outline-none focus:ring-0"
            />
            <span className="h-5 w-px bg-white/20 shrink-0" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 text-white/80 text-xs font-semibold whitespace-nowrap px-1 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-signal-yellow shrink-0" aria-hidden="true" />
              <span>{mode === 'gate' ? 'All PUP Branches' : branchName}</span>
            </span>
            <button
              type="submit"
              aria-label="Search events"
              className="w-8 h-8 rounded-full bg-white text-station-ink inline-flex items-center justify-center shrink-0 hover:bg-signal-yellow transition-colors duration-100"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          {/* Right Navigation & CTA */}
          <div className="flex items-center gap-4 shrink-0">
            {mode === 'organizer' ? (
              <>
                <nav aria-label="Organizer navigation" className="hidden lg:flex items-center gap-5">
                  <Link
                    href="/organizer"
                    aria-current={pathname === '/organizer' ? 'page' : undefined}
                    className={`text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      pathname === '/organizer'
                        ? 'text-signal-yellow'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Control Tower
                  </Link>
                  <Link
                    href="/organizer/builder"
                    aria-current={pathname.startsWith('/organizer/builder') ? 'page' : undefined}
                    className={`text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      pathname.startsWith('/organizer/builder')
                        ? 'text-signal-yellow'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Event Builder
                  </Link>
                  <Link
                    href="/profile"
                    className="text-xs font-semibold whitespace-nowrap shrink-0 text-white/80 hover:text-white transition-colors"
                  >
                    Profile
                  </Link>
                </nav>

                <Link
                  href="/"
                  className="px-3.5 py-2 rounded-lg bg-light-secondary text-light-on-secondary text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  Student Hub
                </Link>

                <Link
                  href="/profile"
                  className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 shrink-0 hover:bg-white/15 transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-green-line" />
                  <span className="text-xs font-semibold text-on-station-ink whitespace-nowrap">
                    CCIS Council
                  </span>
                </Link>
              </>
            ) : mode === 'gate' ? (
              <>
                <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5">
                  <Link
                    href="/"
                    className="text-xs font-semibold whitespace-nowrap shrink-0 text-white/80 hover:text-white transition-colors"
                  >
                    Events
                  </Link>
                  <Link
                    href="/tickets"
                    className="text-xs font-semibold whitespace-nowrap shrink-0 text-white/80 hover:text-white transition-colors"
                  >
                    My Tickets
                  </Link>
                </nav>

                <Link
                  href="/organizer/builder"
                  className="px-3.5 py-2 rounded-lg bg-light-secondary text-light-on-secondary text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  Create Event
                </Link>

                <Link
                  href="/gate"
                  className="text-xs font-semibold text-signal-yellow whitespace-nowrap shrink-0"
                >
                  Sign In
                </Link>
              </>
            ) : (
              <>
                <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5">
                  <Link
                    href="/"
                    aria-current={pathname === '/' || pathname.startsWith('/events') ? 'page' : undefined}
                    className={`text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      pathname === '/' || pathname.startsWith('/events')
                        ? 'text-signal-yellow'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Events
                  </Link>
                  <Link
                    href="/tickets"
                    aria-current={pathname === '/tickets' ? 'page' : undefined}
                    className={`text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      pathname === '/tickets'
                        ? 'text-signal-yellow'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    My Tickets
                  </Link>
                  <Link
                    href="/profile"
                    aria-current={pathname === '/profile' ? 'page' : undefined}
                    className={`text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      pathname === '/profile'
                        ? 'text-signal-yellow'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Profile
                  </Link>
                  <Link
                    href="/gate"
                    className="text-xs font-semibold whitespace-nowrap shrink-0 text-white/80 hover:text-white transition-colors"
                  >
                    Station Gate
                  </Link>
                </nav>

                <Link
                  href="/organizer"
                  className="px-3.5 py-2 rounded-lg bg-light-secondary text-light-on-secondary text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  Control Tower
                </Link>

                <Link
                  href="/profile"
                  className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full bg-white/10 border border-white/15 shrink-0 hover:bg-white/15 transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-mono text-xs font-semibold">
                    {initial}
                  </span>
                  <span className="text-xs font-semibold text-on-station-ink hidden sm:inline whitespace-nowrap">
                    {firstName}
                  </span>
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded-lg bg-white/10 text-white inline-flex items-center justify-center shrink-0"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-station-ink px-6 py-4 flex flex-col gap-3">
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-white/10 border border-white/20 rounded-full px-3 py-1.5 gap-2">
              <Search className="w-4 h-4 text-white/60 shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search campus events..."
                className="w-full bg-transparent border-0 p-0 text-sm text-white placeholder:text-white/55 focus:outline-none"
              />
            </form>
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10">
                Events
              </Link>
              <Link href="/tickets" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10">
                My Tickets
              </Link>
              <Link href="/organizer" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10">
                Control Tower
              </Link>
              <Link href="/organizer/builder" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10">
                Event Builder
              </Link>
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10">
                Profile
              </Link>
              <Link href="/gate" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10">
                Station Gate
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 flex flex-col gap-6">
        {children}
      </main>

      {/* Minimal Footer */}
      <footer className="max-w-6xl w-full mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant/60">
        <span className="text-sm text-light-on-surface-variant">{footerLeft}</span>
        <span className="font-mono text-xs text-light-on-surface-variant">{footerRight}</span>
      </footer>
    </div>
  );
}
