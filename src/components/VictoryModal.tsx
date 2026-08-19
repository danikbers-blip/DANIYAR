type VictoryModalProps = { winnerName: string; attempts: number; time: string; onRestart: () => void };

export function VictoryModal({ winnerName, attempts, time, onRestart }: VictoryModalProps) {
  return (
    <div className="modal-backdrop">
      <section className="victory-modal">
        <div className="victory-wheel">★</div>
        <p className="question-label">КОЛЛЕКЦИЯ СОБРАНА</p>
        <h1>{winnerName} побеждает!</h1>
        <p>Все шесть категорий собраны. Отличная битва!</p>
        <div className="victory-stats"><div><strong>{time}</strong><small>ВРЕМЯ</small></div><div><strong>{attempts}</strong><small>ПОПЫТОК</small></div></div>
        <button className="spin-button" onClick={onRestart}>Сыграть ещё раз ↻</button>
      </section>
    </div>
  );
}
