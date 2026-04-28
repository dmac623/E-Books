import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const invoices = await prisma.extractedInvoice.findMany({ include: { sourceEmail: true, supplier: true, property: true }, orderBy: { createdAt: 'desc' }, take: 100 });
  return NextResponse.json(invoices.map((i) => ({
    id: i.id,
    supplier: i.supplier?.name,
    property: i.property?.name,
    invoiceNumber: i.invoiceNumber,
    amount: i.totalAmount,
    reviewStatus: i.reviewStatus,
    sourceEmail: i.sourceEmail.sender
  })));
}
