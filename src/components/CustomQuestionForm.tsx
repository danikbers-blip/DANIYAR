import { useState, type FormEvent } from 'react';
import { categories, saveCustomQuestion, type CategoryId, type Difficulty } from '../lib/trivia';

export function CustomQuestionForm() {
  const [question, setQuestion] = useState('');
  const [correct, setCorrect] = useState('');
  const [wrong, setWrong] = useState(['', '', '']);
  const [category, setCategory] = useState<CategoryId>('geography');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [saved, setSaved] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    saveCustomQuestion({ question, options: [correct, wrong[0], wrong[1], wrong[2]], correctAnswer: 0, hint: 'Вопрос добавлен игроком.', category, difficulty });
    setQuestion(''); setCorrect(''); setWrong(['', '', '']); setSaved(true);
  };

  return (
    <form className="custom-question" onSubmit={submit}>
      <strong>Свой вопрос</strong>
      <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Текст вопроса" required />
      <div><input value={correct} onChange={(event) => setCorrect(event.target.value)} placeholder="Правильный ответ" required /><input value={wrong[0]} onChange={(event) => setWrong((items) => items.map((item, index) => index === 0 ? event.target.value : item))} placeholder="Неверный ответ" required /></div>
      <div><input value={wrong[1]} onChange={(event) => setWrong((items) => items.map((item, index) => index === 1 ? event.target.value : item))} placeholder="Неверный ответ" required /><input value={wrong[2]} onChange={(event) => setWrong((items) => items.map((item, index) => index === 2 ? event.target.value : item))} placeholder="Неверный ответ" required /></div>
      <div><select value={category} onChange={(event) => setCategory(event.target.value as CategoryId)}>{categories.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select><select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty)}><option value="easy">Лёгкий</option><option value="medium">Средний</option><option value="hard">Сложный</option></select></div>
      <button>Добавить в набор</button>{saved && <span>Вопрос сохранён ✓</span>}
    </form>
  );
}
