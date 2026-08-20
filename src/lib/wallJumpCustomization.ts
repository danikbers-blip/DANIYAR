export type MonkeyId = 'cocoa' | 'mango' | 'snow';
export type WallMapId = 'sky' | 'sunset' | 'night' | 'jungle';

export type MonkeyCharacter = {
  id: MonkeyId;
  name: string;
  detail: string;
  fur: string;
  dark: string;
  face: string;
  accent: string;
};

export type WallMap = {
  id: WallMapId;
  name: string;
  detail: string;
  themeIndex: number;
  preview: string;
};

export const monkeyCharacters: MonkeyCharacter[] = [
  { id: 'cocoa', name: 'Коко', detail: 'Классическая', fur: '#8a5435', dark: '#402d2a', face: '#e8b77f', accent: '#ef5d60' },
  { id: 'mango', name: 'Манго', detail: 'Золотая', fur: '#d88b32', dark: '#573a27', face: '#ffd091', accent: '#287f78' },
  { id: 'snow', name: 'Снежок', detail: 'Северная', fur: '#d9e7e5', dark: '#425765', face: '#f3c7a2', accent: '#5477e8' },
];

export const wallMaps: WallMap[] = [
  { id: 'sky', name: 'Небесные горы', detail: 'Ясный день', themeIndex: 0, preview: 'linear-gradient(#75cce0, #f9ddb0)' },
  { id: 'sunset', name: 'Каньон заката', detail: 'Тёплое небо', themeIndex: 1, preview: 'linear-gradient(#e87968, #4d4167)' },
  { id: 'night', name: 'Лунный город', detail: 'Ночное восхождение', themeIndex: 2, preview: 'linear-gradient(#101b3f, #657ba1)' },
  { id: 'jungle', name: 'Изумрудные руины', detail: 'Зелёный мир', themeIndex: 3, preview: 'linear-gradient(#173c3d, #a7d4ac)' },
];

export function getMonkey(id: MonkeyId) {
  return monkeyCharacters.find((character) => character.id === id) ?? monkeyCharacters[0];
}

export function getWallMap(id: WallMapId) {
  return wallMaps.find((map) => map.id === id) ?? wallMaps[0];
}
