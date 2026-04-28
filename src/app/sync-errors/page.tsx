import { prisma } from '@/lib/prisma';
import { InvoiceTable } from '@/components/InvoiceTable';

const statusMap: Record<string,string> = {
  approved: 'APPROVED',
  created: 'CREATED_IN_QUICKBOOKS',
  rejected: 'REJECTED',
  'sync-errors': 'SYNC_ERROR'
};

export default async function Page() {
  const status = statusMap['sync-errors'];
  const invoices = await prisma.extractedInvoice.findMany({ where: { reviewStatus: status as any }, include: { supplier: true, property: true, sourceEmail: true } });
  return <div className="card"><h1>sync-errors</h1><InvoiceTable rows={invoices.map((i) => ({ id: i.id, supplier: i.supplier?.name ?? 'Unknown', property: i.property?.name ?? 'Unknown', invoiceNumber: i.invoiceNumber ?? '-', invoiceDate: i.invoiceDate?.toISOString().slice(0,10) ?? '-', dueDate: i.dueDate?.toISOString().slice(0,10) ?? '-', amount: String(i.totalAmount), confidence: 'N/A', sourceEmail: i.sourceEmail.sender, status: i.reviewStatus }))} /></div>;
}
