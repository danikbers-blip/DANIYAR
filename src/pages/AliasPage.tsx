import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { AliasRound } from '../components/AliasRound';
import { AliasSetup } from '../components/AliasSetup';
import { AliasTurnScreen } from '../components/AliasTurnScreen';
import { shuffleWords, type AliasTeam } from '../lib/alias';

type GamePhase = 'setup' | 'ready' | 'round' | 'summary';
const winningScore = 10;

export function AliasPage() {
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [teams, setTeams] = useState<AliasTeam[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [duration, setDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [words, setWords] = useState<string[]>([]);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (phase !== 'round') return;
    if (timeLeft <= 0) {
      setPhase('summary');
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [phase, timeLeft]);

  const startGame = (names: string[], roundDuration: number) => {
    setTeams(names.map((name, index) => ({ id: index + 1, name, score: 0 })));
    setDuration(roundDuration);
    setTimeLeft(roundDuration);
    setWords(shuffleWords());
    setWordIndex(0);
    setActiveIndex(0);
    setPhase('ready');
  };

  const nextWord = () => setWordIndex((index) => (index + 1) % words.length);

  const correct = () => {
    if (phase !== 'round' || timeLeft <= 0) return;
    const nextScore = activeTeam.score + 1;
    setTeams((current) => current.map((team, index) => index === activeIndex ? { ...team, score: nextScore } : team));

    if (nextScore >= winningScore) {
      setPhase('summary');
    } else {
      nextWord();
    }
  };

  const nextTeam = () => {
    setActiveIndex((index) => (index + 1) % teams.length);
    setPhase('ready');
  };

  const activeTeam = teams[activeIndex];

  if (phase === 'setup') return <AliasSetup onStart={startGame} />;

  if (phase === 'ready') {
    return <AliasTurnScreen team={activeTeam} teams={teams} isSummary={false} onContinue={() => { setTimeLeft(duration); setPhase('round'); }} />;
  }

  if (phase === 'summary' && activeTeam.score >= winningScore) {
    return (
      <main className="alias-shell"><section className="alias-winner"><div>★</div><p className="alias-kicker">ПОБЕДА</p><h1>{activeTeam.name}!</h1><p>Вы первыми набрали {activeTeam.score} очков.</p><button className="alias-primary" onClick={() => setPhase('setup')}>Новая игра ↻</button><Link className="game-back" href="/game">Все мини-игры</Link></section></main>
    );
  }

  if (phase === 'summary') return <AliasTurnScreen team={activeTeam} teams={teams} isSummary onContinue={nextTeam} />;

  return <AliasRound teamName={activeTeam.name} word={words[wordIndex]} timeLeft={timeLeft} score={activeTeam.score} onCorrect={correct} onSkip={nextWord} />;
}
