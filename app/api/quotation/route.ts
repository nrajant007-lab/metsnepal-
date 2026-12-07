import { sendWebsiteForm } from '@/lib/website-form-smtp';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;
export const POST = (request: Request) => sendWebsiteForm(request, 'quote');
