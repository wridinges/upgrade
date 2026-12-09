-- Выполните в Supabase → SQL Editor
create table if not exists profiles(
  id uuid primary key references auth.users on delete cascade,
  username text not null, state jsonb,
  nw numeric default 500, w int default 0, l int default 0,
  updated_at timestamptz default now());
create unique index if not exists profiles_username_key on profiles(lower(username));
alter table profiles enable row level security;
create policy "read all" on profiles for select using (true);
create policy "insert own" on profiles for insert to authenticated with check (auth.uid()=id);
create policy "update own" on profiles for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);
-- Authentication → Providers: включите "Allow anonymous sign-ins" (гости).
-- Authentication → Sign In / Providers → Email: отключите "Confirm email" для мгновенного входа.
