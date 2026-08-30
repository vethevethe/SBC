# Tutoring Center Telegram Bot

A Telegram bot (Node.js + [Telegraf](https://telegrafjs.org/)) that greets
prospective students, captures a lead, and books a free trial slot into
Postgres (via a Supabase connection string).

## Conversation flow

1. Greet the user and ask for **subject**, **grade**, and the **issue** they
   need help with.
2. Offer a free trial session.
3. If accepted, capture **parent name**, **child name**, and **phone** and
   save it as a lead.
4. Look up open slots matching the subject + grade and offer up to 3 choices.
5. On selection, the slot is **held** (row-locked, time-boxed) so two users
   can't double-book it, then the booking is **confirmed**.
6. The configured admin chat(s) get a notification with the booking details.

## Requirements

- Node.js 18+
- A Telegram bot token from [@BotFather](https://t.me/BotFather)
- A Supabase (or any) Postgres database

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the database schema. In the Supabase SQL editor (or `psql`), run:

   ```bash
   psql "$DATABASE_URL" -f sql/schema.sql
   ```

   This creates `subjects`, `tutors`, `slots`, `leads`, and `bookings`, and
   seeds a few default subjects. You'll need to insert some rows into
   `slots` (with a `subject_id`, `grade`, `starts_at`, `ends_at`) for the bot
   to be able to offer trial times — see the example below.

3. Copy the env file and fill in your values:

   ```bash
   cp .env.example .env
   ```

   - `BOT_TOKEN`: from BotFather.
   - `DATABASE_URL`: Supabase connection string (Project Settings ->
     Database -> Connection string). Prefer the **Transaction pooler** (port
     `6543`) string.
   - `ADMIN_CHAT_IDS`: comma-separated chat ID(s) to notify on new bookings.
     Message [@userinfobot](https://t.me/userinfobot) to find your chat ID.
   - `HOLD_MINUTES`: how long a selected slot is held before being released
     back to "open" if not confirmed (default 10).

4. Run the bot:

   ```bash
   npm start
   # or, for auto-restart on file changes:
   npm run dev
   ```

## Adding sample slots

```sql
insert into slots (subject_id, grade, starts_at, ends_at)
select id, 'Grade 5', now() + interval '1 day', now() + interval '1 day 1 hour'
from subjects where name = 'Math';
```

## Project structure

```
sql/schema.sql          Postgres schema (subjects, slots, leads, bookings)
src/config.js           Env var loading/validation
src/db.js                Postgres pool (pg)
src/index.js             Bot entry point, scene registration
src/scenes/booking.wizard.js  The full greet -> lead -> booking wizard flow
src/services/            DB access: subjects, leads, slots, admin notifications
```

## Notes

- Slot holds are released lazily (checked whenever slots are queried) rather
  than via a background job, so there's no scheduler to run separately.
- Booking is auto-confirmed immediately after a successful hold in this
  version; if you want a manual admin-approval step instead, that would
  replace the auto-confirm call in `booking.wizard.js` step 8.
