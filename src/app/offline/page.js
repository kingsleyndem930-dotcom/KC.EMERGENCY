import Link from 'next/link';

export const metadata = {
  title: 'Offline — KC Emergency',
};

export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold text-amber-950">
          You Are Currently Offline
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-amber-900">
          KC Emergency cannot guarantee live agency discovery, current availability,
          or AI classification without an internet connection.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-amber-900">
          If you are in immediate danger, please use your phone&apos;s dialer to call
          official local emergency services directly.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-900"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
}
