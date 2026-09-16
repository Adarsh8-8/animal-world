-- Level 5 Part 4, Step 1: authenticated profiles and friend relationships.
create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[A-Za-z0-9_]{3,24}$'),
  avatar text not null default '🐾',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.friend_requests (
  id uuid primary key default gen_random_uuid(),
  requester_user_id uuid not null references public.profiles(user_id) on delete cascade,
  recipient_user_id uuid not null references public.profiles(user_id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (requester_user_id <> recipient_user_id),
  unique (requester_user_id, recipient_user_id)
);

create unique index friend_requests_pending_pair_unique
  on public.friend_requests (least(requester_user_id, recipient_user_id), greatest(requester_user_id, recipient_user_id))
  where status = 'pending';
create index friend_requests_requester_idx on public.friend_requests (requester_user_id, status);
create index friend_requests_recipient_idx on public.friend_requests (recipient_user_id, status);
create index profiles_username_lookup_idx on public.profiles (lower(username));

create table public.friendships (
  user_one_id uuid not null references public.profiles(user_id) on delete cascade,
  user_two_id uuid not null references public.profiles(user_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_one_id, user_two_id),
  check (user_one_id < user_two_id)
);
create index friendships_user_one_idx on public.friendships (user_one_id);
create index friendships_user_two_idx on public.friendships (user_two_id);

alter table public.profiles enable row level security;
alter table public.friend_requests enable row level security;
alter table public.friendships enable row level security;

create policy "profiles are discoverable" on public.profiles for select to authenticated using (true);
create policy "users manage own profile" on public.profiles for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "users read relevant requests" on public.friend_requests for select to authenticated using (requester_user_id = auth.uid() or recipient_user_id = auth.uid());
create policy "users send own requests" on public.friend_requests for insert to authenticated with check (requester_user_id = auth.uid() and requester_user_id <> recipient_user_id);
create policy "recipients update requests" on public.friend_requests for update to authenticated using (recipient_user_id = auth.uid()) with check (recipient_user_id = auth.uid());
create policy "members read friendships" on public.friendships for select to authenticated using (user_one_id = auth.uid() or user_two_id = auth.uid());
create policy "members remove friendships" on public.friendships for delete to authenticated using (user_one_id = auth.uid() or user_two_id = auth.uid());

create or replace function public.accept_friend_request(request_id uuid)
returns void language plpgsql security definer set search_path = public as $$
declare request_row public.friend_requests;
begin
  select * into request_row from public.friend_requests where id = request_id and recipient_user_id = auth.uid() and status = 'pending' for update;
  if not found then raise exception 'Friend request is unavailable'; end if;
  insert into public.friendships (user_one_id, user_two_id)
  values (least(request_row.requester_user_id, request_row.recipient_user_id), greatest(request_row.requester_user_id, request_row.recipient_user_id)) on conflict do nothing;
  update public.friend_requests set status = 'accepted', updated_at = now() where id = request_row.id;
end;
$$;
revoke all on function public.accept_friend_request(uuid) from public;
grant execute on function public.accept_friend_request(uuid) to authenticated;
