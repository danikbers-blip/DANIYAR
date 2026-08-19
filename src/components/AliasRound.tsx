type AliasRoundProps = {
  teamName: string;
  word: string;
  timeLeft: number;
  score: number;
  onCorrect: () => void;
  onSkip: () => void;
};

export function AliasRound({ teamName, word, timeLeft, score, onCorrect, onSkip }: AliasRoundProps) {
  return (
    <main className="alias-shell">
      <section className="alias-round">
        <header><div><small>ХОД КОМАНДЫ</small><strong>{teamName}</strong></div><div className={timeLeft <= 10 ? 'alias-timer alias-timer--danger' : 'alias-timer'}>{timeLeft}</div></header>
        <div className="alias-word-card"><small>ОБЪЯСНИ СЛОВО</small><h1>{word}</h1><p>Не называй само слово и его части</p></div>
        <div className="alias-actions"><button className="alias-skip" onClick={onSkip}>Пропустить</button><button className="alias-correct" onClick={onCorrect}>Угадали +1</button></div>
        <p className="alias-current-score">Очки команды: <strong>{score}</strong></p>
      </section>
    </main>
  );
}
