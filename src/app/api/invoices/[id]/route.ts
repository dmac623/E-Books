import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const patch = await req.json();
  const before = await prisma.extractedInvoice.findUnique({ where: { id: params.id } });
  const updated = await prisma.extractedInvoice.update({ where: { id: params.id }, data: patch });
  await prisma.auditLog.create({ data: { action: 'invoice.edit', entityType: 'ExtractedInvoice', entityId: params.id, before: before as any, after: updated as any, source: 'api' } });
  return NextResponse.json({ id: updated.id });
}
