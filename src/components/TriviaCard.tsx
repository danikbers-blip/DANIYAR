import { useState } from 'react';
import { getTriviaFact, type TriviaQuestion } from '../lib/trivia';
import { AiExplanation } from './AiExplanation';
import { QuestionReader } from './QuestionReader';

type TriviaCardProps = {
  question: TriviaQuestion;
  categoryName: string;
  selectedAnswer: number | null;
  earnedNewSlice: boolean;
  playerName: string;
  onAnswer: (index: number) => void;
  onNext: () => void;
  hiddenAnswers: number[];
  canUseFiftyFifty: boolean;
  isBoss: boolean;
  streak: number;
  onFiftyFifty: () => void;
};

export function TriviaCard({ question, categoryName, selectedAnswer, earnedNewSlice, playerName, onAnswer, onNext, hiddenAnswers, canUseFiftyFifty, isBoss, streak, onFiftyFifty }: TriviaCardProps) {
  const [showHint, setShowHint] = useState(false);
  const isCorrect = selectedAnswer === question.correctAnswer;

  const answerClass = (index: number) => {
    if (selectedAnswer === null) return 'option';
    if (index === question.correctAnswer) return 'option option--correct';
    if (index === selectedAnswer) return 'option option--wrong';
    return 'option option--muted';
  };

  return (
    <article className="trivia-card">
        <div className="trivia-card__top" style={{ backgroundColor: question.color }}>
          <div><small>КАРТОЧКА ЗНАНИЙ</small><span>{categoryName}</span></div>
          <strong>?</strong>
        </div>
        <div className="trivia-card__body">
          <div className="question-heading"><p className="question-label">{isBoss ? '★ ВОПРОС-БОСС' : `ВОПРОС ДЛЯ ${playerName.toUpperCase()}`}</p><span>Серия ×{streak}</span></div>
          <h1>{question.question}</h1>
          <QuestionReader text={question.question} />
          <div className="options">
            {question.options.map((option, index) => (
              <button className={`${answerClass(index)}${hiddenAnswers.includes(index) ? ' option--hidden' : ''}`} disabled={selectedAnswer !== null || hiddenAnswers.includes(index)} key={option} onClick={() => onAnswer(index)}>
                <span>{String.fromCharCode(65 + index)}</span>{option}
              </button>
            ))}
          </div>
          {selectedAnswer === null ? (
            <div className="hint-box">
              <button className="hint-button" onClick={() => setShowHint(true)}>✦ {showHint ? question.hint : 'Показать подсказку'}</button>
              <button className="fifty-button" disabled={!canUseFiftyFifty} onClick={onFiftyFifty}>50/50 {canUseFiftyFifty ? '' : 'использовано'}</button>
            </div>
          ) : (
            <>
              <div className="fact-card" style={{ borderLeftColor: question.color }}>
                <span>💡</span>
                <div><small>ИНТЕРЕСНЫЙ ФАКТ</small><p>{getTriviaFact(question)}</p></div>
              </div>
              <AiExplanation question={question} />
              <div className={`answer-result ${isCorrect ? 'answer-result--success' : ''}`}>
                <p><strong>{isCorrect ? 'Верно!' : 'Не в этот раз.'}</strong> {isCorrect ? (earnedNewSlice ? 'Новая долька добавлена в колесо.' : 'Эта долька уже была в твоей коллекции.') : 'Правильный ответ отмечен зелёным.'}</p>
                <button onClick={onNext}>Передать ход →</button>
              </div>
            </>
          )}
        </div>
    </article>
  );
}
