import Link from 'next/link';
import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { getUser } from '@/lib/auth';
import { naira, totals } from '@/lib/utils';
import Nav from '@/components/Nav';
import InvoiceActions from '@/components/InvoiceActions';
import s from './dashboard.module.css';

export const instant = false;

export default async function Dashboard() {
  const user = await getUser();
  if (!user) redirect('/login');

  const invoices = await sql`
    select id, number, token, client_name, items, tax_rate, status,
           to_char(due_date, 'DD Mon YYYY') as due_fmt,
           (due_date < current_date and status <> 'paid') as overdue
    from invoices
    where user_id = ${user.id}
    order by seq desc`;

  const rows = invoices.map((i) => ({ ...i, total: totals(i.items, i.tax_rate).total }));
  const open = rows.filter((r) => r.status !== 'paid');
  const unpaid = open.reduce((sum, r) => sum + r.total, 0);
  const paid = rows.filter((r) => r.status === 'paid').reduce((sum, r) => sum + r.total, 0);
  const overdueCount = rows.filter((r) => r.overdue).length;

  return (
    <div className="wrap">
      <Nav />

      <div className={s.header}>
        <div>
          <div className={s.eyebrow}>Dashboard</div>
          <h1 className={s.title}>{user.business_name}</h1>
        </div>
        <Link className="btn" href="/invoices/new">+ New invoice</Link>
      </div>

      <div className={s.stats}>
        <div className={s.stat}>
          <span className={s.statLabel}>Outstanding</span>
          <b className={s.statValue}>{naira(unpaid)}</b>
          <span className={s.statNote}>
            {open.length} unpaid invoice{open.length === 1 ? '' : 's'}
            {overdueCount > 0 && <span className={s.overdueNote}> ({overdueCount} overdue)</span>}
          </span>
        </div>
        <div className={s.stat}>
          <span className={s.statLabel}>Paid</span>
          <b className={s.statValue}>{naira(paid)}</b>
          <span className={s.statNote}>Received so far</span>
        </div>
        <div className={s.stat}>
          <span className={s.statLabel}>Invoices</span>
          <b className={s.statValue}>{rows.length}</b>
          <span className={s.statNote}>Created in total</span>
        </div>
      </div>

      <div className={s.panel}>
        <div className={s.panelHead}>
          <h2 className={s.panelTitle}>Your invoices</h2>
        </div>

        {rows.length === 0 ? (
          <div className={s.empty}>
            <p className={s.emptyTitle}>No invoices yet</p>
            <p className={s.emptyText}>Create your first invoice and share it with a client in minutes.</p>
            <Link className="btn" href="/invoices/new">Create invoice</Link>
          </div>
        ) : (
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Client</th>
                  <th>Due</th>
                  <th className="right">Total</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td className={s.num}>{r.number}</td>
                    <td className={s.client}>{r.client_name}</td>
                    <td className={r.overdue ? s.dueLate : undefined}>{r.due_fmt || '-'}</td>
                    <td className={`right ${s.amount}`}>{naira(r.total)}</td>
                    <td>
                      {r.overdue ? (
                        <span className={`badge ${s.badgeOverdue}`}>overdue</span>
                      ) : (
                        <span className={`badge ${r.status}`}>{r.status}</span>
                      )}
                    </td>
                    <td><InvoiceActions id={r.id} token={r.token} status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}