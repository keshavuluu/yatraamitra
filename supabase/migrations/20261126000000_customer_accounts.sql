create table if not exists public.customers (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null,
  created_at timestamptz not null default now()
);

alter table public.customers enable row level security;

drop policy if exists "Customers can view their own profile" on public.customers;
create policy "Customers can view their own profile"
  on public.customers for select to authenticated
  using (id = (select auth.uid()));

grant select on public.customers to authenticated;
grant all on public.customers to service_role;
