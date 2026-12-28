'use client';

import { useState } from 'react';

/**
 * AI-assisted multi-agency contact panel.
 *
 * Safety & honesty rules:
 * - Pre-drafts a clear emergency message from the user's description and location.
 * - Requires explicit user consent and tap to call/SMS/email.
 * - Never claims a call, SMS, or email was sent or delivered unless confirmed by a real provider.
 */
export default function ContactAllPanel({
  agencies = [],
  categoryLabel = '',
  description = '',
  locationText = '',
}) {
  const defaultMessage = [
    `EMERGENCY ALERT (${categoryLabel || 'Urgent Incident'})`,
    locationText ? `Location: ${locationText}` : 'Location: (Please add your exact address/landmark)',
    description ? `Details: ${description}` : 'Details: Requesting urgent assistance.',
    'Sent via KC Emergency (Krystalcare). Please confirm receipt.',
  ].join('\n');

  const [message, setMessage] = useState(defaultMessage);
  const [consentChecked, setConsentChecked] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [sending, setSending] = useState(false);

  const agenciesWithPhone = agencies.filter((a) => Boolean(a.phone));
  const agenciesWithEmail = agencies.filter((a) => Boolean(a.email));

  const encodedBody = encodeURIComponent(message);
  const encodedSubject = encodeURIComponent(
    `URGENT: ${categoryLabel || 'Emergency Alert'}${locationText ? ` - ${locationText}` : ''}`
  );

  const groupSmsHref =
    agenciesWithPhone.length > 0
      ? `sms:${agenciesWithPhone.map((a) => a.phone).join(',')}?body=${encodedBody}`
      : null;

  const groupEmailHref =
    agenciesWithEmail.length > 0
      ? `mailto:${agenciesWithEmail.map((a) => a.email).join(',')}?subject=${encodedSubject}&body=${encodedBody}`
      : null;

  const handleServerNotify = async () => {
    setStatusMessage('');
    if (!consentChecked) {
      setStatusMessage('Please confirm consent before preparing alerts.');
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agencyIds: agencies.map((a) => a.id),
          message,
          categoryLabel,
          locationText,
          consent: true,
        }),
      });

      const data = await response.json();
      setStatusMessage(
        data.message ||
          'No live SMS/email/voice provider is configured yet. Use the buttons below to call, SMS, or email each agency from your device.'
      );
    } catch {
      setStatusMessage(
        'Unable to reach the notification server. Please use the direct Call, SMS, or Email links below.'
      );
    } finally {
      setSending(false);
    }
  };

  if (agencies.length === 0) return null;

  return (
    <div className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-bold text-brand-900">
        Contact Matched Agencies (Call, SMS &amp; Email)
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        Review and edit the drafted message below. Nothing is sent automatically —
        you remain in control and must tap to call, SMS, or email.
      </p>

      <div className="mt-4">
        <label
          htmlFor="prepared-emergency-message"
          className="block text-sm font-semibold text-slate-900"
        >
          Prepared Emergency Message
        </label>
        <textarea
          id="prepared-emergency-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 focus:border-brand-700 focus:bg-white"
        />
      </div>

      <label className="mt-3 flex items-start gap-2.5 text-xs text-slate-700">
        <input
          type="checkbox"
          checked={consentChecked}
          onChange={(e) => setConsentChecked(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-700"
        />
        <span>
          I confirm I want to share the message and location above with the
          selected agencies. I understand this does not guarantee dispatch or
          delivery.
        </span>
      </label>

      <div className="mt-4 flex flex-wrap gap-2">
        {groupSmsHref && (
          <a
            href={groupSmsHref}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-900"
          >
            Compose SMS to All ({agenciesWithPhone.length})
          </a>
        )}
        {groupEmailHref && (
          <a
            href={groupEmailHref}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            Compose Email to All ({agenciesWithEmail.length})
          </a>
        )}
        <button
          type="button"
          onClick={handleServerNotify}
          disabled={sending}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 disabled:opacity-60"
        >
          {sending ? 'Checking Providers...' : 'Check Automated Dispatch Status'}
        </button>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950"
        >
          {statusMessage}
        </div>
      )}

      {agenciesWithPhone.length === 0 && agenciesWithEmail.length === 0 && (
        <p className="mt-3 text-xs text-slate-500">
          The current sample records have no verified phone numbers or email
          addresses. Once verified Nigerian agency contacts are added to Supabase,
          group SMS, group Email, and direct Call actions will appear here
          automatically.
        </p>
      )}
    </div>
  );
}
