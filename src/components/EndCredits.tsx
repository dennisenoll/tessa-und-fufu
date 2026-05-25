import { GameState } from '../types';
import { ACHIEVEMENT_LABELS } from '../gameData';

interface Props {
  state: GameState;
  onClose: () => void;
}

export function EndCredits({ state, onClose }: Props) {
  return (
    <div className="end-credits">
      <div className="credits-inner">
        <h1>TESSA &amp; FUFU</h1>
        <h2>BENUTZE FELL MIT WIESE</h2>
        <p className="credits-tagline">
          Ein Parkplatz. Ein Tor. Zwei Hunde mit Haltung.
        </p>
        <hr />
        <dl className="stats">
          <div>
            <dt>Geschnüffelte Objekte</dt>
            <dd>{state.sniffedObjects.length}</dd>
          </div>
          <div>
            <dt>Gewonnene Bell-Duelle</dt>
            <dd>{state.bellDuelsWon}</dd>
          </div>
          <div>
            <dt>Verlorene Würdepunkte</dt>
            <dd>{state.dignityLostTotal}</dd>
          </div>
          <div>
            <dt>Unsinnige Kombinationen</dt>
            <dd>{state.uselessCombos}</dd>
          </div>
          <div>
            <dt>Flauschlevel der Wiese</dt>
            <dd>{state.fluffLevel}/100</dd>
          </div>
        </dl>
        <hr />
        <h3>Errungenschaften</h3>
        <ul className="achievement-list">
          {state.achievementsUnlocked.length === 0 && (
            <li className="empty">Keine. Auch das ist eine Aussage.</li>
          )}
          {state.achievementsUnlocked.map((a) => (
            <li key={a}>★ {ACHIEVEMENT_LABELS[a] ?? a}</li>
          ))}
        </ul>
        <hr />
        <p className="outro">
          Manche Wiesen sind weicher als die Wahrheit, und das ist okay.
        </p>
        <button className="credits-button" onClick={onClose}>
          Erneut spielen
        </button>
      </div>
    </div>
  );
}
