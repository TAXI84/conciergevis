create type public.customer_profile_type as enum (
  'particulier',
  'entreprise',
  'syndic',
  'autre'
);

create type public.request_status as enum (
  'draft',
  'submitted',
  'in_progress',
  'completed',
  'cancelled'
);

create type public.conversation_status as enum (
  'open',
  'pending',
  'resolved',
  'closed'
);

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  profile_type public.customer_profile_type not null default 'autre',
  full_name text,
  company_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles (id) on delete cascade,
  profile_type public.customer_profile_type not null,
  service_slug text,
  title text not null check (char_length(title) between 3 and 160),
  description text,
  status public.request_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles (id) on delete cascade,
  request_id uuid references public.requests (id) on delete set null,
  subject text not null check (char_length(subject) between 3 and 160),
  status public.conversation_status not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.conversation_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  author_id uuid not null references auth.users (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 10000),
  created_at timestamptz not null default now()
);

create index requests_customer_id_idx on public.requests (customer_id);
create index conversations_customer_id_idx on public.conversations (customer_id);
create index conversations_request_id_idx on public.conversations (request_id);
create index conversation_messages_conversation_id_idx on public.conversation_messages (conversation_id, created_at);
create index conversation_messages_author_id_idx on public.conversation_messages (author_id);

alter table public.profiles enable row level security;
alter table public.requests enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_messages enable row level security;

revoke all on public.profiles from public, anon;
revoke all on public.requests from public, anon;
revoke all on public.conversations from public, anon;
revoke all on public.conversation_messages from public, anon;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.requests to authenticated;
grant select, insert, update, delete on public.conversations to authenticated;
grant select, insert on public.conversation_messages to authenticated;

create policy "profiles_select_own"
on public.profiles for select to authenticated
using ((select auth.uid()) = id);

create policy "profiles_insert_own"
on public.profiles for insert to authenticated
with check ((select auth.uid()) = id);

create policy "profiles_update_own"
on public.profiles for update to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "requests_select_own"
on public.requests for select to authenticated
using ((select auth.uid()) = customer_id);

create policy "requests_insert_own"
on public.requests for insert to authenticated
with check ((select auth.uid()) = customer_id);

create policy "requests_update_own"
on public.requests for update to authenticated
using ((select auth.uid()) = customer_id)
with check ((select auth.uid()) = customer_id);

create policy "requests_delete_own"
on public.requests for delete to authenticated
using ((select auth.uid()) = customer_id);

create policy "conversations_select_own"
on public.conversations for select to authenticated
using ((select auth.uid()) = customer_id);

create policy "conversations_insert_own"
on public.conversations for insert to authenticated
with check ((select auth.uid()) = customer_id);

create policy "conversations_update_own"
on public.conversations for update to authenticated
using ((select auth.uid()) = customer_id)
with check ((select auth.uid()) = customer_id);

create policy "conversations_delete_own"
on public.conversations for delete to authenticated
using ((select auth.uid()) = customer_id);

create policy "messages_select_for_owned_conversation"
on public.conversation_messages for select to authenticated
using (
  exists (
    select 1 from public.conversations
    where conversations.id = conversation_messages.conversation_id
      and conversations.customer_id = (select auth.uid())
  )
);

create policy "messages_insert_for_owned_conversation"
on public.conversation_messages for insert to authenticated
with check (
  (select auth.uid()) = author_id
  and exists (
    select 1 from public.conversations
    where conversations.id = conversation_messages.conversation_id
      and conversations.customer_id = (select auth.uid())
  )
);

create function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
for each row execute function private.set_updated_at();
create trigger requests_set_updated_at before update on public.requests
for each row execute function private.set_updated_at();
create trigger conversations_set_updated_at before update on public.conversations
for each row execute function private.set_updated_at();

create function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  selected_profile public.customer_profile_type;
begin
  selected_profile := case
    when new.raw_user_meta_data ->> 'profile_type' in ('particulier', 'entreprise', 'syndic', 'autre')
      then (new.raw_user_meta_data ->> 'profile_type')::public.customer_profile_type
    else 'autre'::public.customer_profile_type
  end;

  insert into public.profiles (id, profile_type, full_name)
  values (new.id, selected_profile, nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''));
  return new;
end;
$$;

revoke all on function private.set_updated_at() from public, anon, authenticated;
revoke all on function private.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();
