import Link from 'next/link';
import './styles.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const links = ['dashboard', 'settings', 'audit-log', 'needs-mapping', 'duplicates', 'approved', 'created', 'rejected', 'sync-errors'];
  return (
    <html lang="en">
      <body>
        <nav>
          {links.map((link) => <Link key={link} href={`/${link}`}>{link}</Link>)}
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
