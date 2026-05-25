import { BellDuelState, DogId } from '../types';

interface Props {
  duel: BellDuelState;
  activeDog: DogId;
  onAnswer: (idx: number) => void;
  onClose: () => void;
  onRetry: () => void;
}

export function BellDuel({ duel, activeDog, onAnswer, onClose, onRetry }: Props) {
  const pair = duel.pairs[duel.currentIndex];
  const isBoss = duel.opponent === 'röchelieu';

  return (
    <div className={`bell-duel-overlay ${isBoss ? 'boss-mode' : ''}`}>
      <div className="duel-frame">
        <div className="duel-header">
          <div className="duel-side player">
            <div className="duel-name">
              {activeDog === 'tessa' ? 'TESSA' : 'FUFU'}
            </div>
            <div className="duel-dignity">
              {Array.from({ length: 3 }).map((_, i) => (
                <span
                  key={i}
                  className={`dignity-orb ${i < duel.playerDignity ? 'on' : 'off'}`}
                />
              ))}
            </div>
          </div>
          <div className="duel-vs">
            <div className="duel-vs-label">VS</div>
            <div className="duel-round">
              Runde {duel.currentIndex + 1} / {duel.pairs.length}
            </div>
          </div>
          <div className="duel-side opponent">
            <div className="duel-name">{duel.opponentName.toUpperCase()}</div>
            <div className="duel-dignity">
              {Array.from({ length: 3 }).map((_, i) => (
                <span
                  key={i}
                  className={`dignity-orb ${i < duel.opponentDignity ? 'on' : 'off'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {duel.finished === 'win' && (
          <div className="duel-end win">
            <div className="duel-end-title">SIEG</div>
            <p>{duel.closingLine}</p>
            <button onClick={onClose}>Weiter</button>
          </div>
        )}

        {duel.finished === 'lose' && (
          <div className="duel-end lose">
            <div className="duel-end-title">NIEDERLAGE</div>
            <p>Du verlierst Würde, aber nicht dich selbst. Außer vielleicht kurz.</p>
            <div className="duel-end-buttons">
              <button onClick={onRetry}>Nochmal</button>
              <button onClick={onClose}>Aufgeben</button>
            </div>
          </div>
        )}

        {!duel.finished && (
          <>
            <div className="duel-provocation">
              {isBoss && <span className="khrrr">khrrr... </span>}
              {pair.provocation}
            </div>
            <div className="duel-options">
              {duel.options.map((opt, i) => (
                <button
                  key={i}
                  className="duel-option"
                  onClick={() => onAnswer(i)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
