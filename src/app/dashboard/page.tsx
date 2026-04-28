import { prisma } from '@/lib/prisma';
import { InvoiceTable } from '@/components/InvoiceTable';

export default async function Dashboard() {
  const invoices = await prisma.extractedInvoice.findMany({ include: { supplier: true, property: true, sourceEmail: true }, take: 50, orderBy: { createdAt: 'desc' } });
  return <div className="card"><h1>Review Queue</h1><InvoiceTable rows={invoices.map((i) => ({
    id: i.id,
    supplier: i.supplier?.name ?? 'Unmatched',
    property: i.property?.name ?? 'Unmatched',
    invoiceNumber: i.invoiceNumber ?? '-',
    invoiceDate: i.invoiceDate?.toISOString().slice(0,10) ?? '-',
    dueDate: i.dueDate?.toISOString().slice(0,10) ?? '-',
    amount: String(i.totalAmount),
    confidence: `${Math.round(((i.fieldConfidence as any)?.totalAmount ?? 0) * 100)}%`,
    sourceEmail: i.sourceEmail.sender,
    status: i.reviewStatus
  }))} /></div>;
}
