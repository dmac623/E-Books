import { describe, expect, it } from 'vitest';
import { scoreNameMatch } from '@/lib/matching/matcher';

describe('matching', () => {
  it('scores exact matches highest', () => {
    expect(scoreNameMatch('Acme', 'Acme')).toBe(1);
  });

  it('scores partial matches', () => {
    expect(scoreNameMatch('Maple', 'Maple Apartments')).toBe(0.8);
  });
});
