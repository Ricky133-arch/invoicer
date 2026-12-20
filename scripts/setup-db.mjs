import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

await sql`
  create table if not exists users (
    id uuid primary key default gen_random_uuid(),
    email text unique not null,
    password_hash text not null,
    business_name text not null,
    address text,
    phone text,
    bank_details text,
    created_at timestamptz not null default now()
  )`;

await sql`
  create table if not exists invoices (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references users(id) on delete cascade,
    seq int not null,
    number text not null,
    token text unique not null,
    client_name text not null,
    client_email text,
    client_address text,
    issue_date date not null default current_date,
    due_date date,
    items jsonb not null default '[]',
    tax_rate numeric(5,2) not null default 0,
    notes text,
    status text not null default 'unpaid',
    created_at timestamptz not null default now(),
    unique (user_id, seq)
  )`;

await sql`create index if not exists invoices_user_idx on invoices (user_id)`;

console.log('Database ready.');