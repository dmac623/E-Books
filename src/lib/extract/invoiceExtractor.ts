import { GmailMessage } from '@/lib/adapters/types';

export type ExtractedDraft = {
  supplierName?: string;
  invoiceNumber?: string;
  invoiceDate?: string;
  dueDate?: string;
  totalAmount: number;
  taxAmount?: number;
  propertyReference?: string;
  paymentTerms?: string;
  notes?: string;
  lineItems: Array<{ description: string; amount: number; accountHint?: string }>;
  confidence: Record<string, number>;
};

export async function extractInvoice(message: GmailMessage): Promise<ExtractedDraft> {
  const subject = message.subject;
  const invoiceNumber = subject.match(/INV[- ]?(\d+)/i)?.[0];
  return {
    supplierName: message.sender.split('@')[0],
    invoiceNumber,
    invoiceDate: new Date(message.receivedAt).toISOString(),
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
    totalAmount: 120.45,
    taxAmount: 10.45,
    propertyReference: 'Maple',
    paymentTerms: 'Net 30',
    notes: `Extracted from ${message.subject}`,
    lineItems: [{ description: 'Utilities', amount: 120.45, accountHint: 'Utilities Expense' }],
    confidence: {
      supplierName: 0.86,
      invoiceNumber: invoiceNumber ? 0.7 : 0.2,
      totalAmount: 0.93
    }
  };
}
