import { useEffect, useRef, useState } from 'react';
import { BellDuelState, DogId } from '../types';
import { speech } from '../speech';
import { worldArt } from '../world/art';
import { getDuelDelivery, getDuelInterlude } from '../world/duelPresentation';
import roechelieuImage from '../assets/npc-roechelieu.png';
import './BellDuel.css';
import { duelReply, duelStart } from '../speech/cues';
import { SpeechToggle } from './SpeechToggle';

interface Props {
  openingNarration?: string;
  openingSpeaker?: string;
  duel: BellDuelState;
  activeDog: DogId;
  onAnswer: (idx: number) => void;
  onClose: () => void;
  onRetry: () => void;
}

/** The legacy Mops has an opaque magenta matte; key it only on this display canvas. */
function LegacyMops() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const canvas = ref.current;
      if (!canvas) return;
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(image, 0, 0);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < pixels.data.length; i += 4) {
        const r = pixels.data[i], g = pixels.data[i + 1], b = pixels.data[i + 2];
        if (r > 145 && b > 145 && g < Math.min(r, b) * .65) pixels.data[i + 3] = 0;
      }
      ctx.putImageData(pixels, 0, 0);
    };
    image.src = roechelieuImage;
    return () => { image.onload = null; };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="duel-body-art" />;
}

