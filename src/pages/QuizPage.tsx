import { useRef, useState } from 'react';
import { CategoryWheel } from '../components/CategoryWheel';
import { CategoryDecorations } from '../components/CategoryDecorations';
import { DifficultyMenu } from '../components/DifficultyMenu';
import { GameHeader } from '../components/GameHeader';
import { PlayerScoreboard } from '../components/PlayerScoreboard';
import { PlayerSetup } from '../components/PlayerSetup';
import { TriviaCard } from '../components/TriviaCard';
import { VictoryModal } from '../components/VictoryModal';
import { createPlayers, type Player } from '../lib/game';
import { rewardProgress } from '../lib/progress';
import { categories, getRandomQuestion, type CategoryId, type Difficulty, type TriviaQuestion } from '../lib/trivia';

export function QuizPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [question, setQuestion] = useState<TriviaQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [earnedCategory, setEarnedCategory] = useState<CategoryId | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [streak, setStreak] = useState(0);
  const [canUseFiftyFifty, setCanUseFiftyFifty] = useState(true);
  const [hiddenAnswers, setHiddenAnswers] = useState<number[]>([]);
  const startedAt = useRef(Date.now());
  const elapsedTime = useRef('0:00');

  const activePlayer = players[activePlayerIndex];

  const spin = () => {
    if (isSpinning || question || !difficulty) return;
    setIsSpinning(true);
    window.setTimeout(() => {
      const category = categories[Math.floor(Math.random() * categories.length)];
      setSelectedCategory(category.id);
      setQuestion((previous) => getRandomQuestion(category.id, difficulty, previous?.id));
      setSelectedAnswer(null);
      setHiddenAnswers([]);
      setIsSpinning(false);
    }, 850);
  };

  const answer = (answerIndex: number) => {
    if (!question || selectedAnswer !== null || !activePlayer) return;
    const isCorrect = answerIndex === question.correctAnswer;
    const nextStreak = isCorrect ? streak + 1 : 0;
    const isBoss = (activePlayer.attempts + 1) % 5 === 0;
    const updatedCollection = new Set(activePlayer.collected);
    if (isCorrect) updatedCollection.add(question.category);

    const updatedPlayer = { ...activePlayer, attempts: activePlayer.attempts + 1, collected: updatedCollection };
    setPlayers((current) => current.map((player, index) => index === activePlayerIndex ? updatedPlayer : player));
    setSelectedAnswer(answerIndex);
    setEarnedCategory(isCorrect && !activePlayer.collected.has(question.category) ? question.category : null);
    setStreak(nextStreak);
    if (isCorrect) {
      void rewardProgress({
        xp: isBoss ? 20 : 8,
        coins: isBoss ? 10 : 2,
        record: { key: 'quiz_streak', value: nextStreak },
        achievement: nextStreak >= 10 ? 'quiz_10' : undefined,
      }).catch(() => undefined);
    }

    if (updatedCollection.size === categories.length) {
      const seconds = Math.floor((Date.now() - startedAt.current) / 1000);
      elapsedTime.current = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
      window.setTimeout(() => setWinner(updatedPlayer), 700);
    }
  };

  const nextTurn = () => {
    setQuestion(null);
    setSelectedAnswer(null);
    setSelectedCategory(null);
    setEarnedCategory(null);
    setActivePlayerIndex((current) => (current + 1) % players.length);
  };

  const restart = () => {
    setPlayers([]);
    setActivePlayerIndex(0);
    setDifficulty(null);
    setQuestion(null);
    setSelectedAnswer(null);
    setWinner(null);
    setStreak(0);
    setCanUseFiftyFifty(true);
    setHiddenAnswers([]);
  };

  const useFiftyFifty = () => {
    if (!question || !canUseFiftyFifty) return;
    const wrongAnswers = question.options.map((_, index) => index).filter((index) => index !== question.correctAnswer);
    setHiddenAnswers(wrongAnswers.sort(() => Math.random() - .5).slice(0, 2));
    setCanUseFiftyFifty(false);
  };

  if (players.length === 0) return <PlayerSetup onContinue={(names) => setPlayers(createPlayers(names))} />;
  if (!difficulty) return <DifficultyMenu playerCount={players.length} onSelect={(level) => { setDifficulty(level); startedAt.current = Date.now(); }} onBack={() => setPlayers([])} />;

  const categoryName = categories.find((item) => item.id === question?.category)?.name ?? '';
  const isBoss = (activePlayer.attempts + 1) % 5 === 0;

  return (
    <main className="game-shell">
      <CategoryDecorations />
      <GameHeader playerName={activePlayer.name} attempts={activePlayer.attempts} />
      <div className="game-layout">
        <aside className="game-sidebar">
          <PlayerScoreboard players={players} activeIndex={activePlayerIndex} />
          <CategoryWheel collected={activePlayer.collected} selected={selectedCategory} isSpinning={isSpinning} onSpin={spin} />
        </aside>
        <section className="card-zone">
          {question ? (
            <div className="card-stack" key={question.id}>
              <TriviaCard question={question} categoryName={categoryName} playerName={activePlayer.name} selectedAnswer={selectedAnswer} earnedNewSlice={earnedCategory === question.category} onAnswer={answer} onNext={nextTurn} hiddenAnswers={hiddenAnswers} canUseFiftyFifty={canUseFiftyFifty} isBoss={isBoss} streak={streak} onFiftyFifty={useFiftyFifty} />
            </div>
          ) : (
            <div className="start-card"><span>⚡</span><p>Ход игрока {activePlayer.name}</p><h1>Крути колесо<br />и слушай вопрос</h1><button className="spin-button" onClick={spin}>Крутить колесо →</button></div>
          )}
        </section>
      </div>
      {winner && <VictoryModal winnerName={winner.name} attempts={winner.attempts} time={elapsedTime.current} onRestart={restart} />}
    </main>
  );
}
