-- Nihongo Academy — Esquema de base de datos para Supabase (PostgreSQL + RLS)
-- Copia y pega este script en el SQL Editor de tu proyecto Supabase.

create table if not exists public.learning_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.learning_progress enable row level security;

create policy "read own progress"
on public.learning_progress for select to authenticated
using (auth.uid() = user_id);

create policy "insert own progress"
on public.learning_progress for insert to authenticated
with check (auth.uid() = user_id);

create policy "update own progress"
on public.learning_progress for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
