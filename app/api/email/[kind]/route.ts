import { sendWebsiteForm, type EmailKind } from '@/lib/website-form-smtp';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;
export async function POST(request: Request, {params}: {params: Promise<{kind: string}>}) {
    const {kind} = await params;
    if (!['contact','service','checkout'].includes(kind)) return Response.json({error:'Form not found'},{status:404});
    return sendWebsiteForm(request, kind as EmailKind);
}
