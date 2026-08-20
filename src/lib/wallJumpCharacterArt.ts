import type { WallJumpSnapshot } from './wallJumpEngine';
import { getMonkey, type MonkeyId } from './wallJumpCustomization';

export function drawPixelMonkey(
  context: CanvasRenderingContext2D,
  snapshot: WallJumpSnapshot,
  screenY: number,
  characterId: MonkeyId,
) {
  const monkey = getMonkey(characterId);
  context.save();
  context.translate(snapshot.x, screenY);
  context.rotate(snapshot.rotation);
  context.scale(snapshot.facing, 1);

  // Квадратный хвост закручивается за спиной.
  context.fillStyle = monkey.dark;
  context.fillRect(-15, 7, 5, 5);
  context.fillRect(-19, 3, 5, 8);
  context.fillRect(-22, -3, 5, 8);
  context.fillRect(-20, -7, 8, 5);
  context.fillStyle = monkey.fur;
  context.fillRect(-14, 8, 3, 3);
  context.fillRect(-18, 4, 3, 6);
  context.fillRect(-21, -2, 3, 6);
  context.fillRect(-19, -6, 6, 3);

  // Длинные лапы и округлое туловище.
  context.fillStyle = monkey.dark;
  context.fillRect(-11, 1, 21, 19);
  context.fillRect(-15, 4, 6, 17);
  context.fillRect(8, 4, 8, 7);
  context.fillRect(-10, 18, 8, 9);
  context.fillRect(4, 18, 9, 9);
  context.fillStyle = monkey.fur;
  context.fillRect(-9, 2, 17, 16);
  context.fillRect(-13, 6, 4, 12);
  context.fillRect(8, 6, 6, 4);
  context.fillStyle = monkey.face;
  context.fillRect(-6, 7, 11, 9);
  context.fillRect(-14, 17, 5, 5);
  context.fillRect(13, 6, 4, 5);
  context.fillRect(-10, 24, 9, 4);
  context.fillRect(5, 24, 10, 4);

  // Большая голова, уши и светлая обезьянья мордочка.
  context.fillStyle = monkey.dark;
  context.fillRect(-12, -17, 23, 20);
  context.fillRect(-17, -12, 6, 10);
  context.fillRect(10, -12, 6, 10);
  context.fillStyle = monkey.fur;
  context.fillRect(-10, -15, 19, 16);
  context.fillStyle = monkey.face;
  context.fillRect(-15, -10, 4, 6);
  context.fillRect(10, -10, 4, 6);
  context.fillRect(-4, -10, 13, 10);
  context.fillRect(5, -6, 7, 7);
  context.fillStyle = '#fff';
  context.fillRect(-5, -12, 5, 5);
  context.fillRect(3, -12, 5, 5);
  context.fillStyle = monkey.dark;
  context.fillRect(-2, -10, 2, 3);
  context.fillRect(6, -10, 2, 3);
  context.fillRect(8, -3, 3, 2);
  context.fillRect(5, 0, 5, 2);

  // Цветная повязка показывает выбранного персонажа.
  context.fillStyle = monkey.accent;
  context.fillRect(-11, 0, 21, 4);
  context.fillRect(-14, 2, 5, 5);
  context.restore();
}
