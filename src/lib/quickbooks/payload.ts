import { ExtractedInvoice, InvoiceLineItem, Property, Supplier } from '@prisma/client';
import { QuickBooksBillPayload } from '@/lib/adapters/types';

export function buildQuickBooksBillPayload(
  invoice: ExtractedInvoice & { lineItems: InvoiceLineItem[] },
  supplier: Supplier,
  property?: Property
): QuickBooksBillPayload {
  return {
    vendorRef: supplier.quickbooksRef ?? supplier.id,
    txnDate: (invoice.invoiceDate ?? new Date()).toISOString().slice(0, 10),
    dueDate: invoice.dueDate?.toISOString().slice(0, 10),
    docNumber: invoice.invoiceNumber ?? undefined,
    privateNote: invoice.notes ?? undefined,
    lineItems: invoice.lineItems.map((li) => ({
      amount: Number(li.amount),
      description: li.description,
      accountRef: li.accountHint ?? invoice.matchedAccount ?? undefined,
      dimensionRef: property?.quickbooksRef ?? property?.id
    }))
  };
}
