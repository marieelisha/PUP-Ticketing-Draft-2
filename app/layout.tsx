import type { Metadata } from 'next';
import { Instrument_Sans, Instrument_Serif, Spline_Sans_Mono } from 'next/font/google';
import './globals.css';
import { TixKoProvider } from '@/components/TixKoProvider';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-spline-mono',
});

export const metadata: Metadata = {
  title: 'TixKo — Centralized PUP Event Ticketing',
  description:
    'Discover seminars, workshops, and performances across PUP branches with instant seat-locked boarding passes and organizer capacity controls.',
  openGraph: {
    title: 'TixKo — Centralized PUP Event Ticketing',
    description:
      'Discover seminars, workshops, and performances across PUP branches with instant seat-locked boarding passes.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TixKo — Centralized PUP Event Ticketing',
    description:
      'Discover seminars, workshops, and performances across PUP branches with instant seat-locked boarding passes.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${splineSansMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="concourse-mesh text-light-on-background font-body antialiased min-h-screen relative overflow-x-hidden"
      >
        <div className="fixed inset-0 dot-grid pointer-events-none z-0" aria-hidden="true" />
        <TixKoProvider>{children}</TixKoProvider>
      </body>
    </html>
  );
}
