import { drawDetailedBackground } from './wallJumpArt';
import { drawPixelMonkey } from './wallJumpCharacterArt';
import type { WallJumpEngine, WallJumpSnapshot } from './wallJumpEngine';
import type { MonkeyId } from './wallJumpCustomization';
import { drawWallExtras } from './wallJumpExtrasArt';
import { coinsNear, isWallSolid, pieceVerticalOffset, spikeTiming, spikesNear, wallPiecesNear } from './wallJumpLevel';

const HEIGHT = 640;

function screenY(worldY: number, cameraBottom: number) {
  return HEIGHT - (worldY - cameraBottom);
}

function drawFloatingWalls(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot) {
  for (const piece of wallPiecesNear(snapshot.cameraBottom, snapshot.cameraBottom + HEIGHT)) {
    context.save();
    context.globalAlpha = isWallSolid(piece, snapshot.elapsed) ? 1 : .22;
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
    if (piece.index >= 4 && piece.index % 7 === 0) {
      context.fillStyle = '#263f3b';
      context.fillRect(x + 21, top + 52, 4, 22);
      context.fillRect(x + 13, top + 71, 10, 4);
      context.fillRect(x + 24, top + 71, 9, 4);
    }
    context.restore();
  }
}

function drawSpikes(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot) {
  for (const spike of spikesNear(snapshot.cameraBottom, snapshot.cameraBottom + HEIGHT)) {
    const movementY = Math.sin(snapshot.elapsed * 1.25 + spike.pieceId * 1.7) * 7;
    const movementX = Math.sin(snapshot.elapsed * .9 + spike.pieceId) * 4;
    const timing = spikeTiming(spike, snapshot.elapsed);
    const extension = timing.extension;
    const y = screenY(spike.y + movementY, snapshot.cameraBottom);
    for (let offset = -28; offset <= 28; offset += 14) {
      const edge = spike.side === -1 ? 45 + movementX : snapshot.worldWidth - 48 + movementX;
      const direction = spike.side === -1 ? 1 : -1;
      const point = edge + direction * (2 + extension * 20);
      context.fillStyle = extension > .65 ? '#ef5d60' : '#9e4650';
      context.beginPath();
      context.moveTo(edge, y + offset - 7);
      context.lineTo(point, y + offset);
      context.lineTo(edge, y + offset + 7);
      context.fill();
    }
    if (extension < .25) {
      const warningX = spike.side === -1 ? 48 + movementX : snapshot.worldWidth - 51 + movementX;
      context.fillStyle = '#5b303b';
      context.fillRect(warningX - 2, y - 34, 4, 68);
    }

    const timerWidth = 44;
    const timerX = spike.side === -1 ? 73 + movementX : snapshot.worldWidth - 73 - timerWidth + movementX;
    context.fillStyle = timing.isVisible ? 'rgba(129,38,48,.9)' : 'rgba(31,100,91,.9)';
    context.fillRect(timerX, y - 10, timerWidth, 20);
    context.fillStyle = '#fff';
    context.font = 'bold 10px Manrope, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(`${timing.isVisible ? '▲' : '○'} ${timing.secondsUntilToggle.toFixed(1)}`, timerX + timerWidth / 2, y);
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
    context.fillStyle = '#9b6722';
    context.fillRect(-8, -10, 5, 5);
    context.fillStyle = '#f6c445';
    context.fillRect(-5, -8, 6, 17);
    context.fillRect(0, 5, 10, 6);
    context.fillStyle = '#ffe88c';
    context.fillRect(-2, -6, 3, 11);
    context.restore();
  }
}

export function drawWallJump(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot, engine: WallJumpEngine, character: MonkeyId, startTheme: number) {
  drawDetailedBackground(context, snapshot, startTheme);
  drawFloatingWalls(context, snapshot);
  drawSpikes(context, snapshot);
  drawCoins(context, snapshot, engine);
  drawWallExtras(context, snapshot, (id) => engine.isPowerUpCollected(id), (id) => engine.isChestOpened(id));
  drawPixelMonkey(context, snapshot, screenY(snapshot.y, snapshot.cameraBottom), character);
}

export const WALL_JUMP_HEIGHT = HEIGHT;
