import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { sql } from './db';

const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET);

export async function createSession(userId) {
  const token = await new SignJWT({ uid: userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('30d')
    .sign(secret());
  const jar = await cookies();
  jar.set('session', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function getUser() {
  const jar = await cookies();
  const token = jar.get('session')?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    const rows = await sql`
      select id, email, business_name, address, phone, bank_details
      from users where id = ${payload.uid}`;
    return rows[0] || null;
  } catch {
    return null;
  }
}