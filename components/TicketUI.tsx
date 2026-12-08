'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { BRANCHES, BranchCode } from '@/lib/tixko-data';
import { Ticket, QrCode, X, Copy, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export function BranchDot({ branch, size = 'sm' }: { branch: BranchCode; size?: 'sm' | 'md' | 'lg' }) {
  const info = BRANCHES[branch];
  const sizeClass =
    size === 'lg'
      ? 'w-8 h-8 text-xs'
      : size === 'md'
        ? 'w-7 h-7 text-xs'
        : 'w-5 h-5 text-[11px]';
  return (
    <span
      className={`${sizeClass} rounded-full ${info.badgeClass} inline-flex items-center justify-center font-mono font-semibold shrink-0`}
    >
      {branch}
    </span>
  );
}

export function PerforationDivider({
  orientation = 'horizontal',
  notchSize = 'md',
}: {
  orientation?: 'horizontal' | 'vertical';
  notchSize?: 'sm' | 'md';
}) {
  if (orientation === 'vertical') {
    const notch = notchSize === 'sm' ? 'w-4 h-4 -mt-2 -mb-2' : 'w-5 h-5 -mt-2.5 -mb-2.5';
    return (
      <div className="hidden md:flex flex-col items-center justify-between shrink-0" aria-hidden="true">
        <div
          className={`${notch.split(' ').slice(0, 3).join(' ')} rounded-full bg-light-background border-b border-light-outline-variant`}
        />
        <div className="flex-1 border-l-2 border-dashed border-light-outline-variant/80" />
        <div
          className={`${notch.split(' ').slice(0, 2).join(' ')} ${notch.split(' ').pop()} rounded-full bg-light-background border-t border-light-outline-variant`}
        />
      </div>
    );
  }

  const leftNotch = notchSize === 'sm' ? 'w-4 h-4 -ml-2' : 'w-5 h-5 -ml-2.5';
  const rightNotch = notchSize === 'sm' ? 'w-4 h-4 -mr-2' : 'w-5 h-5 -mr-2.5';
  return (
    <div className="relative flex items-center" aria-hidden="true">
      <div className={`${leftNotch} rounded-full bg-light-background border-r border-light-outline-variant shrink-0`} />
      <div className="flex-1 border-t-2 border-dashed border-light-outline-variant/80" />
      <div className={`${rightNotch} rounded-full bg-light-background border-l border-light-outline-variant shrink-0`} />
    </div>
  );
}

export function BarcodeStrip({ height = 'h-7' }: { height?: string }) {
  const bars = [
    'w-1 h-full',
    'w-0.5 h-5/6',
    'w-1.5 h-full',
    'w-0.5 h-3/4',
    'w-1 h-full',
    'w-1.5 h-5/6',
    'w-0.5 h-full',
    'w-1 h-full',
  ];
  return (
    <div className={`flex items-end gap-1 ${height}`} aria-hidden="true">
      {bars.map((cls, idx) => (
        <div key={idx} className={`${cls} bg-station-ink rounded-[0.5px]`} />
      ))}
    </div>
  );
}

export function EventPhoto({
  src,
  alt,
  className = 'w-full h-full object-cover',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-station-ink via-light-primary to-blue-line flex items-center justify-center p-4 text-on-station-ink">
        <div className="flex items-center gap-2 opacity-80">
          <Ticket className="w-5 h-5 text-signal-yellow shrink-0" />
          <span className="font-mono text-xs truncate">{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 600px"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}

export function CurvedStitchedPocket({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/40 bg-light-primary/85 backdrop-blur-2xl text-light-on-primary">
      <svg viewBox="0 0 400 28" preserveAspectRatio="none" className="w-full h-7 block" aria-hidden="true">
        <path
          d="M0,0 L120,0 C145,0 155,22 200,22 C245,22 255,0 280,0 L400,0 L400,28 L0,28 Z"
          fill="rgba(255,255,255,0.08)"
        />
        <path
          d="M8,6 L118,6 C142,6 154,25 200,25 C246,25 258,6 282,6 L392,6"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />
      </svg>
      {children}
    </div>
  );
}

export function QRPassModal({
  open,
  txkCode,
  title,
  venue,
  dateLabel,
  onClose,
}: {
  open: boolean;
  txkCode: string;
  title: string;
  venue?: string;
  dateLabel?: string;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(txkCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 bg-station-ink/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white/95 backdrop-blur-xl text-light-on-surface rounded-2xl border border-white max-w-sm w-full overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-4 flex items-center justify-between border-b border-light-outline-variant/60">
              <span className="font-mono text-xs font-medium text-light-primary tracking-wider">
                TURNSTILE QR PASS
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close QR pass"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 flex flex-col items-center text-center gap-4">
              <div className="w-44 h-44 rounded-xl bg-white border border-light-outline-variant flex items-center justify-center shadow-sm p-4">
                <QrCode className="w-32 h-32 text-station-ink stroke-[1.5]" />
              </div>

              <div className="flex flex-col gap-1">
                <h3 id="qr-modal-title" className="font-headline text-xl font-semibold text-light-on-surface">
                  {title}
                </h3>
                {(venue || dateLabel) && (
                  <p className="font-body text-sm text-light-on-surface-variant">
                    {[venue, dateLabel].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xl font-semibold text-light-primary tabular-nums">
                  {txkCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy ticket code"
                  className="w-8 h-8 rounded-lg bg-light-surface-container hover:bg-light-primary-container text-light-on-surface inline-flex items-center justify-center transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <p className="font-body text-sm text-light-on-surface-variant">
                Hold this code up to the organizer scanner at the venue entrance.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
