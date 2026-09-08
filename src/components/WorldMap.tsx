import { DogLearningNotes } from './DogLearningNotes';
import { useEffect, useRef } from 'react';
import { GameState, WorldSceneId } from '../types';
import { WORLD_LOCATIONS, getWorldExits } from '../world/world';

const points: Record<WorldSceneId, [number, number]> = {
  parkplatz: [20, 20], eiche: [45, 34], kirschgarten: [69, 16],
  schildkroeten: [36, 54], brombeeren: [33, 73], bruecke: [53, 87], schwaneninsel: [55, 70],
};
const mapNames: Record<WorldSceneId, string> = {
  parkplatz: 'Gelbes Tor', eiche: 'Monumentale Eiche', schildkroeten: 'Schildkrötenufer', brombeeren: 'Brombeeren',
  kirschgarten: 'Kirschgarten · Baumkreis', bruecke: 'Brückenanfang', schwaneninsel: 'Schwaneninsel',
};

export function WorldMap({ state, onClose, onTravel }: { state: GameState; onClose: () => void; onTravel: (id: WorldSceneId) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLElement>(null);
  const closeHandler = useRef(onClose);
  closeHandler.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopImmediatePropagation(); closeHandler.current(); }
      if (e.key === 'Tab') {
        const buttons = Array.from(frameRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), summary, a[href]') ?? []);
        const first = buttons[0], last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', key, true);
    return () => { window.removeEventListener('keydown', key, true); previous?.focus(); };
  }, []);
  const exits = getWorldExits(state);
  const locations = Object.values(WORLD_LOCATIONS);
  return <div className="world-map-overlay" role="dialog" aria-modal="true" aria-label="Karte der Karlsaue">
    <section ref={frameRef} className="world-map-frame">
      <header><div><p className="eyebrow">Ein sehr großer Spaziergang</p><h2>Die Karlsaue</h2></div><button ref={closeRef} onClick={onClose} aria-label="Karte schließen">×</button></header>
      <div className="map-and-journal">
        <div className="map-paper">
          <svg viewBox="0 0 600 660" aria-hidden="true" preserveAspectRatio="none">
            <defs><pattern id="map-hatch" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M2 14L8 4L14 14M8 4V17" fill="none" stroke="#456551" opacity=".26" /></pattern></defs>
            <rect width="600" height="660" fill="#c9c7a0" /><rect width="600" height="660" fill="url(#map-hatch)" />
            <path d="M80 0Q110 160 135 240T140 460Q130 600 280 660" fill="none" stroke="#759d9d" strokeWidth="15" />
            <path d="M325 240Q440 280 405 440T350 574Q275 618 257 510T279 342Z" fill="#83a5a0" stroke="#52767a" strokeWidth="3" />
            <path d="M340 405Q400 420 369 490Q342 533 299 488Q278 440 340 405Z" fill="#a9b884" stroke="#62826e" strokeWidth="2" />
            <g stroke="#eee3bc" strokeWidth="7" fill="none"><path d="M120 132L270 225L415 106M270 225L216 356L198 482L318 575L330 463" /><circle cx="415" cy="106" r="62" /></g>
            <path d="M318 575L330 463" stroke="#9a6943" strokeDasharray="5 5" strokeWidth="3" />
            <text x="450" y="624" fill="#334d49" fontFamily="Georgia" fontSize="16">N ↑</text>
            <text x="150" y="640" fill="#334d49" fontFamily="Georgia" fontSize="13">Richtung Siebenbergen</text>
          </svg>
          {locations.map(location => {
            const id = location.id as WorldSceneId;
            const p = points[id]; if (!p) return null;
            const current = state.world.scene === id;
            const visited = state.world.visited.includes(id);
            const exit = exits.find(e => e.target === id);
            const reachable = !!exit && !exit.locked;
            return <button key={id} className={`map-location map-${id} ${current ? 'current' : ''} ${visited ? 'visited' : ''}`} style={{ left: `${p[0]}%`, top: `${p[1]}%` }} disabled={!reachable}
              title={current ? 'Hier sind wir' : reachable ? 'Dorthin gehen' : exit?.reason ?? 'Über die verbundenen Wege erkunden'} onClick={() => onTravel(id)}>
              <span className="map-pin">{current ? '●' : visited ? '◆' : '◇'}</span><span>{mapNames[id]}</span>
            </button>;
          })}
          <span className="map-caption">Wegkarte · Entfernungen verkürzt</span>
        </div>
        <aside className="world-journal"><h3>Was wir wissen</h3><p className="journal-intro">Fufu führt Buch. Tessa hält das für apportierbar.</p>
          {state.world.journal.length ? <ol>{state.world.journal.map((entry, i) => <li key={i}>{entry}</li>)}</ol> : <p>Die erste Spur wartet am gelben Tor.</p>}
          {state.world.visited.includes('kirschgarten') && <DogLearningNotes />}
          <p className="map-legend">● Hier sind wir · ◆ Besucht · ◇ Noch unbekannt<br />Helle Orte sind über einen direkten Weg erreichbar.</p>
        </aside>
      </div>
    </section>
  </div>;
}

export function MiniMap({ state }: { state: GameState }) {
  return <svg className="mini-map" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="1" y="1" width="98" height="98" rx="8" fill="#aab58a" stroke="#cfbb87" />
    <path d="M56 34Q76 40 70 65T54 93Q42 82 45 62Z" fill="#638f91" />
    <path d="M20 20L45 34L69 16M45 34L36 54L33 73L53 87L55 70" stroke="#ece2b8" strokeWidth="2" fill="none" />
    {Object.entries(points).map(([id, p]) => <circle key={id} cx={p[0]} cy={p[1]} r={state.world.scene === id ? 5 : 2.4} fill={state.world.scene === id ? '#a93820' : state.world.visited.includes(id as WorldSceneId) ? '#304d38' : '#e4d9b1'} stroke="#304d38" strokeWidth=".7" />)}
  </svg>;
}
