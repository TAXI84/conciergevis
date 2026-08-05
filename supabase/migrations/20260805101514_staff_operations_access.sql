create type public.staff_role as enum ('admin', 'advisor');

create table public.staff_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role public.staff_role not null default 'advisor',
  created_at timestamptz not null default now()
);

alter table public.staff_users enable row level security;
revoke all on table public.staff_users from public, anon;
grant select on table public.staff_users to authenticated;

create policy "staff_users_select_own"
on public.staff_users for select to authenticated
using ((select auth.uid()) = user_id);

-- The helper is intentionally kept in the non-exposed private schema. It is
-- used solely by RLS policies and prevents recursive reads of staff_users.
create function private.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.staff_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function private.is_staff() from public, anon, authenticated;

-- SQL privileges are granted to authenticated, then RLS permits updates only
-- to rows visible to a designated staff member.
grant update on table public.requests to authenticated;
grant update on table public.conversations to authenticated;

create policy "profiles_select_for_staff"
on public.profiles for select to authenticated
using ((select private.is_staff()));

create policy "requests_select_for_staff"
on public.requests for select to authenticated
using ((select private.is_staff()));

create policy "requests_update_for_staff"
on public.requests for update to authenticated
using ((select private.is_staff()))
with check ((select private.is_staff()));

create policy "conversations_select_for_staff"
on public.conversations for select to authenticated
using ((select private.is_staff()));

create policy "conversations_update_for_staff"
on public.conversations for update to authenticated
using ((select private.is_staff()))
with check ((select private.is_staff()));

create policy "messages_select_for_staff"
on public.conversation_messages for select to authenticated
using ((select private.is_staff()));

create policy "messages_insert_for_staff"
on public.conversation_messages for insert to authenticated
with check (
  (select private.is_staff())
  and author_id = (select auth.uid())
);
