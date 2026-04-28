export type DuplicateFingerprint = {
  supplierId?: string | null;
  invoiceNumber?: string | null;
  amount: number;
  invoiceDate?: string | null;
};

export function isExactDuplicate(a: DuplicateFingerprint, b: DuplicateFingerprint) {
  return !!(a.supplierId && b.supplierId && a.supplierId === b.supplierId && a.invoiceNumber && b.invoiceNumber && a.invoiceNumber === b.invoiceNumber && a.amount === b.amount && a.invoiceDate === b.invoiceDate);
}

export function isNearDuplicate(a: DuplicateFingerprint, b: DuplicateFingerprint) {
  if (!a.supplierId || !b.supplierId || a.supplierId !== b.supplierId) return false;
  const diff = Math.abs(a.amount - b.amount);
  return diff < 1 && (!a.invoiceNumber || !b.invoiceNumber);
}
