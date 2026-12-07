import nodemailer from 'nodemailer';
import { quoteSchema } from '@/lib/validation';
import { createHash } from 'node:crypto';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;
// Best-effort per-instance throttling; Vercel Firewall provides the outer boundary.
const attempts = new Map<string, { count: number; until: number }>();
const responses = new Map<string, { until: number; result: Promise<boolean> }>();
const inbox = 'info@metsnepal.com';
const reply = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
    const origin = request.headers.get('origin');
    if (!origin || origin !== new URL(request.url).origin) return reply({ error: 'Invalid request origin.' }, 403);
    if (!request.headers.get('content-type')?.includes('application/json')) return reply({ error: 'JSON required.' }, 415);
    const now = Date.now();
    for (const [key, value] of attempts) if (value.until < now) attempts.delete(key);
    for (const [key, value] of responses) if (value.until < now) responses.delete(key);
    if (attempts.size > 10000 || responses.size > 10000) return reply({ error: 'Please try again later.' }, 429);
    const ip = createHash('sha256').update(request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || 'unknown').digest('hex');
    const limit = attempts.get(ip) || { count: 0, until: now + 600000 };
    limit.count++; attempts.set(ip, limit);
    if (limit.count > 10) return reply({ error: 'Too many requests. Please try again in 10 minutes.' }, 429);
    let raw;
    try {
        if (Number(request.headers.get('content-length')) > 15000) return reply({ error: 'Request too large.' }, 413);
        const text = await request.text();
        if (text.length > 15000) return reply({ error: 'Request too large.' }, 413);
        raw = JSON.parse(text);
    } catch { return reply({ error: 'Invalid quotation request.' }, 400); }
    const parsed = quoteSchema.safeParse(raw);
    if (!parsed.success) return reply({ error: parsed.error.issues[0]?.message || 'Please check your details.' }, 400);
    const key = request.headers.get('Idempotency-Key');
    if (!key || !/^[0-9a-f-]{36}$/i.test(key)) return reply({ error: 'Please refresh the form and try again.' }, 400);
    const host = process.env.SMTP_HOST, user = process.env.SMTP_USER, pass = process.env.SMTP_PASSWORD;
    const port = Number(process.env.SMTP_PORT || 465);
    if (!host || !user || !pass || ![465, 587].includes(port)) return reply({ error: 'Quotation email is not configured yet. Please call or WhatsApp our team. Your details remain here.' }, 503);
    const data = parsed.data;
    const fingerprint = createHash('sha256').update(ip + key + JSON.stringify(data)).digest('hex');
    const previous = responses.get(fingerprint);
    const send = async () => {
        const transport = nodemailer.createTransport({ host, port, secure: port === 465, requireTLS: true,
            auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000,
            tls: { rejectUnauthorized: true }, logger: false, debug: false });
        try {
            const result = await transport.sendMail({ from: { name: 'METS Nepal website', address: user }, to: inbox,
                ...(data.email ? { replyTo: data.email } : {}), subject: 'METS Nepal — Quotation request',
                messageId: `<quote-${key}@metsnepal.com>`,
                text: ['Quotation request', `Reference: ${key}`, ...Object.entries(data).filter(([name]) => name !== 'website').map(([name, value]) => `${name}: ${value}`)].join('\n') });
            return result.accepted.some(address => String(address).toLowerCase() === inbox);
        } catch (error) {
            // Record only a diagnostic code, never credentials or customer details.
            const code = (error as { code?: string }).code;
            console.error('Quotation SMTP failed', ['EAUTH', 'ECONNECTION', 'ETIMEDOUT', 'EDNS', 'ESOCKET', 'EENVELOPE'].includes(code || '') ? code : 'SEND_FAILED');
            return false;
        } finally { transport.close(); }
    };
    const result = previous?.result || send();
    if (!previous) responses.set(fingerprint, { until: now + 600000, result });
    if (!await result) { responses.delete(fingerprint); return reply({ error: 'Your quotation could not be emailed. Your details remain here. Please retry later or contact us by phone or WhatsApp.' }, 502); }
    return reply({ ok: true, emailStatus: 'accepted', reference: key });
}
