import { useEffect, useMemo, useRef, useState } from 'react';
import { GameState, NPCEventDefinition, Point } from '../types';
import { SCENE_URL } from '../assets';
import { audio } from '../audio';
import { TessaSprite } from '../sprite/TessaSprite';
import { FufuSprite } from '../sprite/FufuSprite';
import { NPCSprite } from '../sprite/NPCSprite';
import {
  getAssetUrl,
  useAssetStatus,
} from '../scene/AssetManifest';
import { AssetStatusOverlay } from '../scene/AssetStatusOverlay';
import { HotspotEditor } from '../scene/HotspotEditor';
import { parkplatzAssets } from '../levels/parkplatz/assets';
import { parkplatzLevel } from '../levels/parkplatz/level';
import { depthScale } from '../walkbox';
import { UseWalkResult } from '../hooks/useWalk';
import { Gate } from './Gate';
import { getWorldHotspots } from '../world/world';
import { worldArt, npcArt } from './WorldScene';
import { HeroSprite } from './HeroSprite';
import { WorldProp } from './WorldProp';

const GATE_GEOMETRY = {
  left: 43,
  top: 23,
  width: 18.3,
  height: 30,
};

interface Props {
  state: GameState;
  onHotspotClick: (id: string, kind?: 'hotspot' | 'dog') => void;
  onHotspotHover: (id: string | null) => void;
  glitter: boolean;
  tessaWalk: UseWalkResult;
  fufuWalk: UseWalkResult;
  /** When true, override TessaSprite's state to 'bark' for the bark
   *  animation window — see triggerBarkAnimation in App.tsx. */
  tessaBarking?: boolean;
  fufuBarking?: boolean;
  onSceneClick?: (x: number, y: number) => void;
  onEditModeChange?: (active: boolean) => void;
  showHotspots?: boolean;
}

