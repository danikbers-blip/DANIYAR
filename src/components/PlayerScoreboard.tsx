import type { Player } from '../lib/game';

type PlayerScoreboardProps = {
  players: Player[];
  activeIndex: number;
};

export function PlayerScoreboard({ players, activeIndex }: PlayerScoreboardProps) {
  return (
    <section className="scoreboard">
      <p>ИГРОКИ</p>
      <div className="scoreboard__list">
        {players.map((player, index) => (
          <div className={index === activeIndex ? 'player-chip player-chip--active' : 'player-chip'} key={player.id}>
            <span style={{ background: `var(--player-${index % 6})` }}>{player.name.slice(0, 1).toUpperCase()}</span>
            <strong>{player.name}</strong>
            <b>{player.collected.size}/6</b>
          </div>
        ))}
      </div>
    </section>
  );
}
