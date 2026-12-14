-- StudySprint initial schema. Run once in the Supabase SQL editor.

create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 80),
  created_at timestamptz not null default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks (id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_id_idx on cards (deck_id);

-- RLS on with no policies: only the server-side secret key can read or write.
alter table decks enable row level security;
alter table cards enable row level security;
