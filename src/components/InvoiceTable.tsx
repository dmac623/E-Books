import Link from 'next/link';

export type InvoiceRow = {
  id: string;
  supplier: string;
  property: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  amount: string;
  confidence: string;
  sourceEmail: string;
  status: string;
};

export function InvoiceTable({ rows }: { rows: InvoiceRow[] }) {
  return (
    <table className="table">
      <thead><tr><th>Supplier</th><th>Property</th><th>Invoice #</th><th>Invoice Date</th><th>Due Date</th><th>Amount</th><th>Confidence</th><th>Source</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>{r.supplier}</td><td>{r.property}</td><td>{r.invoiceNumber}</td><td>{r.invoiceDate}</td><td>{r.dueDate}</td><td>{r.amount}</td><td>{r.confidence}</td><td>{r.sourceEmail}</td><td>{r.status}</td>
            <td><Link href={`/api/invoices/${r.id}/approve`}>approve</Link> / <Link href={`/api/invoices/${r.id}/reject`}>reject</Link> / <Link href={`/api/invoices/${r.id}`}>edit</Link></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
