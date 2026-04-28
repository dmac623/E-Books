import { GmailAdapter, QuickBooksAdapter, QuickBooksBillPayload } from './types';

export class RealGmailAdapter implements GmailAdapter {
  async scanInvoices(query: string) {
    void query;
    throw new Error('Real Gmail adapter not implemented yet. Enable when OAuth and API calls are wired.');
  }
}

export class RealQuickBooksAdapter implements QuickBooksAdapter {
  async listVendors() { throw new Error('Real QuickBooks adapter not implemented yet.'); }
  async listProperties() { throw new Error('Real QuickBooks adapter not implemented yet.'); }
  async createBill(_payload: QuickBooksBillPayload, _idempotencyKey: string) { throw new Error('Real QuickBooks adapter not implemented yet.'); }
}
