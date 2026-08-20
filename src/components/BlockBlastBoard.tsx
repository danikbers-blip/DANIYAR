import { BOARD_SIZE, canPlace, type BlockBoard, type BlockPiece } from '../lib/blockBlast';

type BlockBlastBoardProps = {
  board: BlockBoard;
  selectedPiece?: BlockPiece;
  hoverOrigin: { row: number; column: number } | null;
  onHover: (row: number, column: number) => void;
  onPlace: (row: number, column: number) => void;
};

export function BlockBlastBoard({ board, selectedPiece, hoverOrigin, onHover, onPlace }: BlockBlastBoardProps) {
  const canPreview = Boolean(selectedPiece && hoverOrigin && canPlace(board, selectedPiece, hoverOrigin.row, hoverOrigin.column));
  const previewCells = new Set(canPreview && selectedPiece && hoverOrigin
    ? selectedPiece.cells.map((cell) => `${hoverOrigin.row + cell.row}-${hoverOrigin.column + cell.column}`)
    : []);

  return (
    <div className="blast-board" role="grid" aria-label={`Игровое поле ${BOARD_SIZE} на ${BOARD_SIZE}`}>
      {board.flatMap((row, rowIndex) => row.map((filled, columnIndex) => {
        const key = `${rowIndex}-${columnIndex}`;
        return (
          <button
            type="button"
            role="gridcell"
            data-block-cell
            data-row={rowIndex}
            data-column={columnIndex}
            className={`${filled ? 'is-filled' : ''}${previewCells.has(key) ? ' is-preview' : ''}`}
            onPointerEnter={() => onHover(rowIndex, columnIndex)}
            onClick={() => onPlace(rowIndex, columnIndex)}
            aria-label={`Строка ${rowIndex + 1}, столбец ${columnIndex + 1}`}
            key={key}
          />
        );
      }))}
    </div>
  );
}
