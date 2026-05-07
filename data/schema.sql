-- ============================================================
-- Loan's App — Postgres Schema (Supabase)
-- ============================================================
-- This is the production schema. Run as a Supabase migration.
-- Row-level security policies included at the bottom.
-- ============================================================

-- Extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ============================================================
-- USERS & AUTH (Supabase auth.users handles authentication.
-- We extend with public.profiles)
-- ============================================================

create type user_role as enum ('admin', 'coach', 'client');
create type subscription_status as enum ('trialing', 'active', 'past_due', 'paused', 'cancelled');
create type muscle_group as enum ('chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio', 'full_body');
create type meal_type as enum ('breakfast', 'lunch', 'snack', 'dinner');
create type body_view as enum ('front', 'side', 'back');
create type locale_code as enum ('pt-BR', 'pt-PT', 'en-US', 'es');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role user_role not null default 'client',
  full_name text not null,
  email text unique not null,
  avatar_url text,
  locale locale_code default 'pt-BR',
  coach_id uuid references public.profiles(id) on delete set null,
  bio text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index idx_profiles_coach on public.profiles(coach_id);
create index idx_profiles_role on public.profiles(role);

-- ============================================================
-- BILLING (Stripe)
-- ============================================================

create table public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  status subscription_status not null default 'trialing',
  price_cents integer not null default 10000,
  currency text not null default 'usd',
  current_period_end timestamptz,
  cancel_at_period_end boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index idx_subscriptions_user on public.subscriptions(user_id);
create index idx_subscriptions_status on public.subscriptions(status);

-- ============================================================
-- EXERCISE LIBRARY (200 exercises with GIFs on Cloudflare R2)
-- ============================================================

create table public.exercises (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name_pt_br text not null,
  name_pt_pt text,
  name_en_us text,
  name_es text,
  muscle_group muscle_group not null,
  equipment text not null,
  difficulty smallint not null check (difficulty between 1 and 5),
  -- Cloudflare R2 public URL e.g. https://media.loans-app.com/ex/squat.gif
  gif_url text not null,
  thumbnail_url text,
  instructions_pt_br text,
  instructions_pt_pt text,
  instructions_en_us text,
  instructions_es text,
  created_at timestamptz default now()
);

create index idx_exercises_group on public.exercises(muscle_group);

-- ============================================================
-- WORKOUT PROGRAMS (assigned by coach to client)
-- ============================================================

create table public.workout_programs (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  coach_id uuid not null references public.profiles(id) on delete restrict,
  title text not null,
  goal text,
  duration_weeks integer not null default 8,
  frequency_per_week integer not null default 3,
  session_minutes integer default 50,
  active boolean default true,
  created_at timestamptz default now()
);

create table public.workout_sessions (
  id uuid primary key default uuid_generate_v4(),
  program_id uuid not null references public.workout_programs(id) on delete cascade,
  day_label text not null, -- e.g. "Treino A"
  order_index integer not null default 0,
  created_at timestamptz default now()
);

create table public.workout_exercises (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid not null references public.workout_sessions(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id),
  sets integer not null,
  reps text not null, -- "8-10", "12", "AMRAP"
  rest_seconds integer,
  tempo text,
  notes text,
  order_index integer not null default 0
);

create index idx_workout_exercises_session on public.workout_exercises(session_id);

-- ============================================================
-- WORKOUT LOGS (client logs their actual performance)
-- ============================================================

create table public.workout_logs (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  session_id uuid references public.workout_sessions(id),
  performed_at timestamptz default now(),
  difficulty smallint check (difficulty between 1 and 5),
  notes text
);

create table public.workout_set_logs (
  id uuid primary key default uuid_generate_v4(),
  workout_log_id uuid not null references public.workout_logs(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id),
  set_number integer not null,
  reps integer,
  weight_kg numeric(6, 2),
  rpe smallint check (rpe between 1 and 10)
);

-- ============================================================
-- DIET PLANS
-- ============================================================

create table public.diet_plans (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  coach_id uuid not null references public.profiles(id) on delete restrict,
  daily_calories integer not null,
  daily_protein_g integer not null,
  daily_carbs_g integer not null,
  daily_fat_g integer not null,
  notes text,
  active boolean default true,
  created_at timestamptz default now()
);

