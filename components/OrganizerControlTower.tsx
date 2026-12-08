'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { PlusCircle, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTixKo } from '@/components/TixKoProvider';
import { StationShell } from '@/components/StationShell';
import { BranchDot, EventPhoto, PerforationDivider } from '@/components/TicketUI';
import {
  BRANCHES,
  BranchCode,
  EVENT_PHOTOS,
  TixKoEvent,
  getEventStats,
} from '@/lib/tixko-data';

export function OrganizerControlTower() {
  const {
    events,
    attendees,
    toggleAttendeeCheckIn,
    saveEvent,
    setEventStatus,
  } = useTixKo();

  const [manifestQuery, setManifestQuery] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newBranch, setNewBranch] = useState<BranchCode>('M');
  const [newSeatLimit, setNewSeatLimit] = useState(150);
  const [newVenue, setNewVenue] = useState('Claro M. Recto Hall');

  const kpis = useMemo(() => {
    const published = events.filter((e) => e.status === 'PUBLISHED');
    let totalBooked = 0;
    let totalCap = 0;
    for (const ev of published) {
      const s = getEventStats(ev);
      totalBooked += s.totalBooked;
      totalCap += s.totalCapacity;
    }
    const fillRate = totalCap > 0 ? Math.round((totalBooked / totalCap) * 100) : 0;
    const nextEvent = published[0];
    return {
      publishedCount: published.length,
      ticketsPunched: totalBooked,
      fillRate,
      nextDate: nextEvent?.shortDate ?? 'Dec 12',
      nextVenue: nextEvent?.shortVenue.split(' ').pop()?.toUpperCase() ?? 'RECTO',
    };
  }, [events]);

  const managedEvents = useMemo(() => {
    // Show featured, design lab, hackathon draft, plus any user-created events
    return events;
  }, [events]);

  const filteredAttendees = useMemo(() => {
    const q = manifestQuery.trim().toLowerCase();
    if (!q) return attendees;
    return attendees.filter(
      (a) =>
        a.txkCode.toLowerCase().includes(q) ||
        a.studentName.toLowerCase().includes(q) ||
        BRANCHES[a.branch].name.toLowerCase().includes(q) ||
        a.tierName.toLowerCase().includes(q)
    );
  }, [attendees, manifestQuery]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim() || 'PUP Open Source Summit';
    const cap = Math.max(10, Number(newSeatLimit) || 150);
    const created: TixKoEvent = {
      id: `evt-${Date.now()}`,
      code: `EVT-2026-${Math.floor(100 + Math.random() * 899)}`,
      platformLabel: 'PLATFORM 05',
      title,
      shortTitle: title,
      category: 'Workshop',
      organizer: 'CCIS STUDENT COUNCIL',
      branch: newBranch,
      eligibleBranches: ['M', 'Q', 'T', 'S'],
      venue: `${newVenue.trim() || 'Main Hall'}, ${BRANCHES[newBranch].name}`,
      shortVenue: newVenue.trim() || 'Main Hall',
      dateLabel: 'Fri, Jan 24, 2027',
      shortDate: 'Jan 24',
      timeWindow: '10:00 – 16:00',
      startTime: '10:00 AM',
      boardingTime: '09:30 AM',
      summary: `${newVenue.trim() || 'Main Hall'}, ${BRANCHES[newBranch].shortName}. Open to all PUP branches.`,
      description: `Student-organized campus session hosted at ${BRANCHES[newBranch].name} with instant seat-locked passes.`,
      imageUrl: EVENT_PHOTOS[0].url,
      featured: false,
      status: 'PUBLISHED',
      routeStops: [
        {
          time: '10:00 AM',
          title: 'Registration & Boarding',
          subtitle: 'Turnstile QR check-in',
          accent: 'primary',
        },
        {
          time: '11:00 AM',
          title: 'Main Session',
          subtitle: 'Campus keynote & lab',
          accent: 'secondary',
        },
        {
          time: '02:30 PM',
          title: 'Open Showcase',
          subtitle: 'Community networking',
          accent: 'success',
        },
      ],
      tiers: [
        {
          id: `tier-${Date.now()}`,
          name: 'General Express Pass',
          description: 'Full event admission',
          price: 0,
          capacity: cap,
          booked: 0,
        },
      ],
    };
    saveEvent(created);
    setNewTitle('');
    setCreateOpen(false);
  };

  return (
    <StationShell
      mode="organizer"
      footerLeft="TixKo • Station Control Tower"
      footerRight="ZERO OVERBOOKING GUARANTEE"
    >
      {/* Page Header + Primary Launch Action */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-medium text-light-primary block">
            ORGANIZER DASHBOARD • PUP STA. MESA
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-light-on-background">
            Event Control Tower
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity shadow-md whitespace-nowrap shrink-0"
        >
          <PlusCircle className="w-4 h-4" aria-hidden="true" />
          <span>Launch New Event</span>
        </button>
      </section>

      {/* Glanceable Perforated Ticket-Stub Metric Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <article className="bg-white/85 backdrop-blur-xl rounded-xl border border-white shadow-md overflow-hidden flex items-stretch">
          <div className="p-4 flex-1 flex flex-col justify-between gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              Published Events
            </span>
            <span className="font-headline text-3xl font-bold text-light-on-surface tabular-nums">
              {kpis.publishedCount}
            </span>
          </div>
          <div className="relative flex flex-col items-center justify-between" aria-hidden="true">
            <div className="w-4 h-4 rounded-full bg-light-background border-b border-light-outline-variant -mt-2" />
            <div className="flex-1 border-l-2 border-dashed border-light-outline-variant/80" />
            <div className="w-4 h-4 rounded-full bg-light-background border-t border-light-outline-variant -mb-2" />
          </div>
          <div className="w-20 shrink-0 px-2 py-3 bg-light-surface-container-low/60 flex flex-col items-center justify-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-green-line" />
            <span className="font-mono text-xs font-medium text-success">LIVE</span>
          </div>
        </article>

        <article className="bg-white/85 backdrop-blur-xl rounded-xl border border-white shadow-md overflow-hidden flex items-stretch">
          <div className="p-4 flex-1 flex flex-col justify-between gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              Tickets Punched
            </span>
            <span className="font-headline text-3xl font-bold text-light-on-surface tabular-nums">
              {kpis.ticketsPunched}
            </span>
          </div>
          <div className="relative flex flex-col items-center justify-between" aria-hidden="true">
            <div className="w-4 h-4 rounded-full bg-light-background border-b border-light-outline-variant -mt-2" />
            <div className="flex-1 border-l-2 border-dashed border-light-outline-variant/80" />
            <div className="w-4 h-4 rounded-full bg-light-background border-t border-light-outline-variant -mb-2" />
          </div>
          <div className="w-20 shrink-0 px-2 py-3 bg-light-surface-container-low/60 flex flex-col items-center justify-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-line" />
            <span className="font-mono text-xs font-medium text-light-primary tabular-nums">
              +{attendees.length}
            </span>
          </div>
        </article>

        <article className="bg-white/85 backdrop-blur-xl rounded-xl border border-white shadow-md overflow-hidden flex items-stretch">
          <div className="p-4 flex-1 flex flex-col justify-between gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              Venue Fill Rate
            </span>
            <span className="font-headline text-3xl font-bold text-light-on-surface tabular-nums">
              {kpis.fillRate}%
            </span>
          </div>
          <div className="relative flex flex-col items-center justify-between" aria-hidden="true">
            <div className="w-4 h-4 rounded-full bg-light-background border-b border-light-outline-variant -mt-2" />
            <div className="flex-1 border-l-2 border-dashed border-light-outline-variant/80" />
            <div className="w-4 h-4 rounded-full bg-light-background border-t border-light-outline-variant -mb-2" />
          </div>
          <div className="w-20 shrink-0 px-2 py-3 bg-light-surface-container-low/60 flex flex-col items-center justify-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-line" />
            <span className="font-mono text-xs font-medium text-light-on-surface-variant">
              0 OVER
            </span>
          </div>
        </article>

        <article className="bg-white/85 backdrop-blur-xl rounded-xl border border-white shadow-md overflow-hidden flex items-stretch">
          <div className="p-4 flex-1 flex flex-col justify-between gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              Next Boarding
            </span>
            <span className="font-headline text-3xl font-bold text-light-on-surface tabular-nums">
              {kpis.nextDate}
            </span>
          </div>
          <div className="relative flex flex-col items-center justify-between" aria-hidden="true">
            <div className="w-4 h-4 rounded-full bg-light-background border-b border-light-outline-variant -mt-2" />
            <div className="flex-1 border-l-2 border-dashed border-light-outline-variant/80" />
            <div className="w-4 h-4 rounded-full bg-light-background border-t border-light-outline-variant -mb-2" />
          </div>
          <div className="w-20 shrink-0 px-2 py-3 bg-light-surface-container-low/60 flex flex-col items-center justify-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-yellow-line" />
            <span className="font-mono text-xs font-medium text-light-on-surface-variant truncate max-w-full">
              {kpis.nextVenue}
            </span>
          </div>
        </article>
      </section>

      {/* Managed Events Strip */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="font-headline text-2xl font-bold text-light-on-background">
            Active Event Platforms
          </h2>
          <span className="font-mono text-xs text-light-on-surface-variant">
            MANAGE TIERS &amp; STATUS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {managedEvents.map((ev) => {
            const stats = getEventStats(ev);
            const branchInfo = BRANCHES[ev.branch];
            const statusTextClass =
              ev.status === 'PUBLISHED'
                ? 'text-success'
                : ev.status === 'CANCELLED'
                  ? 'text-light-error'
                  : 'text-warning';

            return (
              <div key={ev.id} className="flex flex-col h-full">
                <div className="inline-flex items-center gap-2 self-start ml-3 px-3.5 py-1 rounded-t-xl bg-white/85 backdrop-blur-xl border border-b-0 border-white">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      ev.status === 'DRAFT' ? 'bg-yellow-line' : branchInfo.dotClass
                    }`}
                  />
                  <span className={`font-mono text-xs font-medium ${statusTextClass}`}>
                    {ev.status} • {ev.branch}
                  </span>
                </div>

                <article className="flex-1 bg-white/85 backdrop-blur-xl text-light-on-surface rounded-xl rounded-tl-none border border-white shadow-lg overflow-hidden flex flex-col justify-between">
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-light-outline-variant/50">
                        <EventPhoto src={ev.imageUrl} alt={ev.shortTitle} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-xs font-medium text-light-primary tabular-nums block">
                          {stats.totalBooked} / {stats.totalCapacity}
                        </span>
                        <h3 className="font-headline text-base font-semibold text-light-on-surface truncate">
                          {ev.shortTitle}
                        </h3>
                        <p className="text-xs text-light-on-surface-variant truncate">
                          {ev.shortDate} • {ev.shortVenue}
                        </p>
                      </div>
                    </div>

                    <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          ev.status === 'PUBLISHED' ? 'bg-light-primary' : 'bg-light-outline'
                        }`}
                        style={{ width: `${Math.min(100, stats.fillPercent)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <PerforationDivider notchSize="sm" />
                    <div className="px-5 py-3.5 bg-light-surface-container-low/60 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                        {ev.status === 'DRAFT'
                          ? 'READY'
                          : ev.status === 'CANCELLED'
                            ? 'CLOSED'
                            : `${stats.remaining} LEFT`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/organizer/builder?id=${ev.id}`}
                          className="px-3 py-1.5 rounded-full bg-white border border-light-outline-variant text-xs font-semibold hover:border-station-ink transition-colors whitespace-nowrap"
                        >
                          {ev.status === 'DRAFT' ? 'Edit' : 'Edit Tiers'}
                        </Link>
                        {ev.status === 'PUBLISHED' ? (
                          <button
                            type="button"
                            onClick={() => setEventStatus(ev.id, 'CANCELLED')}
                            className="px-3 py-1.5 rounded-full bg-light-error-container text-light-on-error-container text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                          >
                            Cancel
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setEventStatus(ev.id, 'PUBLISHED')}
                            className="px-3.5 py-1.5 rounded-full bg-success text-on-success text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                          >
                            Publish
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Attendee Manifest Table */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-headline text-2xl font-bold text-light-on-background">
            Attendee Manifest
          </h2>
          <div className="relative flex items-center w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 text-light-on-surface-variant" aria-hidden="true" />
            <input
              type="search"
              value={manifestQuery}
              onChange={(e) => setManifestQuery(e.target.value)}
              placeholder="Search TXK code or student..."
              aria-label="Search attendee manifest"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white/90 text-light-on-surface border border-light-outline-variant text-sm placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        <div className="bg-white/85 backdrop-blur-xl rounded-xl border border-white shadow-lg overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low/80 border-b border-light-outline-variant/70">
              <tr>
                <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-light-on-surface-variant">
                  Reference Code
                </th>
                <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-light-on-surface-variant">
                  Student
                </th>
                <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-light-on-surface-variant">
                  Branch Line
                </th>
                <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-light-on-surface-variant">
                  Ticket Tier
                </th>
                <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-light-on-surface-variant">
                  Gate Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              {filteredAttendees.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-sm text-light-on-surface-variant">
                    No attendees match &ldquo;{manifestQuery}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredAttendees.map((att) => (
                  <tr key={att.id} className="hover:bg-light-surface-container-low/60 transition-colors">
                    <td className="px-5 py-3">
                      <span className="font-mono text-xs font-medium text-light-on-surface tabular-nums">
                        {att.txkCode}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="font-headline text-sm font-semibold text-light-on-surface">
                        {att.studentName}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="inline-flex items-center gap-2">
                        <BranchDot branch={att.branch} size="sm" />
                        <span className="text-sm text-light-on-surface-variant whitespace-nowrap">
                          {BRANCHES[att.branch].name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-sm text-light-on-surface">{att.tierName}</span>
                    </td>
                    <td className="px-5 py-3">
                      <button
                        type="button"
                        onClick={() => toggleAttendeeCheckIn(att.id)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90 ${
                          att.checkedIn
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-light-primary-container text-light-on-primary-container'
                        }`}
                      >
                        {att.checkedIn ? 'Checked In' : 'Check In'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Frosted Glass Create Event Modal */}
      <AnimatePresence>
        {createOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-station-ink/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-modal-title"
            onClick={() => setCreateOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white/95 backdrop-blur-xl text-light-on-surface rounded-2xl border border-white max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 flex items-center justify-between border-b border-light-outline-variant/60">
                <span id="create-modal-title" className="font-headline text-lg font-semibold">
                  Schedule New Campus Event
                </span>
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form className="p-6 flex flex-col gap-4" onSubmit={handleCreateSubmit}>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-light-on-surface">Event Title</span>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., PUP Open Source Summit"
                    className="w-full px-4 py-2.5 rounded-lg bg-white text-light-on-surface border border-light-outline-variant text-sm focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-light-on-surface">Venue Platform</span>
                  <input
                    type="text"
                    required
                    value={newVenue}
                    onChange={(e) => setNewVenue(e.target.value)}
                    placeholder="e.g., Claro M. Recto Hall"
                    className="w-full px-4 py-2.5 rounded-lg bg-white text-light-on-surface border border-light-outline-variant text-sm focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <div className="grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-light-on-surface">PUP Branch</span>
                    <select
                      value={newBranch}
                      onChange={(e) => setNewBranch(e.target.value as BranchCode)}
                      className="w-full px-4 py-2.5 rounded-lg bg-white text-light-on-surface border border-light-outline-variant text-sm"
                    >
                      <option value="M">PUP Sta. Mesa</option>
                      <option value="Q">PUP Quezon City</option>
                      <option value="T">PUP Taguig</option>
                      <option value="S">PUP San Juan</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-light-on-surface">
                      Venue Seat Limit
                    </span>
                    <input
                      type="number"
                      min={10}
                      max={2000}
                      value={newSeatLimit}
                      onChange={(e) => setNewSeatLimit(Number(e.target.value))}
                      className="w-full px-4 py-2.5 rounded-lg bg-white text-light-on-surface border border-light-outline-variant font-mono text-sm tabular-nums"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Publish to Departure Board
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </StationShell>
  );
}
