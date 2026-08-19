import { useState } from 'react';
import { explainTriviaAnswer } from '../lib/ai';
import type { TriviaQuestion } from '../lib/trivia';

type AiExplanationProps = {
  question: TriviaQuestion;
};

export function AiExplanation({ question }: AiExplanationProps) {
  const [explanation, setExplanation] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const explain = async () => {
    setIsLoading(true);
    setError('');
    try {
      setExplanation(await explainTriviaAnswer(question));
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : 'Не получилось получить объяснение.');
    } finally {
      setIsLoading(false);
    }
  };

  if (explanation) {
    return <div className="ai-explanation"><span>✦</span><div><small>ОБЪЯСНЕНИЕ ОТ ИИ</small><p>{explanation}</p></div></div>;
  }

  return (
    <div className="ai-explain-action">
      <button onClick={explain} disabled={isLoading}>{isLoading ? 'ИИ думает…' : '✦ Объяснить с ИИ'}</button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
