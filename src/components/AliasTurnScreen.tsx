import type { AliasTeam } from '../lib/alias';

type AliasTurnScreenProps = {
  team: AliasTeam;
  teams: AliasTeam[];
  isSummary: boolean;
  onContinue: () => void;
};

export function AliasTurnScreen({ team, teams, isSummary, onContinue }: AliasTurnScreenProps) {
  return (
    <main className="alias-shell">
      <section className="alias-turn">
        <div className="alias-turn__icon">{isSummary ? '✓' : '→'}</div>
        <p className="alias-kicker">{isSummary ? 'РАУНД ЗАВЕРШЁН' : 'СЛЕДУЮЩИЙ ХОД'}</p>
        <h1>{team.name}</h1>
        <p>{isSummary ? `Теперь у вас ${team.score} очков.` : 'Передайте устройство тому, кто будет объяснять слова.'}</p>
        <div className="alias-scoreboard">{teams.map((item) => <div key={item.id}><span>{item.name}</span><strong>{item.score}</strong></div>)}</div>
        <button className="alias-primary" onClick={onContinue}>{isSummary ? 'Следующая команда →' : 'Я готов!'}</button>
      </section>
    </main>
  );
}
