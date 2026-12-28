import './globals.css';
import Link from 'next/link';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
import OfflineBanner from '@/components/OfflineBanner';

export const metadata = {
  title: 'KC Emergency — Agency Discovery & Response Help',
  description:
    'Find verified nearby emergency response agencies across all 36 states and the FCT in Nigeria. Guest-friendly, accessible, and installable PWA.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'KC Emergency',
  },
};

export const viewport = {
  themeColor: '#102a43',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/icons/icon-192.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icons/icon-192.svg" />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-900 focus:shadow"
        >
          Skip to main content
        </a>

        <header className="bg-brand-700 text-white shadow-sm">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-emergency-600 text-sm font-black text-white"
              >
                +
              </span>
              <span>
                <span className="block text-base font-bold leading-tight">
                  KC Emergency
                </span>
                <span className="block text-xs text-slate-200">
                  All 36 States &amp; FCT • Nigeria
                </span>
              </span>
            </Link>

            <nav className="flex items-center gap-3" aria-label="Primary">
              <ServiceWorkerRegister />
              <Link
                href="/offline"
                className="hidden text-xs font-medium text-slate-200 hover:text-white sm:inline"
              >
                Offline Help
              </Link>
            </nav>
          </div>
        </header>

        <OfflineBanner />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white px-4 py-6 text-xs text-slate-600">
          <div className="mx-auto max-w-5xl space-y-2">
            <p className="font-semibold text-slate-800">
              Important Notice: KC Emergency is an agency-discovery platform, not a
              dispatch service.
            </p>
            <p>
              Do not assume responders have been dispatched or notified. Always call
              official emergency services directly if you are in immediate danger.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
