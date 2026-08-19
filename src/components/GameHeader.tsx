type GameHeaderProps = {
  playerName: string;
  attempts: number;
};

export function GameHeader({ playerName, attempts }: GameHeaderProps) {
  return (
    <header className="game-header">
      <div className="brand">
        <span className="brand__die">◆</span>
        <div><strong>КВИЗ-БАТЛ</strong><small>ИГРАЙТЕ · СЛУШАЙТЕ · ПОБЕЖДАЙТЕ</small></div>
      </div>
      <div className="turn-info"><div><small>СЕЙЧАС ОТВЕЧАЕТ</small><strong>{playerName}</strong></div><span>{attempts}</span></div>
    </header>
  );
}