export function BellDuel({ duel, activeDog, openingNarration, openingSpeaker, onAnswer, onClose, onRetry }: Props) {
  const [reply, setReply] = useState<number | null>(null);
  const barkOffset = useRef(0);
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
    return () => { window.removeEventListener('keydown', key, true); previous?.focus(); speech.stop(); };
  }, []);
  useEffect(() => { frameRef.current?.querySelector<HTMLButtonElement>('button')?.focus(); }, [reply, duel]);
  useEffect(() => { setReply(null); if (duel.roundsPlayed === 0) barkOffset.current = 0; }, [duel]);
  const pair = duel.pairs[duel.currentIndex];
  const isBoss = duel.opponent === 'röchelieu';
  const speaker = activeDog === 'tessa' ? 'Tessa' : 'Fufu';
  const opponent = duel.opponent === 'normal' ? 'Mila' : isBoss ? 'Röchelieu' : 'Dackel';
  const chosen = reply === null ? undefined : getDuelDelivery(pair, duel.options[reply], activeDog);
  const outcome = reply === null ? null : reply === duel.correctIndex ? 'win' : reply === duel.drawIndex ? 'draw' : 'lose';
  const result = duel.finished ?? 'playing';
  useEffect(() => {
    speech.playSequence(`duel:${duel.opponent}:${duel.roundsPlayed}:${duel.finished ?? 'opening'}`, duelStart(duel, (text, voice) => speech.getLineIds(text, voice), openingNarration, openingSpeaker));
  }, [duel]);
  const closingDirection = duel.finished === 'win'
    ? `${opponent} weicht zurück und wendet sich ab. Tessa setzt einen letzten kurzen Beller und dreht sich gelassen weg. Fufu sieht schweigend zu.`
    : duel.finished === 'lose'
      ? `Tessa weicht einen Schritt zurück und wendet sich ab. ${opponent} schließt mit einem Beller und dreht sich ebenfalls weg. Fufu bleibt unbeeindruckt.`
      : 'Beide wenden sich mit Abstand voneinander ab. Fufu hält die Stille für den besten Beitrag.';

  return (
    <div role="dialog" aria-modal="true" aria-label="Bell-Duell" className={`bell-duel-overlay staged-duel ${isBoss ? 'boss-mode' : ''}`}>
      <div ref={frameRef} className="duel-frame">
        <header className="duel-header">
          <div className="duel-side player">
            <div className="duel-name">{isBoss ? 'TESSA & FUFU' : speaker.toUpperCase()}</div>
            <div className="duel-dignity" aria-label={`Eigene Würde: ${duel.playerDignity} von 2`}>
              {[0, 1].map(i => <span key={i} className={`dignity-orb ${i < duel.playerDignity ? 'on' : 'off'}`} />)}
            </div>
          </div>
          <div className="duel-vs"><div className="duel-vs-label">VS</div><div className="duel-round">Runde {Math.min(duel.roundsPlayed + 1, 3)} / 3</div></div>
          <div className="duel-side opponent">
            <div className="duel-name">{opponent.toUpperCase()}</div>
            <div className="duel-dignity" aria-label={`Würde von ${opponent}: ${duel.opponentDignity} von 2`}>
              {[0, 1].map(i => <span key={i} className={`dignity-orb ${i < duel.opponentDignity ? 'on' : 'off'}`} />)}
            </div>
          </div>
        </header>
        <SpeechToggle />

        <div className={`duel-stage duel-stage-${duel.opponent}`} data-result={result} data-outcome={outcome ?? 'waiting'}
          role="img" aria-label={duel.finished ? closingDirection : `Tessa und ${opponent} stehen sich mit Abstand gegenüber. Fufu beobachtet schweigend.${chosen ? ` ${speaker}: ${chosen.stance}. ${chosen.bark}. ${chosen.position}.` : ''}`}>
          <div className="duel-floor" />
          <div key={`tessa-${duel.currentIndex}-${reply}-${result}`} className={`duel-actor duel-tessa ${chosen && activeDog === 'tessa' ? `motion-${chosen.motion}` : ''}`}>
            <div className="duel-body-turn"><img className="duel-body-art" src={worldArt('tessa-idle')} alt="" draggable={false} /></div>
            {chosen && activeDog === 'tessa' && <span className="duel-bark-marks" aria-hidden="true">〰</span>}
          </div>
          <div key={`fufu-${duel.currentIndex}-${reply}`} className={`duel-actor duel-fufu ${chosen && activeDog === 'fufu' ? `motion-${chosen.motion}` : ''}`}>
            <img className="duel-body-art" src={worldArt('fufu-idle')} alt="" draggable={false} />
          </div>
          <div key={`opponent-${duel.currentIndex}-${reply}-${result}`} className="duel-actor duel-opponent-actor">
            <div className="duel-body-turn">{isBoss ? <LegacyMops /> : <img className="duel-body-art" src={worldArt(duel.opponent === 'normal' ? 'npc-mila' : 'npc-seniorin')} alt="" draggable={false} />}</div>
          </div>
          <span className="duel-stage-fufu-label">Fufu · schweigt</span>
          <span className="duel-stage-opponent-label">{duel.opponent === 'dackel' ? 'Dackel · an der Leine' : isBoss ? 'Röchelieu · sehr adelig' : 'Mila · streng zuständig'}</span>
        </div>

        {duel.finished ? <div className={`duel-end ${duel.finished === 'win' ? 'win' : 'lose'}`}>
          <div className="duel-end-title">{duel.finished === 'win' ? 'SIEG' : duel.finished === 'draw' ? 'UNENTSCHIEDEN' : 'NIEDERLAGE'}</div>
          <p>{duel.finished === 'win' ? duel.closingLine : duel.finished === 'draw' ? 'Drei Runden. Niemand hat zweimal überzeugt. Ein neuer Versuch, ganz ohne Gesichtsverlust.' : 'Du verlierst Würde, aber nicht dich selbst. Außer vielleicht kurz.'}</p>
          <p className="duel-aside">{closingDirection}</p>
          {duel.finished === 'win' ? <button onClick={onClose}>Weiter</button> : <div className="duel-end-buttons"><button onClick={onRetry}>Nochmal</button><button onClick={onClose}>Fürs Erste genug</button></div>}
        </div> : <>
          <p className="duel-rule">Zwei Rundensiege gewinnen. {activeDog === 'fufu' ? 'Fufu denkt; ihr Blick antwortet.' : 'Tessa bellt; die Worte sind ihre Gedanken.'}</p>
          <div className="duel-provocation"><span className="duel-thought-label">{opponent} denkt</span>{pair.provocation}</div>
          {reply === null ? <div className="duel-options">
            {duel.options.map((opt, i) => {
              const act = getDuelDelivery(pair, opt, activeDog);
              return <button key={opt} className="duel-option" onClick={() => {
                setReply(i);
                const steps = duelReply(duel, i, activeDog, (text, voice) => speech.getLineIds(text, voice), barkOffset.current);
                barkOffset.current += steps.filter(step => step.kind === 'effect').length;
                speech.playSequence(`reply:${duel.opponent}:${duel.roundsPlayed}:${opt}`, steps);
              }}>
                <span className="duel-pose">{act.stance} · {act.bark} · {act.position}</span><span className="duel-counter">{opt}</span>
              </button>;
            })}
          </div> : <div className="duel-reply" aria-live="polite">
            <p><span className="duel-thought-label">{speaker} denkt</span>{duel.options[reply]}</p>
            <p className="duel-feedback">{outcome === 'win' ? 'Treffer. Das gegnerische Ego verliert kurz den Bodenkontakt.' : outcome === 'draw' ? 'Der Gegner hält inne. Das lässt sich hören. Gleichstand in dieser Runde.' : 'Eine kurze Stille. Leider keine beeindruckte.'}</p>
            <p className="duel-aside"><span className="duel-thought-label">Zwischen den Worten</span>{getDuelInterlude(pair)}</p>
            <button className="duel-option" onClick={() => { speech.stop(); onAnswer(reply); }}>Nächster Schlagabtausch →</button>
          </div>}
        </>}
      </div>
    </div>
  );
}
