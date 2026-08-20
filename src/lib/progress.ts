import { supabase } from './supabase';

export type GameRecordKey = 'quiz_streak' | 'alias_words' | 'wall_sky' | 'wall_sunset' | 'wall_night' | 'wall_jungle' | 'block_score';

export type PlayerProgress = {
  user_id: string;
  level_xp: number;
  coins: number;
  records: Partial<Record<GameRecordKey, number>>;
  achievements: string[];
  owned_items: string[];
  equipped_item: string;
  last_daily_reward: string | null;
};

export const achievements = [
  { id: 'quiz_10', title: 'Умная серия', detail: 'Ответить правильно 10 раз подряд' },
  { id: 'alias_10', title: 'Мастер слов', detail: 'Угадать 10 слов за игру' },
  { id: 'wall_100', title: 'Выше облаков', detail: 'Подняться на 100 метров' },
  { id: 'block_combo_5', title: 'Большой взрыв', detail: 'Собрать комбо ×5' },
];

const emptyProgress = (userId: string): PlayerProgress => ({
  user_id: userId,
  level_xp: 0,
  coins: 0,
  records: {},
  achievements: [],
  owned_items: ['classic'],
  equipped_item: 'classic',
  last_daily_reward: null,
});

async function currentUserId() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw error ?? new Error('Пользователь не найден');
  return data.user.id;
}

export async function loadProgress() {
  const userId = await currentUserId();
  const { data, error } = await supabase.from('player_progress').select('*').eq('user_id', userId).maybeSingle();
  if (error) throw error;
  if (data) return data as PlayerProgress;

  const initial = emptyProgress(userId);
  const { error: createError } = await supabase.from('player_progress').insert(initial);
  if (createError && createError.code !== '23505') throw createError;
  const { data: created, error: loadError } = await supabase.from('player_progress').select('*').eq('user_id', userId).single();
  if (loadError) throw loadError;
  return created as PlayerProgress;
}

type ProgressReward = {
  xp?: number;
  coins?: number;
  record?: { key: GameRecordKey; value: number };
  achievement?: string;
};

export async function rewardProgress(reward: ProgressReward) {
  const current = await loadProgress();
  const records = { ...current.records };
  if (reward.record) records[reward.record.key] = Math.max(records[reward.record.key] ?? 0, reward.record.value);
  const unlocked = reward.achievement && !current.achievements.includes(reward.achievement)
    ? [...current.achievements, reward.achievement]
    : current.achievements;

  const { data, error } = await supabase.from('player_progress').update({
    level_xp: current.level_xp + (reward.xp ?? 0),
    coins: current.coins + (reward.coins ?? 0),
    records,
    achievements: unlocked,
    updated_at: new Date().toISOString(),
  }).eq('user_id', current.user_id).select().single();
  if (error) throw error;
  return data as PlayerProgress;
}

export async function buyAndEquip(itemId: string, price: number) {
  const current = await loadProgress();
  const isOwned = current.owned_items.includes(itemId);
  if (!isOwned && current.coins < price) throw new Error('Недостаточно монет');
  const ownedItems = isOwned ? current.owned_items : [...current.owned_items, itemId];
  const { data, error } = await supabase.from('player_progress').update({
    coins: isOwned ? current.coins : current.coins - price,
    owned_items: ownedItems,
    equipped_item: itemId,
    updated_at: new Date().toISOString(),
  }).eq('user_id', current.user_id).select().single();
  if (error) throw error;
  return data as PlayerProgress;
}

export async function claimDailyCoins(date: string) {
  const current = await loadProgress();
  if (current.last_daily_reward === date) return { progress: current, awarded: 0 };
  const awarded = 25;
  const { data, error } = await supabase.from('player_progress').update({
    coins: current.coins + awarded,
    last_daily_reward: date,
    updated_at: new Date().toISOString(),
  }).eq('user_id', current.user_id).select().single();
  if (error) throw error;
  return { progress: data as PlayerProgress, awarded };
}
