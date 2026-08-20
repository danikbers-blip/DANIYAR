import { useState, type PointerEvent } from 'react';
import { Link } from 'wouter';
import { BlockBlastBoard } from '../components/BlockBlastBoard';
import { BlockBlastPiece } from '../components/BlockBlastPiece';
import {
  canPlace,
  createEmptyBoard,
  createTray,
  hasAvailableMove,
  placeAndClear,
  type BlockPiece,
} from '../lib/blockBlast';
import { rewardProgress } from '../lib/progress';

type DragState = { piece: BlockPiece; x: number; y: number };

export function BlockBlastPage() {
  const [board, setBoard] = useState(createEmptyBoard);
  const [tray, setTray] = useState<Array<BlockPiece | null>>(createTray);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverOrigin, setHoverOrigin] = useState<{ row: number; column: number } | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [notice, setNotice] = useState('Выбери фигуру и поставь её на поле');
  const [canShuffle, setCanShuffle] = useState(true);
  const [dailyRewarded, setDailyRewarded] = useState(false);

  const selectedPiece = tray.find((piece) => piece?.id === selectedId) ?? undefined;

  const placePiece = (pieceId: string, row: number, column: number) => {
    const piece = tray.find((item) => item?.id === pieceId);
    if (!piece || !canPlace(board, piece, row, column)) {
      setNotice('Сюда фигура не помещается');
      return;
    }

    const result = placeAndClear(board, piece, row, column);
    const nextCombo = result.clearedLines > 0 ? combo + 1 : 0;
    const remaining = tray.map((item) => item?.id === pieceId ? null : item);
    const nextTray = remaining.every((item) => item === null) ? createTray() : remaining;
    const playablePieces = nextTray.filter((item): item is BlockPiece => item !== null);

    setBoard(result.board);
    setTray(nextTray);
    setSelectedId(null);
    setHoverOrigin(null);
    setCombo(nextCombo);
    const earnedScore = piece.cells.length * 10 + result.clearedLines * 100 * Math.max(1, nextCombo) + result.specialCleared * 20;
    const nextScore = score + earnedScore;
    const isOver = !hasAvailableMove(result.board, playablePieces);
    setScore(nextScore);
    setNotice(piece.kind === 'bomb' ? `Бомба очистила ${result.specialCleared} блоков!` : piece.kind === 'rainbow' ? 'Радужный блок очистил крест!' : result.clearedLines > 0
      ? `Взрыв: ${result.clearedLines} ${result.clearedLines === 1 ? 'линия' : 'линии'}!`
      : 'Хороший ход');
    setGameOver(isOver);
    if (nextCombo >= 5) void rewardProgress({ achievement: 'block_combo_5' }).catch(() => undefined);
    if (nextScore >= 500 && !dailyRewarded) {
      setDailyRewarded(true);
      void rewardProgress({ xp: 25, coins: 20 }).catch(() => undefined);
    }
    if (isOver) void rewardProgress({ xp: Math.floor(nextScore / 100), coins: Math.floor(nextScore / 250), record: { key: 'block_score', value: nextScore } }).catch(() => undefined);
  };

  const startDrag = (event: PointerEvent<HTMLButtonElement>, piece: BlockPiece) => {
    event.preventDefault();
    setSelectedId(piece.id);
    setDrag({ piece, x: event.clientX, y: event.clientY });

    const move = (pointerEvent: globalThis.PointerEvent) =>
      setDrag({ piece, x: pointerEvent.clientX, y: pointerEvent.clientY });
    const stop = (pointerEvent: globalThis.PointerEvent) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
      const target = document.elementFromPoint(pointerEvent.clientX, pointerEvent.clientY)?.closest<HTMLElement>('[data-block-cell]');
      if (target) placePiece(piece.id, Number(target.dataset.row), Number(target.dataset.column));
      setDrag(null);
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop, { once: true });
  };

  const restart = () => {
    setBoard(createEmptyBoard());
    setTray(createTray());
    setSelectedId(null);
    setScore(0);
    setCombo(0);
    setGameOver(false);
    setNotice('Новая игра началась');
    setCanShuffle(true);
    setDailyRewarded(false);
  };

  const shuffleTray = () => {
    if (!canShuffle) return;
    const nextTray = createTray();
    setTray(nextTray);
    setSelectedId(null);
    setCanShuffle(false);
    setNotice('Фигуры заменены. Используй их с умом!');
    setGameOver(!hasAvailableMove(board, nextTray));
  };

  return (
    <main className="blast-shell">
      <section className={`blast-game${combo >= 2 ? ' blast-game--combo' : ''}`}>
        <header className="blast-header">
          <Link href="/game">← Игры</Link>
          <div><small>ОЧКИ</small><strong>{score}</strong></div>
          <div><small>КОМБО</small><strong>×{combo}</strong></div>
        </header>

        <div className="blast-title"><p>ЗАДАНИЕ ДНЯ · НАБЕРИ 500 ОЧКОВ</p><h1>Блок Бласт</h1><span>{notice}</span></div>
        <BlockBlastBoard
          board={board}
          selectedPiece={selectedPiece}
          hoverOrigin={hoverOrigin}
          onHover={(row, column) => setHoverOrigin({ row, column })}
          onPlace={(row, column) => selectedPiece && placePiece(selectedPiece.id, row, column)}
        />

        <div className="blast-tray" aria-label="Доступные фигуры">
          {tray.map((piece, index) => piece
            ? <BlockBlastPiece key={piece.id} piece={piece} selected={piece.id === selectedId} onSelect={() => setSelectedId(piece.id)} onDragStart={startDrag} />
            : <div className="blast-piece-slot" key={`empty-${index}`} />)}
        </div>
        <button className="blast-shuffle" disabled={!canShuffle} onClick={shuffleTray}>↻ Заменить три фигуры {canShuffle ? '' : '· использовано'}</button>
        <p className="blast-help">Перетащи фигуру или выбери её и нажми на клетку. Фигуры нельзя вращать.</p>

        {gameOver && (
          <div className="blast-overlay">
            <div className="blast-result"><span>■</span><p>ХОДОВ БОЛЬШЕ НЕТ</p><h2>{score} очков</h2><button onClick={restart}>Играть снова ↻</button><Link href="/game">Все мини-игры</Link></div>
          </div>
        )}
      </section>
      {drag && <div className="blast-drag-ghost" style={{ left: drag.x, top: drag.y }}><BlockBlastPiece piece={drag.piece} compact /></div>}
    </main>
  );
}
