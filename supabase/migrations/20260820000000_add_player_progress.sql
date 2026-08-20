-- Общий прогресс игрока. Применяется командой npm run db:push, не через SQL Editor.
create table if not exists public.player_progress (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  level_xp integer not null default 0 check (level_xp >= 0),
  coins integer not null default 0 check (coins >= 0),
  records jsonb not null default '{}'::jsonb,
  achievements text[] not null default '{}',
  owned_items text[] not null default '{classic}',
  equipped_item text not null default 'classic',
  last_daily_reward date,
  updated_at timestamptz not null default now()
);

alter table public.player_progress enable row level security;

create policy "read own progress"
  on public.player_progress for select
  using (auth.uid() = user_id);

create policy "insert own progress"
  on public.player_progress for insert
  with check (auth.uid() = user_id);

create policy "update own progress"
  on public.player_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "delete own progress"
  on public.player_progress for delete
  using (auth.uid() = user_id);
