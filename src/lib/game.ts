import type { CategoryId } from './trivia';

export type Player = {
  id: number;
  name: string;
  attempts: number;
  collected: Set<CategoryId>;
};

export function createPlayers(names: string[]): Player[] {
  return names.map((name, index) => ({
    id: index + 1,
    name,
    attempts: 0,
    collected: new Set<CategoryId>(),
  }));
}
