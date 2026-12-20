'use client';
import { useRouter } from 'next/navigation';

export default function InvoiceActions({ id, token, status }) {
  const router = useRouter();

  async function toggle() {
    await fetch(`/api/invoices/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: status === 'paid' ? 'unpaid' : 'paid' }),
    });
    router.refresh();
  }

  async function remove() {
    if (!confirm('Delete this invoice?')) return;
    await fetch(`/api/invoices/${id}`, { method: 'DELETE' });
    router.refresh();
  }

  async function copy() {
    await navigator.clipboard.writeText(`${window.location.origin}/i/${token}`);
    alert('Link copied. Send it to your client.');
  }

  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
      <a className="btn ghost small" href={`/i/${token}`} target="_blank" rel="noreferrer">View</a>
      <button className="btn ghost small" onClick={copy}>Copy link</button>
      <button className="btn ghost small" onClick={toggle}>
        {status === 'paid' ? 'Mark unpaid' : 'Mark paid'}
      </button>
      <button className="btn danger small" onClick={remove}>Delete</button>
    </div>
  );
}