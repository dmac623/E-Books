import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const logs = await prisma.auditLog.findMany({ take: 100, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(logs);
}
