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
}: Props) {
  const status = useAssetStatus(parkplatzAssets);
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

  const tessaScale = depthScale(tessaWalk.position.y, parkplatzLevel.depth);
  const fufuScale = depthScale(fufuWalk.position.y, parkplatzLevel.depth);

  const activeNpc = useActiveNpc(state);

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
      <TessaSprite
        state={tessaBarking ? 'bark' : tessaWalk.animState}
        scale={tessaScale}
        status={status}
      />
    )},
    { id: 'fufu' as const, y: fufuWalk.position.y, render: () => (
      <FufuSprite
        state={fufuBarking ? 'bark' : fufuWalk.animState}
        scale={fufuScale}
        status={status}
      />
    )},
  ].sort((a, b) => a.y - b.y);

  return (
    <div
      className={`scene ${state.konamiActive ? 'konami' : ''} ${bgError ? 'scene-fallback' : ''}`}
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


      {visibleProps.map((prop) => {
        const url = getAssetUrl(status, prop.asset);
        const spec = findSpec(prop.asset, status);
        const baseScale = depthScale(prop.position.y, parkplatzLevel.depth);
        const propScale = baseScale * (spec?.defaultScale ?? 1);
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
                alt={prop.id}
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
        return (
          <div
            key={h.id}
            className="hotspot"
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

      {activeNpc && (
        <>
          <NPCSprite
            id={activeNpc.def.id}
            url={getAssetUrl(status, activeNpc.def.spriteAsset)}
            spec={findSpec(activeNpc.def.spriteAsset, status)}
            position={activeNpc.position}
            depth={parkplatzLevel.depth}
            speech={activeNpc.speech}
            flipped={activeNpc.flipped}
            floatFrom={activeNpc.def.float ? activeNpc.def.spawnPoint : undefined}
            floatTo={activeNpc.def.float ? activeNpc.def.exitPoint : undefined}
            floatDurationMs={
              activeNpc.def.float ? activeNpc.def.floatDurationMs : undefined
            }
            onPick={
              activeNpc.def.float
                ? () => onHotspotClick(activeNpc.def.id, 'hotspot')
                : undefined
            }
            onHover={
              activeNpc.def.float
                ? (over) => onHotspotHover(over ? activeNpc.def.id : null)
                : undefined
            }
          />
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
                flipped={comp.flipped ?? activeNpc.flipped}
              />
            );
          })}
        </>
      )}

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

      {import.meta.env.DEV && (
        <HotspotEditor scene={parkplatzLevel} onEditModeChange={onEditModeChange} />
      )}
      <AssetStatusOverlay status={status} />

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

interface ActiveNpc {
  def: NPCEventDefinition;
  position: Point;
  speech?: string;
  flipped?: boolean;
}

function useActiveNpc(state: GameState): ActiveNpc | null {
  return useMemo(() => {
    const evt = state.currentRandomEvent;
    if (!evt) return null;
    const def = parkplatzLevel.npcEvents.find((e) => e.id === evt.id);
    if (!def) return null;
    const position = def.pauseAt ?? def.spawnPoint;
    const flipped = def.exitPoint.x < def.spawnPoint.x;
    const speech = def.speech?.[0]?.text;
    return { def, position, speech, flipped };
  }, [state.currentRandomEvent]);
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
      return state.currentRandomEvent?.id === right;
    }
  }
  if (expr === 'röchelieuActive') return state.röchelieuActive;
  if (expr === 'knochenVisible') return state.knochenVisible;
  return true;
}
