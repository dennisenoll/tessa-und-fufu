import { useEffect, useState } from 'react';
import { GameState } from '../types';
import { HOTSPOTS, DYNAMIC_HOTSPOTS } from '../gameData';
import { SCENE_URL, TESSA_URL, FUFU_URL } from '../assets';

interface Props {
  state: GameState;
  onHotspotClick: (id: string) => void;
  onHotspotHover: (id: string | null) => void;
  glitter: boolean;
}

export function Scene({ state, onHotspotClick, onHotspotHover, glitter }: Props) {
  const dyn = state.currentRandomEvent?.hotspotId
    ? DYNAMIC_HOTSPOTS[state.currentRandomEvent.hotspotId]
    : null;

  const sceneVisible = !!state.currentRandomEvent;
  const evtId = state.currentRandomEvent?.id ?? null;

  const [bgError, setBgError] = useState(false);
  useEffect(() => {
    const img = new Image();
    img.onerror = () => setBgError(true);
    img.src = SCENE_URL;
  }, []);

  return (
    <div
      className={`scene ${state.konamiActive ? 'konami' : ''} ${bgError ? 'scene-fallback' : ''}`}
      style={{
        backgroundImage: bgError ? undefined : `url(${SCENE_URL})`,
      }}
    >
      <div className="scene-overlay" />
      {HOTSPOTS.map((h) => (
        <div
          key={h.id}
          className="hotspot"
          style={{
            left: h.x + '%',
            top: h.y + '%',
            width: h.w + '%',
            height: h.h + '%',
          }}
          onClick={(e) => {
            e.stopPropagation();
            onHotspotClick(h.id);
          }}
          onMouseEnter={() => onHotspotHover(h.id)}
          onMouseLeave={() => onHotspotHover(null)}
        >
          <span className="hotspot-label">{h.name}</span>
        </div>
      ))}

      {dyn && sceneVisible && (
        <div
          className={`hotspot dynamic dyn-${dyn.id}`}
          style={{
            left: dyn.x + '%',
            top: dyn.y + '%',
            width: dyn.w + '%',
            height: dyn.h + '%',
          }}
          onClick={(e) => {
            e.stopPropagation();
            onHotspotClick(dyn.id);
          }}
          onMouseEnter={() => onHotspotHover(dyn.id)}
          onMouseLeave={() => onHotspotHover(null)}
        >
          <div className="sprite-blob">{dyn.name}</div>
        </div>
      )}

      {state.knochenVisible && (
        <div
          className="hotspot dynamic dyn-knochen"
          style={{
            left: DYNAMIC_HOTSPOTS.knochen.x + '%',
            top: DYNAMIC_HOTSPOTS.knochen.y + '%',
            width: DYNAMIC_HOTSPOTS.knochen.w + '%',
            height: DYNAMIC_HOTSPOTS.knochen.h + '%',
          }}
          onClick={(e) => {
            e.stopPropagation();
            onHotspotClick('knochen');
          }}
          onMouseEnter={() => onHotspotHover('knochen')}
          onMouseLeave={() => onHotspotHover(null)}
        >
          <div className="sprite-blob knochen-blob">KNOCHEN</div>
        </div>
      )}

      {sceneVisible && evtId === 'jogger' && (
        <div className="floater jogger">JOGGER</div>
      )}
      {sceneVisible && evtId === 'fahrradfahrer' && (
        <div className="floater rad">RAD</div>
      )}
      {sceneVisible && evtId === 'labrador' && (
        <div className="floater labrador">LABRADOR</div>
      )}
      {sceneVisible && evtId === 'kind' && (
        <div className="floater kind">KIND</div>
      )}
      {sceneVisible && evtId === 'postbote' && (
        <div className="floater postbote">POST</div>
      )}
      {sceneVisible && evtId === 'windstoss' && (
        <div className="wind-effect" />
      )}

      <div className="dog-sprites">
        <div
          className={`dog tessa-sprite ${state.activeDog === 'tessa' ? 'active' : ''} ${
            state.konamiActive ? 'swap' : ''
          }`}
          style={{ backgroundImage: `url(${TESSA_URL})` }}
        >
          <div className="dog-fallback tessa-fallback">T</div>
        </div>
        <div
          className={`dog fufu-sprite ${state.activeDog === 'fufu' ? 'active' : ''} ${
            state.konamiActive ? 'swap' : ''
          }`}
          style={{ backgroundImage: `url(${FUFU_URL})` }}
        >
          <div className="dog-fallback fufu-fallback">F</div>
        </div>
      </div>

      {glitter && <div className="glitter-layer" />}
      {state.bergvogelfedernShown && (
        <div className="bergvogelfedern">Bergvogelfedern</div>
      )}

      {state.narration && (
        <div className="narrator-overlay">
          {state.narrationSpeaker === 'tessa' && (
            <span className="speaker tessa-voice">TESSA: </span>
          )}
          {state.narrationSpeaker === 'fufu' && (
            <span className="speaker fufu-voice">FUFU: </span>
          )}
          <span className="narration-text">{state.narration}</span>
        </div>
      )}
    </div>
  );
}
