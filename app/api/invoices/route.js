import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { getUser } from '@/lib/auth';

export async function POST(req) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

  const b = await req.json();
  const items = (b.items || [])
    .filter((i) => i.description?.trim())
    .map((i) => ({
      description: String(i.description).slice(0, 200),
      qty: Math.max(0, Number(i.qty) || 0),
      price: Math.max(0, Number(i.price) || 0),
    }));

  if (!b.clientName?.trim() || items.length === 0) {
    return NextResponse.json(
      { error: 'Add a client name and at least one item.' },
      { status: 400 }
    );
  }

  const [{ seq }] = await sql`
    select coalesce(max(seq), 0) + 1 as seq from invoices where user_id = ${user.id}`;
  const number = 'INV-' + String(seq).padStart(4, '0');
  const token = crypto.randomUUID().replace(/-/g, '');

  const rows = await sql`
    insert into invoices
      (user_id, seq, number, token, client_name, client_email, client_address,
       due_date, items, tax_rate, notes)
    values
      (${user.id}, ${seq}, ${number}, ${token}, ${b.clientName.trim()},
       ${b.clientEmail || null}, ${b.clientAddress || null},
       ${b.dueDate || null}::date, ${JSON.stringify(items)}::jsonb,
       ${Math.max(0, Number(b.taxRate) || 0)}, ${b.notes || null})
    returning token`;

  return NextResponse.json({ token: rows[0].token });
}