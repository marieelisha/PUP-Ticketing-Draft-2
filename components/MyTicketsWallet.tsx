'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Wallet, QrCode, Ticket } from 'lucide-react';
import { motion } from 'motion/react';
import { useTixKo } from '@/components/TixKoProvider';
import { StationShell } from '@/components/StationShell';
import {
  BarcodeStrip,
  BranchDot,
  CurvedStitchedPocket,
  EventPhoto,
  PerforationDivider,
  QRPassModal,
} from '@/components/TicketUI';
import { BRANCHES, BoardingPass, TicketStatus } from '@/lib/tixko-data';

export function MyTicketsWallet() {
  const { tickets, profile, cancelTicket } = useTixKo();
  const [activeTab, setActiveTab] = useState<TicketStatus>('upcoming');
  const [qrPass, setQrPass] = useState<BoardingPass | null>(null);

  const upcomingPasses = useMemo(
    () => tickets.filter((t) => t.status === 'upcoming'),
    [tickets]
  );
  const pastPasses = useMemo(
    () => tickets.filter((t) => t.status === 'past'),
    [tickets]
  );
  const cancelledPasses = useMemo(
    () => tickets.filter((t) => t.status === 'cancelled'),
    [tickets]
  );

  const peekPass1 = upcomingPasses[2] ?? upcomingPasses[0];
  const peekPass2 = upcomingPasses[1] ?? upcomingPasses[0];
  const primaryPass = upcomingPasses[0] ?? null;

  const totalAttended = pastPasses.length + 3; // includes prior semester stamps

  return (
    <StationShell mode="student">
      {/* Header + Wallet Tabs */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-medium text-light-primary block">
            TICKET WALLET • {profile.studentNumber}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-light-on-background">
            My Boarding Passes
          </h1>
        </div>

        <div
          className="flex items-center gap-1.5 p-1 bg-white/80 backdrop-blur-xl rounded-full border border-white shadow-sm self-start md:self-auto"
          role="tablist"
          aria-label="Ticket status tabs"
        >
          {(
            [
              { key: 'upcoming', label: `Upcoming (${upcomingPasses.length})` },
              { key: 'past', label: `Past (${pastPasses.length})` },
              { key: 'cancelled', label: `Cancelled (${cancelledPasses.length})` },
            ] as const
          ).map((tab) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 ${
                  selected
                    ? 'bg-station-ink text-on-station-ink'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Upcoming Tickets Panel */}
      {activeTab === 'upcoming' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 cols: Curved-Lip Stitched Ticket Pocket Folder + Folder-Tab Rider Stats */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative pt-2">
              {/* Peeking Photo Ticket 1 */}
              {peekPass1 && (
                <div className="mx-8 -mb-8 rounded-t-2xl overflow-hidden border border-white/60 shadow-md relative h-16">
                  <EventPhoto src={peekPass1.imageUrl} alt={peekPass1.eventTitle} />
                  <div className="absolute inset-0 bg-station-ink/85 px-4 pt-2 flex items-start justify-between gap-2">
                    <span className="font-headline text-sm font-semibold text-on-station-ink truncate">
                      {peekPass1.eventTitle}
                    </span>
                    <span className="font-mono text-xs text-signal-yellow tabular-nums shrink-0">
                      {peekPass1.shortDate}
                    </span>
                  </div>
                </div>
              )}

              {/* Peeking Photo Ticket 2 */}
              {peekPass2 && (
                <div className="mx-4 -mb-8 rounded-t-2xl overflow-hidden border border-white/70 shadow-lg relative h-16">
                  <EventPhoto src={peekPass2.imageUrl} alt={peekPass2.eventTitle} />
                  <div className="absolute inset-0 bg-station-ink/85 px-5 pt-2 flex items-start justify-between gap-2">
                    <span className="font-headline text-base font-semibold text-on-station-ink truncate">
                      {peekPass2.eventTitle}
                    </span>
                    <span className="font-mono text-xs text-signal-yellow tabular-nums shrink-0">
                      {peekPass2.shortDate}
                    </span>
                  </div>
                </div>
              )}

              {/* Front Translucent Frosted-Glass Stitched Pocket */}
              <CurvedStitchedPocket>
                <div className="px-6 pb-6 pt-2 flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-white/85 block">
                        Active Boarding Passes
                      </span>
                      <span className="font-headline text-3xl font-bold text-white tabular-nums">
                        {upcomingPasses.length} {upcomingPasses.length === 1 ? 'Pass' : 'Passes'}
                      </span>
                    </div>
                    <span className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Wallet className="w-5 h-5 text-white" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-white/35">
                    <button
                      type="button"
                      disabled={!primaryPass}
                      onClick={() => primaryPass && setQrPass(primaryPass)}
                      className="px-4 py-2 rounded-full bg-white text-light-on-surface text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      Quick QR Scan
                    </button>
                    <span className="font-mono text-xs text-signal-yellow tabular-nums">
                      {primaryPass ? `NEXT: ${primaryPass.shortDate}` : 'NO UPCOMING'}
                    </span>
                  </div>
                </div>
              </CurvedStitchedPocket>
            </div>

            {/* Folder-Tab Rider Stats Card */}
            <div className="flex flex-col">
              <div className="inline-flex items-center gap-2 self-start ml-4 px-3.5 py-1 rounded-t-xl bg-white/85 backdrop-blur-xl border border-b-0 border-white">
                <span className="w-2.5 h-2.5 rounded-full bg-light-secondary" />
                <span className="font-mono text-xs font-medium text-light-on-surface">
                  RIDER STATS • SY 2026
                </span>
              </div>
              <div className="bg-white/85 backdrop-blur-xl rounded-xl rounded-tl-none border border-white shadow-md p-5 grid grid-cols-3 gap-2.5 text-center">
                <div className="p-3 rounded-lg bg-light-surface-container-low/80 border border-light-outline-variant/60">
                  <span className="font-headline text-xl font-semibold text-light-on-surface block tabular-nums">
                    {upcomingPasses.length}
                  </span>
                  <span className="text-xs font-semibold text-light-on-surface-variant">
                    Upcoming
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-light-surface-container-low/80 border border-light-outline-variant/60">
                  <span className="font-headline text-xl font-semibold text-success block tabular-nums">
                    {totalAttended}
                  </span>
                  <span className="text-xs font-semibold text-light-on-surface-variant">
                    Attended
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-light-surface-container-low/80 border border-light-outline-variant/60">
                  <span className="font-headline text-xl font-semibold text-light-primary block tabular-nums">
                    100%
                  </span>
                  <span className="text-xs font-semibold text-light-on-surface-variant">
                    Show Rate
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right 7 cols: Photo-Backed Perforated Boarding Passes */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {upcomingPasses.length === 0 ? (
              <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-10 text-center flex flex-col items-center gap-3 shadow-lg">
                <Ticket className="w-8 h-8 text-light-on-surface-variant" />
                <h2 className="font-headline text-xl font-semibold text-light-on-surface">
                  No upcoming boarding passes
                </h2>
                <p className="text-sm text-light-on-surface-variant max-w-md">
                  Reserve a seat on the Concourse Dashboard to generate your instant TXK boarding pass.
                </p>
                <Link
                  href="/"
                  className="mt-1 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-90"
                >
                  Browse Campus Events
                </Link>
              </div>
            ) : (
              upcomingPasses.map((pass) => {
                const branchInfo = BRANCHES[pass.branch];
                const tierChipClass = pass.admissionIsFree
                  ? pass.branch === 'S'
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-warning-container text-on-warning-container';

                return (
                  <motion.article
                    key={pass.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className="bg-white/85 backdrop-blur-xl text-light-on-surface rounded-2xl border border-white shadow-lg overflow-hidden"
                  >
                    <div className="relative h-24 overflow-hidden">
                      <EventPhoto src={pass.imageUrl} alt={pass.eventTitle} />
                      <div className="absolute inset-0 bg-gradient-to-r from-station-ink/90 via-station-ink/60 to-station-ink/30 px-5 py-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <BranchDot branch={pass.branch} size="md" />
                          <span className="font-mono text-xs text-on-station-ink truncate">
                            {pass.txkCode} • {pass.platform}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-medium px-3 py-0.5 rounded-full bg-success-container text-on-success-container shrink-0">
                          CONFIRMED
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <Link href={`/events/${pass.eventId}`} className="hover:underline">
                            <h2 className="font-headline text-xl font-semibold text-light-on-surface">
                              {pass.eventTitle}
                            </h2>
                          </Link>
                          <span className="text-sm text-light-on-surface-variant">
                            {pass.venue} • {pass.dateLabel}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-xs font-medium px-3 py-1 rounded-full self-start sm:self-center shrink-0 ${tierChipClass}`}
                        >
                          {pass.tierName}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-outline-variant/40">
                        <div>
                          <span className="font-mono text-xs text-light-on-surface-variant block">
                            BRANCH
                          </span>
                          <span className="text-xs font-semibold text-light-on-surface">
                            {branchInfo.shortName}
                          </span>
                        </div>
                        <div>
                          <span className="font-mono text-xs text-light-on-surface-variant block">
                            BOARDING
                          </span>
                          <span className="text-xs font-semibold text-light-on-surface tabular-nums">
                            {pass.boardingTime}
                          </span>
                        </div>
                        <div>
                          <span className="font-mono text-xs text-light-on-surface-variant block">
                            {pass.admissionIsFree ? 'ADMISSION' : 'KIT FEE'}
                          </span>
                          <span
                            className={`text-xs font-semibold tabular-nums ${
                              pass.admissionIsFree ? 'text-success' : 'text-light-on-surface'
                            }`}
                          >
                            {pass.admissionLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <PerforationDivider />

                    <div className="px-5 py-3.5 bg-light-surface-container-low/60 flex items-center justify-between gap-3">
                      <BarcodeStrip height="h-7" />
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => cancelTicket(pass.id)}
                          className="px-4 py-2 rounded-full bg-light-error-container text-light-on-error-container text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => setQrPass(pass)}
                          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-signal-yellow text-on-signal-yellow text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                        >
                          <QrCode className="w-4 h-4" aria-hidden="true" />
                          <span>Show QR</span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* Past Journeys Panel */}
      {activeTab === 'past' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pastPasses.length === 0 ? (
            <div className="md:col-span-2 bg-white/80 rounded-xl border border-white p-8 text-center text-sm text-light-on-surface-variant">
              No past attended passes recorded yet.
            </div>
          ) : (
            pastPasses.map((pass) => (
              <article
                key={pass.id}
                className="bg-white/85 backdrop-blur-xl rounded-xl border border-white p-6 flex items-center justify-between gap-4 shadow-md"
              >
                <div>
                  <span className="font-mono text-xs text-light-on-surface-variant tabular-nums block">
                    {pass.txkCode} • {pass.shortDate}
                  </span>
                  <h3 className="font-headline text-xl font-semibold text-light-on-surface mt-0.5">
                    {pass.eventTitle}
                  </h3>
                  <span className="text-sm text-light-on-surface-variant">
                    {pass.venue} • Attended
                  </span>
                </div>
                <span className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-success-container text-on-success-container shrink-0">
                  STAMPED
                </span>
              </article>
            ))
          )}
        </section>
      )}

      {/* Cancelled Panel */}
      {activeTab === 'cancelled' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cancelledPasses.length === 0 ? (
            <div className="md:col-span-2 bg-white/80 rounded-xl border border-white p-8 text-center text-sm text-light-on-surface-variant">
              No cancelled tickets.
            </div>
          ) : (
            cancelledPasses.map((pass) => (
              <article
                key={pass.id}
                className="bg-white/85 backdrop-blur-xl rounded-xl border border-white p-6 flex items-center justify-between gap-4 shadow-md"
              >
                <div>
                  <span className="font-mono text-xs text-light-on-surface-variant tabular-nums block">
                    {pass.txkCode} • {pass.shortDate}
                  </span>
                  <h3 className="font-headline text-xl font-semibold text-light-on-surface mt-0.5">
                    {pass.eventTitle}
                  </h3>
                  <span className="text-sm text-light-on-surface-variant">
                    {pass.venue} • Released back to pool
                  </span>
                </div>
                <span className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-light-error-container text-light-on-error-container shrink-0">
                  CANCELLED
                </span>
              </article>
            ))
          )}
        </section>
      )}

      <QRPassModal
        open={!!qrPass}
        txkCode={qrPass?.txkCode ?? ''}
        title={qrPass?.eventTitle ?? ''}
        venue={qrPass?.venue}
        dateLabel={qrPass?.dateLabel}
        onClose={() => setQrPass(null)}
      />
    </StationShell>
  );
}
