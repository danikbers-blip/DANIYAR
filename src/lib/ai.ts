import { supabase } from './supabase';
import type { TriviaQuestion } from './trivia';

type AiResponse = {
  text: string;
};

function isAiResponse(value: unknown): value is AiResponse {
  if (typeof value !== 'object' || value === null) return false;
  return 'text' in value && typeof value.text === 'string' && value.text.trim().length > 0;
}

export async function explainTriviaAnswer(question: TriviaQuestion) {
  const correctAnswer = question.options[question.correctAnswer];
  const { data, error } = await supabase.functions.invoke('ai', {
    body: {
      system: 'Ты дружелюбный ведущий квиза для подростков. Отвечай по-русски, без Markdown, точно и понятно. Объяснение должно занимать не больше трёх коротких предложений.',
      prompt: `Объясни, почему ответ «${correctAnswer}» правильный для вопроса: «${question.question}». Добавь один полезный факт по теме.`,
    },
  });

  if (error) throw new Error('AI сейчас недоступен. Попробуй ещё раз позже.');
  if (!isAiResponse(data)) throw new Error('AI не смог подготовить объяснение.');
  return data.text.trim();
}
