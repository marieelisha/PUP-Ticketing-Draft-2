'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { useTixKo } from '@/components/TixKoProvider';
import { StationShell } from '@/components/StationShell';
import { BranchDot, EventPhoto, PerforationDivider } from '@/components/TicketUI';
import {
  BRANCHES,
  BranchCode,
  EVENT_PHOTOS,
  EventStatus,
  TicketTier,
  TixKoEvent,
} from '@/lib/tixko-data';

export function EventBuilderClient({ eventId }: { eventId?: string }) {
  const { events, saveEvent } = useTixKo();

  const sourceEvent = useMemo(() => {
    if (eventId) {
      const found = events.find((e) => e.id === eventId);
      if (found) return found;
    }
    return events.find((e) => e.id === 'evt-hackathon-kickoff') ?? events[0];
  }, [events, eventId]);

  return (
    <EventBuilderForm
      key={sourceEvent.id}
      sourceEvent={sourceEvent}
      saveEvent={saveEvent}
    />
  );
}

function EventBuilderForm({
  sourceEvent,
  saveEvent,
}: {
  sourceEvent: TixKoEvent;
  saveEvent: (event: TixKoEvent) => void;
}) {
  const [title, setTitle] = useState(sourceEvent.title);
  const [category, setCategory] = useState(sourceEvent.category);
  const [branch, setBranch] = useState<BranchCode>(sourceEvent.branch);
  const [venue, setVenue] = useState(sourceEvent.venue);
  const [dateWindow, setDateWindow] = useState(
    `${sourceEvent.shortDate} • ${sourceEvent.timeWindow}`
  );
  const [eligibleBranches, setEligibleBranches] = useState<BranchCode[]>(
    sourceEvent.eligibleBranches
  );
  const [photoIdx, setPhotoIdx] = useState(() => {
    const idx = EVENT_PHOTOS.findIndex((p) => p.url === sourceEvent.imageUrl);
    return idx >= 0 ? idx : 2;
  });
  const [tiers, setTiers] = useState<TicketTier[]>(sourceEvent.tiers);
  const [status, setStatus] = useState<EventStatus>(sourceEvent.status);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const totalSeats = useMemo(
    () => tiers.reduce((sum, t) => sum + (Number(t.capacity) || 0), 0),
    [tiers]
  );

  const toggleEligible = (code: BranchCode) => {
    setEligibleBranches((prev) =>
      prev.includes(code)
        ? prev.length > 1
          ? prev.filter((c) => c !== code)
          : prev
        : [...prev, code]
    );
  };

  const updateTier = (tierId: string, patch: Partial<TicketTier>) => {
    setTiers((prev) => prev.map((t) => (t.id === tierId ? { ...t, ...patch } : t)));
  };

  const addTier = () => {
    setTiers((prev) => [
      ...prev,
      {
        id: `tier-${Date.now()}`,
        name: 'New Campus Pass',
        description: 'Standard venue admission',
        price: 0,
        capacity: 25,
        booked: 0,
      },
    ]);
  };

  const removeTier = (tierId: string) => {
    if (tiers.length <= 1) return;
    setTiers((prev) => prev.filter((t) => t.id !== tierId));
  };

  const commitEvent = (nextStatus: EventStatus, label: string) => {
    const [datePart, timePart] = dateWindow.split('•').map((s) => s.trim());
    const updated: TixKoEvent = {
      ...sourceEvent,
      title: title.trim() || sourceEvent.title,
      shortTitle: title.trim() || sourceEvent.shortTitle,
      category,
      branch,
      eligibleBranches,
      venue: venue.trim() || sourceEvent.venue,
      shortVenue: (venue.trim() || sourceEvent.venue).split(',')[0],
      shortDate: datePart || sourceEvent.shortDate,
      timeWindow: timePart || sourceEvent.timeWindow,
      imageUrl: EVENT_PHOTOS[photoIdx].url,
      tiers,
      status: nextStatus,
    };
    setStatus(nextStatus);
    saveEvent(updated);
    setSaveFeedback(label);
    setTimeout(() => setSaveFeedback(null), 2600);
  };

  const statusBadgeClass =
    status === 'PUBLISHED'
      ? 'bg-success-container text-on-success-container'
      : status === 'CANCELLED'
        ? 'bg-light-error-container text-light-on-error-container'
        : 'bg-warning-container text-on-warning-container';

  const statusText = status === 'DRAFT' ? 'DRAFT • UNPUBLISHED' : status;

  return (
    <StationShell
      mode="organizer"
      footerLeft="TixKo • Station Control Tower"
      footerRight="ZERO OVERBOOKING GUARANTEE"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/organizer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-xl border border-white text-xs font-semibold text-light-on-surface hover:border-station-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Control Tower</span>
        </Link>

        <div className="flex items-center gap-3 flex-wrap">
          {saveFeedback && (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-success">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{saveFeedback}</span>
            </span>
          )}
          <span className={`font-mono text-xs font-medium px-3 py-1 rounded-full ${statusBadgeClass}`}>
            {statusText}
          </span>
          <span className="font-mono text-xs text-light-on-surface-variant">
            {sourceEvent.code}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 flex flex-col">
          <div className="inline-flex items-center gap-2 self-start ml-4 px-4 py-1.5 rounded-t-xl bg-white/85 backdrop-blur-xl border border-b-0 border-white">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-line" />
            <span className="font-mono text-xs font-medium text-light-on-surface">
              EVENT PLATFORM • DETAILS &amp; SCHEDULE
            </span>
          </div>

          <div className="bg-white/85 backdrop-blur-xl text-light-on-surface rounded-2xl rounded-tl-none border border-white shadow-xl overflow-hidden flex flex-col">
            <div className="relative h-36 overflow-hidden">
              <EventPhoto src={EVENT_PHOTOS[photoIdx].url} alt={title} />
              <div className="absolute inset-0 bg-gradient-to-t from-station-ink/90 via-station-ink/45 to-station-ink/20 px-6 py-4 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-mono text-xs text-signal-yellow block">COVER BANNER</span>
                  <h1 className="font-headline text-2xl font-bold text-on-station-ink truncate">
                    {title || 'Untitled Event'}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => setPhotoIdx((i) => (i + 1) % EVENT_PHOTOS.length)}
                  className="px-3.5 py-1.5 rounded-full bg-white/90 text-station-ink text-xs font-semibold hover:bg-signal-yellow transition-colors whitespace-nowrap shrink-0"
                >
                  Change Photo
                </button>
              </div>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="evt-title" className="text-xs font-semibold text-light-on-surface">
                    Event Title
                  </label>
                  <input
                    id="evt-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="evt-category" className="text-xs font-semibold text-light-on-surface">
                    Category
                  </label>
                  <select
                    id="evt-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  >
                    <option value="Workshop / Hackathon">Workshop / Hackathon</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Seminar">Seminar</option>
                    <option value="Performance">Performance</option>
                    <option value="Design Lab">Design Lab</option>
                    <option value="Forum">Forum</option>
                    <option value="Featured Express">Featured Express</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="evt-branch" className="text-xs font-semibold text-light-on-surface">
                    Host Campus Branch
                  </label>
                  <select
                    id="evt-branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value as BranchCode)}
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  >
                    <option value="M">M • PUP Sta. Mesa</option>
                    <option value="Q">Q • PUP Quezon City</option>
                    <option value="T">T • PUP Taguig</option>
                    <option value="S">S • PUP San Juan</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="evt-venue" className="text-xs font-semibold text-light-on-surface">
                    Venue Platform
                  </label>
                  <input
                    id="evt-venue"
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="evt-date" className="text-xs font-semibold text-light-on-surface">
                    Date &amp; Boarding Window
                  </label>
                  <input
                    id="evt-date"
                    type="text"
                    value={dateWindow}
                    onChange={(e) => setDateWindow(e.target.value)}
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low/70 px-3.5 py-2.5 font-mono text-xs text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-light-on-surface">
                  Eligible PUP Branches
                </span>
                <div className="flex flex-wrap gap-2">
                  {(['M', 'Q', 'T', 'S'] as BranchCode[]).map((code) => {
                    const checked = eligibleBranches.includes(code);
                    return (
                      <label
                        key={code}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-surface-container-low border cursor-pointer transition-colors ${
                          checked ? 'border-light-primary' : 'border-light-outline-variant/70'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEligible(code)}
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

            <PerforationDivider />

            <div className="px-6 py-4 bg-light-surface-container-low/60 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => commitEvent('CANCELLED', 'Event cancelled')}
                className="px-4 py-2 rounded-full bg-light-error-container text-light-on-error-container text-xs font-semibold hover:opacity-90 whitespace-nowrap"
              >
                Cancel Event
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => commitEvent('DRAFT', 'Draft saved')}
                  className="px-4 py-2 rounded-full bg-white border border-light-outline-variant text-xs font-semibold hover:border-station-ink whitespace-nowrap"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => commitEvent('PUBLISHED', 'Published to Departure Board')}
                  className="px-5 py-2 rounded-full bg-success text-on-success text-xs font-semibold hover:opacity-90 shadow-sm whitespace-nowrap"
                >
                  Publish Event
                </button>
              </div>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-5 flex flex-col">
          <div className="inline-flex items-center gap-2 self-start ml-4 px-4 py-1.5 rounded-t-xl bg-white/85 backdrop-blur-xl border border-b-0 border-white">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary" />
            <span className="font-mono text-xs font-medium text-light-on-surface">
              TICKET TIERS &amp; SEAT CAPS
            </span>
          </div>

          <div className="bg-white/85 backdrop-blur-xl text-light-on-surface rounded-2xl rounded-tl-none border border-white shadow-xl overflow-hidden">
            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-xl font-semibold text-light-on-surface">
                  Seat Allocation
                </h2>
                <span className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container tabular-nums">
                  {totalSeats} / {totalSeats} CAP
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="p-4 rounded-xl bg-light-surface-container-low/80 border border-light-outline-variant/60 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={tier.name}
                        onChange={(e) => updateTier(tier.id, { name: e.target.value })}
                        aria-label="Tier name"
                        className="font-headline text-base font-semibold text-light-on-surface bg-transparent border-b border-transparent focus:border-light-primary focus:outline-none w-full"
                      />
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${
                            tier.price === 0 ? 'text-success' : 'text-light-primary'
                          }`}
                        >
                          {tier.price === 0 ? 'FREE' : `₱${tier.price}`}
                        </span>
                        {tiers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeTier(tier.id)}
                            aria-label={`Remove ${tier.name}`}
                            className="text-light-on-surface-variant hover:text-light-error"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-light-on-surface-variant">Price (₱)</span>
                      <input
                        type="number"
                        min={0}
                        value={tier.price}
                        onChange={(e) =>
                          updateTier(tier.id, { price: Math.max(0, Number(e.target.value) || 0) })
                        }
                        aria-label={`${tier.name} price`}
                        className="w-24 rounded-lg border border-light-outline-variant bg-white px-3 py-1 font-mono text-xs text-right tabular-nums"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-light-on-surface-variant">Seat Limit</span>
                      <input
                        type="number"
                        min={Math.max(1, tier.booked)}
                        value={tier.capacity}
                        onChange={(e) =>
                          updateTier(tier.id, {
                            capacity: Math.max(Math.max(1, tier.booked), Number(e.target.value) || 1),
                          })
                        }
                        aria-label={`${tier.name} seat limit`}
                        className="w-24 rounded-lg border border-light-outline-variant bg-white px-3 py-1 font-mono text-xs text-right tabular-nums"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addTier}
                className="w-full py-2.5 rounded-xl border border-dashed border-light-outline-variant hover:border-light-primary text-xs font-semibold text-light-primary inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Ticket Tier</span>
              </button>
            </div>

            <PerforationDivider />

            <div className="px-6 py-4 bg-light-surface-container-low/60 flex items-center justify-between">
              <span className="font-mono text-xs text-light-on-surface-variant">
                AUTO-LOCK AT CAP
              </span>
              <span className="font-mono text-xs font-medium text-success">
                0 OVERBOOKINGS
              </span>
            </div>
          </div>
        </aside>
      </div>
    </StationShell>
  );
}
