import { prisma } from '@/lib/prisma';

export default async function AuditPage() {
  const logs = await prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
  return <div className="card"><h1>Audit Log</h1><ul>{logs.map((l) => <li key={l.id}>{l.createdAt.toISOString()} - {l.action} {l.entityType}:{l.entityId} source={l.source}</li>)}</ul></div>;
}
