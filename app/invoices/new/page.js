'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { naira, totals } from '@/lib/utils';
import s from './new-invoice.module.css';

const blank = () => ({ description: '', qty: 1, price: '' });

export default function NewInvoice() {
  const router = useRouter();
  const [f, setF] = useState({
    clientName: '', clientEmail: '', clientAddress: '', dueDate: '', taxRate: 0, notes: '',
  });
  const [items, setItems] = useState([blank()]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const setItem = (idx, k, v) =>
    setItems(items.map((it, i) => (i === idx ? { ...it, [k]: v } : it)));

  const clean = items.map((i) => ({
    description: i.description,
    qty: Number(i.qty) || 0,
    price: Number(i.price) || 0,
  }));
  const t = totals(clean, f.taxRate);

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    const res = await fetch('/api/invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...f, items: clean }),
    });
    const data = await res.json();
    setSaving(false);
    if (res.status === 401) return router.push('/login');
    if (!res.ok) return setError(data.error || 'Could not save invoice');
    router.push(`/i/${data.token}`);
  }

  return (
    <div className="wrap">
      <Link href="/dashboard" className={s.back}>Back to dashboard</Link>

      <div className={s.header}>
        <h1 className={s.title}>New invoice</h1>
        <p className={s.subtitle}>Fill in the details below. You can share or print it after saving.</p>
      </div>

      <form onSubmit={save}>
        <section className={s.section}>
          <h2 className={s.sectionTitle}>Client</h2>
          <div className="row">
            <div>
              <label>Client name</label>
              <input value={f.clientName} onChange={set('clientName')} required />
            </div>
            <div>
              <label>Client email (optional)</label>
              <input type="email" value={f.clientEmail} onChange={set('clientEmail')} />
            </div>
          </div>
          <label>Client address (optional)</label>
          <input value={f.clientAddress} onChange={set('clientAddress')} />
        </section>

        <section className={s.section}>
          <h2 className={s.sectionTitle}>Payment terms</h2>
          <div className="row">
            <div>
              <label>Due date</label>
              <input type="date" value={f.dueDate} onChange={set('dueDate')} />
            </div>
            <div>
              <label>Tax / VAT (%)</label>
              <input type="number" min="0" step="0.5" value={f.taxRate} onChange={set('taxRate')} />
            </div>
          </div>
        </section>

        <section className={s.section}>
          <h2 className={s.sectionTitle}>Items</h2>

          <div className={`${s.line} ${s.lineHead}`}>
            <span>Description</span>
            <span>Qty</span>
            <span>Price (₦)</span>
            <span className={s.amountCol}>Amount</span>
            <span />
          </div>

          {items.map((it, i) => (
            <div className={s.line} key={i}>
              <div>
                <span className={s.mobileLabel}>Description</span>
                <input
                  placeholder="e.g. 1 bedroom, monthly rent"
                  value={it.description}
                  onChange={(e) => setItem(i, 'description', e.target.value)}
                />
              </div>
              <div>
                <span className={s.mobileLabel}>Qty</span>
                <input
                  type="number"
                  min="0"
                  value={it.qty}
                  onChange={(e) => setItem(i, 'qty', e.target.value)}
                />
              </div>
              <div>
                <span className={s.mobileLabel}>Price (₦)</span>
                <input
                  type="number"
                  min="0"
                  value={it.price}
                  onChange={(e) => setItem(i, 'price', e.target.value)}
                />
              </div>
              <div className={s.amountCol}>
                <span className={s.mobileLabel}>Amount</span>
                <span className={s.amount}>{naira(clean[i].qty * clean[i].price)}</span>
              </div>
              <button
                type="button"
                className="btn danger small"
                disabled={items.length === 1}
                onClick={() => setItems(items.filter((_, idx) => idx !== i))}
              >
                Remove
              </button>
            </div>
          ))}

          <button
            type="button"
            className="btn ghost small"
            onClick={() => setItems([...items, blank()])}
          >
            + Add item
          </button>

          <div className={s.summary}>
            <div className={s.summaryRow}><span>Subtotal</span><span>{naira(t.subtotal)}</span></div>
            <div className={s.summaryRow}><span>Tax</span><span>{naira(t.tax)}</span></div>
            <div className={`${s.summaryRow} ${s.summaryTotal}`}>
              <span>Total</span><span>{naira(t.total)}</span>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <h2 className={s.sectionTitle}>Notes</h2>
          <label>Notes (optional)</label>
          <textarea
            rows={3}
            value={f.notes}
            onChange={set('notes')}
            placeholder="Payment terms, thank-you message, etc."
          />
        </section>

        {error && <p className="err">{error}</p>}

        <div className={s.actions}>
          <Link href="/dashboard" className="btn ghost">Cancel</Link>
          <button className="btn" disabled={saving}>
            {saving ? 'Saving...' : 'Create invoice'}
          </button>
        </div>
      </form>
    </div>
  );
}