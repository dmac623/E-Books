export type GmailMessage = {
  messageId: string;
  sender: string;
  subject: string;
  receivedAt: string;
  gmailLink: string;
  attachments: Array<{ filename: string; mimeType: string; contentBase64: string }>;
};

export type QuickBooksBillPayload = {
  vendorRef: string;
  txnDate: string;
  dueDate?: string;
  docNumber?: string;
  lineItems: Array<{ amount: number; description: string; accountRef?: string; dimensionRef?: string }>;
  privateNote?: string;
};

export interface GmailAdapter {
  scanInvoices(query: string): Promise<GmailMessage[]>;
}

export interface QuickBooksAdapter {
  listVendors(): Promise<Array<{ id: string; name: string }>>;
  listProperties(): Promise<Array<{ id: string; name: string }>>;
  createBill(payload: QuickBooksBillPayload, idempotencyKey: string): Promise<{ billId: string }>;
}
