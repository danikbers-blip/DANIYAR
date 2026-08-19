import type { WallJumpSnapshot } from './wallJumpEngine';

const HEIGHT = 640;

export function drawDetailedBackground(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot) {
  const width = snapshot.worldWidth;
  const sky = context.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, '#75cce0');
  sky.addColorStop(.55, '#c9eef0');
  sky.addColorStop(1, '#f9ddb0');
  context.fillStyle = sky;
  context.fillRect(0, 0, width, HEIGHT);

  context.fillStyle = '#fff3b0';
  context.beginPath();
  context.arc(width * .78, 92, 32, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = 'rgba(255,255,255,.65)';
  for (let index = 0; index < 6; index += 1) {
    const y = ((index * 143 + snapshot.cameraBottom * .12) % 760) - 55;
    const x = width * (.15 + (index % 3) * .3);
    context.fillRect(x, y, 62, 13);
    context.fillRect(x + 12, y - 10, 35, 11);
    context.fillStyle = 'rgba(206,235,239,.6)';
    context.fillRect(x + 7, y + 13, 48, 4);
    context.fillStyle = 'rgba(255,255,255,.65)';
  }

  const farShift = snapshot.cameraBottom * .08;
  context.fillStyle = '#8fc4bd';
  context.beginPath();
  context.moveTo(0, 560 + farShift % 80);
  context.lineTo(72, 430 + farShift % 80);
  context.lineTo(145, 550 + farShift % 80);
  context.lineTo(230, 405 + farShift % 80);
  context.lineTo(width * .4, 550 + farShift % 80);
  context.lineTo(width * .65, 405 + farShift % 80);
  context.lineTo(width, 560 + farShift % 80);
  context.lineTo(width, 640);
  context.lineTo(0, 640);
  context.fill();

  context.fillStyle = '#5b918c';
  for (let x = 55; x < width - 20; x += 58) {
    const height = 35 + (x % 4) * 8;
    context.fillRect(x, 640 - height, 35, height);
    context.fillStyle = '#bfe1d7';
    context.fillRect(x + 7, 615 - height, 5, 7);
    context.fillRect(x + 22, 615 - height, 5, 7);
    context.fillStyle = '#5b918c';
  }

  for (let index = 0; index < 7; index += 1) {
    const x = width * (.1 + index * .135);
    const y = 205 + ((index * 97 + snapshot.cameraBottom * .28) % 380);
    context.fillStyle = 'rgba(52,105,105,.42)';
    context.fillRect(x, y, 38, 7);
    context.fillRect(x + 7, y + 7, 24, 5);
    context.fillStyle = 'rgba(112,177,143,.55)';
    context.fillRect(x + 4, y - 4, 29, 4);
    if (index % 2 === 0) {
      context.fillStyle = 'rgba(153,225,224,.28)';
      context.fillRect(x + 14, y + 12, 5, 36);
    }
  }

  context.fillStyle = '#355d68';
  for (let index = 0; index < 4; index += 1) {
    const x = width * (.22 + index * .18);
    const y = 150 + (index % 2) * 75 + (snapshot.cameraBottom * .2) % 240;
    context.fillRect(x, y, 7, 2);
    context.fillRect(x + 7, y - 3, 7, 2);
  }

  context.fillStyle = 'rgba(255,255,255,.45)';
  for (let index = 0; index < 18; index += 1) {
    const x = (index * 83) % width;
    const y = (index * 47 + snapshot.cameraBottom * .45) % HEIGHT;
    context.fillRect(x, y, index % 3 === 0 ? 3 : 2, 2);
  }
}

export function drawDetailedPlayer(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot, screenY: number) {
  context.save();
  context.translate(snapshot.x, screenY);
  context.rotate(snapshot.rotation);
  context.scale(snapshot.facing, 1);

  context.fillStyle = '#263f3b';
  context.fillRect(-13, -12, 26, 25);
  context.fillRect(-9, -18, 7, 7);
  context.fillRect(4, -18, 7, 7);
  context.fillStyle = '#e98652';
  context.fillRect(-11, -11, 22, 22);
  context.fillRect(-7, -16, 5, 6);
  context.fillRect(4, -16, 5, 6);
  context.fillStyle = '#f8c890';
  context.fillRect(0, -7, 10, 10);
  context.fillStyle = '#fff';
  context.fillRect(2, -8, 7, 6);
  context.fillStyle = '#243b38';
  context.fillRect(6, -6, 3, 3);
  context.fillRect(8, 1, 4, 2);
  context.fillStyle = '#f4d35e';
  context.fillRect(-12, 4, 6, 5);
  context.fillRect(-17, 6, 7, 4);
  context.fillStyle = '#263f3b';
  context.fillRect(-10, 11, 8, 6);
  context.fillRect(4, 11, 8, 6);
  context.restore();
}
