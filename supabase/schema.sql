-- KurokuMATH – Supabase Postgres Schema
-- Interaktive Mathematik-Lernplattform mit 5 Mathe-Tutorinnen & Bond-System

-- 1. Benutzerprofile (erweitert auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Mathe-Lernender',
  active_tutor_id text not null default 'sora' check (active_tutor_id in ('sora', 'kuroha', 'midori', 'akane', 'haruka')),
  xp integer not null default 0 check (xp >= 0),
  streak integer not null default 1 check (streak >= 0),
  last_study_date date,
  unlocked_notes text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Abgeschlossene Module & Lektionen pro Nutzer
create table if not exists public.completed_lessons (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  subject text not null check (subject in ('grundlagen', 'analysis', 'lineare-algebra', 'stochastik', 'angewandte-quanten')),
  lesson_id text not null,
  best_accuracy integer not null default 0 check (best_accuracy between 0 and 100),
  attempts integer not null default 1 check (attempts >= 1),
  perfect_run boolean not null default false,
  completed_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

-- 3. Affection & Bond-Fortschritt pro Tutorin
create table if not exists public.tutor_affection (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  subject text not null check (subject in ('sora', 'kuroha', 'midori', 'akane', 'haruka')),
  affection_points integer not null default 0 check (affection_points >= 0),
  bond_level integer not null default 1 check (bond_level between 1 and 10),
  equipped_frame text not null default 'crystal',
  updated_at timestamptz not null default now(),
  unique (user_id, subject)
);

-- Indizes für schnelle Abfragen
create index if not exists idx_completed_lessons_user on public.completed_lessons (user_id);
create index if not exists idx_tutor_affection_user on public.tutor_affection (user_id);

-- Automatisches updated_at Update
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists set_tutor_affection_updated_at on public.tutor_affection;
create trigger set_tutor_affection_updated_at
  before update on public.tutor_affection
  for each row execute function public.handle_updated_at();

-- Profil automatisch bei neuer Registrierung erstellen
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.completed_lessons enable row level security;
alter table public.tutor_affection enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

create policy "Users manage own completed lessons"
  on public.completed_lessons for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own tutor affection"
  on public.tutor_affection for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
