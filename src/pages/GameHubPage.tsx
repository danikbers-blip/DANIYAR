import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { DailyReturnCard } from '../components/DailyReturnCard';
import { loadProgress, type PlayerProgress } from '../lib/progress';

export function GameHubPage() {
  const [progress, setProgress] = useState<PlayerProgress | null>(null);

  useEffect(() => { void loadProgress().then(setProgress).catch(() => undefined); }, []);

  return (
    <main className={`hub-shell hub-shell--${progress?.equipped_item ?? 'classic'}`}>
      <section className="hub-content">
        <Link className="hub-profile-link" href="/profile">
          <span>Уровень {Math.floor((progress?.level_xp ?? 0) / 100) + 1}</span>
          <span>● {progress?.coins ?? 0}</span>
          <b>Профиль →</b>
        </Link>
        <p className="hub-kicker">ИГРАЙТЕ ВМЕСТЕ</p>
        <h1>Выберите мини-игру</h1>
        <p className="hub-intro">Соберите друзей и проверьте знания, скорость и умение объяснять.</p>
        <DailyReturnCard />
        <div className="game-grid">
          <Link className="game-tile game-tile--quiz" href="/quiz"><span>⚡</span><small>1–6 ИГРОКОВ</small><h2>Квиз-батл</h2><p>Крутите колесо, слушайте вопросы и собирайте категории.</p><b>Играть →</b></Link>
          <Link className="game-tile game-tile--alias" href="/alias"><span>A</span><small>2–4 КОМАНДЫ</small><h2>Alias</h2><p>Объясняйте слова на скорость, не называя их напрямую.</p><b>Играть →</b></Link>
          <Link className="game-tile game-tile--wall" href="/wall-jump"><span>↗</span><small>1 ИГРОК · ОДИН ТАП</small><h2>Прыгун по стенам</h2><p>Поднимайся выше, делай сальто, собирай монеты и избегай шипов.</p><b>Играть →</b></Link>
          <Link className="game-tile game-tile--blast" href="/block-blast"><span>▦</span><small>1 ИГРОК · БЕЗ ТАЙМЕРА</small><h2>Блок Бласт</h2><p>Расставляйте фигуры, собирайте линии и не дайте полю заполниться.</p><b>Играть →</b></Link>
        </div>
      </section>
    </main>
  );
}
