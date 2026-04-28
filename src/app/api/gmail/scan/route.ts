import { NextResponse } from 'next/server';
import { invoiceQueue } from '@/lib/jobs/queue';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  await invoiceQueue.add('scan', { query: body.query ?? 'label:invoices newer_than:30d' }, { attempts: 3, backoff: { type: 'exponential', delay: 1000 } });
  return NextResponse.json({ queued: true });
}
