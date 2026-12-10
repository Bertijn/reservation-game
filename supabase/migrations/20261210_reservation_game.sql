-- 예약전쟁 schema. Already applied to Supabase project "NaverReservationGame" (avxkugkagzbichdwtxxv).
-- Kept here so the project can be recreated elsewhere.

create table public.game_settings (
  id int primary key default 1 check (id = 1),
  interval_seconds int not null default 120 check (interval_seconds between 10 and 3600),
  capacity int not null default 1 check (capacity between 1 and 50),
  salt text not null default md5(random()::text || clock_timestamp()::text)
);
insert into public.game_settings default values;
alter table public.game_settings enable row level security; -- no policies: clients can't read the salt

create table public.claims (
  id bigint generated always as identity primary key,
  round_id bigint not null,
  player_id uuid not null,
  nickname text not null check (char_length(nickname) between 1 and 16),
  reaction_ms int not null,
  created_at timestamptz not null default now(),
  unique (round_id, player_id)
);
create index claims_player_idx on public.claims (player_id);
create index claims_round_idx on public.claims (round_id);
alter table public.claims enable row level security;
create policy "claims readable by everyone" on public.claims for select to anon, authenticated using (true);
alter publication supabase_realtime add table public.claims;

create or replace function public._round_seed(p_round bigint, p_salt text, p_part int)
returns bigint language sql immutable set search_path = public as $$
  select ('x' || lpad(substr(md5(p_salt || ':' || p_round || ':' || p_part), 1, 8), 16, '0'))::bit(64)::bigint
$$;
revoke all on function public._round_seed(bigint, text, int) from public, anon, authenticated;

create or replace function public.get_round()
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  s public.game_settings;
  now_ts timestamptz := clock_timestamp();
  r bigint;
begin
  select * into s from public.game_settings where id = 1;
  r := floor(extract(epoch from now_ts) / s.interval_seconds);
  return jsonb_build_object(
    'server_now', now_ts,
    'round_id', r,
    'opens_at', to_timestamp(r * s.interval_seconds),
    'next_opens_at', to_timestamp((r + 1) * s.interval_seconds),
    'interval_seconds', s.interval_seconds,
    'capacity', s.capacity,
    'restaurant', public._round_seed(r, s.salt, 1) % 12,
    'day_offset', 1 + public._round_seed(r, s.salt, 2) % 13,
    'time_index', public._round_seed(r, s.salt, 3) % 22,
    'party_size', 2 + public._round_seed(r, s.salt, 4) % 4,
    'winners', (select coalesce(jsonb_agg(jsonb_build_object('nickname', c.nickname, 'reaction_ms', c.reaction_ms) order by c.created_at), '[]'::jsonb)
                from public.claims c where c.round_id = r)
  );
end $$;

create or replace function public.server_time()
returns timestamptz language sql volatile set search_path = public as $$ select clock_timestamp() $$;

create or replace function public.claim_slot(
  p_round bigint, p_player uuid, p_nickname text,
  p_date date, p_time_index int, p_party int)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  s public.game_settings;
  now_ts timestamptz := clock_timestamp();
  cur bigint;
  nick text := btrim(coalesce(p_nickname, ''));
  opens timestamptz;
  cnt int;
  reaction int;
begin
  select * into s from public.game_settings where id = 1;
  cur := floor(extract(epoch from now_ts) / s.interval_seconds);
  if p_round is distinct from cur then
    return jsonb_build_object('ok', false, 'reason', 'expired');
  end if;
  if char_length(nick) < 1 or char_length(nick) > 16 or p_player is null then
    return jsonb_build_object('ok', false, 'reason', 'bad_player');
  end if;
  opens := to_timestamp(cur * s.interval_seconds);
  if p_date is distinct from ((opens at time zone 'Asia/Seoul')::date + (1 + public._round_seed(cur, s.salt, 2) % 13)::int)
     or p_time_index is distinct from (public._round_seed(cur, s.salt, 3) % 22)::int
     or p_party is distinct from (2 + public._round_seed(cur, s.salt, 4) % 4)::int then
    return jsonb_build_object('ok', false, 'reason', 'wrong_choice');
  end if;

  perform pg_advisory_xact_lock(cur);
  if exists (select 1 from public.claims where round_id = cur and player_id = p_player) then
    return jsonb_build_object('ok', false, 'reason', 'already_claimed');
  end if;
  select count(*) into cnt from public.claims where round_id = cur;
  if cnt >= s.capacity then
    return jsonb_build_object('ok', false, 'reason', 'full',
      'winners', (select jsonb_agg(jsonb_build_object('nickname', nickname, 'reaction_ms', reaction_ms) order by created_at)
                  from public.claims where round_id = cur));
  end if;
  reaction := greatest(0, round(extract(epoch from (clock_timestamp() - opens)) * 1000))::int;
  insert into public.claims (round_id, player_id, nickname, reaction_ms)
  values (cur, p_player, nick, reaction);
  return jsonb_build_object('ok', true, 'rank', cnt + 1, 'reaction_ms', reaction);
end $$;

create or replace function public.get_leaderboard(p_limit int default 20)
returns table (nickname text, wins bigint, best_ms int, last_win timestamptz)
language sql stable security invoker set search_path = public as $$
  select (array_agg(c.nickname order by c.created_at desc))[1], count(*), min(c.reaction_ms), max(c.created_at)
  from public.claims c
  group by c.player_id
  order by count(*) desc, min(c.reaction_ms) asc
  limit least(greatest(p_limit, 1), 100)
$$;

create or replace function public.get_fastest(p_limit int default 20)
returns table (nickname text, reaction_ms int, created_at timestamptz)
language sql stable security invoker set search_path = public as $$
  select c.nickname, c.reaction_ms, c.created_at from public.claims c
  order by c.reaction_ms asc, c.created_at asc
  limit least(greatest(p_limit, 1), 100)
$$;

revoke all on function public.get_round(), public.server_time(),
  public.claim_slot(bigint, uuid, text, date, int, int),
  public.get_leaderboard(int), public.get_fastest(int) from public;
grant execute on function public.get_round(), public.server_time(),
  public.claim_slot(bigint, uuid, text, date, int, int),
  public.get_leaderboard(int), public.get_fastest(int) to anon, authenticated;
