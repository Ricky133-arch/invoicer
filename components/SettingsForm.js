'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SettingsForm({ initial }) {
  const router = useRouter();
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function save(e) {
    e.preventDefault();
    setMsg('');
    setError('');
    setSaving(true);
    try {
      const body = Object.fromEntries(new FormData(e.target));
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || 'Could not save');
      setMsg('Saved.');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card" onSubmit={save}>
      <label>Business name</label>
      <input name="businessName" defaultValue={initial.business_name || ''} required />
      <label>Address</label>
      <textarea name="address" rows={2} defaultValue={initial.address || ''} />
      <label>Phone</label>
      <input name="phone" defaultValue={initial.phone || ''} />
      <label>Bank details (shown on invoices)</label>
      <textarea
        name="bankDetails"
        rows={3}
        placeholder={'Bank: ...\nAccount name: ...\nAccount number: ...'}
        defaultValue={initial.bank_details || ''}
      />
      {error && <p className="err">{error}</p>}
      {msg && <p style={{ color: 'var(--brand)' }}>{msg}</p>}
      <div style={{ marginTop: 16 }}>
        <button className="btn" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
      </div>
    </form>
  );
}