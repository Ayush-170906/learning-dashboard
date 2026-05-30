-- ============================================================
-- LearnOS Dashboard — Supabase Schema + Seed
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. Create courses table
create table if not exists public.courses (
  id          uuid      default gen_random_uuid() primary key,
  title       text      not null,
  progress    integer   not null default 0 check (progress >= 0 and progress <= 100),
  icon_name   text      not null default 'BookOpen',
  created_at  timestamp with time zone default timezone('utc', now())
);

-- 2. Enable Row Level Security
alter table public.courses enable row level security;

-- 3. Allow anonymous reads (anon key is safe for public course data)
create policy "Public read access"
  on public.courses
  for select
  using (true);

-- 4. Seed data — 4 courses
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns',        75, 'Code2'),
  ('Machine Learning Fundamentals',  42, 'Brain'),
  ('PostgreSQL & Supabase Deep Dive', 88, 'Database'),
  ('System Design Principles',        30, 'Layers');
