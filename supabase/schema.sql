create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  department text not null,
  grade text not null,
  created_at timestamptz not null default now()
);

alter table public.students enable row level security;

grant select, insert, update, delete on public.students to anon, authenticated;

drop policy if exists "Demo users can read students" on public.students;
create policy "Demo users can read students"
  on public.students for select to anon, authenticated
  using (true);

drop policy if exists "Demo users can add students" on public.students;
create policy "Demo users can add students"
  on public.students for insert to anon, authenticated
  with check (true);

drop policy if exists "Demo users can update students" on public.students;
create policy "Demo users can update students"
  on public.students for update to anon, authenticated
  using (true) with check (true);

drop policy if exists "Demo users can delete students" on public.students;
create policy "Demo users can delete students"
  on public.students for delete to anon, authenticated
  using (true);
