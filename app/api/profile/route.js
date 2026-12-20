import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { getUser } from '@/lib/auth';

export async function PUT(req) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });
  const b = await req.json();
  if (!b.businessName?.trim()) {
    return NextResponse.json({ error: 'Business name is required.' }, { status: 400 });
  }
  await sql`
    update users set
      business_name = ${b.businessName.trim()},
      address = ${b.address || null},
      phone = ${b.phone || null},
      bank_details = ${b.bankDetails || null}
    where id = ${user.id}`;
  return NextResponse.json({ ok: true });
}