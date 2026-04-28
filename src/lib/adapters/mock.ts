import { GmailAdapter, GmailMessage, QuickBooksAdapter, QuickBooksBillPayload } from './types';

export class MockGmailAdapter implements GmailAdapter {
  async scanInvoices(): Promise<GmailMessage[]> {
    return [{
      messageId: `mock-${Date.now()}`,
      sender: 'billing@acme.test',
      subject: 'Utility Invoice INV-2001',
      receivedAt: new Date().toISOString(),
      gmailLink: 'https://mail.google.com/mock',
      attachments: [{ filename: 'invoice.pdf', mimeType: 'application/pdf', contentBase64: Buffer.from('fake').toString('base64') }]
    }];
  }
}

export class MockQuickBooksAdapter implements QuickBooksAdapter {
  async listVendors() { return [{ id: 'V-1', name: 'Acme Utilities' }]; }
  async listProperties() { return [{ id: 'P-1', name: 'Maple Apartments' }]; }
  async createBill(_payload: QuickBooksBillPayload, idempotencyKey: string) {
    return { billId: `QB-${idempotencyKey.slice(0, 8)}` };
  }
}