create table public.diet_meals (
  id uuid primary key default uuid_generate_v4(),
  diet_plan_id uuid not null references public.diet_plans(id) on delete cascade,
  meal_type meal_type not null,
  name text not null,
  items jsonb not null default '[]'::jsonb, -- ["2 Ovos", "Café Preto"]
  calories integer not null,
  protein_g integer not null,
  carbs_g integer not null,
  fat_g integer not null,
  order_index integer not null default 0
);

-- ============================================================
-- DIET LOGS
-- ============================================================

create table public.diet_logs (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  diet_meal_id uuid references public.diet_meals(id) on delete set null, -- null if custom
  meal_type meal_type not null,
  name text,
  items jsonb default '[]'::jsonb,
  calories integer not null,
  protein_g integer not null,
  carbs_g integer not null,
  fat_g integer not null,
  is_custom boolean not null default false,
  logged_at timestamptz default now()
);

create index idx_diet_logs_client_date on public.diet_logs(client_id, logged_at desc);

-- ============================================================
-- BODY / SHAPE CHECK
-- ============================================================

create table public.body_checks (
  id uuid primary key default uuid_generate_v4(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  -- Photos in private Supabase storage bucket "body-checks"
  -- Each row = one monthly check; photos stored as paths
  front_photo_path text,
  side_photo_path text,
  back_photo_path text,
  weight_kg numeric(5, 2),
  body_fat_pct numeric(4, 2),
  measurements jsonb default '{}'::jsonb, -- { waist: 80, chest: 100 }
  coach_notes text,
  check_date date not null default current_date,
  created_at timestamptz default now()
);

create index idx_body_checks_client on public.body_checks(client_id, check_date desc);

-- ============================================================
-- FEED (community posts)
-- ============================================================

create table public.feed_posts (
  id uuid primary key default uuid_generate_v4(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  image_url text,
  pinned boolean default false,
  created_at timestamptz default now()
);

create table public.feed_reactions (
  post_id uuid references public.feed_posts(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  type text not null default 'like',
  created_at timestamptz default now(),
  primary key (post_id, user_id, type)
);

create table public.feed_comments (
  id uuid primary key default uuid_generate_v4(),
  post_id uuid not null references public.feed_posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.workout_programs enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.workout_exercises enable row level security;
alter table public.workout_logs enable row level security;
alter table public.workout_set_logs enable row level security;
alter table public.diet_plans enable row level security;
alter table public.diet_meals enable row level security;
alter table public.diet_logs enable row level security;
alter table public.body_checks enable row level security;
alter table public.feed_posts enable row level security;
alter table public.feed_reactions enable row level security;
alter table public.feed_comments enable row level security;

-- Profiles: users see themselves; coaches see their clients; admins see all.
create policy "profiles_self_read" on public.profiles for select
  using (auth.uid() = id
         or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
         or coach_id = auth.uid());

create policy "profiles_self_update" on public.profiles for update
  using (auth.uid() = id);

-- Workout programs: client sees their own, coach sees what they assigned, admin sees all.
create policy "programs_read" on public.workout_programs for select
  using (client_id = auth.uid()
         or coach_id = auth.uid()
         or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- Diet logs: only the client and their coach.
create policy "diet_logs_read" on public.diet_logs for select
  using (client_id = auth.uid()
         or exists (select 1 from public.profiles p where p.id = client_id and p.coach_id = auth.uid())
         or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "diet_logs_insert" on public.diet_logs for insert
  with check (client_id = auth.uid());

-- Body checks: client and their coach.
create policy "body_checks_read" on public.body_checks for select
  using (client_id = auth.uid()
         or exists (select 1 from public.profiles p where p.id = client_id and p.coach_id = auth.uid())
         or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "body_checks_insert" on public.body_checks for insert
  with check (client_id = auth.uid());

-- Feed: everyone authenticated reads.
create policy "feed_read_all" on public.feed_posts for select using (auth.role() = 'authenticated');
create policy "feed_insert_own" on public.feed_posts for insert with check (auth.uid() = author_id);
create policy "feed_update_own" on public.feed_posts for update using (auth.uid() = author_id);

-- Exercises: read-only for all authenticated. Admin writes.
alter table public.exercises enable row level security;
create policy "exercises_read_all" on public.exercises for select using (auth.role() = 'authenticated');
create policy "exercises_admin_write" on public.exercises for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
