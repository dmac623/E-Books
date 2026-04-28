import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json().catch(() => ({}));
  const invoice = await prisma.extractedInvoice.update({ where: { id: params.id }, data: { reviewStatus: 'REJECTED' } });
  await prisma.approvalRecord.create({ data: { invoiceId: invoice.id, userId: (await prisma.user.findFirstOrThrow()).id, approved: false, reason: body.reason ?? 'Rejected during review' } });
  return NextResponse.json({ rejected: true });
}
