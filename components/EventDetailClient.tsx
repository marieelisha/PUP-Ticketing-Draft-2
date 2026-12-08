'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  TrainFront,
  Ticket,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useTixKo } from '@/components/TixKoProvider';
import { StationShell } from '@/components/StationShell';
import {
  BarcodeStrip,
  BranchDot,
  EventPhoto,
  PerforationDivider,
} from '@/components/TicketUI';
import { BRANCHES, BoardingPass, getEventStats } from '@/lib/tixko-data';

export function EventDetailClient({ eventId }: { eventId: string }) {
  const { events, tickets, bookTicket } = useTixKo();

  const event = useMemo(
    () => events.find((e) => e.id === eventId) ?? events[0],
    [events, eventId]
  );

  const firstAvailableTier = useMemo(
    () => event.tiers.find((t) => t.booked < t.capacity)?.id ?? event.tiers[0]?.id ?? '',
    [event.tiers]
  );

  const [selectedTierId, setSelectedTierId] = useState<string>(firstAvailableTier);
  const [bookedPass, setBookedPass] = useState<BoardingPass | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stats = getEventStats(event);
  const branchInfo = BRANCHES[event.branch];

  const existingPass = useMemo(
    () => tickets.find((t) => t.eventId === event.id && t.status === 'upcoming'),
    [tickets, event.id]
  );

  const activePass = bookedPass ?? existingPass ?? null;

  const handlePunchTicket = () => {
    setErrorMsg(null);
    const tierIdToBook = selectedTierId || firstAvailableTier;
    const res = bookTicket(event.id, tierIdToBook);
    if (res.ok && res.pass) {
      setBookedPass(res.pass);
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <StationShell mode="student">
      {/* Contextual Wayfinding Back Bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white shadow-sm text-light-on-surface text-xs font-semibold hover:border-station-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Events</span>
        </Link>
        <span className="font-mono text-xs text-light-on-surface-variant">
          {event.platformLabel} • {event.code}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 cols: Ticket-Notched Event Platform Card + Photo Hero + Boarding Schedule */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="lg:col-span-7 bg-white/85 backdrop-blur-xl rounded-2xl border border-white shadow-xl overflow-hidden flex flex-col"
        >
          {/* Full-Bleed Photo Hero */}
          <div className="relative h-64 overflow-hidden">
            <EventPhoto src={event.imageUrl} alt={event.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-station-ink/95 via-station-ink/55 to-station-ink/20 p-6 md:p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-station-ink/70 backdrop-blur-md font-mono text-xs text-on-station-ink">
                  {event.organizer}
                </span>
                <span
                  className={`font-mono text-xs font-semibold px-3 py-1 rounded-full ${
                    event.status === 'PUBLISHED' && stats.remaining > 0
                      ? 'bg-signal-yellow text-on-signal-yellow'
                      : 'bg-light-error-container text-light-on-error-container'
                  }`}
                >
                  {event.status === 'CANCELLED'
                    ? 'CANCELLED'
                    : stats.remaining === 0
                      ? 'SOLD OUT'
                      : 'BOARDING OPEN'}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <h1 className="font-headline text-2xl sm:text-3xl font-bold text-on-station-ink text-balance">
                  {event.title}
                </h1>
                <p className="text-sm text-white/90 max-w-prose">{event.description}</p>
              </div>
            </div>
          </div>

          {/* 4 Key Station Attributes */}
          <div className="p-6 md:p-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-light-surface-container-low/80 border border-light-outline-variant/60 flex items-start gap-3">
              <Calendar className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold text-light-on-surface-variant block">
                  Departure Date
                </span>
                <span className="font-mono text-sm font-semibold text-light-on-surface tabular-nums">
                  {event.dateLabel}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-light-surface-container-low/80 border border-light-outline-variant/60 flex items-start gap-3">
              <Clock className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold text-light-on-surface-variant block">
                  Boarding Window
                </span>
                <span className="font-mono text-sm font-semibold text-light-on-surface tabular-nums">
                  {event.timeWindow}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-light-surface-container-low/80 border border-light-outline-variant/60 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold text-light-on-surface-variant block">
                  Campus Platform
                </span>
                <span className="font-headline text-base font-semibold text-light-on-surface">
                  {event.venue}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-light-surface-container-low/80 border border-light-outline-variant/60 flex items-start gap-3">
              <TrainFront className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold text-light-on-surface-variant block">
                  Eligible Riders
                </span>
                <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                  {event.eligibleBranches.map((b) => (
                    <BranchDot key={b} branch={b} size="sm" />
                  ))}
                  <span className="text-xs font-semibold text-light-on-surface ml-1">
                    {event.eligibleBranches.length === 4 ? 'All Branches' : branchInfo.shortName}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <PerforationDivider />

          {/* Platform Route Schedule */}
          <div className="p-6 md:p-7 bg-light-surface-container-low/60 flex flex-col gap-3">
            <span className="font-mono text-xs font-medium text-light-primary">
              ROUTE SCHEDULE • {event.routeStops.length} STOPS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {event.routeStops.map((stop, idx) => {
                const topAccent =
                  stop.accent === 'secondary'
                    ? 'border-t-4 border-t-light-secondary text-light-secondary'
                    : stop.accent === 'success'
                      ? 'border-t-4 border-t-success text-success'
                      : 'border-t-4 border-t-light-primary text-light-primary';
                return (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-lg bg-white/90 border border-light-outline-variant/60 ${topAccent.split(' ').slice(0, 2).join(' ')}`}
                  >
                    <span className={`font-mono text-xs font-medium block tabular-nums ${topAccent.split(' ').pop()}`}>
                      {stop.time}
                    </span>
                    <span className="font-headline text-sm font-semibold text-light-on-surface block truncate mt-0.5">
                      {stop.title}
                    </span>
                    <span className="text-xs text-light-on-surface-variant block mt-0.5">
                      {stop.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Right 5 cols: Folder-Tab + Ticket-Shaped Frosted Glass Ticket Kiosk */}
        <aside className="lg:col-span-5 flex flex-col">
          <div className="inline-flex items-center gap-2 self-start ml-4 px-4 py-1.5 rounded-t-xl bg-white/85 backdrop-blur-xl border border-b-0 border-white">
            <span className={`w-2.5 h-2.5 rounded-full ${branchInfo.dotClass}`} />
            <span className="font-mono text-xs font-medium text-light-on-surface">
              {event.platformLabel} • TICKET KIOSK
            </span>
          </div>

          <div className="bg-white/85 backdrop-blur-xl text-light-on-surface rounded-2xl rounded-tl-none border border-white shadow-xl overflow-hidden">
            <div className="p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-xl font-semibold text-light-on-surface">
                  Ticket Kiosk
                </h2>
                <span
                  className={`font-mono text-xs font-medium px-3 py-1 rounded-full tabular-nums ${
                    stats.remaining === 0
                      ? 'bg-light-error-container text-light-on-error-container'
                      : 'bg-success-container text-on-success-container'
                  }`}
                >
                  {stats.remaining} SLOTS LEFT
                </span>
              </div>

              {/* Real-Time Venue Capacity Bar */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-light-on-surface-variant">
                    Venue Capacity
                  </span>
                  <span className="font-mono text-xs font-medium text-light-on-surface tabular-nums">
                    {stats.totalBooked} / {stats.totalCapacity} BOOKED
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-full bg-light-primary rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, stats.fillPercent)}%` }}
                  />
                </div>
              </div>

              {/* Selectable Ticket Tiers */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-semibold text-light-on-surface">
                  Select Ticket Tier
                </span>

                {event.tiers.map((tier) => {
                  const left = Math.max(0, tier.capacity - tier.booked);
                  const soldOut = left === 0;
                  const isSelected = selectedTierId === tier.id && !soldOut;

                  if (soldOut) {
                    return (
                      <div
                        key={tier.id}
                        className="p-4 rounded-xl bg-light-surface-container/70 border border-light-outline-variant/60 flex items-center justify-between gap-3 opacity-85"
                      >
                        <div>
                          <span className="font-headline text-base font-semibold text-light-on-surface block">
                            {tier.name}
                          </span>
                          <span className="text-xs text-light-on-surface-variant">
                            {tier.description}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-medium px-2.5 py-1 rounded-full bg-light-error-container text-light-on-error-container shrink-0">
                          SOLD OUT
                        </span>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`text-left p-4 rounded-xl bg-white flex items-center justify-between gap-3 transition-all duration-100 ${
                        isSelected
                          ? 'border-2 border-light-primary shadow-sm'
                          : 'border border-light-outline-variant hover:border-station-ink'
                      }`}
                    >
                      <div>
                        <span className="font-headline text-base font-semibold text-light-on-surface block">
                          {tier.name}
                        </span>
                        <span className="text-xs text-light-on-surface-variant">
                          {tier.description}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span
                          className={`font-mono text-sm font-semibold block tabular-nums ${
                            tier.price === 0 ? 'text-light-primary' : 'text-light-on-surface'
                          }`}
                        >
                          {tier.price === 0 ? 'FREE' : `₱${tier.price}`}
                        </span>
                        <span
                          className={`font-mono text-xs font-medium tabular-nums ${
                            left <= 10 ? 'text-warning' : 'text-success'
                          }`}
                        >
                          {left} LEFT
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <PerforationDivider />

            {/* Tear-Off Booking Stub */}
            <div className="p-6 bg-light-surface-container-low/70 flex flex-col gap-3">
              <button
                type="button"
                disabled={!!activePass || stats.remaining === 0 || event.status !== 'PUBLISHED'}
                onClick={handlePunchTicket}
                className={`w-full inline-flex items-center justify-between px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-semibold transition-opacity shadow-md ${
                  activePass || stats.remaining === 0 || event.status !== 'PUBLISHED'
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:opacity-90'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-signal-yellow" aria-hidden="true" />
                  <span className="text-sm">
                    {activePass ? 'Ticket Already Punched' : 'Punch My Ticket'}
                  </span>
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-xs text-light-on-surface-variant">
                  INSTANT TXK-CODE
                </span>
                <BarcodeStrip height="h-4" />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-light-error-container text-light-on-error-container border border-light-error/30 flex items-center gap-2 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Instant Ticket Reference Code Confirmation */}
              {activePass && (
                <div className="p-4 rounded-xl bg-success-container text-on-success-container border border-success flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold">TICKET PUNCHED!</span>
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xl font-bold tabular-nums">
                    {activePass.txkCode}
                  </span>
                  <span className="text-sm">
                    Saved to My Tickets ({activePass.tierName}). Present this code at the entrance.
                  </span>
                  <Link
                    href="/tickets"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold underline hover:opacity-80 self-start"
                  >
                    <span>Open Boarding Pass in Wallet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </StationShell>
  );
}
