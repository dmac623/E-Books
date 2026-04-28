import { MockGmailAdapter, MockQuickBooksAdapter } from './mock';
import { RealGmailAdapter, RealQuickBooksAdapter } from './real';

export const gmailAdapter = process.env.FEATURE_REAL_GMAIL === 'true' ? new RealGmailAdapter() : new MockGmailAdapter();
export const quickBooksAdapter = process.env.FEATURE_REAL_QUICKBOOKS === 'true' ? new RealQuickBooksAdapter() : new MockQuickBooksAdapter();
