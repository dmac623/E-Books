import { prisma } from '@/lib/prisma';

export default async function SettingsPage() {
  const settings = await prisma.appSetting.findMany({ orderBy: { updatedAt: 'desc' }, take: 25 });
  return (
    <div className="card">
      <h1>Settings</h1>
      <p>Configure Gmail OAuth, QuickBooks OAuth, OpenAI model/API key, label filters, scan frequency, thresholds, and feature flags.</p>
      <ul>{settings.map((s) => <li key={s.id}>{s.key} (encrypted={String(s.encrypted)})</li>)}</ul>
    </div>
  );
}
