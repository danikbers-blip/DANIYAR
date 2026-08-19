import { useState } from 'react';
import { Link } from 'wouter';

type PlayerSetupProps = {
  onContinue: (names: string[]) => void;
};

export function PlayerSetup({ onContinue }: PlayerSetupProps) {
  const [playerCount, setPlayerCount] = useState(2);
  const [names, setNames] = useState(['Игрок 1', 'Игрок 2']);

  const changeCount = (count: number) => {
    setPlayerCount(count);
    setNames((current) => Array.from({ length: count }, (_, index) => current[index] ?? `Игрок ${index + 1}`));
  };

  const changeName = (index: number, name: string) => {
    setNames((current) => current.map((value, itemIndex) => itemIndex === index ? name : value));
  };

  const continueToDifficulty = () => {
    onContinue(names.map((name, index) => name.trim() || `Игрок ${index + 1}`));
  };

  return (
    <main className="setup-shell">
      <section className="setup-card">
        <Link className="game-back" href="/game">← Все игры</Link>
        <div className="battle-mark">⚡</div>
        <p className="menu-kicker">КВИЗ-БАТЛ</p>
        <h1>Кто сегодня играет?</h1>
        <p className="setup-intro">Передавайте устройство после каждого вопроса. Первым собери все шесть категорий!</p>

        <div className="count-picker" aria-label="Количество игроков">
          {[1, 2, 3, 4, 5, 6].map((count) => (
            <button className={count === playerCount ? 'count-button count-button--active' : 'count-button'} key={count} onClick={() => changeCount(count)}>{count}</button>
          ))}
        </div>

        <div className="player-inputs">
          {names.map((name, index) => (
            <label key={index}>
              <span style={{ background: `var(--player-${index % 6})` }}>{index + 1}</span>
              <input value={name} maxLength={20} aria-label={`Имя игрока ${index + 1}`} onChange={(event) => changeName(index, event.target.value)} />
            </label>
          ))}
        </div>
        <button className="setup-next" onClick={continueToDifficulty}>Выбрать сложность →</button>
      </section>
    </main>
  );
}
