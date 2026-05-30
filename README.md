# LearnOS — Premium Student Learning Dashboard

A high-fidelity, premium student learning dashboard built with Next.js 14 App Router, Supabase, Tailwind CSS, and Framer Motion. Featuring a brutalist engineering aesthetic inspired by interfaces like Linear.app and Vercel.

---

## 🎨 Design Direction

- **Obsidian Dark Theme Only:** Sleek, obsidian black surfaces (`#090E13` background, `#0F1419` surface, `#141B22` cards) that reduce fatigue and feel incredibly premium.
- **Electric Yellow Accent:** Flat, high-contrast, confident primary electric yellow accent (`#F5C518`) and secondary amber-orange (`#FF6B00`) border indicators and highlights.
- **Zero Roundness:** Razor-sharp typography (Geist Display + JetBrains Mono) with strict brutalist card elements (2px maximum border-radius limit). No gradients on text.
- **Grid Dot Background Pattern:** High-tech background layout using a 1px dot grid pattern spaced at 24px intervals with a subtle electric yellow opacity (`rgba(245, 197, 24, 0.05)`).

---

## ⚙️ Tech Stack

| Tool | Role |
| --- | --- |
| **Next.js 14 (App Router)** | Core React framework, RSC server fetching, route rendering |
| **Supabase** | PostgreSQL database hosting course data |
| **Tailwind CSS** | Custom brutalist colors, styling variables, and border-radius limits |
| **Framer Motion** | Physics-based spring transitions and cascade grids animations |
| **Lucide React** | Premium icon system mapped dynamically |
| **TypeScript** | Strict typings and database structure mapping |

---

## 🧱 Architectural Choices

### Server / Client Component Split

To maximize loading speeds, security, and rendering fluidity, we split components strictly by responsibility:
1. **`BentoGrid` (Server Component):** Handles secure asynchronous server-side fetching via `getCourses()` from `lib/supabase.ts` directly. This eliminates client-side API requests and eliminates data layout shift since items are pre-rendered on the server.
2. **`BentoAnimationWrapper` (Client Component):** Receives Server-rendered components as children and wraps them in Framer Motion spring and stagger nodes. This allows for layout animations without mixing client hooks into our server fetch queries.
3. **`CoursesSkeleton` (Server Component):** Renders raw static shimmer wrappers. Used as the Suspense loading fallback during page loading transitions to avoid loading layout shifts.
4. **`Sidebar`, `CourseCard`, `HeroTile`, `ActivityTile`, `StatsTile` (Client Components):** Handle interactive states (collapsing width, progress animations on mount, hover scales, and active nav tab indicators).

### CSS Grid Staggering (`display: contents`)
To implement Framer Motion entry stagger animations without breaking the strict `grid grid-cols-12` structural col-spans, each child tile's transition parent is wrapped in `style={{ display: "contents" }}`. This instructs the browser's layout engine to skip the intermediate wrapper div and align the column-span elements directly inside the parent CSS grid.

### Premium Spring & Animation Physics
- **Entrance Staggers:** Staggered entrance fades in tiles and shifts them `translateY(20px → 0)` with a strict `staggerChildren: 0.06` timing.
- **Springs:** All animations rely on standard high-end SaaS physics: `type: "spring", stiffness: 300, damping: 20` for micro-interactions that feel incredibly responsive.
- **Progress Mounts:** Course card progress bars animate smoothly from `0%` to value with a `1.2s ease-out` transition.
- **Activity Cascade:** GitHub-style week grids reveal cells dynamically with a fast `5ms` cascade stagger delay per cell.
- **Active Navigation Pill:** Transitions between sidebar elements utilize a shared layout container `layoutId="nav-pill"` for fluid navigation flows.

---

## 🚀 Local Setup

### 1. Install Dependencies
Clone this repository and install all packages:
```bash
npm install
```

### 2. Database Structure Setup
We run the following schema configuration inside the Supabase SQL editor:
```sql
-- Create courses table
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0,
  icon_name text not null default 'BookOpen',
  created_at timestamp with time zone default timezone('utc', now())
);

-- Enable Row Level Security (RLS)
alter table public.courses enable row level security;

-- Allow anonymous reads
create policy "Public read access"
  on public.courses for select
  using (true);

-- Seed course metrics
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('Machine Learning Fundamentals', 42, 'Brain'),
  ('PostgreSQL & Supabase Masterclass', 88, 'Database'),
  ('System Design Principles', 30, 'Layers');
```

### 3. Local Environment File
We have cloned `.env.example` directly to `.env.local` to enable instant, out-of-the-box local connection to the demo Supabase cluster:
```env
NEXT_PUBLIC_SUPABASE_URL=https://tblktkqkeikyaugfmtyi.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRibGt0a3FrZWlreWF1Z2ZtdHlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxMzQzNzksImV4cCI6MjA5NTcxMDM3OX0.ysI6NNeOmDrwac_xaAwrKQuVbwt4oAACuGzxIQWQrqU
```

### 4. Run Development Server
```bash
npm run dev
# The dashboard is served on http://localhost:3000
```
