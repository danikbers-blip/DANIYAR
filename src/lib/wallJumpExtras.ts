export type WallPowerUpType = 'shield' | 'magnet' | 'flip';
export type WallPowerUp = { id: number; x: number; y: number; type: WallPowerUpType };
export type WallEnemy = { id: number; x: number; y: number };
export type WallChest = { id: number; x: number; y: number };

function idRange(bottom: number, top: number, start: number, step: number) {
  const first = Math.max(0, Math.floor((bottom - start) / step));
  const last = Math.ceil((top - start) / step);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, offset) => first + offset);
}

export function powerUpsNear(bottom: number, top: number, worldWidth: number): WallPowerUp[] {
  return idRange(bottom, top, 420, 560).map((id) => ({
    id,
    y: 420 + id * 560,
    x: worldWidth * (id % 2 === 0 ? .38 : .62),
    type: (['shield', 'magnet', 'flip'] as const)[id % 3],
  }));
}

export function enemiesNear(bottom: number, top: number, worldWidth: number, elapsed: number): WallEnemy[] {
  return idRange(bottom, top, 650, 440).map((id) => ({
    id,
    y: 650 + id * 440 + Math.sin(elapsed * 1.8 + id) * 25,
    x: worldWidth * .5 + Math.sin(elapsed * 1.2 + id * 2) * worldWidth * .2,
  }));
}

export function chestsNear(bottom: number, top: number, worldWidth: number): WallChest[] {
  return idRange(bottom, top, 780, 900).map((id) => ({
    id,
    y: 780 + id * 900,
    x: worldWidth * (id % 2 === 0 ? .32 : .68),
  }));
}
