import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { syncQueue } from '@/lib/jobs/queue';

export async function POST(req: Request) {
  const { invoiceId } = await req.json();
  await syncQueue.add('sync-bill', { invoiceId, idempotencyKey: randomUUID() });
  return NextResponse.json({ queued: true });
}
