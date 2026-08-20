import { aliasWordPacks, type AliasDifficulty, type AliasTopic } from './aliasWordPacks';

export type { AliasDifficulty, AliasTopic } from './aliasWordPacks';

export type AliasTeam = {
  id: number;
  name: string;
  score: number;
};

export type AliasMode = 'words' | 'pantomime';

const forbidden: Record<string, string[]> = {
  Космонавт: ['космос', 'ракета', 'скафандр'],
  Футбол: ['мяч', 'ворота', 'нога'],
  Пингвин: ['птица', 'лёд', 'Антарктида'],
  Телескоп: ['звёзды', 'смотреть', 'космос'],
  Библиотека: ['книги', 'читать', 'полки'],
};

export function shuffleWords(topic: AliasTopic = 'mixed', difficulty: AliasDifficulty = 'medium') {
  return [...aliasWordPacks[topic][difficulty]].sort(() => Math.random() - 0.5);
}

export function getForbiddenWords(word: string) {
  return forbidden[word] ?? ['однокоренные слова', 'первая буква'];
}

export function playCountdownTick() {
  const AudioContextClass = window.AudioContext;
  if (!AudioContextClass) return;
  const audio = new AudioContextClass();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.frequency.value = 520;
  gain.gain.value = .04;
  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + .06);
  oscillator.addEventListener('ended', () => void audio.close());
}
