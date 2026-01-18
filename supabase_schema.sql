-- Create a table to store personality reports
create table if not exists public.personality_reports (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  archetype_title text,
  archetype_persona text,
  main_scores jsonb,       -- Stores the 5 main trait scores
  sub_scores_analysis jsonb, -- Stores sub-trait analysis
  strengths text[],
  opportunities text[],
  user_answers jsonb       -- Optional: Store raw answers if needed
);

-- Enable Row Level Security (RLS)
alter table public.personality_reports enable row level security;

-- Allow anyone to insert (since it's a public demo)
create policy "Enable insert for everyone" 
on public.personality_reports for insert 
with check (true);

-- Allow reading own reports (optional, here allowing public read for demo simplicity or restrictive)
-- For now, let's allow public read for shared links feature possibility
create policy "Enable read access for all users" 
on public.personality_reports for select 
using (true);
