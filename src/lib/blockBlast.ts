export const BOARD_SIZE = 8;

export type BlockCell = { row: number; column: number };
export type BlockBoard = boolean[][];
export type BlockPiece = {
  id: string;
  color: string;
  cells: BlockCell[];
  kind: 'normal' | 'bomb' | 'rainbow';
};

const shapes: BlockCell[][] = [
  [{ row: 0, column: 0 }],
  [{ row: 0, column: 0 }, { row: 0, column: 1 }],
  [{ row: 0, column: 0 }, { row: 1, column: 0 }],
  [{ row: 0, column: 0 }, { row: 0, column: 1 }, { row: 0, column: 2 }],
  [{ row: 0, column: 0 }, { row: 1, column: 0 }, { row: 2, column: 0 }],
  [{ row: 0, column: 0 }, { row: 0, column: 1 }, { row: 1, column: 0 }, { row: 1, column: 1 }],
  [{ row: 0, column: 0 }, { row: 1, column: 0 }, { row: 1, column: 1 }],
  [{ row: 0, column: 1 }, { row: 1, column: 0 }, { row: 1, column: 1 }],
  [{ row: 0, column: 0 }, { row: 0, column: 1 }, { row: 0, column: 2 }, { row: 1, column: 1 }],
  [{ row: 0, column: 0 }, { row: 0, column: 1 }, { row: 1, column: 1 }, { row: 1, column: 2 }],
  [{ row: 0, column: 0 }, { row: 1, column: 0 }, { row: 2, column: 0 }, { row: 2, column: 1 }],
  [{ row: 0, column: 0 }, { row: 0, column: 1 }, { row: 0, column: 2 }, { row: 0, column: 3 }],
];

const colors = ['#f07b4f', '#5477e8', '#7655a5', '#35a979', '#e8ad35'];

export function createEmptyBoard(): BlockBoard {
  return Array.from({ length: BOARD_SIZE }, () => Array<boolean>(BOARD_SIZE).fill(false));
}

export function createPiece(): BlockPiece {
  const specialRoll = Math.random();
  const kind = specialRoll < .08 ? 'bomb' : specialRoll < .15 ? 'rainbow' : 'normal';
  return {
    id: `${Date.now()}-${Math.random()}`,
    color: kind === 'bomb' ? '#ef5d60' : kind === 'rainbow' ? '#b15ee5' : colors[Math.floor(Math.random() * colors.length)],
    cells: kind === 'normal' ? shapes[Math.floor(Math.random() * shapes.length)] : [{ row: 0, column: 0 }],
    kind,
  };
}

export function createTray(): BlockPiece[] {
  return [createPiece(), createPiece(), createPiece()];
}

export function canPlace(board: BlockBoard, piece: BlockPiece, row: number, column: number) {
  return piece.cells.every((cell) => {
    const targetRow = row + cell.row;
    const targetColumn = column + cell.column;
    return targetRow < BOARD_SIZE && targetColumn < BOARD_SIZE && !board[targetRow]?.[targetColumn];
  });
}

export function placeAndClear(board: BlockBoard, piece: BlockPiece, row: number, column: number) {
  const next = board.map((line) => [...line]);
  piece.cells.forEach((cell) => { next[row + cell.row][column + cell.column] = true; });

  if (piece.kind === 'bomb') {
    let specialCleared = 0;
    for (let rowIndex = Math.max(0, row - 1); rowIndex <= Math.min(BOARD_SIZE - 1, row + 1); rowIndex += 1) {
      for (let columnIndex = Math.max(0, column - 1); columnIndex <= Math.min(BOARD_SIZE - 1, column + 1); columnIndex += 1) {
        if (next[rowIndex][columnIndex]) specialCleared += 1;
        next[rowIndex][columnIndex] = false;
      }
    }
    return { board: next, clearedLines: 0, specialCleared };
  }

  if (piece.kind === 'rainbow') {
    let specialCleared = 0;
    next[row].forEach((filled) => { if (filled) specialCleared += 1; });
    next.forEach((line, rowIndex) => {
      if (rowIndex !== row && line[column]) specialCleared += 1;
      line[column] = false;
    });
    next[row].fill(false);
    return { board: next, clearedLines: 2, specialCleared };
  }

  const rows = next.map((line, index) => line.every(Boolean) ? index : -1).filter((index) => index >= 0);
  const columns = Array.from({ length: BOARD_SIZE }, (_, columnIndex) =>
    next.every((line) => line[columnIndex]) ? columnIndex : -1,
  ).filter((index) => index >= 0);

  rows.forEach((rowIndex) => next[rowIndex].fill(false));
  columns.forEach((columnIndex) => next.forEach((line) => { line[columnIndex] = false; }));
  return { board: next, clearedLines: rows.length + columns.length, specialCleared: 0 };
}

export function hasAvailableMove(board: BlockBoard, pieces: BlockPiece[]) {
  return pieces.some((piece) =>
    board.some((row, rowIndex) => row.some((_, columnIndex) => canPlace(board, piece, rowIndex, columnIndex))),
  );
}
