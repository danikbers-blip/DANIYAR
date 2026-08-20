import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { registerDailyVisit, type DailyReturn } from '../lib/dailyReturn';

function dayLabel(count: number) {
  const lastTwoDigits = count % 100;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return 'дней';
  if (count % 10 === 1) return 'день';
  if (count % 10 >= 2 && count % 10 <= 4) return 'дня';
  return 'дней';
}

export function DailyReturnCard() {
  const [dailyReturn, setDailyReturn] = useState<DailyReturn | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    void registerDailyVisit()
      .then(setDailyReturn)
      .catch(() => setHasError(true));
  }, []);

  if (hasError) return null;

  return (
    <section className="daily-return">
      <div className="daily-return__streak">
        <span>🔥</span>
        <div><small>СЕРИЯ ВХОДОВ</small><strong>{dailyReturn ? `${dailyReturn.streak} ${dayLabel(dailyReturn.streak)}` : 'Считаем…'}</strong></div>
      </div>
      <div className="daily-return__challenge">
        <small>ЗАДАНИЕ ДНЯ</small>
        <p>{dailyReturn?.challenge ?? 'Готовим новое задание…'}{dailyReturn?.reward ? ` · +${dailyReturn.reward} монет` : ''}</p>
      </div>
      {dailyReturn && <Link href={dailyReturn.challengePath}>Выполнить →</Link>}
    </section>
  );
}
