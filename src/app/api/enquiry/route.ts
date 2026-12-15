/**
 * Receives an enquiry and passes it to the firm.
 *
 * Each enquiry is emailed through Resend to ENQUIRY_EMAIL_TO (comma-separated), from
 * ENQUIRY_FROM_EMAIL, whose domain must be verified in Resend. The subject starts with the
 * office in capitals (SYDNEY or MELBOURNE) so the firm can sort them at a glance, and
 * Reply-To is the enquirer's email when they gave one. Ben, 16 Dec 2026.
 *
 * Until ENQUIRY_EMAIL_TO and RESEND_API_KEY are both set:
 *   staging     accepts the enquiry and delivers it nowhere, so the form can be tested;
 *   production  refuses, so an enquiry can never be silently lost.
 * Nothing here is logged or sent to analytics: enquiries are confidential.
 */
import { NextResponse } from 'next/server';
import { offices, type OfficeKey } from '@/config/offices';

const clean = (v: unknown, max = 4000) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

export async function POST(request: Request) {
  let body: { office?: string; page?: string; fields?: Record<string, unknown> };
  try { body = await request.json(); } catch { return NextResponse.json({ message: 'Sorry, we could not read that message.' }, { status: 400 }); }

  const f = body.fields ?? {};
  if (clean(f.company)) return NextResponse.json({ ok: true }); // spam trap filled in: pretend success

  const office: OfficeKey = body.office === 'melbourne' ? 'melbourne' : 'sydney';
  const enquiry = {
    office,
    officeName: offices[office].name,
    page: clean(body.page, 300),
    receivedAt: new Date().toISOString(),
    name: clean(f.name, 200),
    phone: clean(f.phone, 60),
    email: clean(f.email, 200),
    topic: clean(f.topic, 60),
    // Any other choices on the form (stage, whether the other party has agreed, and so on).
    answers: Object.fromEntries(Object.entries(f).filter(([k]) => !['name', 'phone', 'email', 'topic', 'message', 'company', 'safe'].includes(k)).map(([k, v]) => [clean(k, 60), clean(v, 200)])),
    safeToLeaveMessage: clean(f.safe, 10) !== 'no',
    message: clean(f.message),
  };

  if (!enquiry.name) return NextResponse.json({ message: 'Please tell us what to call you.' }, { status: 422 });
  if (!enquiry.phone && !enquiry.email) return NextResponse.json({ message: 'Please add a phone number or an email address so we can reply.' }, { status: 422 });

  const to = (process.env.ENQUIRY_EMAIL_TO ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const key = process.env.RESEND_API_KEY ?? '';
  if (to.length === 0 || !key) {
    if (process.env.SITE_ENV === 'production') return NextResponse.json({ message: 'Sorry, we could not send your message just now.' }, { status: 503 });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const from = process.env.ENQUIRY_FROM_EMAIL || 'Nolan website <enquiries@nolanlawyers.com.au>';
  const { subject, text, html } = enquiryEmail(enquiry);
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email) ? enquiry.email : undefined;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from, to, subject, text, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return NextResponse.json({ message: 'Sorry, we could not send your message just now.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}

type Enquiry = {
  office: OfficeKey; officeName: string; page: string; receivedAt: string; name: string; phone: string;
  email: string; topic: string; answers: Record<string, string>; safeToLeaveMessage: boolean; message: string;
};

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const words = (v: string) => v.replace(/[-_]+/g, ' ').trim();

/** The email the firm receives. Office first, in capitals, so it can be sorted at a glance. */
function enquiryEmail(e: Enquiry) {
  const city = offices[e.office].city.toUpperCase();
  const when = new Date(e.receivedAt).toLocaleString('en-AU', { timeZone: 'Australia/Sydney', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  const rows: [string, string][] = [
    ['Office', offices[e.office].city],
    ['Name', e.name],
    ['Phone', e.phone || 'Not given'],
    ['Email', e.email || 'Not given'],
    ['Topic', e.topic ? words(e.topic) : 'Not given'],
    ...Object.entries(e.answers).map(([k, v]): [string, string] => [k === 'stage' ? 'Where they are up to' : k === 'agreed' ? 'Other party agreed to mediate' : words(k), words(v) || '-']),
    ['Safe to leave a message', e.safeToLeaveMessage ? 'Yes' : 'NO'],
    ['Sent from page', e.page || '-'],
    ['Received', `${when} (Sydney time)`],
  ];
  const subject = `${city} enquiry: ${e.name}${e.topic ? ` (${words(e.topic)})` : ''}`;
  const warning = e.safeToLeaveMessage ? '' : 'NOT SAFE TO LEAVE A MESSAGE. Please do not leave a voicemail or a message with anyone else.';

  const text = [
    `${city} OFFICE ENQUIRY`,
    warning,
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Message:',
    e.message || 'No message added.',
    '',
    'Sent by the enquiry form on the Nolan website. Reply to this email to answer the person directly, if they gave an email address.',
  ].join('\n');

  const colour = e.office === 'melbourne' ? '#3A6D8C' : '#B5603A';
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1A2E40;max-width:640px">`
    + `<div style="background:${colour};color:#fff;padding:14px 18px;font-size:18px;font-weight:bold;letter-spacing:1px">${city} OFFICE ENQUIRY</div>`
    + (warning ? `<div style="background:#FCE8E6;border:1px solid #C5221F;color:#C5221F;padding:12px 18px;margin-top:12px;font-weight:bold">${esc(warning)}</div>` : '')
    + `<table style="margin-top:16px;border-collapse:collapse">`
    + rows.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#555;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;vertical-align:top">${k === 'Name' ? `<strong>${esc(v)}</strong>` : esc(v)}</td></tr>`).join('')
    + `</table>`
    + `<div style="margin-top:16px;padding:14px 18px;background:#F8F6F2;white-space:pre-wrap">${esc(e.message || 'No message added.')}</div>`
    + `<p style="font-size:13px;color:#777;margin-top:18px">Sent by the enquiry form on the Nolan website. Reply to this email to answer the person directly, if they gave an email address.</p></div>`;

  return { subject, text, html };
}
