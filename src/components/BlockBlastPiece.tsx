import type { PointerEvent } from 'react';
import type { BlockPiece } from '../lib/blockBlast';

type BlockBlastPieceProps = {
  piece: BlockPiece;
  selected?: boolean;
  compact?: boolean;
  onSelect?: () => void;
  onDragStart?: (event: PointerEvent<HTMLButtonElement>, piece: BlockPiece) => void;
};

export function BlockBlastPiece({ piece, selected, compact, onSelect, onDragStart }: BlockBlastPieceProps) {
  const rows = Math.max(...piece.cells.map((cell) => cell.row)) + 1;
  const columns = Math.max(...piece.cells.map((cell) => cell.column)) + 1;
  const occupied = new Set(piece.cells.map((cell) => `${cell.row}-${cell.column}`));
  const positions = Array.from({ length: rows * columns }, (_, index) => ({
    row: Math.floor(index / columns),
    column: index % columns,
  }));

  return (
    <button
      type="button"
      className={`blast-piece${selected ? ' blast-piece--selected' : ''}${compact ? ' blast-piece--ghost' : ''}`}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      onClick={onSelect}
      onPointerDown={(event) => onDragStart?.(event, piece)}
      aria-label="Выбрать фигуру"
    >
      {positions.map((position) => (
        <span
          className={occupied.has(`${position.row}-${position.column}`) ? 'is-block' : ''}
          style={occupied.has(`${position.row}-${position.column}`) ? { background: piece.color } : undefined}
          key={`${position.row}-${position.column}`}
        />
      ))}
      {piece.kind !== 'normal' && <em>{piece.kind === 'bomb' ? '✹' : '✦'}</em>}
    </button>
  );
}
