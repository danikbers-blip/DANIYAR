import { useState } from 'react';
import { Link } from 'wouter';
import type { AliasDifficulty, AliasMode, AliasTopic } from '../lib/alias';

type AliasSetupProps = {
  onStart: (names: string[], duration: number, mode: AliasMode, topic: AliasTopic, difficulty: AliasDifficulty) => void;
};

export function AliasSetup({ onStart }: AliasSetupProps) {
  const [teamCount, setTeamCount] = useState(2);
  const [names, setNames] = useState(['Команда 1', 'Команда 2']);
  const [duration, setDuration] = useState(60);
  const [mode, setMode] = useState<AliasMode>('words');
  const [topic, setTopic] = useState<AliasTopic>('mixed');
  const [difficulty, setDifficulty] = useState<AliasDifficulty>('medium');

  const changeCount = (count: number) => {
    setTeamCount(count);
    setNames((current) => Array.from({ length: count }, (_, index) => current[index] ?? `Команда ${index + 1}`));
  };

  const changeName = (index: number, value: string) => {
    setNames((current) => current.map((name, itemIndex) => itemIndex === index ? value : name));
  };

  return (
    <main className="alias-shell">
      <section className="alias-setup">
        <Link className="game-back" href="/game">← Все игры</Link>
        <div className="alias-logo">A</div>
        <p className="alias-kicker">ОБЪЯСНИ СЛОВО</p>
        <h1>Alias</h1>
        <p className="alias-intro">Объясняй слово, не называя его и однокоренные слова. Первой набери 10 очков!</p>

        <div className="alias-setting"><strong>Команды</strong><div className="alias-pills">{[2, 3, 4].map((count) => <button className={teamCount === count ? 'active' : ''} onClick={() => changeCount(count)} key={count}>{count}</button>)}</div></div>
        <div className="alias-names">{names.map((name, index) => <input value={name} maxLength={20} aria-label={`Название команды ${index + 1}`} onChange={(event) => changeName(index, event.target.value)} key={index} />)}</div>
        <div className="alias-setting"><strong>Время раунда</strong><div className="alias-pills">{[30, 60, 90].map((seconds) => <button className={duration === seconds ? 'active' : ''} onClick={() => setDuration(seconds)} key={seconds}>{seconds} сек</button>)}</div></div>
        <div className="alias-setting"><strong>Режим</strong><div className="alias-pills"><button className={mode === 'words' ? 'active' : ''} onClick={() => setMode('words')}>Словами</button><button className={mode === 'pantomime' ? 'active' : ''} onClick={() => setMode('pantomime')}>Пантомима</button></div></div>
        <div className="alias-setting"><strong>Тема</strong><div className="alias-pills"><button className={topic === 'mixed' ? 'active' : ''} onClick={() => setTopic('mixed')}>Микс</button><button className={topic === 'animals' ? 'active' : ''} onClick={() => setTopic('animals')}>Животные</button><button className={topic === 'sports' ? 'active' : ''} onClick={() => setTopic('sports')}>Спорт</button></div></div>
        <div className="alias-setting"><strong>Сложность</strong><div className="alias-pills"><button className={difficulty === 'easy' ? 'active' : ''} onClick={() => setDifficulty('easy')}>Легко</button><button className={difficulty === 'medium' ? 'active' : ''} onClick={() => setDifficulty('medium')}>Средне</button><button className={difficulty === 'hard' ? 'active' : ''} onClick={() => setDifficulty('hard')}>Сложно</button></div></div>
        <button className="alias-primary" onClick={() => onStart(names.map((name, index) => name.trim() || `Команда ${index + 1}`), duration, mode, topic, difficulty)}>Начать игру →</button>
      </section>
    </main>
  );
}
