-- Run this file in the Supabase SQL Editor.
create extension if not exists "pgcrypto";

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  country text not null,
  interest text not null,
  challenge text,
  created_at timestamptz not null default now(),
  constraint waitlist_email_format check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  constraint waitlist_challenge_length check (char_length(challenge) <= 1000)
);

create unique index if not exists waitlist_email_idx on public.waitlist (email);
create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);

alter table public.waitlist enable row level security;

-- No anonymous policies are created. All reads and writes happen in trusted server
-- routes using the service role, which bypasses RLS. Never expose that key publicly.
revoke all on table public.waitlist from anon, authenticated;
