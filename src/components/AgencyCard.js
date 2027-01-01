'use client';

const STATUS_STYLES = {
  verified: {
    label: 'Verified',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  unverified: {
    label: 'Unverified',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  sample: {
    label: 'Sample Data (Not Real)',
    className: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  outdated: {
    label: 'Outdated — Needs Review',
    className: 'bg-orange-50 text-orange-800 border-orange-200',
  },
};

export default function AgencyCard({ agency }) {
  const status = STATUS_STYLES[agency.verificationStatus] || STATUS_STYLES.unverified;
  const hasCoords = agency.latitude != null && agency.longitude != null;
  const directionsUrl = hasCoords
    ? `https://www.google.com/maps/dir/?api=1&destination=${agency.latitude},${agency.longitude}`
    : null;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-brand-900">{agency.name}</h3>
          <p className="text-sm font-medium text-brand-500">{agency.agencyType}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {agency.matchTier && (
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                agency.matchTier.startsWith('Local')
                  ? 'border-brand-700 bg-brand-50 text-brand-700'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              {agency.matchTier}
            </span>
          )}
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${status.className}`}
          >
            {status.label}
          </span>
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-700">{agency.description}</p>

      <dl className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-700 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-slate-900">Address</dt>
          <dd>{agency.address}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900">Area & Distance</dt>
          <dd>
            {agency.lga}, {agency.state}
            {agency.distanceKm !== null && ` • approx. ${agency.distanceKm} km away`}
            {agency.servesLga && ' • Covers selected LGA'}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900">Operating Hours</dt>
          <dd>{agency.operatingHours || 'Not confirmed'}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900">Verification</dt>
          <dd>
            {agency.lastVerifiedAt
              ? `Last verified: ${agency.lastVerifiedAt}`
              : 'Not yet verified'}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        {agency.phone ? (
          <>
            <a
              href={`tel:${agency.phone}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emergency-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emergency-700"
            >
              Call {agency.phone}
            </a>
            <a
              href={`sms:${agency.phone}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
            >
              Compose SMS
            </a>
          </>
        ) : (
          <span className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
            No verified phone number available yet
          </span>
        )}

        {agency.email && (
          <a
            href={`mailto:${agency.email}`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            Email Agency
          </a>
        )}

        {directionsUrl && (
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            Directions
          </a>
        )}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Source: {agency.verificationSource}. Clicking Call, SMS, or Email opens your
        device app and does not confirm that the agency has been notified.
      </p>
    </article>
  );
}
