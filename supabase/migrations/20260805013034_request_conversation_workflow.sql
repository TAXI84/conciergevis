alter table public.requests
  add column details jsonb not null default '{}'::jsonb,
  add column urgency text not null default 'normal'
    check (urgency in ('low', 'normal', 'high', 'urgent')),
  add column contact_preference text not null default 'email'
    check (contact_preference in ('email', 'phone', 'whatsapp'));

create or replace function public.create_request_with_conversation(
  p_profile_type public.customer_profile_type,
  p_service_slug text,
  p_title text,
  p_description text,
  p_details jsonb default '{}'::jsonb,
  p_urgency text default 'normal',
  p_contact_preference text default 'email'
)
returns table (request_id uuid, conversation_id uuid)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  current_user_id uuid := (select auth.uid());
  created_request_id uuid;
  created_conversation_id uuid;
begin
  if current_user_id is null then
    raise exception 'authentication required';
  end if;

  if char_length(trim(p_title)) < 3 or char_length(trim(p_title)) > 160 then
    raise exception 'invalid request title';
  end if;

  if p_urgency not in ('low', 'normal', 'high', 'urgent') then
    raise exception 'invalid urgency';
  end if;

  if p_contact_preference not in ('email', 'phone', 'whatsapp') then
    raise exception 'invalid contact preference';
  end if;

  insert into public.requests (
    customer_id,
    profile_type,
    service_slug,
    title,
    description,
    details,
    urgency,
    contact_preference,
    status
  ) values (
    current_user_id,
    p_profile_type,
    nullif(trim(p_service_slug), ''),
    trim(p_title),
    nullif(trim(p_description), ''),
    coalesce(p_details, '{}'::jsonb),
    p_urgency,
    p_contact_preference,
    'submitted'
  ) returning id into created_request_id;

  insert into public.conversations (customer_id, request_id, subject)
  values (current_user_id, created_request_id, trim(p_title))
  returning id into created_conversation_id;

  if nullif(trim(p_description), '') is not null then
    insert into public.conversation_messages (conversation_id, author_id, body)
    values (created_conversation_id, current_user_id, trim(p_description));
  end if;

  return query select created_request_id, created_conversation_id;
end;
$$;

revoke all on function public.create_request_with_conversation(
  public.customer_profile_type,
  text,
  text,
  text,
  jsonb,
  text,
  text
) from public, anon;

grant execute on function public.create_request_with_conversation(
  public.customer_profile_type,
  text,
  text,
  text,
  jsonb,
  text,
  text
) to authenticated;

alter default privileges for role postgres in schema public
  revoke select, insert, update, delete on tables from public, anon;

alter default privileges for role postgres in schema public
  revoke execute on functions from public, anon;
