import Link from 'next/link';
import { notFound } from 'next/navigation';
import { sql } from '@/lib/db';
import { naira, totals, APP_NAME } from '@/lib/utils';
import PrintInvoiceButton from '@/components/PrintInvoiceButton';

export const instant = false;


export default async function PublicInvoice({ params }) {
  const { token } = await params;
  const rows = await sql`
    select i.number, i.client_name, i.client_email, i.client_address,
           i.items, i.tax_rate, i.notes, i.status,
           to_char(i.issue_date, 'DD Mon YYYY') as issue_fmt,
           to_char(i.due_date, 'DD Mon YYYY') as due_fmt,
           u.business_name, u.address as biz_address,
           u.phone as biz_phone, u.bank_details
    from invoices i
    join users u on u.id = i.user_id
    where i.token = ${token}`;

  const inv = rows[0];
  if (!inv) notFound();
  const t = totals(inv.items, inv.tax_rate);

  return (
    <div className="wrap">
      <div className="noprint" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Link href="/dashboard">← Dashboard</Link>
        <PrintInvoiceButton />
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ marginBottom: 4 }}>{inv.business_name}</h1>
            {inv.biz_address && <div className="muted" style={{ whiteSpace: 'pre-line' }}>{inv.biz_address}</div>}
            {inv.biz_phone && <div className="muted">{inv.biz_phone}</div>}
          </div>
          <div style={{ textAlign: 'right' }}>
            <h2 style={{ margin: 0 }}>INVOICE</h2>
            <div>{inv.number}</div>
            <div className="muted">Issued: {inv.issue_fmt}</div>
            {inv.due_fmt && <div className="muted">Due: {inv.due_fmt}</div>}
            <span className={`badge ${inv.status}`}>{inv.status}</span>
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '20px 0' }} />

        <div className="muted" style={{ fontSize: 13 }}>Billed to</div>
        <strong>{inv.client_name}</strong>
        {inv.client_email && <div>{inv.client_email}</div>}
        {inv.client_address && <div>{inv.client_address}</div>}

        <table style={{ marginTop: 20 }}>
          <thead>
            <tr><th>Description</th><th className="right">Qty</th><th className="right">Price</th><th className="right">Amount</th></tr>
          </thead>
          <tbody>
            {inv.items.map((it, i) => (
              <tr key={i}>
                <td>{it.description}</td>
                <td className="right">{it.qty}</td>
                <td className="right">{naira(it.price)}</td>
                <td className="right">{naira(it.qty * it.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="totals" style={{ marginTop: 16 }}>
          <div><span>Subtotal</span><span>{naira(t.subtotal)}</span></div>
          {Number(inv.tax_rate) > 0 && <div><span>Tax ({Number(inv.tax_rate)}%)</span><span>{naira(t.tax)}</span></div>}
          <div style={{ fontSize: 18 }}><strong>Total</strong><strong>{naira(t.total)}</strong></div>
        </div>

        {inv.bank_details && (
          <div style={{ marginTop: 24 }}>
            <div className="muted" style={{ fontSize: 13 }}>Payment details</div>
            <div style={{ whiteSpace: 'pre-line' }}>{inv.bank_details}</div>
          </div>
        )}
        {inv.notes && (
          <div style={{ marginTop: 16 }}>
            <div className="muted" style={{ fontSize: 13 }}>Notes</div>
            <div style={{ whiteSpace: 'pre-line' }}>{inv.notes}</div>
          </div>
        )}
      </div>

      <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>
        Created with <Link href="/signup">{APP_NAME}</Link>
      </p>
    </div>
  );
}