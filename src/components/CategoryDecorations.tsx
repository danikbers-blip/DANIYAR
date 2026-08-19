const decorations = [
  { icon: '🌍', label: 'География', className: 'decor--geo' },
  { icon: '🎬', label: 'Развлечения', className: 'decor--fun' },
  { icon: '⌛', label: 'История', className: 'decor--history' },
  { icon: '📚', label: 'Искусство', className: 'decor--arts' },
  { icon: '🔬', label: 'Наука', className: 'decor--science' },
  { icon: '⚽', label: 'Спорт', className: 'decor--sports' },
];

export function CategoryDecorations() {
  return (
    <div className="game-decor" aria-hidden="true">
      {decorations.map((item) => (
        <div className={`decor-token ${item.className}`} key={item.label}>
          <span>{item.icon}</span><small>{item.label}</small>
        </div>
      ))}
    </div>
  );
}
