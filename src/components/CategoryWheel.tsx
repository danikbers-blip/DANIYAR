import { categories, type CategoryId } from '../lib/trivia';

type CategoryWheelProps = {
  collected: Set<CategoryId>;
  selected: CategoryId | null;
  isSpinning: boolean;
  onSpin: () => void;
};

export function CategoryWheel({ collected, selected, isSpinning, onSpin }: CategoryWheelProps) {
  const segments = categories.map((category, index) => {
    const color = collected.has(category.id) ? category.color : '#e5e9e7';
    return `${color} ${index * 60}deg ${(index + 1) * 60}deg`;
  }).join(', ');

  return (
    <aside className="wheel-panel">
      <div className="wheel-title"><span>ТВОИ ДОЛЬКИ</span><strong>{collected.size}/6</strong></div>
      <div className={`wheel ${isSpinning ? 'wheel--spinning' : ''}`}>
        <div className="wheel__disc" style={{ background: `conic-gradient(${segments})` }} />
        <button className="wheel__center" disabled={isSpinning} onClick={onSpin}>{isSpinning ? '•••' : 'КРУТИТЬ'}</button>
      </div>
      <div className="category-list">
        {categories.map((category) => (
          <div className={selected === category.id ? 'category category--selected' : 'category'} key={category.id}>
            <span style={{ background: category.color }} />
            <p>{category.name}</p>
            <b>{collected.has(category.id) ? '✓' : ''}</b>
          </div>
        ))}
      </div>
      <button className="spin-button" disabled={isSpinning} onClick={onSpin}>⚄ {isSpinning ? 'Колесо крутится…' : 'Крутить колесо'}</button>
    </aside>
  );
}
