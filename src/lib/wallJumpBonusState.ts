import { chestsNear, enemiesNear, powerUpsNear } from './wallJumpExtras';

export class WallJumpBonusState {
  shield = false;
  magnetUntil = 0;
  bonusFlips = 0;
  private invulnerableUntil = 0;
  private readonly collectedPowerUps = new Set<number>();
  private readonly openedChests = new Set<number>();

  hasBonusFlip() { return this.bonusFlips > 0; }
  useBonusFlip() { this.bonusFlips = Math.max(0, this.bonusFlips - 1); }
  coinRadius(elapsed: number) { return this.magnetUntil > elapsed ? 90 : 25; }
  magnetSeconds(elapsed: number) { return Math.max(0, this.magnetUntil - elapsed); }
  isPowerUpCollected(id: number) { return this.collectedPowerUps.has(id); }
  isChestOpened(id: number) { return this.openedChests.has(id); }

  collect(x: number, y: number, elapsed: number, worldWidth: number) {
    let bananas = 0;
    for (const power of powerUpsNear(y - 35, y + 35, worldWidth)) {
      if (this.collectedPowerUps.has(power.id) || Math.hypot(power.x - x, power.y - y) >= 27) continue;
      this.collectedPowerUps.add(power.id);
      if (power.type === 'shield') this.shield = true;
      if (power.type === 'magnet') this.magnetUntil = elapsed + 8;
      if (power.type === 'flip') this.bonusFlips += 1;
    }
    for (const chest of chestsNear(y - 35, y + 35, worldWidth)) {
      if (this.openedChests.has(chest.id) || Math.hypot(chest.x - x, chest.y - y) >= 29) continue;
      this.openedChests.add(chest.id);
      bananas += 5;
    }
    return bananas;
  }

  touchesEnemy(x: number, y: number, elapsed: number, worldWidth: number) {
    return enemiesNear(y - 35, y + 35, worldWidth, elapsed)
      .some((enemy) => Math.hypot(enemy.x - x, enemy.y - y) < 23);
  }

  hitHazard(elapsed: number) {
    if (elapsed < this.invulnerableUntil) return false;
    if (!this.shield) return true;
    this.shield = false;
    this.invulnerableUntil = elapsed + 1.2;
    return false;
  }
}
