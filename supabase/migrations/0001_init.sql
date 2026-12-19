-- web.services: requests and error log. Only the server (service role) reads or writes.
create table public.requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  template text not null check (template in ('agency','restaurant','clinic','shop')),
  name text not null check (char_length(name) between 1 and 60),
  tagline text not null default '' check (char_length(tagline) <= 120),
  about text not null default '' check (char_length(about) <= 800),
  services text[] not null default '{}' check (cardinality(services) <= 8),
  phone text not null check (phone ~ '^\+212[5-7][0-9]{8}$'),
  address text not null default '' check (char_length(address) <= 160),
  status text not null default 'new' check (status in ('new','published','hidden')),
  slug text unique check (slug ~ '^[a-z0-9-]{1,48}$'),
  ip_hash text
);
create index requests_ip_recent on public.requests (ip_hash, created_at desc);

create table public.error_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  where_ text not null,
  message text not null
);

alter table public.requests enable row level security;
alter table public.error_log enable row level security;
-- No policies: anon and authenticated roles get nothing. The service role bypasses RLS.
revoke all on public.requests, public.error_log from anon, authenticated;
-- The server uses the service role. Grant it explicitly, so this works even when the
-- project does not expose new tables to the Data API automatically.
grant select, insert, update, delete on public.requests, public.error_log to service_role;
grant usage, select on all sequences in schema public to service_role;
