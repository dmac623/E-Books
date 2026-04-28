import { describe, expect, it } from 'vitest';
import { buildQuickBooksBillPayload } from '@/lib/quickbooks/payload';

describe('quickbooks payload', () => {
  it('builds bill payload', () => {
    const payload = buildQuickBooksBillPayload({
      id: 'i1', sourceEmailId: 'e1', documentId: 'd1', supplierId: 's1', propertyId: 'p1', invoiceNumber: 'INV-1',
      invoiceDate: new Date('2026-01-01'), dueDate: new Date('2026-01-15'), totalAmount: 10 as any, taxAmount: null,
      currency: 'USD', paymentTerms: null, notes: null, fieldConfidence: {}, extractionPayload: {}, matchedAccount: null,
      matchedDimensionType: null, matchedDimensionValue: null, duplicateOfInvoiceId: null, reviewStatus: 'APPROVED', createdAt: new Date(), updatedAt: new Date(),
      lineItems: [{ id: 'l1', invoiceId: 'i1', description: 'Water', quantity: null, unitPrice: null, amount: 10 as any, accountHint: 'Utilities' }]
    } as any, { id: 's1', name: 'Vendor', createdAt: new Date(), updatedAt: new Date(), quickbooksRef: 'V1', email: null } as any, { id: 'p1', name: 'Maple', createdAt: new Date(), updatedAt: new Date(), quickbooksRef: 'C1' } as any);

    expect(payload.vendorRef).toBe('V1');
    expect(payload.lineItems[0].dimensionRef).toBe('C1');
  });
});