export function Scene({
  state,
  onHotspotClick,
  onHotspotHover,
  glitter,
  tessaWalk,
  fufuWalk,
  tessaBarking,
  fufuBarking,
  onSceneClick,
  onEditModeChange,
  showHotspots,
}: Props) {
  const status = useAssetStatus(parkplatzAssets);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [viewportScale, setViewportScale] = useState(1);
  useEffect(() => {
    const node = sceneRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setViewportScale(Math.min(1, node.clientWidth / 800)));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const bgUrl = getAssetUrl(status, 'scene-bg') ?? SCENE_URL;
  const bgOpenUrl = getAssetUrl(status, 'scene-bg-gate-open');
  const [bgError, setBgError] = useState(false);

  useEffect(() => {
    setBgError(false);
    const img = new Image();
    img.onerror = () => setBgError(true);
    img.src = bgUrl;
  }, [bgUrl]);

  const prevGateOpen = useRef(state.gateOpen);
  useEffect(() => {
    if (state.gateOpen && !prevGateOpen.current) {
      if (import.meta.env.DEV) {
        console.log('[Scene] gateOpen FLIPPED to TRUE — playing SFX, gate should swing now');
      }
      audio.playSFX('gate-open');
    }
    prevGateOpen.current = state.gateOpen;
  }, [state.gateOpen]);

  const tessaScale = depthScale(tessaWalk.position.y, parkplatzLevel.depth) * viewportScale;
  const fufuScale = depthScale(fufuWalk.position.y, parkplatzLevel.depth) * viewportScale;

  const activeNpcs = useActiveNpcs(state);

  const visibleHotspots = useMemo(() => {
    return parkplatzLevel.hotspots.filter((h) => {
      if (!h.visibleIf) return true;
      return evaluateVisibility(h.visibleIf, state);
    });
  }, [state]);

  const visibleProps = useMemo(() => {
    return parkplatzLevel.props.filter((p) => {
      if (!p.visibleIf) return true;
      return evaluateVisibility(p.visibleIf, state);
    });
  }, [state]);

  const dogsSorted = [
    { id: 'tessa' as const, y: tessaWalk.position.y, render: () => (
      worldArt('tessa-idle') ? <HeroSprite dog="tessa" walking={tessaWalk.walking} direction={tessaWalk.direction} scale={tessaScale} barkUp={tessaBarking} /> : <TessaSprite
        state={tessaBarking ? 'bark' : tessaWalk.animState}
        scale={tessaScale}
        status={status}
      />
    )},
    { id: 'fufu' as const, y: fufuWalk.position.y, render: () => (
      worldArt('fufu-idle') ? <HeroSprite dog="fufu" walking={fufuWalk.walking} direction={fufuWalk.direction} scale={fufuScale} /> : <FufuSprite
        state={fufuBarking ? 'bark' : fufuWalk.animState}
        scale={fufuScale}
        status={status}
      />
    )},
  ].sort((a, b) => a.y - b.y);

  return (
    <div
      ref={sceneRef}
      className={`scene ${showHotspots ? 'show-hotspots' : ''} ${state.konamiActive ? 'konami' : ''} ${bgError ? 'scene-fallback' : ''}`}
      style={{
        backgroundImage: bgError ? undefined : `url(${bgUrl})`,
      }}
      onClick={(e) => {
        if (!onSceneClick) return;
        const target = e.currentTarget as HTMLDivElement;
        const r = target.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        onSceneClick(x, y);
      }}
    >
      <div className="scene-overlay" />

      {/* Crossfading "open gate" background. Renders behind everything else
       *  except the static scene-bg. When state.gateOpen flips to true, this
       *  layer fades in, hiding the painted gate in scene-bg. Falls back to
       *  the painted gate if the asset is missing. */}
      {bgOpenUrl && (
        <div
          className="scene-bg-open"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${bgOpenUrl})`,
            backgroundSize: '100% 100%',
            backgroundRepeat: 'no-repeat',
            opacity: state.gateOpen ? 1 : 0,
            transition: 'opacity 1100ms ease-in-out',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}

      {state.gateOpen && (
        <div
          className="gate-open-glow"
          style={{
            position: 'absolute',
            left: `${GATE_GEOMETRY.left}%`,
            top: `${GATE_GEOMETRY.top}%`,
            width: `${GATE_GEOMETRY.width}%`,
            height: `${GATE_GEOMETRY.height}%`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      )}

      <Gate
        open={state.gateOpen}
        status={status}
        left={GATE_GEOMETRY.left}
        top={GATE_GEOMETRY.top}
        width={GATE_GEOMETRY.width}
        height={GATE_GEOMETRY.height}
        zIndex={2}
      />


      {state.fellWieseCount > 0 && getAssetUrl(status, 'fx-flauschwiese') && (
        <img className="fluffy-lawn" src={getAssetUrl(status, 'fx-flauschwiese')!} alt="Die Wiese ist jetzt flauschig" />
      )}
      {state.fellWieseCount > 0 && <img src={bgUrl} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 3, pointerEvents: 'none', clipPath: 'polygon(5.7% 57.8%, 10.4% 57%, 10.4% 64.5%, 8.6% 65.2%, 8.6% 70%, 7.7% 70%, 7.7% 65.5%, 5.7% 66%)' }} />}
      <div className="puddle-ripples" aria-hidden="true" />
      <div className="scene-vignette" aria-hidden="true" />
      {getWorldHotspots(state).map(h => <button key={h.id} className={`world-hotspot ${npcArt(h.id) ? 'with-figure' : ''}`} aria-label={h.name} style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%`, zIndex: npcArt(h.id) ? Math.round((h.y + h.h) * 10) : 2 }} onMouseEnter={() => onHotspotHover(h.id)} onMouseLeave={() => onHotspotHover(null)} onClick={e => { e.stopPropagation(); onHotspotClick(h.id); }}>{npcArt(h.id) ? <img src={npcArt(h.id)} alt="" /> : <WorldProp id={h.id} />}<span className="world-target-label">{h.name}</span></button>)}
      {visibleProps.map((prop) => {
        const url = getAssetUrl(status, prop.asset);
        const spec = findSpec(prop.asset, status);
        const baseScale = depthScale(prop.position.y, parkplatzLevel.depth);
        const propScale = baseScale * (spec?.defaultScale ?? 1) * viewportScale;
        const translateY = prop.anchor === 'bottom' ? '-100%' : '-50%';
        return (
          <div
            key={prop.id}
            className={`scene-prop prop-${prop.id}`}
            style={{
              position: 'absolute',
              left: `${prop.position.x}%`,
              top: `${prop.position.y}%`,
              transform: `translate(-50%, ${translateY}) scale(${propScale})`,
              transformOrigin: '50% 100%',
              zIndex: Math.round(prop.position.y * 10),
              pointerEvents: 'none',
            }}
          >
            {url ? (
              <img
                src={url}
                alt=""
                style={{
                  display: 'block',
                  width: 128,
                  height: 128,
                  imageRendering: 'pixelated',
                }}
              />
            ) : (
              <div
                style={{
                  width: 64,
                  height: 64,
                  background: '#d2b04a',
                  border: '2px solid #fff',
                  borderRadius: '50%',
                }}
              />
            )}
          </div>
        );
      })}

      {visibleHotspots.map((h) => {
        if (!h.rect) return null;
        if (['taube', 'anderer-hund', 'passant', 'dackel', 'röchelieu'].includes(h.id)) return null;
        return (
          <div
            key={h.id}
            className="hotspot"
            role="button"
            tabIndex={0}
            aria-label={h.name}
            onFocus={() => onHotspotHover(h.id)}
            onBlur={() => onHotspotHover(null)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onHotspotClick(h.id); } }}
            style={{
              left: `${h.rect.x}%`,
              top: `${h.rect.y}%`,
              width: `${h.rect.w}%`,
              height: `${h.rect.h}%`,
            }}
            onClick={(e) => {
              e.stopPropagation();
              onHotspotClick(h.id);
            }}
            onMouseEnter={() => onHotspotHover(h.id)}
            onMouseLeave={() => onHotspotHover(null)}
          />
        );
      })}

      {activeNpcs.map((activeNpc) => (
        <div key={activeNpc.def.id}>
          <NPCSprite
            id={activeNpc.def.id}
            url={activeNpc.def.id === 'anderer-hund' ? worldArt('npc-mila') ?? getAssetUrl(status, activeNpc.def.spriteAsset) : activeNpc.def.id === 'seniorin-dackel' ? worldArt('npc-seniorin') ?? getAssetUrl(status, activeNpc.def.spriteAsset) : getAssetUrl(status, activeNpc.def.spriteAsset)}
            spec={findSpec(activeNpc.def.spriteAsset, status)}
            position={activeNpc.position}
            depth={parkplatzLevel.depth}
            viewportScale={viewportScale}
            speech={activeNpc.speech}
            flipped={activeNpc.flipped}
            floatFrom={activeNpc.def.float ? activeNpc.def.spawnPoint : undefined}
            floatTo={activeNpc.def.float ? activeNpc.def.exitPoint : undefined}
            floatDurationMs={
              activeNpc.def.float ? activeNpc.def.floatDurationMs : undefined
            }
            onPick={
              () => onHotspotClick(npcTarget(activeNpc.def.id), 'hotspot')
            }
            onHover={
              (over) => onHotspotHover(over ? npcTarget(activeNpc.def.id) : null)
            }
            fallbackLabel={activeNpc.def.id === 'anderer-hund' ? 'Mila, Karims Schäferhündin' : parkplatzLevel.hotspots.find((h) => h.id === npcTarget(activeNpc.def.id))?.name}
          />
          {activeNpc.def.id === 'anderer-hund' && worldArt('npc-karim') && <img className="karim-companion" src={worldArt('npc-karim')} alt="Karim begleitet Mila" />}
          {activeNpc.def.companions?.map((comp, i) => {
            const compSpec = findSpec(comp.spriteAsset, status);
            const effectiveSpec = compSpec
              ? { ...compSpec, defaultScale: comp.defaultScale ?? compSpec.defaultScale }
              : undefined;
            return (
              <NPCSprite
                key={`comp-${i}-${comp.spriteAsset}`}
                id={comp.spriteAsset}
                url={getAssetUrl(status, comp.spriteAsset)}
                spec={effectiveSpec}
                position={{
                  x: activeNpc.position.x + comp.offset.x,
                  y: activeNpc.position.y + comp.offset.y,
                }}
                depth={parkplatzLevel.depth}
                viewportScale={viewportScale}
                flipped={comp.flipped ?? activeNpc.flipped}
              />
            );
          })}
        </div>
      ))}

      {dogsSorted.map((dog) => {
        const pos = dog.id === 'tessa' ? tessaWalk.position : fufuWalk.position;
        const scale = dog.id === 'tessa' ? tessaScale : fufuScale;
        const isActive = state.activeDog === dog.id;
        return (
          <div key={dog.id}>
            <div
              style={{
                position: 'absolute',
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                zIndex: Math.round(pos.y * 10) + (isActive ? 1 : 0),
                filter: isActive ? 'none' : 'brightness(0.85) saturate(0.7)',
                opacity: isActive ? 1 : 0.85,
                pointerEvents: 'none',
              }}
            >
              {dog.render()}
            </div>
            {!isActive && (
              <div
                className="dog-hitbox"
                role="button" tabIndex={0} aria-label={dog.id === 'tessa' ? 'Tessa ansprechen' : 'Fufu ansprechen'}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onHotspotClick(dog.id, 'dog'); } }}
                style={{
                  position: 'absolute',
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  width: `${110 * scale}px`,
                  height: `${110 * scale}px`,
                  transform: 'translate(-50%, -100%)',
                  cursor: 'pointer',
                  zIndex: Math.round(pos.y * 10) + 2,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onHotspotClick(dog.id, 'dog');
                }}
                onMouseEnter={() => onHotspotHover(dog.id)}
                onMouseLeave={() => onHotspotHover(null)}
              />
            )}
          </div>
        );
      })}

      {getAssetUrl(status, 'scene-foreground-occlusion') && parkplatzLevel.occluders.map((occluder) => (
        <img key={occluder.id} src={getAssetUrl(status, 'scene-foreground-occlusion')!} alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none',
            zIndex: Math.round(occluder.baselineY * 10),
            clipPath: `polygon(${occluder.polygon.map((p) => `${p.x}% ${p.y}%`).join(',')})` }} />
      ))}
      {import.meta.env.DEV && new URLSearchParams(location.search).has('debug') && (
        <HotspotEditor scene={parkplatzLevel} onEditModeChange={onEditModeChange} />
      )}
      <AssetStatusOverlay status={status} />

      {glitter && <div className="glitter-layer" />}
      {state.bergvogelfedernShown && (
        <div className="bergvogelfedern">Bergvogelfedern</div>
      )}

      {state.narration && (
        <div className="narrator-overlay" role="status" aria-live="polite">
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

interface ActiveNpc {
  def: NPCEventDefinition;
  position: Point;
  speech?: string;
  flipped?: boolean;
}

function npcTarget(id: string): string {
  return ({ 'röchelieu-arrives': 'röchelieu', 'passant-becher': 'passant', 'seniorin-dackel': 'dackel' } as Record<string, string>)[id] ?? id;
}

function useActiveNpcs(state: GameState): ActiveNpc[] {
  return useMemo(() => {
    const ids: string[] = [];
    if (state.currentRandomEvent) ids.push(state.currentRandomEvent.id);
    if (state.questStage === 2) {
      if (!state.taubeDistracted) ids.push('taube');
      if (!state.normalDuelWon) ids.push('anderer-hund');
    }
    return [...new Set(ids)].flatMap((id) => {
      const def = parkplatzLevel.npcEvents.find((e) => e.id === id);
      return def ? [{ def, position: def.pauseAt ?? def.spawnPoint,
        flipped: def.exitPoint.x < def.spawnPoint.x, speech: def.speech?.[0]?.text }] : [];
    });
  }, [state.currentRandomEvent, state.questStage, state.taubeDistracted, state.normalDuelWon]);
}

function findSpec(spriteAsset: string, status: ReturnType<typeof useAssetStatus>) {
  if (!status) return undefined;
  const entry = parkplatzAssets.entries.find((e) => e.key === spriteAsset);
  return entry?.sprite;
}

function evaluateVisibility(expr: string, state: GameState): boolean {
  if (expr.includes('===')) {
    const [left, right] = expr.split('===').map((s) => s.trim());
    if (left === 'currentRandomEvent.id') {
      if (right === 'taube') return state.questStage === 2 && !state.taubeDistracted;
      if (right === 'anderer-hund') return state.questStage === 2 && !state.normalDuelWon;
      return state.currentRandomEvent?.id === right;
    }
  }
  if (expr === 'röchelieuActive') return state.röchelieuActive && !state.röchelieuDefeated;
  if (expr === 'knochenVisible') return state.knochenVisible;
  return true;
}
