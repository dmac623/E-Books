import { Property, Supplier } from '@prisma/client';

export function scoreNameMatch(needle: string | undefined, haystack: string) {
  if (!needle) return 0;
  const n = needle.toLowerCase();
  const h = haystack.toLowerCase();
  if (n === h) return 1;
  if (h.includes(n) || n.includes(h)) return 0.8;
  return 0;
}

export function suggestSupplier(name: string | undefined, suppliers: Supplier[]) {
  return suppliers
    .map((s) => ({ supplier: s, score: scoreNameMatch(name, s.name) }))
    .sort((a, b) => b.score - a.score)[0];
}

export function suggestProperty(reference: string | undefined, properties: Property[]) {
  return properties
    .map((p) => ({ property: p, score: scoreNameMatch(reference, p.name) }))
    .sort((a, b) => b.score - a.score)[0];
}
