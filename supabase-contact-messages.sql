create extension if not exists pgcrypto;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  project_type text not null,
  budget_timeline text,
  message text not null,
  source text not null default 'portfolio',
  page_url text,
  user_agent text
);

alter table public.contact_messages enable row level security;

drop policy if exists "Allow portfolio contact inserts" on public.contact_messages;

create policy "Allow portfolio contact inserts"
on public.contact_messages
for insert
to anon
with check (
  length(trim(name)) >= 2
  and email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
  and length(trim(message)) >= 10
);

create index if not exists contact_messages_created_at_idx
on public.contact_messages (created_at desc);
