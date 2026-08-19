import { Link } from 'wouter';
import { DailyReturnCard } from '../components/DailyReturnCard';

export function GameHubPage() {
  return (
    <main className="hub-shell">
      <section className="hub-content">
        <p className="hub-kicker">ИГРАЙТЕ ВМЕСТЕ</p>
        <h1>Выберите мини-игру</h1>
        <p className="hub-intro">Соберите друзей и проверьте знания, скорость и умение объяснять.</p>
        <DailyReturnCard />
        <div className="game-grid">
          <Link className="game-tile game-tile--quiz" href="/quiz"><span>⚡</span><small>1–6 ИГРОКОВ</small><h2>Квиз-батл</h2><p>Крутите колесо, слушайте вопросы и собирайте категории.</p><b>Играть →</b></Link>
          <Link className="game-tile game-tile--alias" href="/alias"><span>A</span><small>2–4 КОМАНДЫ</small><h2>Alias</h2><p>Объясняйте слова на скорость, не называя их напрямую.</p><b>Играть →</b></Link>
          <Link className="game-tile game-tile--wall" href="/wall-jump"><span>↗</span><small>1 ИГРОК · ОДИН ТАП</small><h2>Прыгун по стенам</h2><p>Поднимайся выше, делай сальто, собирай монеты и избегай шипов.</p><b>Играть →</b></Link>
        </div>
      </section>
    </main>
  );
}
