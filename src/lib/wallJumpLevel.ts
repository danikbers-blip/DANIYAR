import type { WallSide } from './wallJumpEngine';

export type WallSpike = { y: number; side: WallSide; pieceId: number };
export type WallCoin = { id: number; x: number; y: number };
export type WallPiece = { id: number; index: number; y: number; height: number; side: WallSide };

export function wallPiecesNear(bottom: number, top: number): WallPiece[] {
  const first = Math.max(0, Math.floor((bottom - 160) / 190));
  const last = Math.ceil(top / 190);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, offset) => first + offset)
    .flatMap((index) => [
      { id: index * 2, index, y: index * 190, height: 150, side: -1 as const },
      { id: index * 2 + 1, index, y: 95 + index * 190, height: 150, side: 1 as const },
    ]);
}

export function pieceVerticalOffset(piece: WallPiece, elapsed: number) {
  return Math.sin(elapsed * 1.25 + piece.id * 1.7) * 7;
}

export function isWallSolid(piece: WallPiece, elapsed: number) {
  if (piece.index < 4 || piece.index % 7 !== 0) return true;
  return (elapsed + piece.id * .31) % 4.8 < 3.5;
}

export function spikesNear(bottom: number, top: number): WallSpike[] {
  return wallPiecesNear(bottom, top)
    .filter((piece) => piece.index >= 2 && (piece.side === -1 ? piece.index % 4 === 2 : piece.index % 4 === 3))
    .map((piece) => ({ y: piece.y + piece.height / 2, side: piece.side, pieceId: piece.id }));
}

export function spikeTiming(spike: WallSpike, elapsed: number) {
  const cycleLength = 4.2;
  const phase = (elapsed + spike.pieceId * .73) % cycleLength;
  const isVisible = phase >= 1.25 && phase < 3.4;
  const secondsUntilToggle = isVisible
    ? 3.4 - phase
    : phase < 1.25 ? 1.25 - phase : cycleLength - phase + 1.25;

  let extension = 0;
  if (phase >= 1.25 && phase < 1.6) extension = (phase - 1.25) / .35;
  if (phase >= 1.6 && phase < 3) extension = 1;
  if (phase >= 3 && phase < 3.4) extension = 1 - (phase - 3) / .4;
  return { extension, isVisible, secondsUntilToggle };
}

export function spikeExtension(spike: WallSpike, elapsed: number) {
  return spikeTiming(spike, elapsed).extension;
}

export function coinsNear(bottom: number, top: number, worldWidth: number): WallCoin[] {
  const first = Math.max(0, Math.floor((bottom - 180) / 125));
  const last = Math.ceil((top - 180) / 125);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, offset) => {
    const id = first + offset;
    return { id, y: 180 + id * 125, x: worldWidth * (.3 + (id % 3) * .2) };
  });
}
