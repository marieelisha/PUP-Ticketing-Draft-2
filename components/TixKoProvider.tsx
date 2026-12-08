'use client';

import React, { createContext, useContext, useState, useCallback, useSyncExternalStore } from 'react';
import {
  AttendeeRecord,
  BoardingPass,
  BranchCode,
  EventStatus,
  INITIAL_ATTENDEES,
  INITIAL_EVENTS,
  INITIAL_PROFILE,
  INITIAL_TICKETS,
  TixKoEvent,
  UserProfile,
} from '@/lib/tixko-data';

interface PersistedState {
  events: TixKoEvent[];
  tickets: BoardingPass[];
  attendees: AttendeeRecord[];
  profile: UserProfile;
}

interface BookTicketResult {
  ok: boolean;
  message: string;
  pass?: BoardingPass;
}

interface TixKoContextValue {
  events: TixKoEvent[];
  tickets: BoardingPass[];
  attendees: AttendeeRecord[];
  profile: UserProfile;
  searchQuery: string;
  activeBranch: BranchCode | 'all';
  setSearchQuery: (q: string) => void;
  setActiveBranch: (branch: BranchCode | 'all') => void;
  bookTicket: (eventId: string, tierId: string) => BookTicketResult;
  cancelTicket: (ticketId: string) => void;
  toggleAttendeeCheckIn: (attendeeId: string) => void;
  saveEvent: (event: TixKoEvent) => void;
  setEventStatus: (eventId: string, status: EventStatus) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  authenticateGate: (params: {
    role: 'student' | 'organizer';
    mode: 'signin' | 'signup';
    fullName?: string;
    email: string;
    homeBranch?: BranchCode;
  }) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'tixko-campus-state-v1';

const SERVER_SNAPSHOT: PersistedState = {
  events: INITIAL_EVENTS,
  tickets: INITIAL_TICKETS,
  attendees: INITIAL_ATTENDEES,
  profile: INITIAL_PROFILE,
};

let clientState: PersistedState | null = null;
const listeners = new Set<() => void>();

function readFromStorage(): PersistedState {
  if (clientState) return clientState;
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      const parsed = JSON.parse(raw);
      clientState = {
        events:
          Array.isArray(parsed.events) && parsed.events.length > 0
            ? parsed.events
            : INITIAL_EVENTS,
        tickets: Array.isArray(parsed.tickets) ? parsed.tickets : INITIAL_TICKETS,
        attendees: Array.isArray(parsed.attendees) ? parsed.attendees : INITIAL_ATTENDEES,
        profile: parsed.profile ? parsed.profile : INITIAL_PROFILE,
      };
      return clientState;
    }
  } catch {
    // Ignore storage read error
  }
  clientState = SERVER_SNAPSHOT;
  return clientState;
}

function updateClientState(updater: (prev: PersistedState) => PersistedState) {
  const current = readFromStorage();
  const next = updater(current);
  clientState = next;
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore quota errors
  }
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getClientSnapshot(): PersistedState {
  return readFromStorage();
}

function getServerSnapshot(): PersistedState {
  return SERVER_SNAPSHOT;
}

const TixKoContext = createContext<TixKoContextValue | null>(null);

