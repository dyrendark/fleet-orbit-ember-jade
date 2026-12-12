create table if not exists settings (
  key text primary key,
  value text not null
);

create table if not exists news (
  id text primary key,
  slug text not null unique,
  title text not null,
  date text not null,
  excerpt text not null,
  body text not null,
  cover text not null default ''
);

create table if not exists services (
  id text primary key,
  date text not null,
  time text not null,
  title text not null,
  saints text not null default '',
  clergy text not null default '',
  notes text not null default '',
  sort integer not null default 0
);

create index if not exists services_date_idx on services (date, sort);

create table if not exists gallery (
  id text primary key,
  src text not null,
  caption text not null,
  credit text not null default '',
  sort integer not null default 0
);

create table if not exists admin_auth (
  id integer primary key check (id = 1),
  password_hash text not null,
  salt text not null
);

create table if not exists admin_sessions (
  token_hash text primary key,
  expires_at text not null
);
