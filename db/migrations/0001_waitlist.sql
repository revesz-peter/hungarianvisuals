create table if not exists waitlist (
  id bigint generated always as identity primary key,
  email text not null unique,
  role text not null default 'buyer' check (role in ('buyer', 'artist')),
  created_at timestamptz not null default now()
);
