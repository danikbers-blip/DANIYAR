import { drawDetailedBackground, drawDetailedPlayer } from './wallJumpArt';
import type { WallJumpEngine, WallJumpSnapshot } from './wallJumpEngine';
import { coinsNear, pieceVerticalOffset, spikesNear, wallPiecesNear } from './wallJumpLevel';

const HEIGHT = 640;

function screenY(worldY: number, cameraBottom: number) {
  return HEIGHT - (worldY - cameraBottom);
}

function drawFloatingWalls(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot) {
  for (const piece of wallPiecesNear(snapshot.cameraBottom, snapshot.cameraBottom + HEIGHT)) {
    const movementY = pieceVerticalOffset(piece, snapshot.elapsed);
    const movementX = Math.sin(snapshot.elapsed * .9 + piece.id) * 4;
    const x = piece.side === -1 ? movementX : snapshot.worldWidth - 48 + movementX;
    const top = screenY(piece.y + piece.height + movementY, snapshot.cameraBottom);

    context.fillStyle = 'rgba(25,55,65,.2)';
    context.fillRect(x + (piece.side === -1 ? 8 : -8), top + 10, 45, piece.height);
    context.fillStyle = '#29475d';
    context.fillRect(x - 3, top - 3, 51, piece.height + 6);
    context.fillStyle = '#52758f';
    context.fillRect(x, top, 45, piece.height);
    context.fillStyle = '#6d91a5';
    for (let row = 8; row < piece.height; row += 28) {
      const inset = row % 56 === 8 ? 5 : 19;
      context.fillRect(x + inset, top + row, 22, 20);
      context.fillRect(x + ((inset + 25) % 40), top + row, 13, 20);
    }
    context.fillStyle = '#8eb8b0';
    context.fillRect(x, top, 45, 7);
    context.fillStyle = '#b6d6c5';
    context.fillRect(x + 5, top, 8, 4);
    context.fillRect(x + 27, top, 11, 4);
    context.fillStyle = '#36596c';
    context.fillRect(x + 16, top + 39, 4, 18);
    context.fillRect(x + 20, top + 53, 9, 4);
    context.fillRect(x + 29, top + 53, 4, 13);
    context.fillRect(x + 8, top + 105, 13, 4);
    context.fillRect(x + 18, top + 94, 4, 15);
    context.fillStyle = '#4f9a78';
    context.fillRect(x + 6, top + 7, 4, 20 + piece.index % 3 * 7);
    context.fillRect(x + 9, top + 25, 7, 4);
    context.fillStyle = '#78be91';
    context.fillRect(x + 13, top - 5, 4, 7);
    context.fillRect(x + 33, top - 8, 5, 10);
  }
}

function drawSpikes(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot) {
  context.fillStyle = '#ef5d60';
  for (const spike of spikesNear(snapshot.cameraBottom, snapshot.cameraBottom + HEIGHT)) {
    const movementY = Math.sin(snapshot.elapsed * 1.25 + spike.pieceId * 1.7) * 7;
    const movementX = Math.sin(snapshot.elapsed * .9 + spike.pieceId) * 4;
    const y = screenY(spike.y + movementY, snapshot.cameraBottom);
    for (let offset = -28; offset <= 28; offset += 14) {
      const edge = spike.side === -1 ? 45 + movementX : snapshot.worldWidth - 48 + movementX;
      const point = spike.side === -1 ? edge + 18 : edge - 18;
      context.beginPath();
      context.moveTo(edge, y + offset - 7);
      context.lineTo(point, y + offset);
      context.lineTo(edge, y + offset + 7);
      context.fill();
    }
  }
}

function drawCoins(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot, engine: WallJumpEngine) {
  for (const coin of coinsNear(snapshot.cameraBottom, snapshot.cameraBottom + HEIGHT, snapshot.worldWidth)) {
    if (engine.isCoinCollected(coin.id)) continue;
    const y = screenY(coin.y, snapshot.cameraBottom);
    const pulse = 1 + Math.sin(snapshot.elapsed * 5 + coin.id) * .12;
    context.save();
    context.translate(coin.x, y);
    context.scale(pulse, 1);
    context.fillStyle = '#d89b22';
    context.fillRect(-9, -11, 18, 22);
    context.fillStyle = '#f6c445';
    context.fillRect(-7, -9, 14, 18);
    context.fillStyle = '#ffe88c';
    context.fillRect(-2, -6, 4, 12);
    context.restore();
  }
}

export function drawWallJump(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot, engine: WallJumpEngine) {
  drawDetailedBackground(context, snapshot);
  drawFloatingWalls(context, snapshot);
  drawSpikes(context, snapshot);
  drawCoins(context, snapshot, engine);
  drawDetailedPlayer(context, snapshot, screenY(snapshot.y, snapshot.cameraBottom));
}

export const WALL_JUMP_HEIGHT = HEIGHT;
