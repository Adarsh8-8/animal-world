-- Preserve existing profile rows while preventing case-insensitive username collisions.
create unique index profiles_username_lower_unique
  on public.profiles (lower(username));
