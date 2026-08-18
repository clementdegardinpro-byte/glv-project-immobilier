-- À exécuter une seule fois dans le SQL Editor Supabase pour un projet existant.
alter table public.rooms drop constraint if exists rooms_game_limit_check;
alter table public.rooms drop column if exists game_limit;

alter table public.rooms drop constraint if exists rooms_max_players_check;
update public.rooms set max_players = greatest(2, least(24, max_players));
alter table public.rooms alter column max_players set default 12;
alter table public.rooms add constraint rooms_max_players_check
  check (max_players between 2 and 24);

alter table public.room_players drop constraint if exists room_players_seat_check;
alter table public.room_players add constraint room_players_seat_check
  check (seat between 0 and 23);
