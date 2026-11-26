create table if not exists public.agents (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  phone text not null unique check (phone ~ '^\+[1-9][0-9]{7,14}$'),
  full_name text not null,
  agency_name text not null,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected', 'suspended')),
  otp_last_sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.agent_bookings (
  id uuid primary key default gen_random_uuid(),
  agent_id uuid not null references public.agents (id) on delete cascade,
  booking_reference text not null unique,
  destination text not null,
  status text not null default 'pending',
  travel_date date,
  created_at timestamptz not null default now()
);

create index if not exists agent_bookings_agent_created_idx
  on public.agent_bookings (agent_id, created_at desc);

create table if not exists public.agent_wallets (
  agent_id uuid primary key references public.agents (id) on delete cascade,
  balance numeric(12, 2) not null default 0,
  currency text not null default 'INR' check (currency ~ '^[A-Z]{3}$'),
  updated_at timestamptz not null default now()
);

alter table public.agents enable row level security;
alter table public.agent_bookings enable row level security;
alter table public.agent_wallets enable row level security;

drop policy if exists "Agents can view their own profile" on public.agents;
create policy "Agents can view their own profile"
  on public.agents for select to authenticated
  using (id = (select auth.uid()));

drop policy if exists "Agents can view their own bookings" on public.agent_bookings;
create policy "Agents can view their own bookings"
  on public.agent_bookings for select to authenticated
  using (
    agent_id = (select auth.uid())
    and exists (
      select 1 from public.agents
      where agents.id = (select auth.uid()) and agents.status = 'approved'
    )
  );

drop policy if exists "Agents can view their own wallet" on public.agent_wallets;
create policy "Agents can view their own wallet"
  on public.agent_wallets for select to authenticated
  using (
    agent_id = (select auth.uid())
    and exists (
      select 1 from public.agents
      where agents.id = (select auth.uid()) and agents.status = 'approved'
    )
  );

grant select on public.agents, public.agent_bookings, public.agent_wallets to authenticated;
grant all on public.agents, public.agent_bookings, public.agent_wallets to service_role;

create or replace function public.claim_agent_otp_send(p_agent_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.agents
  set otp_last_sent_at = pg_catalog.now()
  where id = p_agent_id
    and status = 'approved'
    and (
      otp_last_sent_at is null
      or otp_last_sent_at <= pg_catalog.now() - interval '30 seconds'
    );

  return found;
end;
$$;

revoke all on function public.claim_agent_otp_send(uuid) from public, anon, authenticated;
grant execute on function public.claim_agent_otp_send(uuid) to service_role;
