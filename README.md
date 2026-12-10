# Reservation War (예약전쟁)

A multiplayer game that recreates the panic of booking a hot restaurant on a Korean booking app.
Every few minutes one table opens up. Everyone races to refresh, find the open date and time,
set the right party size, tick the agreement box and confirm. The first person to finish gets a point.

The game is in English by default. The 한국어 / English button in the top bar switches every
piece of text (restaurants included), and the choice is remembered on that device.

## Run it

```bash
npm install
npm run dev        # opens on your LAN too, so phones on the same Wi-Fi can join
```

`src/supabase.js` already points at the Supabase project **NaverReservationGame** (Seoul region).
The publishable key is meant to be public. To use another project, copy `.env.example` to `.env`.

Deploy: `npm run build` and drop `dist/` on Vercel, Netlify or Cloudflare Pages
(set the two `VITE_SUPABASE_*` variables there).

## How a round works

- The server owns the clock. Round number = `floor(epoch / interval_seconds)`.
  A new slot opens at the start of every round.
- What the slot is (restaurant, date, time, party size) comes from a hash of the round number and a
  secret salt, so nobody can know it before the round opens.
- The page does **not** update by itself when the countdown ends: players have to hit **새로고침**,
  just like the real thing.
- `claim_slot` checks the round is still current and the choices are right, then takes a per-round
  lock so exactly `capacity` players can win. Reaction time is measured on the server.
- New claims stream to every player through Supabase Realtime (ticker + leaderboard refresh).

## Tuning for a demo (SQL editor)

```sql
-- open a slot every 60 seconds
update game_settings set interval_seconds = 60;
-- let the first 3 players score each round
update game_settings set capacity = 3;
-- wipe the leaderboard before judging
delete from claims;
```

## Files

- `src/App.jsx` – booking page, game flow, result sheets
- `src/Hud.jsx` – server clock (to 1/100 s), countdown, live ticker
- `src/Leaderboard.jsx` – hall of fame (most bookings / fastest booking)
- `src/i18n.jsx` – all English and Korean text; edit here to change wording
- `src/data.js` – fictional restaurants (both languages) with their cover photos, time slots, KST date helpers
- `supabase/migrations/` – the full database schema

## Photos

Cover photos come from Unsplash (free Unsplash License) and load straight from Unsplash's image
server, with a credit link on each cover. To swap one, change its `photo.id` in `src/data.js`
to the `photo-…` id from the image's URL, along with the photographer's name and username.

## Known limits (fine for a hackathon)

- Players are identified by a random id in localStorage, so clearing storage starts a new player.
  Supabase anonymous sign-in would be the next step.
- A determined player could script the `claim_slot` call. The secret salt stops anyone from knowing the answer early,
  but not from automating the clicks.
