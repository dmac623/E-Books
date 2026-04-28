import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { encryptSecret } from '@/lib/security/encryption';
import { isRateLimited } from '@/lib/security/rateLimit';

export async function POST(req: NextRequest) {
  if (isRateLimited(req.ip ?? 'unknown')) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  const { key, value, encrypted } = await req.json();
  const safeValue = encrypted ? encryptSecret(String(value)) : value;
  const result = await prisma.appSetting.upsert({ where: { key }, update: { value: safeValue, encrypted: !!encrypted }, create: { key, value: safeValue, encrypted: !!encrypted } });
  return NextResponse.json({ id: result.id, key: result.key, encrypted: result.encrypted });
}
