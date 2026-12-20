import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { sql } from '@/lib/db';
import { createSession } from '@/lib/auth';

export async function POST(req) {
  const { email, password } = await req.json();
  const rows = await sql`
    select id, password_hash from users
    where email = ${String(email || '').toLowerCase().trim()}`;
  const ok = rows[0] && (await bcrypt.compare(String(password || ''), rows[0].password_hash));
  if (!ok) return NextResponse.json({ error: 'Wrong email or password.' }, { status: 401 });
  await createSession(rows[0].id);
  return NextResponse.json({ ok: true });
}