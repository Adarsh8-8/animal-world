-- Username identity is exact and case-sensitive; profiles_username_key already enforces UNIQUE (username).
drop index if exists public.profiles_username_lower_unique;
drop index if exists public.profiles_username_lookup_idx;
