import { NextResponse } from 'next/server';

/**
 * POST /api/notify
 *
 * Server-side scaffold for multi-agency Call / SMS / Email notifications.
 *
 * Safety & honesty rules:
 * - Never sends automated calls/SMS/emails without explicit user consent and
 *   configured, verified provider credentials (e.g., Termii/Twilio for SMS/voice,
 *   Resend/SendGrid for email).
 * - Never claims an agency was notified unless the provider explicitly confirms it.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (!body?.consent) {
    return NextResponse.json(
      { error: 'Explicit user consent is required before sending alerts.' },
      { status: 400 }
    );
  }

  const hasSmsProvider = Boolean(
    process.env.TERMII_API_KEY || process.env.TWILIO_AUTH_TOKEN
  );
  const hasEmailProvider = Boolean(
    process.env.RESEND_API_KEY || process.env.SENDGRID_API_KEY
  );
  const hasVoiceProvider = Boolean(process.env.TWILIO_AUTH_TOKEN);

  if (!hasSmsProvider && !hasEmailProvider && !hasVoiceProvider) {
    return NextResponse.json({
      sent: false,
      providers: {
        sms: false,
        email: false,
        call: false,
      },
      message:
        'Automated SMS, email, and voice calling are not connected yet. No agencies were notified by the server. Please use the direct Call, SMS, or Email links on your device.',
    });
  }

  // Real provider calls will be wired here once API keys and verified agency contacts are configured.
  return NextResponse.json({
    sent: false,
    providers: {
      sms: hasSmsProvider,
      email: hasEmailProvider,
      call: hasVoiceProvider,
    },
    message:
      'Provider keys detected, but live dispatch integration is pending final verification. Please call or message agencies directly using your device.',
  });
}
