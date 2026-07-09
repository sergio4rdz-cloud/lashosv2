create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text default 'student',
  preferred_language text default 'en',
  created_at timestamp with time zone default now()
);

create table academies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamp with time zone default now()
);

create table modules (
  id uuid primary key default gen_random_uuid(),
  academy_id uuid references academies(id) on delete cascade,
  title_en text not null,
  title_es text,
  description_en text,
  description_es text,
  sort_order int default 0
);

create table lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid references modules(id) on delete cascade,
  title_en text not null,
  title_es text,
  video_url_en text,
  video_url_es text,
  notes_en text,
  notes_es text,
  xp int default 100,
  sort_order int default 0
);

create table lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  lesson_id uuid references lessons(id) on delete cascade,
  completed boolean default false,
  quiz_score int,
  completed_at timestamp with time zone,
  unique(user_id, lesson_id)
);
