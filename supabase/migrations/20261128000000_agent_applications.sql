create table if not exists public.agent_applications (
  id uuid primary key default gen_random_uuid(),
  agency_name text not null,
  agency_address text not null,
  business_description text not null,
  full_name text not null,
  phone text not null check (phone ~ '^\+[1-9][0-9]{7,14}$'),
  email text not null,
  city text not null,
  state text not null,
  country text not null,
  pan_number text not null,
  aadhaar_number text not null,
  gst_number text,
  registration_number text,
  account_holder text not null,
  bank_name text not null,
  proof_files jsonb not null default '{}'::jsonb,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  review_notes text
);

create unique index if not exists agent_applications_email_idx
  on public.agent_applications (email);
create unique index if not exists agent_applications_phone_idx
  on public.agent_applications (phone);
create index if not exists agent_applications_status_created_idx
  on public.agent_applications (status, created_at desc);

alter table public.agent_applications enable row level security;
grant all on public.agent_applications to service_role;
revoke all on public.agent_applications from anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'agent-applications',
  'agent-applications',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.oasis.opendocument.text']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
