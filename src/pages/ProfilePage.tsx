import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { achievements, buyAndEquip, loadProgress, type PlayerProgress } from '../lib/progress';

const shopItems = [
  { id: 'classic', name: 'Классика', icon: '◆', price: 0 },
  { id: 'sunset', name: 'Закат', icon: '☀', price: 120 },
  { id: 'space', name: 'Космос', icon: '✦', price: 220 },
  { id: 'jungle', name: 'Джунгли', icon: '●', price: 320 },
];

const recordLabels = {
  quiz_streak: 'Серия в квизе', alias_words: 'Слова в Alias',
  wall_sky: 'Небесные горы', wall_sunset: 'Каньон заката', wall_night: 'Лунный город', wall_jungle: 'Изумрудные руины', block_score: 'Очки Блок Бласт',
};

export function ProfilePage() {
  const [progress, setProgress] = useState<PlayerProgress | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => { void loadProgress().then(setProgress).catch(() => setMessage('Сначала примени миграцию прогресса.')); }, []);

  const selectItem = async (itemId: string, price: number) => {
    setMessage('');
    try {
      setProgress(await buyAndEquip(itemId, price));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Не удалось выбрать предмет');
    }
  };

  return (
    <main className={`profile-shell profile-shell--${progress?.equipped_item ?? 'classic'}`}>
      <section className="profile-card">
        <header><div><p>ПРОФИЛЬ ИГРОКА</p><h1>Мой прогресс</h1></div><Link href="/game">← К играм</Link></header>
        {progress ? (
          <>
            <div className="profile-summary"><div><small>УРОВЕНЬ</small><strong>{Math.floor(progress.level_xp / 100) + 1}</strong><span>{progress.level_xp % 100}/100 XP</span></div><div><small>МОНЕТЫ</small><strong>● {progress.coins}</strong><span>Общая валюта</span></div></div>
            <h2>Личные рекорды</h2>
            <div className="profile-records">{Object.entries(recordLabels).map(([key, label]) => <div key={key}><span>{label}</span><strong>{progress.records[key as keyof typeof recordLabels] ?? 0}</strong></div>)}</div>
            <h2>Достижения</h2>
            <div className="profile-achievements">{achievements.map((item) => <article className={progress.achievements.includes(item.id) ? 'is-unlocked' : ''} key={item.id}><span>{progress.achievements.includes(item.id) ? '★' : '☆'}</span><div><strong>{item.title}</strong><small>{item.detail}</small></div></article>)}</div>
            <h2>Оформление меню игр</h2>
            <div className="profile-shop">{shopItems.map((item) => { const owned = progress.owned_items.includes(item.id); return <button className={progress.equipped_item === item.id ? 'is-equipped' : ''} onClick={() => void selectItem(item.id, item.price)} key={item.id}><span>{item.icon}</span><strong>{item.name}</strong><small>{progress.equipped_item === item.id ? 'Выбрано' : owned ? 'Выбрать' : `${item.price} монет`}</small></button>; })}</div>
          </>
        ) : <p className="profile-loading">{message || 'Загружаем прогресс…'}</p>}
        {progress && message && <p className="profile-message">{message}</p>}
      </section>
    </main>
  );
}