export function TixKoProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBranch, setActiveBranch] = useState<BranchCode | 'all'>('all');

  const bookTicket = useCallback(
    (eventId: string, tierId: string): BookTicketResult => {
      const current = readFromStorage();
      const targetEvent = current.events.find((e) => e.id === eventId);
      if (!targetEvent) {
        return { ok: false, message: 'Event platform not found.' };
      }
      if (targetEvent.status !== 'PUBLISHED') {
        return { ok: false, message: 'This event is not currently accepting bookings.' };
      }
      const targetTier = targetEvent.tiers.find((t) => t.id === tierId);
      if (!targetTier) {
        return { ok: false, message: 'Selected ticket tier is unavailable.' };
      }
      if (targetTier.booked >= targetTier.capacity) {
        return { ok: false, message: 'This tier is sold out. Zero overbooking enforced.' };
      }

      const codeNum = Math.floor(1000 + Math.random() * 8999);
      const txkCode = `TXK-2026-${codeNum}`;

      const newPass: BoardingPass = {
        id: `pass-${Date.now()}`,
        txkCode,
        eventId: targetEvent.id,
        eventTitle: targetEvent.shortTitle,
        branch: targetEvent.branch,
        platform: targetEvent.platformLabel,
        venue: targetEvent.shortVenue,
        dateLabel: `${targetEvent.shortDate}, ${targetEvent.startTime}`,
        shortDate: targetEvent.shortDate.toUpperCase(),
        eventTime: targetEvent.startTime,
        boardingTime: targetEvent.boardingTime,
        tierId: targetTier.id,
        tierName: targetTier.name,
        admissionLabel: targetTier.price === 0 ? 'Free Pass' : `₱${targetTier.price} Paid`,
        admissionIsFree: targetTier.price === 0,
        imageUrl: targetEvent.imageUrl,
        status: 'upcoming',
        createdAt: new Date().toISOString(),
      };

      const newAttendee: AttendeeRecord = {
        id: `att-${Date.now()}`,
        txkCode,
        studentName: current.profile.fullName,
        branch: current.profile.homeBranch,
        eventId: targetEvent.id,
        tierName: targetTier.name,
        checkedIn: false,
      };

      updateClientState((prev) => ({
        ...prev,
        events: prev.events.map((ev) =>
          ev.id === eventId
            ? {
                ...ev,
                tiers: ev.tiers.map((tier) =>
                  tier.id === tierId
                    ? { ...tier, booked: Math.min(tier.capacity, tier.booked + 1) }
                    : tier
                ),
              }
            : ev
        ),
        tickets: [newPass, ...prev.tickets],
        attendees: [newAttendee, ...prev.attendees],
      }));

      return {
        ok: true,
        message: 'Saved to My Tickets. Present this code at the entrance.',
        pass: newPass,
      };
    },
    []
  );

  const cancelTicket = useCallback((ticketId: string) => {
    updateClientState((prev) => {
      const target = prev.tickets.find((t) => t.id === ticketId);
      if (!target || target.status !== 'upcoming') return prev;
      return {
        ...prev,
        tickets: prev.tickets.map((t) =>
          t.id === ticketId
            ? { ...t, status: 'cancelled', admissionLabel: 'Released back to pool' }
            : t
        ),
        events: prev.events.map((ev) =>
          ev.id === target.eventId
            ? {
                ...ev,
                tiers: ev.tiers.map((tier) =>
                  tier.id === target.tierId
                    ? { ...tier, booked: Math.max(0, tier.booked - 1) }
                    : tier
                ),
              }
            : ev
        ),
        attendees: prev.attendees.filter((a) => a.txkCode !== target.txkCode),
      };
    });
  }, []);

  const toggleAttendeeCheckIn = useCallback((attendeeId: string) => {
    updateClientState((prev) => ({
      ...prev,
      attendees: prev.attendees.map((a) =>
        a.id === attendeeId ? { ...a, checkedIn: !a.checkedIn } : a
      ),
    }));
  }, []);

  const saveEvent = useCallback((updated: TixKoEvent) => {
    updateClientState((prev) => {
      const exists = prev.events.some((e) => e.id === updated.id);
      return {
        ...prev,
        events: exists
          ? prev.events.map((e) => (e.id === updated.id ? updated : e))
          : [updated, ...prev.events],
      };
    });
  }, []);

  const setEventStatus = useCallback((eventId: string, status: EventStatus) => {
    updateClientState((prev) => ({
      ...prev,
      events: prev.events.map((e) => (e.id === eventId ? { ...e, status } : e)),
    }));
  }, []);

  const updateProfile = useCallback((partial: Partial<UserProfile>) => {
    updateClientState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...partial },
    }));
  }, []);

  const authenticateGate = useCallback(
    ({
      role,
      mode,
      fullName,
      email,
      homeBranch,
    }: {
      role: 'student' | 'organizer';
      mode: 'signin' | 'signup';
      fullName?: string;
      email: string;
      homeBranch?: BranchCode;
    }) => {
      updateClientState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          role,
          signedIn: true,
          email: email.trim() || prev.profile.email,
          fullName:
            mode === 'signup' && fullName?.trim()
              ? fullName.trim()
              : prev.profile.fullName,
          homeBranch:
            mode === 'signup' && homeBranch ? homeBranch : prev.profile.homeBranch,
          orgEmail:
            role === 'organizer' && email.trim() ? email.trim() : prev.profile.orgEmail,
        },
      }));
    },
    []
  );

  const resetDemoData = useCallback(() => {
    clientState = SERVER_SNAPSHOT;
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore
    }
    setSearchQuery('');
    setActiveBranch('all');
    listeners.forEach((cb) => cb());
  }, []);

  return (
    <TixKoContext.Provider
      value={{
        events: state.events,
        tickets: state.tickets,
        attendees: state.attendees,
        profile: state.profile,
        searchQuery,
        activeBranch,
        setSearchQuery,
        setActiveBranch,
        bookTicket,
        cancelTicket,
        toggleAttendeeCheckIn,
        saveEvent,
        setEventStatus,
        updateProfile,
        authenticateGate,
        resetDemoData,
      }}
    >
      {children}
    </TixKoContext.Provider>
  );
}

export function useTixKo() {
  const ctx = useContext(TixKoContext);
  if (!ctx) {
    throw new Error('useTixKo must be used within a TixKoProvider');
  }
  return ctx;
}
