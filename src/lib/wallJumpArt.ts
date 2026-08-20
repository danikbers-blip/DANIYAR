import type { WallJumpSnapshot } from './wallJumpEngine';

const HEIGHT = 640;

const backgroundThemes = [
  { skyTop: '#75cce0', skyMiddle: '#c9eef0', skyBottom: '#f9ddb0', sun: '#fff3b0', cloud: 'rgba(255,255,255,.65)', cloudShade: 'rgba(206,235,239,.6)', mountain: '#8fc4bd', city: '#5b918c', window: '#bfe1d7', dust: 'rgba(255,255,255,.45)' },
  { skyTop: '#e87968', skyMiddle: '#f5ad78', skyBottom: '#4d4167', sun: '#ffe39b', cloud: 'rgba(255,224,207,.58)', cloudShade: 'rgba(171,111,121,.45)', mountain: '#9a6571', city: '#53435f', window: '#ffc978', dust: 'rgba(255,218,173,.5)' },
  { skyTop: '#101b3f', skyMiddle: '#293d70', skyBottom: '#657ba1', sun: '#eef5ff', cloud: 'rgba(184,205,232,.25)', cloudShade: 'rgba(75,99,139,.4)', mountain: '#334a70', city: '#172747', window: '#ffd66e', dust: 'rgba(225,239,255,.65)' },
  { skyTop: '#173c3d', skyMiddle: '#3d7770', skyBottom: '#a7d4ac', sun: '#d9ffd0', cloud: 'rgba(204,246,222,.42)', cloudShade: 'rgba(80,145,130,.42)', mountain: '#477f70', city: '#28564f', window: '#b9f4be', dust: 'rgba(198,255,218,.55)' },
];

export function drawDetailedBackground(context: CanvasRenderingContext2D, snapshot: WallJumpSnapshot, startTheme = 0) {
  const width = snapshot.worldWidth;
  const theme = backgroundThemes[(startTheme + Math.floor(snapshot.score / 100)) % backgroundThemes.length];
  const sky = context.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, theme.skyTop);
  sky.addColorStop(.55, theme.skyMiddle);
  sky.addColorStop(1, theme.skyBottom);
  context.fillStyle = sky;
  context.fillRect(0, 0, width, HEIGHT);

  context.fillStyle = theme.sun;
  context.beginPath();
  context.arc(width * .78, 92, 32, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = theme.cloud;
  for (let index = 0; index < 6; index += 1) {
    const y = ((index * 143 + snapshot.cameraBottom * .12) % 760) - 55;
    const x = width * (.15 + (index % 3) * .3);
    context.fillRect(x, y, 62, 13);
    context.fillRect(x + 12, y - 10, 35, 11);
    context.fillStyle = theme.cloudShade;
    context.fillRect(x + 7, y + 13, 48, 4);
    context.fillStyle = theme.cloud;
  }

  const farShift = snapshot.cameraBottom * .08;
  context.fillStyle = theme.mountain;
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

  context.fillStyle = theme.city;
  for (let x = 55; x < width - 20; x += 58) {
    const height = 35 + (x % 4) * 8;
    context.fillRect(x, 640 - height, 35, height);
    context.fillStyle = theme.window;
    context.fillRect(x + 7, 615 - height, 5, 7);
    context.fillRect(x + 22, 615 - height, 5, 7);
    context.fillStyle = theme.city;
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

  context.fillStyle = theme.dust;
  for (let index = 0; index < 18; index += 1) {
    const x = (index * 83) % width;
    const y = (index * 47 + snapshot.cameraBottom * .45) % HEIGHT;
    context.fillRect(x, y, index % 3 === 0 ? 3 : 2, 2);
  }
}
