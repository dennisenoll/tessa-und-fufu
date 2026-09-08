import { useEffect, useState } from 'react';
import { BellDuelState, DogId } from '../types';

interface Props {
  duel: BellDuelState;
  activeDog: DogId;
  onAnswer: (idx: number) => void;
  onClose: () => void;
  onRetry: () => void;
}

export function BellDuel({ duel, activeDog, onAnswer, onClose, onRetry }: Props) {
  const [reply, setReply] = useState<number | null>(null);
  useEffect(() => setReply(null), [duel]);
  const pair = duel.pairs[duel.currentIndex];
  const isBoss = duel.opponent === 'röchelieu';
  const dignity = isBoss ? 6 : 3;
  const speaker = isBoss ? ((12 - duel.playerDignity - duel.opponentDignity) % 2 === 0 ? 'TESSA' : 'FUFU') : activeDog.toUpperCase();

  return (
    <div role="dialog" aria-modal="true" aria-label="Bell-Duell" className={`bell-duel-overlay ${isBoss ? 'boss-mode' : ''}`}>
      <div className="duel-frame">
        <div className="duel-header">
          <div className="duel-side player">
            <div className="duel-name">
              {isBoss ? 'TESSA & FUFU' : speaker}
            </div>
            <div className="duel-dignity">
              {Array.from({ length: dignity }).map((_, i) => (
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
              {Array.from({ length: dignity }).map((_, i) => (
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
            <p className="duel-rule">{isBoss ? 'Zwei Hunde. Ein aristokratisches Ego. Ihr antwortet abwechselnd.' : 'Triff die Pointe. Lautstärke allein gewinnt hier nichts.'}</p>
            <div className="duel-provocation">
              {pair.provocation}
            </div>
            {reply === null ? <div className="duel-options">
              {duel.options.map((opt, i) => (
                <button
                  key={i}
                  className="duel-option"
                  onClick={() => setReply(i)}
                >
                  {opt}
                </button>
              ))}
            </div> : <div className="duel-reply" aria-live="polite">
              <p><strong>{speaker}:</strong> {duel.options[reply]}</p>
              <p className="duel-feedback">{reply === duel.correctIndex
                ? 'Treffer. Das gegnerische Ego verliert kurz den Bodenkontakt.'
                : 'Eine kurze Stille. Leider keine beeindruckte.'}</p>
              <button className="duel-option" onClick={() => onAnswer(reply)}>Weiterbellen →</button>
            </div>}
          </>
        )}
      </div>
    </div>
  );
}
