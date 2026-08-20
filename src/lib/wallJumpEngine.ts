import { coinsNear, isWallSolid, pieceVerticalOffset, spikeExtension, spikesNear, wallPiecesNear } from './wallJumpLevel';
import { WallJumpBonusState } from './wallJumpBonusState';

export type WallSide = -1 | 1;

export type WallJumpSnapshot = {
  x: number;
  y: number;
  rotation: number;
  facing: WallSide;
  attachedWall: WallSide | 0;
  canFlip: boolean;
  score: number;
  coins: number;
  cameraBottom: number;
  isGameOver: boolean;
  elapsed: number;
  worldWidth: number;
  shield: boolean;
  magnetSeconds: number;
  bonusFlips: number;
};

const LEFT_EDGE = 48;
const PLAYER_HALF = 12;
const AIR_GRAVITY = 519.513;
const JUMP_SPEED_Y = 380;
const WALL_CROSSING_TIME = 1.08;

export class WallJumpEngine {
  private worldWidth = 360;
  private x = LEFT_EDGE + PLAYER_HALF;
  private y = 100;
  private velocityX = 0;
  private velocityY = -45;
  private rotation = 0;
  private attachedWall: WallSide | 0 = -1;
  private facing: WallSide = -1;
  private canFlip = true;
  private maxHeight = 100;
  private coins = 0;
  private isGameOver = false;
  private elapsed = 0;
  private readonly bonuses = new WallJumpBonusState();
  private readonly collectedCoins = new Set<number>();

  setWorldWidth(width: number) {
    const nextWidth = Math.max(360, width);
    if (this.attachedWall === 1) this.x += nextWidth - this.worldWidth;
    this.worldWidth = nextWidth;
  }

  tap() {
    if (this.isGameOver) return;

    if (this.attachedWall !== 0) {
      const jumpDistance = this.worldWidth - LEFT_EDGE * 2 - PLAYER_HALF * 2;
      const jumpSpeed = jumpDistance / WALL_CROSSING_TIME;
      this.velocityX = this.attachedWall === -1 ? jumpSpeed : -jumpSpeed;
      this.velocityY = JUMP_SPEED_Y;
      this.facing = this.attachedWall === -1 ? 1 : -1;
      this.attachedWall = 0;
      return;
    }

    if (!this.canFlip && !this.bonuses.hasBonusFlip()) return;
    if (!this.canFlip) this.bonuses.useBonusFlip();
    this.velocityX = this.velocityX === 0 ? -this.facing * (this.worldWidth - 120) : -this.velocityX;
    this.velocityY = Math.min(Math.max(this.velocityY + 110, 220), 430);
    this.facing = this.velocityX > 0 ? 1 : -1;
    this.canFlip = false;
  }

  update(deltaTime: number) {
    if (this.isGameOver) return;
    this.elapsed += deltaTime;
    const score = Math.max(0, Math.floor((this.maxHeight - 100) / 10));

    if (this.attachedWall !== 0) {
      this.velocityY = -(45 + Math.min(score * 0.08, 35));
      this.y += this.velocityY * deltaTime;
      this.rotation = 0;
      if (!this.hasWallAt(this.attachedWall, this.y)) {
        this.velocityX = this.attachedWall === -1 ? 35 : -35;
        this.attachedWall = 0;
      }
    } else {
      this.velocityY -= AIR_GRAVITY * deltaTime;
      this.x += this.velocityX * deltaTime;
      this.y += this.velocityY * deltaTime;
      this.rotation += Math.sign(this.velocityX) * 6.8 * deltaTime;
      this.catchWall();
    }

    this.maxHeight = Math.max(this.maxHeight, this.y);
    this.collectNearbyCoins();
    this.coins += this.bonuses.collect(this.x, this.y, this.elapsed, this.worldWidth);
    if (this.bonuses.touchesEnemy(this.x, this.y, this.elapsed, this.worldWidth)) this.hitHazard();
    if (this.attachedWall !== 0 && this.touchesSpike(this.attachedWall, this.y)) this.hitHazard();
    if (this.y < this.cameraBottom() - 60) this.isGameOver = true;
  }

  snapshot(): WallJumpSnapshot {
    return {
      x: this.x, y: this.y, rotation: this.rotation, facing: this.facing,
      attachedWall: this.attachedWall, canFlip: this.canFlip,
      score: Math.max(0, Math.floor((this.maxHeight - 100) / 10)),
      coins: this.coins, cameraBottom: this.cameraBottom(), isGameOver: this.isGameOver,
      elapsed: this.elapsed, worldWidth: this.worldWidth,
      shield: this.bonuses.shield, magnetSeconds: this.bonuses.magnetSeconds(this.elapsed), bonusFlips: this.bonuses.bonusFlips,
    };
  }

  isCoinCollected(id: number) {
    return this.collectedCoins.has(id);
  }

  isPowerUpCollected(id: number) { return this.bonuses.isPowerUpCollected(id); }
  isChestOpened(id: number) { return this.bonuses.isChestOpened(id); }

  private cameraBottom() {
    return Math.max(0, this.maxHeight - 360);
  }

  private catchWall() {
    const rightEdge = this.worldWidth - LEFT_EDGE;
    const side: WallSide | 0 = this.x - PLAYER_HALF <= LEFT_EDGE ? -1 : this.x + PLAYER_HALF >= rightEdge ? 1 : 0;
    if (side === 0) return;
    if (!this.hasWallAt(side, this.y)) {
      this.isGameOver = true;
      return;
    }
    this.x = side === -1 ? LEFT_EDGE + PLAYER_HALF : rightEdge - PLAYER_HALF;
    this.velocityX = 0;
    this.attachedWall = side;
    this.facing = side;
    this.canFlip = true;
  }

  private touchesSpike(side: WallSide, y: number) {
    return spikesNear(y - 45, y + 45).some((spike) => {
      const spikeY = spike.y + Math.sin(this.elapsed * 1.25 + spike.pieceId * 1.7) * 7;
      return spike.side === side && spikeExtension(spike, this.elapsed) > .65 && Math.abs(spikeY - y) < 38;
    });
  }

  private hasWallAt(side: WallSide, y: number) {
    return wallPiecesNear(y - 170, y + 170).some((piece) => {
      const pieceY = piece.y + pieceVerticalOffset(piece, this.elapsed);
      return piece.side === side && isWallSolid(piece, this.elapsed) && y >= pieceY && y <= pieceY + piece.height;
    });
  }

  private collectNearbyCoins() {
    const collectRadius = this.bonuses.coinRadius(this.elapsed);
    for (const coin of coinsNear(this.y - 30, this.y + 30, this.worldWidth)) {
      if (!this.collectedCoins.has(coin.id) && Math.hypot(coin.x - this.x, coin.y - this.y) < collectRadius) {
        this.collectedCoins.add(coin.id);
        this.coins += 1;
      }
    }
  }


  private hitHazard() {
    if (this.bonuses.hitHazard(this.elapsed)) this.isGameOver = true;
  }
}
