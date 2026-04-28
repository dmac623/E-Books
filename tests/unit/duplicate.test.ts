import { describe, expect, it } from 'vitest';
import { isExactDuplicate, isNearDuplicate } from '@/lib/matching/duplicate';

describe('duplicate detection', () => {
  it('detects exact duplicates', () => {
    expect(isExactDuplicate(
      { supplierId: '1', invoiceNumber: 'A-1', amount: 100, invoiceDate: '2026-01-01' },
      { supplierId: '1', invoiceNumber: 'A-1', amount: 100, invoiceDate: '2026-01-01' }
    )).toBe(true);
  });

  it('detects near duplicate when invoice number missing', () => {
    expect(isNearDuplicate(
      { supplierId: '1', amount: 100, invoiceDate: '2026-01-01' },
      { supplierId: '1', amount: 100.5, invoiceDate: '2026-01-01' }
    )).toBe(true);
  });
});
