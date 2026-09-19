-- Permit authenticated clients to use the operations already constrained by Part 4 RLS policies.
grant usage on schema public to authenticated;
grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update on table public.friend_requests to authenticated;
grant select, delete on table public.friendships to authenticated;
