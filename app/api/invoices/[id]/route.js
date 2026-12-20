import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { getUser } from '@/lib/auth';

export async function PATCH(req, { params }) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });
  const { id } = await params;
  const { status } = await req.json();
  if (!['paid', 'unpaid'].includes(status)) {
    return NextResponse.json({ error: 'Bad status' }, { status: 400 });
  }
  await sql`update invoices set status = ${status} where id = ${id} and user_id = ${user.id}`;
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req, { params }) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });
  const { id } = await params;
  await sql`delete from invoices where id = ${id} and user_id = ${user.id}`;
  return NextResponse.json({ ok: true });
}