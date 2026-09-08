import { useEffect, useRef, useState } from 'react';
import { GameState } from '../types';
import { UseWalkResult } from '../hooks/useWalk';
import { getRecallPhase } from '../world/raccoonRecall';
import './RaccoonRecall.css';
import { getWorldHotspots } from '../world/world';
import { TessaSprite } from '../sprite/TessaSprite';
import { FufuSprite } from '../sprite/FufuSprite';
import { useAssetStatus } from '../scene/AssetManifest';
import { parkplatzAssets } from '../levels/parkplatz/assets';

import { worldArt, npcArt } from '../world/art';
export { worldArt, npcArt } from '../world/art';
import { HeroSprite } from './HeroSprite';
import { WorldProp } from './WorldProp';

interface Props {
  state: GameState;
  tessaWalk: UseWalkResult;
  fufuWalk: UseWalkResult;
  tessaBarking: boolean;
  showHotspots: boolean;
  onPick: (id: string, kind?: 'hotspot' | 'dog') => void;
  onHover: (id: string | null) => void;
  onWalk: (x: number, y: number) => void;
}

export function WorldScene({ state, tessaWalk, fufuWalk, tessaBarking, showHotspots, onPick, onHover, onWalk }: Props) {
  const status = useAssetStatus(parkplatzAssets);
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const scene = state.world.scene;
  const hotspots = getWorldHotspots(state);
  const recallPhase = getRecallPhase(state);
  const lookingUp = scene === 'kirschgarten' && ['fixated', 'observing'].includes(recallPhase);
  const lookingBack = scene === 'kirschgarten' && ['oriented', 'arrived', 'complete'].includes(recallPhase);
  const [loaded, setLoaded] = useState(false);
  const bg = scene === 'bruecke' ? worldArt(state.world.weather === 'frost' ? 'bruecke-frost' : 'bruecke-trocken') ?? worldArt(scene) : worldArt(scene);
  useEffect(() => {
    setLoaded(false);
    if (!bg) return;
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.src = bg;
    return () => { img.onload = null; };
  }, [bg]);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setScale(Math.min(1.7, node.clientWidth / 800)));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`scene world-scene world-${scene} weather-${state.world.weather} ${showHotspots ? 'show-hotspots' : ''}`}
    style={{ backgroundImage: bg ? `url(${bg})` : undefined }}
    onClick={e => { const r = e.currentTarget.getBoundingClientRect(); onWalk((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); }}>
    {!loaded && <div className="world-loading">Die Karlsaue entfaltet sich …</div>}
    <div className="world-weather" aria-hidden="true" />
    {scene === 'kirschgarten' && <div className="recall-observation" aria-live="polite">
      <span className="recall-person-mark">Dennis am Weg · Leckerli bereit</span>
      <span className="recall-dog-state">{({ fixated: 'Tessa fixiert den Ast', observing: 'Weniger Spannung · Blick noch oben', oriented: 'Tessa schaut zurück zu Dennis', returning: 'Tessa kommt zu Dennis', arrived: 'Angekommen · jetzt belohnen', relapsing: 'Ohne Leckerli zurück zum Baum', complete: 'Zurückgekommen und belohnt' })[recallPhase]}</span>
    </div>}
    {hotspots.map(h => {
      const sprite = npcArt(h.id);
      const startled = h.id === 'waschbaer' && state.world.flags.raccoonStartled;
      return <button key={h.id} className={`world-hotspot ${sprite ? 'with-figure' : ''}`} aria-label={h.name}
        style={{ left: `${h.x + (startled ? 3 : 0)}%`, top: `${h.y - (startled ? 2 : 0)}%`, width: `${h.w}%`, height: `${h.h}%`, zIndex: sprite ? Math.round((h.y + h.h) * 10) : 2, transition: h.id === 'waschbaer' ? 'left .5s ease, top .5s ease' : undefined }}
        onClick={e => { e.stopPropagation(); onPick(h.id); }} onMouseEnter={() => onHover(h.id)} onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(h.id)} onBlur={() => onHover(null)}>
        {sprite ? <img src={sprite} alt="" draggable={false} /> : <WorldProp id={h.id} />}
        <span className="world-target-label">{h.name}</span>
      </button>;
    })}
    {(['tessa', 'fufu'] as const).map(dog => {
      const walker = dog === 'tessa' ? tessaWalk : fufuWalk;
      const dogScale = scale * (.64 + Math.max(0, walker.position.y - 55) / 100);
      const replacement = dog === 'tessa' && lookingUp
        ? worldArt('tessa-bark-up') ?? worldArt('tessa-idle') : worldArt(`${dog}-idle`);
      return <div key={dog} className={`world-dog ${state.activeDog === dog ? 'active' : ''}`} style={{ left: `${walker.position.x}%`, top: `${walker.position.y}%`, zIndex: Math.round(walker.position.y * 10) + 3 }}>
        {replacement ? <HeroSprite dog={dog} walking={walker.walking} direction={dog === 'tessa' && !walker.walking && lookingBack ? 'left' : walker.direction} scale={dogScale} barkUp={dog === 'tessa' && !walker.walking && (scene === 'kirschgarten' ? lookingUp : tessaBarking)} />
          : dog === 'tessa' ? <TessaSprite state={tessaBarking ? 'bark' : walker.animState} scale={dogScale} status={status} />
          : <FufuSprite state={walker.animState} scale={dogScale} status={status} />}
        {state.activeDog !== dog && <button className="world-dog-target" aria-label={`${dog === 'tessa' ? 'Tessa' : 'Fufu'} ansprechen`} style={{ width: 105 * dogScale, height: 100 * dogScale }} onClick={e => { e.stopPropagation(); onPick(dog, 'dog'); }} />}
      </div>;
    })}
    {state.narration && <div className="narrator-overlay" role="status" aria-live="polite">
      {state.narrationSpeaker === 'tessa' ? 'Tessa: ' : state.narrationSpeaker === 'fufu' ? 'Fufu: ' : ''}{state.narration}
    </div>}
  </div>;
}
