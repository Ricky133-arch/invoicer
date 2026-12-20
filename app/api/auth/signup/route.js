import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { sql } from '@/lib/db';
import { createSession } from '@/lib/auth';

export async function POST(req) {
  const { email, password, businessName } = await req.json();
  if (!email || !businessName?.trim() || !password || password.length < 8) {
    return NextResponse.json(
      { error: 'Fill all fields. Password must be at least 8 characters.' },
      { status: 400 }
    );
  }
  const hash = await bcrypt.hash(password, 10);
  try {
    const rows = await sql`
      insert into users (email, password_hash, business_name)
      values (${email.toLowerCase().trim()}, ${hash}, ${businessName.trim()})
      returning id`;
    await createSession(rows[0].id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'That email is already registered.' }, { status: 409 });
  }
}