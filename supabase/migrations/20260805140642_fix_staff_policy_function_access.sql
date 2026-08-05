-- RLS policies call this private helper for authenticated users.  The private
-- schema is not exposed through the Data API, but PostgreSQL still requires
-- EXECUTE permission when evaluating the policy expression.
grant execute on function private.is_staff() to authenticated;
