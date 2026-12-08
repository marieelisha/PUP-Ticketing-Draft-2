'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Star, Ticket, QrCode, Check, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useTixKo } from '@/components/TixKoProvider';
import { StationShell } from '@/components/StationShell';
import { EventPhoto, PerforationDivider, QRPassModal } from '@/components/TicketUI';
import { BRANCHES, BranchCode, getEventStats } from '@/lib/tixko-data';

export function ConcourseDashboard() {
  const {
    events,
    tickets,
    activeBranch,
    setActiveBranch,
    searchQuery,
    setSearchQuery,
  } = useTixKo();

  const [qrOpen, setQrOpen] = useState(false);

  const publishedEvents = useMemo(
    () => events.filter((e) => e.status === 'PUBLISHED'),
    [events]
  );

  const featuredEvent = useMemo(
    () => publishedEvents.find((e) => e.featured) ?? publishedEvents[0],
    [publishedEvents]
  );

  const featuredStats = featuredEvent ? getEventStats(featuredEvent) : null;

  const branchCounts = useMemo(() => {
    const counts: Record<BranchCode | 'all', number> = {
      M: 0,
      Q: 0,
      T: 0,
      S: 0,
      all: publishedEvents.length,
    };
    for (const ev of publishedEvents) {
      counts[ev.branch] = (counts[ev.branch] || 0) + 1;
    }
    return counts;
  }, [publishedEvents]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedEvents.filter((ev) => {
      // On default 'all' view with no search, keep the hero featured event in the top banner and show the campus cards below,
      // unless filtering by a specific branch or searching so users find everything cleanly.
      if (activeBranch === 'all' && !q && featuredEvent && ev.id === featuredEvent.id) {
        return false;
      }
      const matchBranch = activeBranch === 'all' || ev.branch === activeBranch;
      const matchQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.shortTitle.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        BRANCHES[ev.branch].name.toLowerCase().includes(q);
      return matchBranch && matchQuery;
    });
  }, [publishedEvents, activeBranch, searchQuery, featuredEvent]);

  // Punch card progress: active + past tickets count toward 5 punches
  const punchCount = useMemo(() => {
    const valid = tickets.filter((t) => t.status === 'upcoming' || t.status === 'past').length;
    return Math.min(5, valid);
  }, [tickets]);

  const punchColors = ['bg-green-line text-white', 'bg-red-line text-white', 'bg-blue-line text-white', 'bg-yellow-line text-on-signal-yellow', 'bg-light-primary text-white'];

  const folders: Array<{
    key: BranchCode | 'all';
    tabLabel: string;
    dotClass: string;
    tabTextClass: string;
    tabBgClass: string;
    stripClass: string;
    badgeText: string;
    badgeBgClass: string;
    circleLabel: string;
    circleClass: string;
    title: string;
    subtitle: string;
    subtitlePrimary?: boolean;
  }> = [
    {
      key: 'M',
      tabLabel: 'M • LINE',
      dotClass: 'bg-light-secondary',
      tabTextClass: 'text-light-secondary',
      tabBgClass: 'bg-white/90 border border-b-0 border-white',
      stripClass: 'bg-light-secondary-container border border-b-0 border-light-secondary/20',
      badgeText: `${branchCounts.M} ${branchCounts.M === 1 ? 'event' : 'events'}`,
      badgeBgClass: 'bg-light-secondary-container text-light-on-secondary-container',
      circleLabel: 'M',
      circleClass: 'bg-light-secondary text-light-on-secondary',
      title: 'Sta. Mesa',
      subtitle: 'Main Concourse',
    },
    {
      key: 'Q',
      tabLabel: 'Q • LINE',
      dotClass: 'bg-blue-line',
      tabTextClass: 'text-light-primary',
      tabBgClass: 'bg-white/90 border border-b-0 border-white',
      stripClass: 'bg-light-primary-container border border-b-0 border-light-primary/20',
      badgeText: `${branchCounts.Q} ${branchCounts.Q === 1 ? 'event' : 'events'}`,
      badgeBgClass: 'bg-light-primary-container text-light-on-primary-container',
      circleLabel: 'Q',
      circleClass: 'bg-blue-line text-on-station-ink',
      title: 'Quezon City',
      subtitle: 'North Campus',
    },
    {
      key: 'T',
      tabLabel: 'T • LINE',
      dotClass: 'bg-yellow-line',
      tabTextClass: 'text-warning',
      tabBgClass: 'bg-white/90 border border-b-0 border-white',
      stripClass: 'bg-warning-container border border-b-0 border-warning/20',
      badgeText: `${branchCounts.T} ${branchCounts.T === 1 ? 'event' : 'events'}`,
      badgeBgClass: 'bg-warning-container text-on-warning-container',
      circleLabel: 'T',
      circleClass: 'bg-yellow-line text-on-signal-yellow',
      title: 'Taguig',
      subtitle: 'South Campus',
    },
    {
      key: 'all',
      tabLabel: 'ALL PUP',
      dotClass: 'bg-signal-yellow',
      tabTextClass: 'text-light-on-primary',
      tabBgClass: 'bg-light-primary border border-b-0 border-light-primary',
      stripClass: 'bg-success-container border border-b-0 border-success/20',
      badgeText: `${branchCounts.all} events`,
      badgeBgClass: 'bg-light-primary-container text-light-on-primary-container',
      circleLabel: '*',
      circleClass: 'bg-station-ink text-on-station-ink',
      title: 'All Branches',
      subtitle: '4 Active Lines',
      subtitlePrimary: true,
    },
  ];

  const userPassForFeatured = tickets.find(
    (t) => featuredEvent && t.eventId === featuredEvent.id && t.status === 'upcoming'
  );

  return (
    <StationShell mode="student">
      {/* Featured Express Pass (Perforated Horizontal Ticket) */}
      {featuredEvent && featuredStats && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Featured Express Pass"
          className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white shadow-xl overflow-hidden flex flex-col md:flex-row items-stretch"
        >
          <div className="p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary text-light-on-secondary text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Featured Express • All Lines</span>
              </span>
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                PASS #{userPassForFeatured?.txkCode ?? 'TXK-2026-0842'}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-light-on-surface text-balance">
                {featuredEvent.shortTitle}
              </h1>
              <p className="text-sm text-light-on-surface-variant max-w-prose">
                {featuredEvent.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/events/${featuredEvent.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm whitespace-nowrap shrink-0"
              >
                <Ticket className="w-4 h-4" aria-hidden="true" />
                <span>Reserve Free Seat</span>
              </Link>
              <span className="px-3.5 py-2 rounded-full bg-light-primary-container text-light-on-primary-container font-mono text-xs font-medium tabular-nums">
                {featuredEvent.shortDate} • {featuredStats.remaining} seats left
              </span>
            </div>
          </div>

          <PerforationDivider orientation="vertical" />

          {/* Right Tear-Off Photo Stub */}
          <div className="w-full md:w-72 shrink-0 p-4 bg-light-surface-container-low/70 flex flex-col justify-between gap-3">
            <Link
              href={`/events/${featuredEvent.id}`}
              className="relative h-32 rounded-lg overflow-hidden border border-light-outline-variant/40 block group"
            >
              <EventPhoto
                src={featuredEvent.imageUrl}
                alt={featuredEvent.shortTitle}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
              />
            </Link>
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-light-on-surface-variant block">
                  ADMIT ONE
                </span>
                <span className="font-headline text-base font-semibold text-light-on-surface">
                  Free Student Pass
                </span>
              </div>
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                aria-label="Preview express pass QR code"
                className="w-10 h-10 rounded-lg hover:bg-light-surface-container inline-flex items-center justify-center text-light-on-surface transition-colors"
              >
                <QrCode className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.section>
      )}

      {/* Browse by Campus Folder */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="font-headline text-xl font-semibold text-light-on-background">
            Browse by Campus Folder
          </h2>
          <div className="flex items-center gap-3">
            {branchCounts.S > 0 && (
              <button
                type="button"
                onClick={() => setActiveBranch(activeBranch === 'S' ? 'all' : 'S')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs transition-colors ${
                  activeBranch === 'S'
                    ? 'bg-success text-on-success'
                    : 'bg-white/80 text-success border border-success/30 hover:bg-success-container'
                }`}
              >
                <span className="font-semibold">S • San Juan ({branchCounts.S})</span>
              </button>
            )}
            <span className="font-mono text-xs text-light-on-surface-variant">
              SELECT A LINE TO FILTER TICKETS
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {folders.map((folder) => {
            const isSelected = activeBranch === folder.key;
            return (
              <button
                key={folder.key}
                type="button"
                onClick={() => setActiveBranch(folder.key)}
                className="text-left flex flex-col group focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-xl"
              >
                <div className="flex items-end justify-between w-full pr-3">
                  <span
                    className={`ml-3 px-3 py-1 rounded-t-lg inline-flex items-center gap-1.5 font-mono text-xs font-medium ${
                      folder.key === 'all'
                        ? isSelected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-white/90 text-light-primary border border-b-0 border-white'
                        : `${folder.tabBgClass} ${folder.tabTextClass}`
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${folder.dotClass}`} />
                    <span>{folder.tabLabel}</span>
                  </span>
                  <span className={`h-2.5 w-16 rounded-t-md ${folder.stripClass}`} />
                </div>

                <div
                  className={`w-full bg-white/95 backdrop-blur-xl rounded-xl rounded-tl-none p-4 flex flex-col gap-3 transition-all duration-100 ${
                    isSelected
                      ? 'border-2 border-light-primary shadow-lg'
                      : 'border border-white shadow-md group-hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-8 h-8 rounded-full ${folder.circleClass} inline-flex items-center justify-center font-mono text-xs font-semibold`}
                    >
                      {folder.circleLabel}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full ${folder.badgeBgClass} font-mono text-xs tabular-nums`}
                    >
                      {folder.badgeText}
                    </span>
                  </div>
                  <div>
                    <span className="font-headline text-base font-semibold text-light-on-surface block">
                      {folder.title}
                    </span>
                    <span
                      className={`text-sm block ${
                        folder.subtitlePrimary
                          ? 'text-light-primary font-medium'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {folder.subtitle}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Upcoming Campus Tickets (3-Column Perforated Folder-Tab Tickets) */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="font-headline text-xl font-semibold text-light-on-background">
            Upcoming Campus Tickets
          </h2>
          <div className="flex items-center gap-3">
            {(activeBranch !== 'all' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setActiveBranch('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Show All</span>
              </button>
            )}
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              SHOWING {filteredEvents.length} EVENT{filteredEvents.length === 1 ? '' : 'S'}
            </span>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="bg-white/85 backdrop-blur-xl rounded-xl border border-white p-10 text-center flex flex-col items-center gap-3 shadow-md">
            <Ticket className="w-8 h-8 text-light-on-surface-variant" />
            <h3 className="font-headline text-lg font-semibold text-light-on-surface">
              No matching campus events
            </h3>
            <p className="text-sm text-light-on-surface-variant max-w-md">
              Try clearing your search query or switching to All Branches to see every departure line.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveBranch('all');
                setSearchQuery('');
              }}
              className="mt-1 px-4 py-2 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-90"
            >
              Reset Line Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {filteredEvents.map((ev) => {
              const stats = getEventStats(ev);
              const branchInfo = BRANCHES[ev.branch];
              const tabBg =
                ev.category === 'Performance'
                  ? 'bg-light-secondary text-light-on-secondary'
                  : ev.category === 'Design Lab'
                    ? 'bg-success text-on-success'
                    : ev.category === 'Forum'
                      ? 'bg-station-ink text-on-station-ink'
                      : 'bg-light-primary text-light-on-primary';

              const seatsBadgeClass =
                stats.remaining === 0
                  ? 'bg-light-error-container text-light-on-error-container'
                  : stats.remaining <= 10
                    ? 'bg-warning-container text-on-warning-container'
                    : 'bg-success-container text-on-success-container';

              const shortNum = ev.code.split('-').pop() || '001';

              return (
                <div key={ev.id} className="flex flex-col h-full">
                  <div className="flex items-center justify-between px-3">
                    <span className={`px-3 py-1 rounded-t-lg text-xs font-semibold ${tabBg}`}>
                      {ev.category}
                    </span>
                    <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      {ev.shortDate.toUpperCase()} • #{shortNum}
                    </span>
                  </div>

                  <article className="flex-1 bg-white/85 backdrop-blur-xl rounded-xl border border-white shadow-lg overflow-hidden flex flex-col justify-between">
                    <div className="p-4 flex flex-col gap-3">
                      <Link href={`/events/${ev.id}`} className="relative h-32 rounded-lg overflow-hidden block group">
                        <EventPhoto
                          src={ev.imageUrl}
                          alt={ev.shortTitle}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                        />
                      </Link>
                      <div className="flex flex-col gap-1">
                        <span className={`font-mono text-xs font-medium tabular-nums ${branchInfo.tabTextClass}`}>
                          {branchInfo.shortName} • {ev.startTime}
                        </span>
                        <Link href={`/events/${ev.id}`} className="hover:underline">
                          <h3 className="font-headline text-base font-semibold text-light-on-surface truncate">
                            {ev.shortTitle}
                          </h3>
                        </Link>
                        <p className="text-sm text-light-on-surface-variant line-clamp-2">
                          {ev.summary}
                        </p>
                      </div>
                    </div>

                    <div>
                      <PerforationDivider notchSize="sm" />
                      <div className="px-4 py-3 bg-light-surface-container-low/60 flex items-center justify-between gap-2">
                        <span className={`px-2.5 py-1 rounded-md font-mono text-xs font-medium tabular-nums ${seatsBadgeClass}`}>
                          {stats.remaining === 0 ? 'Sold out' : `${stats.remaining} seats left`}
                        </span>
                        <Link
                          href={`/events/${ev.id}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                        >
                          <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Get Ticket</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom Iskolar Ticket Punch Card (Perforated Loyalty Strip) */}
      <section
        aria-label="Iskolar Ticket Punch Card"
        className="bg-white/85 backdrop-blur-xl rounded-xl border border-white shadow-md overflow-hidden flex flex-col sm:flex-row items-stretch"
      >
        <div className="px-5 py-4 flex-1 flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
            <Ticket className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-headline text-base font-semibold text-light-on-surface">
              Iskolar Ticket Punch Card
            </h2>
            <p className="text-sm text-light-on-surface-variant tabular-nums">
              {punchCount >= 5
                ? '5 of 5 campus tickets punched • Priority Boarding Unlocked!'
                : `${punchCount} of 5 campus tickets punched • ${5 - punchCount} away from Priority Boarding`}
            </p>
          </div>
        </div>

        <div className="hidden sm:flex flex-col items-center justify-between" aria-hidden="true">
          <div className="w-4 h-4 rounded-full bg-light-background border-b border-light-outline-variant -mt-2" />
          <div className="flex-1 border-l-2 border-dashed border-light-outline-variant/80" />
          <div className="w-4 h-4 rounded-full bg-light-background border-t border-light-outline-variant -mb-2" />
        </div>

        <div className="px-5 py-4 bg-light-surface-container-low/60 flex items-center justify-center gap-2.5 shrink-0">
          {[0, 1, 2, 3, 4].map((idx) => {
            const filled = idx < punchCount;
            if (filled) {
              return (
                <span
                  key={idx}
                  className={`w-8 h-8 rounded-full ${punchColors[idx]} inline-flex items-center justify-center`}
                  title={`Punch ${idx + 1} completed`}
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                </span>
              );
            }
            return (
              <span
                key={idx}
                className="w-8 h-8 rounded-full bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant inline-flex items-center justify-center font-mono text-xs font-medium"
              >
                {idx === 4 ? <Star className="w-4 h-4" aria-hidden="true" /> : idx + 1}
              </span>
            );
          })}
        </div>
      </section>

      {featuredEvent && (
        <QRPassModal
          open={qrOpen}
          txkCode={userPassForFeatured?.txkCode ?? 'TXK-2026-0842'}
          title={featuredEvent.shortTitle}
          venue={featuredEvent.shortVenue}
          dateLabel={`${featuredEvent.shortDate}, ${featuredEvent.startTime}`}
          onClose={() => setQrOpen(false)}
        />
      )}
    </StationShell>
  );
}
