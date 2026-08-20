import { supabase } from './supabase';
import { claimDailyCoins } from './progress';

export type DailyReturn = {
  streak: number;
  challenge: string;
  challengePath: '/quiz' | '/alias' | '/wall-jump' | '/block-blast';
  reward: number;
};

const challenges = [
  { text: 'Собери хотя бы одну категорию в квизе', path: '/quiz' as const },
  { text: 'Угадай 10 слов в Alias', path: '/alias' as const },
  { text: 'Ответь на сложный вопрос в квизе', path: '/quiz' as const },
  { text: 'Сыграй один раунд в Alias', path: '/alias' as const },
  { text: 'Поднимись на 50 метров в Прыгуне', path: '/wall-jump' as const },
  { text: 'Набери 500 очков в Блок Бласт', path: '/block-blast' as const },
];

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export async function registerDailyVisit(): Promise<DailyReturn> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw error ?? new Error('Пользователь не найден');

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const metadata = data.user.user_metadata;
  const lastVisit = typeof metadata.daily_last_visit === 'string' ? metadata.daily_last_visit : '';
  const savedStreak = typeof metadata.daily_streak === 'number' ? metadata.daily_streak : 0;
  const todayKey = dateKey(today);
  const streak = lastVisit === todayKey
    ? Math.max(savedStreak, 1)
    : lastVisit === dateKey(yesterday) ? savedStreak + 1 : 1;

  if (lastVisit !== todayKey) {
    const { error: updateError } = await supabase.auth.updateUser({
      data: { daily_last_visit: todayKey, daily_streak: streak },
    });
    if (updateError) throw updateError;
  }

  const dayNumber = Math.floor(new Date(todayKey).getTime() / 86_400_000);
  const challenge = challenges[Math.abs(dayNumber) % challenges.length];
  const dailyCoins = await claimDailyCoins(todayKey);
  return { streak, challenge: challenge.text, challengePath: challenge.path, reward: dailyCoins.awarded };
}
