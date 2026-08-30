-- Tutoring center bot schema (Postgres / Supabase)

create extension if not exists "pgcrypto";

create table if not exists subjects (
  id          uuid primary key default gen_random_uuid(),
  name        text not null unique,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists tutors (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  telegram_id   bigint,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now()
);

-- Bookable time slots. A slot targets one subject and one grade level so it
-- can be matched directly against a lead's stated subject + grade.
create table if not exists slots (
  id                uuid primary key default gen_random_uuid(),
  tutor_id          uuid references tutors(id) on delete set null,
  subject_id        uuid not null references subjects(id) on delete cascade,
  grade             text not null,
  starts_at         timestamptz not null,
  ends_at           timestamptz not null,
  status            text not null default 'open'
                      check (status in ('open', 'held', 'booked', 'cancelled')),
  held_by_lead_id   uuid,
  hold_expires_at   timestamptz,
  created_at        timestamptz not null default now(),
  check (ends_at > starts_at)
);

create index if not exists idx_slots_match
  on slots (subject_id, grade, status, starts_at);

create table if not exists leads (
  id                  uuid primary key default gen_random_uuid(),
  telegram_chat_id    bigint not null,
  telegram_username   text,
  parent_name         text,
  child_name          text,
  phone               text,
  subject_id          uuid references subjects(id),
  grade               text,
  issue               text,
  wants_trial         boolean,
  status              text not null default 'new'
                        check (status in ('new', 'qualified', 'booked', 'closed')),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists idx_leads_chat on leads (telegram_chat_id);

create table if not exists bookings (
  id            uuid primary key default gen_random_uuid(),
  lead_id       uuid not null references leads(id) on delete cascade,
  slot_id       uuid not null references slots(id) on delete cascade,
  status        text not null default 'held'
                  check (status in ('held', 'confirmed', 'cancelled', 'expired')),
  created_at    timestamptz not null default now(),
  confirmed_at  timestamptz
);

create unique index if not exists idx_bookings_active_slot
  on bookings (slot_id)
  where status in ('held', 'confirmed');

-- Seed data for local/dev testing
insert into subjects (name) values
  ('Math'), ('English'), ('Science'), ('Physics'), ('Chemistry')
on conflict (name) do nothing;
