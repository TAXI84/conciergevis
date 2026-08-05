-- Customers can submit and read their own workflow records. Status transitions and
-- deletions are reserved for future staff-only workflows, so they cannot be changed
-- from an authenticated browser session.
revoke update, delete on table public.requests from authenticated;
revoke update, delete on table public.conversations from authenticated;

drop policy if exists "requests_update_own" on public.requests;
drop policy if exists "requests_delete_own" on public.requests;
drop policy if exists "conversations_update_own" on public.conversations;
drop policy if exists "conversations_delete_own" on public.conversations;
