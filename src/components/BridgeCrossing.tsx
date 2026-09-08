import { useEffect, useRef, useState } from 'react';
import { worldArt } from '../world/art';
import type { DogId, WorldWeather } from '../types';
import { advanceBridgeBody, assistBridgeStep, BRIDGE_HEIGHT, BRIDGE_PLATFORMS, BRIDGE_WIDTH, createBridgeBody } from '../world/bridgePhysics';
import type { BridgeBody, BridgeStep } from '../world/bridgePhysics';
import tessa from '../assets/tessa-idle.png';
import fufu from '../assets/fufu-idle.png';

interface Props { onComplete: () => void; onLeave: () => void; weather?: WorldWeather }
const dogIds = ['tessa', 'fufu'] as const;
const names: Record<DogId, string> = { tessa: 'Tessa', fufu: 'Fufu' };
const movementKeys = ['a', 'd', 's', 'arrowleft', 'arrowright', 'arrowdown'];
const jumpKeys = ['w', 'arrowup', ' '];

export function BridgeCrossing({ onComplete, onLeave, weather = 'abgelassen' }: Props) {
  const bodies = useRef<Record<DogId, BridgeBody>>({ tessa: createBridgeBody(), fufu: createBridgeBody() });
  const keys = useRef(new Set<string>());
  const jump = useRef(false);
  const active = useRef<DogId>('tessa');
  const [dog, setDog] = useState<DogId>('tessa');
  const [frame, setFrame] = useState({ tessa: createBridgeBody(), fufu: createBridgeBody() });
  const [message, setMessage] = useState('Tessa geht vor. Fufu hält eine zweite Meinung bereit.');
  const [assisted, setAssisted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const finishRef = useRef(onComplete);
  const leaveRef = useRef(onLeave);
  const completed = useRef(false);
  finishRef.current = onComplete;
  leaveRef.current = onLeave;

  const clearInput = () => { keys.current.clear(); jump.current = false; };
  const switchDog = (next: DogId) => {
    active.current = next;
    setDog(next);
    clearInput();
  };
  const publish = () => setFrame({ tessa: { ...bodies.current.tessa }, fufu: { ...bodies.current.fufu } });
  const handleEvent = (id: DogId, event: BridgeStep['event']) => {
    if (event === 'respawn') setMessage(id === 'tessa'
      ? 'Tessa ist zurück auf ihrem letzten sicheren Stein. Niemand hat etwas gesehen.'
      : 'Fufu beantragt rückwirkend einen anderen Weg. Zurück an ihrem letzten sicheren Stein.');
    if (event === 'checkpoint') setMessage(`${names[id]} erreicht den nächsten sicheren Stein. Dieser Zwischenstand bleibt erhalten.`);
    if (event !== 'complete') return;
    const other: DogId = id === 'tessa' ? 'fufu' : 'tessa';
    clearInput();
    if (!bodies.current[other].done) {
      switchDog(other);
      setMessage(`${names[id]} ist drüben. Jetzt folgt ${names[other]} – in ihrem eigenen Tempo.`);
    } else setMessage('Beide sind drüben. Die Insel schuldet euch jetzt mindestens einen Knochen.');
  };

  useEffect(() => {
    const previousFocus = document.activeElement;
    stageRef.current?.focus({ preventScroll: true });
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      setReducedMotion(motionQuery.matches);
      if (motionQuery.matches) setAssisted(true);
    };
    updateMotion();
    motionQuery.addEventListener('change', updateMotion);
    // Keyup releases a key even after focus moved to another control. No global keydown interception.
    let previous = performance.now();
    const up = (event: KeyboardEvent) => { keys.current.delete(event.key.toLowerCase()); };
    const clear = () => { clearInput(); previous = performance.now(); };
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', clear);
    let raf = 0;
    let lastPaint = previous;
    const tick = (now: number) => {
      const elapsed = (now - previous) / 1000;
      previous = now;
      if (!document.hidden) {
        const movingDog = active.current;
        const right = keys.current.has('d') || keys.current.has('arrowright');
        const left = keys.current.has('a') || keys.current.has('arrowleft');
        const direction = (Number(right) - Number(left)) as -1 | 0 | 1;
        const jumpPressed = jump.current;
        jump.current = false;
        let changed = false;
        const events: Array<[DogId, BridgeStep['event']]> = [];
        for (const id of dogIds) {
          const input = id === movingDog
            ? { direction, careful: keys.current.has('s') || keys.current.has('arrowdown'), jumpPressed }
            : { direction: 0 as const };
          const result = advanceBridgeBody(bodies.current[id], id, input, elapsed);
          bodies.current[id] = result.body;
          if (result.event) { events.push([id, result.event]); changed = true; }
        }
        for (const [id, event] of events) handleEvent(id, event);
        if (changed || now - lastPaint >= 1000 / 30) { publish(); lastPaint = now; }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', clear);
      motionQuery.removeEventListener('change', updateMotion);
      clearInput();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  const done = frame.tessa.done && frame.fufu.done;
  const stepWithHelp = () => {
    const id = active.current;
    const result = assistBridgeStep(bodies.current[id]);
    bodies.current[id] = result.body;
    clearInput();
    handleEvent(id, result.event);
    publish();
  };
  const background = worldArt(weather === 'frost' ? 'bruecke-frost' : 'bruecke-trocken') ?? worldArt('bruecke');

  return <div ref={dialogRef} className="bridge-overlay" role="dialog" aria-modal="true" aria-labelledby="bridge-title"
    onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const key = event.key.toLowerCase();
      if (key === 'escape') { event.preventDefault(); event.stopPropagation(); clearInput(); leaveRef.current(); return; }
      if (key === 'q') {
        event.preventDefault(); event.stopPropagation();
        if (!event.repeat) switchDog(active.current === 'tessa' ? 'fufu' : 'tessa');
        return;
      }
      if (key === 'tab') {
        clearInput();
        // Normal Tab navigation stays inside the modal; it never switches dogs.
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), [tabindex="0"]');
        const first = focusable?.[0];
        const last = focusable?.[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        return;
      }
      // Space/Enter on a button keeps its native purpose. Steering belongs to the focused stage.
      if (event.target !== stageRef.current) return;
      if (movementKeys.includes(key)) { event.preventDefault(); event.stopPropagation(); keys.current.add(key); }
      else if (jumpKeys.includes(key)) {
        event.preventDefault(); event.stopPropagation();
        if (!event.repeat) jump.current = true;
      }
    }}>
    <section className="bridge-frame"><header><div><p className="eyebrow">Vom Südufer nach Norden</p><h2 id="bridge-title">Ein Sprung in die Würde</h2></div><button type="button" onClick={() => { clearInput(); onLeave(); }}>Zurück ans Ufer · Esc</button></header>
      <p id="bridge-instructions" className="bridge-instructions">Auf der Spielfläche: A / D oder ← / → laufen · W / ↑ / Leertaste springen · S vorsichtig gehen · Q Hund wechseln. Tab erreicht die Schaltflächen. Beide Hunde müssen einzeln hinüber; jeder Stein sichert ihren eigenen Fortschritt.</p>
      <div ref={stageRef} className="bridge-stage" role="group" tabIndex={0} aria-label={`Brücken-Spielfläche. ${names[dog]} ist aktiv.`} aria-describedby="bridge-instructions"
        onPointerDown={() => stageRef.current?.focus({ preventScroll: true })} onBlur={clearInput}
        style={{ backgroundImage: `linear-gradient(#0b192033,#0b192055), url(${background ?? ''})`, outlineOffset: 3 }}>
        {BRIDGE_PLATFORMS.map((platform, index) => <div key={index} className="bridge-platform" aria-hidden="true" style={{ left: `${platform.x / BRIDGE_WIDTH * 100}%`, top: `${platform.y / BRIDGE_HEIGHT * 100}%`, width: `${platform.w / BRIDGE_WIDTH * 100}%` }}><span>{index === 0 ? 'SÜDUFER' : index === 4 ? 'INSEL' : '◆'}</span></div>)}
        {dogIds.map(id => <img key={id} className={`bridge-dog ${dog === id ? 'selected' : ''}`} src={worldArt(`${id}-idle`) ?? (id === 'tessa' ? tessa : fufu)} alt={`${names[id]}${frame[id].done ? ' ist auf der Insel' : ''}`}
          style={{ left: `${(frame[id].x - 14) / BRIDGE_WIDTH * 100}%`, top: `${(frame[id].y - 20) / BRIDGE_HEIGHT * 100}%`, width: '7.5%', height: `${64 / BRIDGE_HEIGHT * 100}%`, transform: frame[id].vx < 0 ? 'scaleX(-1)' : undefined, transition: reducedMotion ? 'none' : undefined }} />)}
      </div>
      <p className="bridge-status" role="status" aria-live="polite">{message}</p>
      <div className="bridge-controls">
        {dogIds.map(id => <button type="button" key={id} className={dog === id ? 'chosen' : ''} aria-pressed={dog === id} onClick={() => { switchDog(id); stageRef.current?.focus({ preventScroll: true }); }}>{names[id]} {frame[id].done ? '✓' : ''}</button>)}
        {(['a', 'w', 'd'] as const).map((key, index) => {
          const press = () => { if (key === 'w') jump.current = true; else keys.current.add(key); };
          const release = () => { keys.current.delete(key); };
          return <button type="button" key={key} aria-label={['Nach links laufen, gedrückt halten', 'Springen', 'Nach rechts laufen, gedrückt halten'][index]}
            onPointerDown={event => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); press(); }}
            onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} onBlur={release}
            onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); event.stopPropagation(); if (!event.repeat) press(); } }}
            onKeyUp={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); event.stopPropagation(); release(); } }}>
            {['←', '↑ Sprung', '→'][index]}</button>;
        })}
        <button type="button" onClick={() => setAssisted(!assisted)} aria-pressed={assisted}>Sprunghilfe {assisted ? 'an' : 'aus'}</button>
        {assisted && !done && <button type="button" onClick={stepWithHelp}>Zum nächsten sicheren Stein</button>}
        {done && <button type="button" className="bridge-finish" onClick={() => { if (completed.current) return; completed.current = true; clearInput(); finishRef.current(); }}>Die Schwaneninsel betreten →</button>}
      </div>
      {reducedMotion && <p className="bridge-instructions">Du bevorzugst weniger Bewegung. Die Sprunghilfe ist deshalb zunächst eingeschaltet; beide Hunde können damit Stein für Stein hinüber.</p>}
    </section>
  </div>;
}
