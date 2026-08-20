import { useState } from 'react';
import { Link } from 'wouter';
import { WallJumpCanvas } from '../components/WallJumpCanvas';
import { WallJumpSetup } from '../components/WallJumpSetup';
import type { WallJumpSnapshot } from '../lib/wallJumpEngine';
import type { MonkeyId, WallMapId } from '../lib/wallJumpCustomization';
import { rewardProgress, type GameRecordKey } from '../lib/progress';

const initialStats = { score: 0, coins: 0, canFlip: true, shield: false, magnetSeconds: 0, bonusFlips: 0 };

export function WallJumpPage() {
  const [runKey, setRunKey] = useState(0);
  const [stats, setStats] = useState(initialStats);
  const [result, setResult] = useState<WallJumpSnapshot | null>(null);
  const [character, setCharacter] = useState<MonkeyId>('cocoa');
  const [map, setMap] = useState<WallMapId>('sky');
  const [isSetupOpen, setIsSetupOpen] = useState(true);

  const restart = () => {
    setStats(initialStats);
    setResult(null);
    setRunKey((key) => key + 1);
  };

  const startGame = (nextCharacter: MonkeyId, nextMap: WallMapId) => {
    setCharacter(nextCharacter);
    setMap(nextMap);
    restart();
    setIsSetupOpen(false);
  };

  const finishGame = (snapshot: WallJumpSnapshot) => {
    setResult(snapshot);
    void rewardProgress({
      xp: Math.floor(snapshot.score / 4),
      coins: snapshot.coins,
      record: { key: `wall_${map}` as GameRecordKey, value: snapshot.score },
      achievement: snapshot.score >= 100 ? 'wall_100' : undefined,
    }).catch(() => undefined);
  };

  if (isSetupOpen) return <WallJumpSetup onStart={startGame} />;

  return (
    <main className="wall-jump-page">
      <section className="wall-jump-stage">
        <header className="wall-jump-header">
          <Link href="/game">← Игры</Link>
          <div className="wall-stat"><span>↥</span><div><small>ВЫСОТА</small><strong>{stats.score} м</strong></div></div>
          <div className="wall-stat wall-stat--coins"><span>◆</span><div><small>БАНАНЫ</small><strong>{stats.coins}</strong></div></div>
        </header>
        <WallJumpCanvas
          runKey={runKey}
          onSnapshot={(snapshot) => setStats(snapshot)}
          onGameOver={finishGame}
          character={character}
          map={map}
        />
        <div className={stats.canFlip ? 'flip-status' : 'flip-status flip-status--used'}>
          {stats.shield ? '◇ Щит активен' : stats.magnetSeconds > 0 ? `U Магнит ${Math.ceil(stats.magnetSeconds)}с` : stats.bonusFlips > 0 ? `↶ Доп. сальто ×${stats.bonusFlips}` : stats.canFlip ? '↶ Сальто готово' : 'Сальто использовано'}
        </div>
        {result && (
          <div className="wall-jump-result" onPointerDown={restart} role="button" tabIndex={0}>
            <Link className="wall-jump-menu" href="/game" onPointerDown={(event) => event.stopPropagation()} aria-label="Открыть меню игр">☰</Link>
            <span>💥</span>
            <p>ПОДЪЁМ ЗАВЕРШЁН</p>
            <h1>{result.score} м</h1>
            <small>Собрано бананов: {result.coins}</small>
            <b>Кликни, чтобы начать заново</b>
            <button className="wall-jump-customize" onPointerDown={(event) => event.stopPropagation()} onClick={() => setIsSetupOpen(true)}>Обезьянка и карта</button>
          </div>
        )}
        <p className="wall-jump-help"><b>Клик</b> — прыжок · <b>Клик в воздухе</b> — сальто</p>
      </section>
    </main>
  );
}
