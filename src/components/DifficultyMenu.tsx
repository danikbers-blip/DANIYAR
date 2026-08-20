import type { CSSProperties } from 'react';
import { Link } from 'wouter';
import { getDailyQuizEvent, type Difficulty } from '../lib/trivia';
import { CustomQuestionForm } from './CustomQuestionForm';

type DifficultyMenuProps = { onSelect: (difficulty: Difficulty) => void; playerCount: number; onBack: () => void };

const levels: { id: Difficulty; icon: string; title: string; subtitle: string; detail: string; color: string }[] = [
  { id: 'easy', icon: '✦', title: 'Лёгкий', subtitle: 'Для разминки', detail: 'Знакомые факты и простые вопросы', color: '#45a86b' },
  { id: 'medium', icon: '◆', title: 'Средний', subtitle: 'Для знатоков', detail: 'Понадобятся кругозор и внимание', color: '#eea33f' },
  { id: 'hard', icon: '♛', title: 'Сложный', subtitle: 'Для эрудитов', detail: 'Редкие факты и серьёзные знания', color: '#7655a5' },
];

export function DifficultyMenu({ onSelect, playerCount, onBack }: DifficultyMenuProps) {
  const dailyEvent = getDailyQuizEvent();
  return (
    <main className="menu-shell">
      <div className="menu-glow" />
      <Link className="menu-auth-link" href="/register">Создать аккаунт</Link>
      <section className="difficulty-menu">
        <div className="menu-wheel"><span>?</span></div>
        <p className="menu-kicker">КВИЗ-БАТЛ · {playerCount} {playerCount === 1 ? 'ИГРОК' : 'ИГРОКОВ'}</p>
        <h1>Выберите сложность</h1>
        <p className="menu-intro">Вопрос прозвучит вслух. Отвечайте по очереди и собирайте категории.</p>
        <p className="quiz-event">★ СОБЫТИЕ ДНЯ · {dailyEvent.title}</p>
        <div className="level-grid">
          {levels.map((level) => (
            <button className="level-card" key={level.id} onClick={() => onSelect(level.id)} style={{ '--level-color': level.color } as CSSProperties}>
              <span className="level-card__icon">{level.icon}</span>
              <small>{level.subtitle}</small><strong>{level.title}</strong><p>{level.detail}</p><b>Играть →</b>
            </button>
          ))}
        </div>
        <div className="menu-categories">{['#2589d8','#e6509a','#f2c84b','#7655a5','#45a86b','#ee873f'].map((color) => <span style={{ background: color }} key={color} />)}</div>
        <button className="menu-back" onClick={onBack}>← Изменить игроков</button>
        <CustomQuestionForm />
      </section>
    </main>
  );
}
