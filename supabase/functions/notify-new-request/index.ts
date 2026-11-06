/**
 * Emails a new-request alert through Resend. Called by the database trigger in
 * supabase/migrations/20261105140000_request_email_alerts.sql for both the
 * mail-in form and the upholstery form.
 *
 * Supabase settings it needs (Edge Functions → Secrets):
 *   RESEND_API_KEY        the Resend API key
 *   ALERT_EMAIL_TO        the address alerts go to
 *   REQUEST_ALERT_SECRET  the value the SQL script prints; proves the trigger sent this
 *
 * "Verify JWT" must be off for this function: the shared secret does that job.
 *
 * The request is already saved before this runs, so a failure here costs an
 * email, never a lead. Logs carry no customer details.
 */

const FROM = 'Stitchworks Alerts <alerts@westernslopestitchworks.com>';

const SOURCE_LABELS: Record<string, string> = { mail_in: 'mail-in', upholstery: 'upholstery' };
const PROJECT_TYPE_LABELS: Record<string, string> = {
  residential: 'Residential furniture',
  restaurant_bar: 'Restaurant or bar',
  hotel_lodge: 'Hotel or lodge',
  designer_trade: 'Designer or trade',
  other: 'Other',
};

interface AlertPayload {
  request_number?: string;
  source?: string;
  contact_name?: string;
  contact_phone?: string;
  contact_email?: string;
  project_type?: string | null;
  category?: string | null;
  message?: string | null;
}

/** Customer text can't add header lines or stretch a subject. */
const oneLine = (value: string | null | undefined, max = 200) =>
  (value ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

function buildEmail(p: AlertPayload) {
  const kind = SOURCE_LABELS[p.source ?? ''] ?? 'repair';
  const name = oneLine(p.contact_name) || 'Unknown';
  const number = oneLine(p.request_number, 40);
  const email = oneLine(p.contact_email, 254);
  const projectType = p.project_type ? PROJECT_TYPE_LABELS[p.project_type] ?? oneLine(p.project_type) : '';

  const lines = [
    `New ${kind} request ${number}`,
    '',
    `Name: ${name}`,
    `Phone: ${oneLine(p.contact_phone, 40)}`,
    `Email: ${email || '(none given)'}`,
  ];
  if (projectType) lines.push(`Project type: ${projectType}`);
  if (p.category) lines.push(`Category: ${oneLine(p.category, 40)}`);
  if (p.message) lines.push('', 'Message:', p.message.slice(0, 4000));
  lines.push('', 'Photos and full details are in the Repairs tab of the admin app.');

  return {
    from: FROM,
    subject: `New ${kind} request ${number}: ${name}`,
    // Plain text only, so nothing a customer types can render as HTML.
    text: lines.join('\n'),
    ...(email ? { reply_to: email } : {}),
  };
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  const secret = Deno.env.get('REQUEST_ALERT_SECRET');
  if (!secret || req.headers.get('x-alert-secret') !== secret) {
    return new Response('Unauthorized', { status: 401 });
  }

  const apiKey = Deno.env.get('RESEND_API_KEY');
  const to = Deno.env.get('ALERT_EMAIL_TO');
  if (!apiKey || !to) {
    console.error('notify-new-request: RESEND_API_KEY or ALERT_EMAIL_TO is not set');
    return new Response('Not configured', { status: 500 });
  }

  let payload: AlertPayload;
  try {
    payload = await req.json();
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...buildEmail(payload), to: [to] }),
  });
  if (!response.ok) {
    console.error(`notify-new-request: Resend returned ${response.status} for ${oneLine(payload.request_number, 40)}`);
    return new Response('Email failed', { status: 502 });
  }
  return new Response('Sent', { status: 200 });
});
