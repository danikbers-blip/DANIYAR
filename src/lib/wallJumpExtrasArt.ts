import type { WallJumpSnapshot } from './wallJumpEngine';
import { chestsNear, enemiesNear, powerUpsNear, type WallPowerUpType } from './wallJumpExtras';

const HEIGHT = 640;
const powerColors: Record<WallPowerUpType, string> = { shield: '#52bde5', magnet: '#ef5d60', flip: '#b15ee5' };
const powerIcons: Record<WallPowerUpType, string> = { shield: '◇', magnet: 'U', flip: '↶' };

function screenY(worldY: number, cameraBottom: number) {
  return HEIGHT - (worldY - cameraBottom);
}

export function drawWallExtras(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot, collectedPowerUp: (id: number) => boolean, openedChest: (id: number) => boolean) {
  for (const power of powerUpsNear(snapshot.cameraBottom, snapshot.cameraBottom + HEIGHT, snapshot.worldWidth)) {
    if (collectedPowerUp(power.id)) continue;
    const y = screenY(power.y, snapshot.cameraBottom);
    context.fillStyle = powerColors[power.type];
    context.fillRect(power.x - 13, y - 13, 26, 26);
    context.fillStyle = '#fff';
    context.font = 'bold 15px monospace';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(powerIcons[power.type], power.x, y);
  }

  for (const enemy of enemiesNear(snapshot.cameraBottom, snapshot.cameraBottom + HEIGHT, snapshot.worldWidth, snapshot.elapsed)) {
    const y = screenY(enemy.y, snapshot.cameraBottom);
    context.fillStyle = '#4c315c';
    context.fillRect(enemy.x - 13, y - 9, 26, 18);
    context.fillRect(enemy.x - 19, y - 5, 7, 5);
    context.fillRect(enemy.x + 12, y - 5, 7, 5);
    context.fillStyle = '#ef5d60';
    context.fillRect(enemy.x - 7, y - 4, 4, 4);
    context.fillRect(enemy.x + 4, y - 4, 4, 4);
  }

  for (const chest of chestsNear(snapshot.cameraBottom, snapshot.cameraBottom + HEIGHT, snapshot.worldWidth)) {
    if (openedChest(chest.id)) continue;
    const y = screenY(chest.y, snapshot.cameraBottom);
    context.fillStyle = '#70452b';
    context.fillRect(chest.x - 14, y - 10, 28, 20);
    context.fillStyle = '#f6c445';
    context.fillRect(chest.x - 14, y - 2, 28, 4);
    context.fillRect(chest.x - 3, y - 5, 6, 10);
  }
}
