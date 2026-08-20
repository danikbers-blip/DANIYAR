import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import {
  monkeyCharacters,
  wallMaps,
  type MonkeyId,
  type WallMapId,
} from '../lib/wallJumpCustomization';
import { loadProgress, type PlayerProgress } from '../lib/progress';

type WallJumpSetupProps = {
  onStart: (character: MonkeyId, map: WallMapId) => void;
};

export function WallJumpSetup({ onStart }: WallJumpSetupProps) {
  const [character, setCharacter] = useState<MonkeyId>('cocoa');
  const [map, setMap] = useState<WallMapId>('sky');
  const [progress, setProgress] = useState<PlayerProgress | null>(null);

  useEffect(() => { void loadProgress().then(setProgress).catch(() => undefined); }, []);

  const isCharacterLocked = (id: MonkeyId) => {
    if (id === 'cocoa') return false;
    const bestHeight = Math.max(progress?.records.wall_sky ?? 0, progress?.records.wall_sunset ?? 0, progress?.records.wall_night ?? 0, progress?.records.wall_jungle ?? 0);
    return id === 'mango' ? bestHeight < 100 : (progress?.coins ?? 0) < 100;
  };

  return (
    <main className="wall-setup-shell">
      <section className="wall-setup-card">
        <Link className="wall-setup-back" href="/game">← Все игры</Link>
        <p className="wall-setup-kicker">ПИКСЕЛЬНАЯ АРКАДА</p>
        <h1>Прыгун по стенам</h1>
        <p className="wall-setup-intro">Выбери обезьянку и карту для нового восхождения.</p>

        <fieldset className="wall-choice">
          <legend>1. Персонаж</legend>
          <div className="wall-character-grid">
            {monkeyCharacters.map((item) => (
              <button className={character === item.id ? 'is-selected' : ''} disabled={isCharacterLocked(item.id)} onClick={() => setCharacter(item.id)} type="button" key={item.id}>
                <span className="wall-monkey-preview" style={{ background: item.fur, borderColor: item.dark }}>
                  <i style={{ background: item.face }} /><b style={{ background: item.dark }} />
                </span>
                <strong>{item.name}</strong><small>{isCharacterLocked(item.id) ? item.id === 'mango' ? 'Откроется на 100 м' : 'Нужно 100 монет' : item.detail}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="wall-choice">
          <legend>2. Карта</legend>
          <div className="wall-map-grid">
            {wallMaps.map((item) => (
              <button className={map === item.id ? 'is-selected' : ''} onClick={() => setMap(item.id)} type="button" key={item.id}>
                <span style={{ background: item.preview }} /><strong>{item.name}</strong><small>{item.detail}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <button className="wall-start-button" onClick={() => onStart(character, map)}>Начать восхождение →</button>
      </section>
    </main>
  );
}
