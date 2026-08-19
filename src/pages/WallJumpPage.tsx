import { useState } from 'react';
import { Link } from 'wouter';
import { WallJumpCanvas } from '../components/WallJumpCanvas';
import type { WallJumpSnapshot } from '../lib/wallJumpEngine';

const initialStats = { score: 0, coins: 0, canFlip: true };

export function WallJumpPage() {
  const [runKey, setRunKey] = useState(0);
  const [stats, setStats] = useState(initialStats);
  const [result, setResult] = useState<WallJumpSnapshot | null>(null);

  const restart = () => {
    setStats(initialStats);
    setResult(null);
    setRunKey((key) => key + 1);
  };

  return (
    <main className="wall-jump-page">
      <section className="wall-jump-stage">
        <header className="wall-jump-header">
          <Link href="/game">← Игры</Link>
          <div className="wall-stat"><span>↥</span><div><small>ВЫСОТА</small><strong>{stats.score} м</strong></div></div>
          <div className="wall-stat wall-stat--coins"><span>●</span><div><small>МОНЕТЫ</small><strong>{stats.coins}</strong></div></div>
        </header>
        <WallJumpCanvas
          runKey={runKey}
          onSnapshot={(snapshot) => setStats(snapshot)}
          onGameOver={setResult}
        />
        <div className={stats.canFlip ? 'flip-status' : 'flip-status flip-status--used'}>
          {stats.canFlip ? '↶ Сальто готово' : 'Сальто использовано'}
        </div>
        {result && (
          <div className="wall-jump-result" onPointerDown={restart} role="button" tabIndex={0}>
            <Link className="wall-jump-menu" href="/game" onPointerDown={(event) => event.stopPropagation()} aria-label="Открыть меню игр">☰</Link>
            <span>💥</span>
            <p>ПОДЪЁМ ЗАВЕРШЁН</p>
            <h1>{result.score} м</h1>
            <small>Собрано монет: {result.coins}</small>
            <b>Кликни, чтобы начать заново</b>
          </div>
        )}
        <p className="wall-jump-help"><b>Клик</b> — прыжок · <b>Клик в воздухе</b> — сальто</p>
      </section>
    </main>
  );
}
