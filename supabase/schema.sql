-- À exécuter une fois dans Supabase > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (char_length(username) between 2 and 24),
  rating integer not null default 1000,
  season_points integer not null default 0,
  games integer not null default 0,
  wins integer not null default 0,
  contracts_won integer not null default 0,
  total_value bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  host_id uuid not null references auth.users(id),
  mode text not null default 'discovery' check (mode in ('discovery','standard')),
  max_players integer not null default 12 check (max_players between 2 and 24),
  ranked boolean not null default false,
  status text not null default 'waiting' check (status in ('waiting','playing','finished')),
  game_state jsonb,
  version integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.room_players (
  room_id uuid not null references public.rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null,
  seat integer not null check (seat between 0 and 23),
  joined_at timestamptz not null default now(),
  primary key (room_id,user_id), unique(room_id,seat)
);

alter table public.profiles enable row level security;
alter table public.rooms enable row level security;
alter table public.room_players enable row level security;
drop policy if exists "profiles readable" on public.profiles;
create policy "profiles readable" on public.profiles for select to authenticated using (true);
drop policy if exists "own profile insert" on public.profiles;
create policy "own profile insert" on public.profiles for insert to authenticated with check (auth.uid()=user_id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update to authenticated using (auth.uid()=user_id);
drop policy if exists "rooms readable" on public.rooms;
create policy "rooms readable" on public.rooms for select to authenticated using (true);
drop policy if exists "rooms create" on public.rooms;
create policy "rooms create" on public.rooms for insert to authenticated with check (auth.uid()=host_id);
drop policy if exists "players manage rooms" on public.rooms;
create policy "players manage rooms" on public.rooms for update to authenticated using (exists(select 1 from public.room_players p where p.room_id=id and p.user_id=auth.uid()));
drop policy if exists "room players readable" on public.room_players;
create policy "room players readable" on public.room_players for select to authenticated using (true);
drop policy if exists "join room" on public.room_players;
create policy "join room" on public.room_players for insert to authenticated with check (auth.uid()=user_id);
drop policy if exists "leave room" on public.room_players;
create policy "leave room" on public.room_players for delete to authenticated using (auth.uid()=user_id);

-- Realtime pour le lobby et l'état de jeu.
do $$ begin
 alter publication supabase_realtime add table public.rooms;
exception when duplicate_object then null; end $$;
do $$ begin
 alter publication supabase_realtime add table public.room_players;
exception when duplicate_object then null; end $$;

-- Chaque joueur enregistre son propre résultat. Le classement reste simple pour ce prototype.
create or replace function public.record_result(p_won boolean,p_contracts integer,p_value bigint)
returns void language plpgsql security definer set search_path=public as $$
begin
 update profiles set games=games+1,wins=wins+(case when p_won then 1 else 0 end),
 contracts_won=contracts_won+greatest(0,p_contracts),total_value=total_value+greatest(0,p_value),
 season_points=season_points+(case when p_won then 100 else 25 end)+greatest(0,p_contracts)*10,
 rating=greatest(100,rating+(case when p_won then 20 else -8 end)),updated_at=now()
 where user_id=auth.uid();
end $$;
grant execute on function public.record_result(boolean,integer,bigint) to authenticated;
