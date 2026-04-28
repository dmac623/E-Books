import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { syncQueue } from '@/lib/jobs/queue';

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const invoice = await prisma.extractedInvoice.update({ where: { id: params.id }, data: { reviewStatus: 'APPROVED' } });
  await prisma.approvalRecord.create({ data: { invoiceId: invoice.id, userId: (await prisma.user.findFirstOrThrow()).id, approved: true } });
  await syncQueue.add('sync-bill', { invoiceId: invoice.id, idempotencyKey: randomUUID() }, { attempts: 5, backoff: { type: 'exponential', delay: 2000 } });
  return NextResponse.json({ approved: true, queuedForSync: true });
}
