-- Remet le classement à zéro sans supprimer les comptes ni les pseudos.
update public.profiles
set rating = 1000,
    season_points = 0,
    games = 0,
    wins = 0,
    contracts_won = 0,
    total_value = 0,
    updated_at = now();
