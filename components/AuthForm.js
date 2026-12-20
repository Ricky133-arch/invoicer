'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import s from './auth.module.css';

export default function AuthForm({ mode }) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const signup = mode === 'signup';

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const body = Object.fromEntries(new FormData(e.target));
      const res = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || 'Something went wrong');
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit}>
      {signup && (
        <>
          <label>Business name</label>
          <input name="businessName" required />
        </>
      )}
      <label>Email</label>
      <input name="email" type="email" required />
      <label>Password</label>
      <div className={s.pwWrap}>
        <input name="password" type={show ? 'text' : 'password'} minLength={8} required />
        <button
          type="button"
          className={s.pwToggle}
          onClick={() => setShow(!show)}
          aria-pressed={show}
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? 'Hide' : 'Show'}
        </button>
      </div>
      {error && <p className="err">{error}</p>}
      <div style={{ marginTop: 16 }}>
        <button className="btn" disabled={loading}>
          {loading ? 'Please wait...' : signup ? 'Create account' : 'Log in'}
        </button>
      </div>
    </form>
  );
}