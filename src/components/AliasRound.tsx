type AliasRoundProps = {
  teamName: string;
  word: string;
  timeLeft: number;
  score: number;
  onCorrect: () => void;
  onSkip: () => void;
  mode: 'words' | 'pantomime';
  forbiddenWords: string[];
};

export function AliasRound({ teamName, word, timeLeft, score, onCorrect, onSkip, mode, forbiddenWords }: AliasRoundProps) {
  return (
    <main className="alias-shell">
      <section className="alias-round">
        <header><div><small>ХОД КОМАНДЫ</small><strong>{teamName}</strong></div><div className={timeLeft <= 10 ? 'alias-timer alias-timer--danger' : 'alias-timer'}>{timeLeft}</div></header>
        <div className="alias-word-card"><small>{mode === 'pantomime' ? 'ПОКАЖИ БЕЗ СЛОВ' : 'ОБЪЯСНИ СЛОВО'}</small><h1>{word}</h1><p>{mode === 'pantomime' ? 'Используй только жесты и мимику' : `Нельзя: ${forbiddenWords.join(' · ')}`}</p></div>
        <div className="alias-actions"><button className="alias-skip" onClick={onSkip}>Пропустить</button><button className="alias-correct" onClick={onCorrect}>Угадали +1</button></div>
        <p className="alias-current-score">Очки команды: <strong>{score}</strong></p>
      </section>
    </main>
  );
}
