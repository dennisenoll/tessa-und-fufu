import { GameState } from '../types';
import { ACHIEVEMENT_LABELS } from '../gameData';
import { worldArt } from './WorldScene';

interface Props {
  state: GameState;
  onClose: () => void;
}

export function EndCredits({ state, onClose }: Props) {
  return (
    <div className="end-credits" role="dialog" aria-modal="true" aria-label="Spaziergang geschafft" onKeyDown={e => { if (e.key === 'Tab') e.preventDefault(); }} style={{ backgroundImage: worldArt('ending') ? `linear-gradient(#102128de, #102128f2), url(${worldArt('ending')})` : undefined, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="credits-inner">
        <h1>TESSA &amp; FUFU</h1>
        <h2>DER LEGENDÄRE KNOCHEN DER AUE</h2>
        <p className="credits-tagline">
          Eine ganze Karlsaue. Zwei Hunde mit Haltung. Ein wohlverdienter Knochen.
        </p>
        <hr />
        <dl className="stats">
          <div><dt>Erkundete Schauplätze</dt><dd>{state.world.visited.length} / 7</dd></div>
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
        <button autoFocus className="credits-button" onClick={onClose}>
          Erneut spielen
        </button>
      </div>
    </div>
  );
}
