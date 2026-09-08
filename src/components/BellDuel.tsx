import { useEffect, useRef, useState } from 'react';
import { BellDuelState, DogId } from '../types';
import { speech } from '../speech';
import { worldArt } from './WorldScene';
import { TESSA_PORTRAIT_URL, FUFU_PORTRAIT_URL } from '../assets';

interface Props {
  duel: BellDuelState;
  activeDog: DogId;
  onAnswer: (idx: number) => void;
  onClose: () => void;
  onRetry: () => void;
}

export function BellDuel({ duel, activeDog, onAnswer, onClose, onRetry }: Props) {
  const [reply, setReply] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeRef.current(); }
      if (e.key === 'Tab') {
        const items = Array.from(frameRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? []);
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', key, true);
    return () => { window.removeEventListener('keydown', key, true); previous?.focus(); };
  }, []);
  useEffect(() => { frameRef.current?.querySelector<HTMLButtonElement>('button')?.focus(); }, [reply, duel]);
  useEffect(() => setReply(null), [duel]);
  const pair = duel.pairs[duel.currentIndex];
  const isBoss = duel.opponent === 'röchelieu';
  const dignity = 2;
  const speaker = activeDog.toUpperCase();
  useEffect(() => { if (!duel.finished && pair) speech.playText(pair.provocation, duel.opponent === 'normal' ? 'mila' : duel.opponent === 'röchelieu' ? 'roechelieu' : 'dackel'); }, [duel.currentIndex, duel.finished, duel.opponent, pair]);
  const poses = activeDog === 'fufu'
    ? ['Den Blick halten. Schweigen.', 'Den Kopf neigen. Weiter schweigen.', 'Langsam wegsehen. Ein Urteil.', 'Ein sehr langes Blinzeln.']
    : ['Brust vor. Ein tiefer Belllaut.', 'Seitlich stehen. Kurz und scharf bellen.', 'Den Kopf heben. Zweimal bellen.', 'Wegdrehen. Dann noch ein Wuff.'];

  return (
    <div role="dialog" aria-modal="true" aria-label="Bell-Duell" className={`bell-duel-overlay ${isBoss ? 'boss-mode' : ''}`}>
      <div ref={frameRef} className="duel-frame">
        <div className="duel-header">
          <div className="duel-side player">
            <img className="duel-portrait" src={worldArt(`portrait-${activeDog}`) ?? (activeDog === 'tessa' ? TESSA_PORTRAIT_URL : FUFU_PORTRAIT_URL)} alt="" />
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
              Runde {Math.min(duel.roundsPlayed + 1, 3)} / 3
            </div>
          </div>
          <div className="duel-side opponent">
            {duel.opponent === 'normal' && worldArt('npc-mila') && <img className="duel-portrait" src={worldArt('npc-mila')} alt="" />}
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

        {(duel.finished === 'lose' || duel.finished === 'draw') && (
          <div className="duel-end lose">
            <div className="duel-end-title">{duel.finished === 'draw' ? 'UNENTSCHIEDEN' : 'NIEDERLAGE'}</div>
            <p>{duel.finished === 'draw' ? 'Drei Runden. Niemand hat zweimal überzeugt. Ein neuer Versuch, ganz ohne Gesichtsverlust.' : 'Du verlierst Würde, aber nicht dich selbst. Außer vielleicht kurz.'}</p>
            <div className="duel-end-buttons">
              <button onClick={onRetry}>Nochmal</button>
              <button onClick={onClose}>Fürs Erste genug</button>
            </div>
          </div>
        )}

        {!duel.finished && (
          <>
            <p className="duel-rule">Zwei Rundensiege gewinnen das Duell. {activeDog === 'fufu' ? 'Fufu denkt. Der Blick erledigt den Rest.' : 'Tessa bellt. Fufu denkt sich ihren Teil.'}</p>
            <div className="duel-provocation">
              {pair.provocation}
            </div>
            {reply === null ? <div className="duel-options">
              {duel.options.map((opt, i) => (
                <button
                  key={i}
                  className="duel-option"
                  onClick={() => { setReply(i); speech.playText(opt, activeDog); }}
                >
                  <span className="duel-pose">{poses[i]}</span>{opt}
                </button>
              ))}
            </div> : <div className="duel-reply" aria-live="polite">
              <p><strong>{speaker}:</strong> {duel.options[reply]}</p>
              <p className="duel-feedback">{reply === duel.correctIndex
                ? 'Treffer. Das gegnerische Ego verliert kurz den Bodenkontakt.'
                : reply === duel.drawIndex ? 'Der Gegner hält inne. Das lässt sich hören. Gleichstand in dieser Runde.'
                  : 'Eine kurze Stille. Leider keine beeindruckte.'}</p>
              <p className="duel-aside">{duel.opponent === 'normal' ? 'Karim schaut zu Mila. Mila schaut demonstrativ woandershin.' : duel.opponent === 'dackel' ? 'Die Leine spannt sich. Das Selbstbild des Dackels passt weiterhin nicht in sein Fell.' : 'Röchelieu räuspert sich. Es klingt wie ein sehr kleines Motorrad.'}</p>
              <button className="duel-option" onClick={() => onAnswer(reply)}>Nächster Schlagabtausch →</button>
            </div>}
          </>
        )}
      </div>
    </div>
  );
}
