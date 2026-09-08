import { useEffect, useState } from 'react';
import { DepthAnchors, Point, SpriteSpec } from '../types';
import { depthScale } from '../walkbox';

interface Props {
  id: string;
  url: string | null;
  spec?: SpriteSpec;
  position: Point;
  depth: DepthAnchors;
  viewportScale?: number;
  flipped?: boolean;
  speech?: string;
  fallbackLabel?: string;
  // Float-Mode: NPC gleitet linear von floatFrom zu floatTo über floatDurationMs.
  // Wenn gesetzt, wird `position` ignoriert; der Sprite ist klickbar wenn onPick gesetzt.
  floatFrom?: Point;
  floatTo?: Point;
  floatDurationMs?: number;
  onPick?: () => void;
  onHover?: (over: boolean) => void;
}

export function NPCSprite({
  id,
  url,
  spec,
  position,
  depth,
  viewportScale = 1,
  flipped,
  speech,
  fallbackLabel,
  floatFrom,
  floatTo,
  floatDurationMs,
  onPick,
  onHover,
}: Props) {
  const floating = !!(floatFrom && floatTo && floatDurationMs);

  // Float-State: initial bei floatFrom, dann via Transition zu floatTo
  const [floatPos, setFloatPos] = useState<Point>(
    floating ? floatFrom! : position,
  );
  useEffect(() => {
    if (!floating) return;
    // Initial-Position setzen, dann im nächsten Frame zum Ziel — sonst skippt die Transition
    setFloatPos(floatFrom!);
    const rafId = requestAnimationFrame(() => {
      setFloatPos(floatTo!);
    });
    return () => cancelAnimationFrame(rafId);
  }, [floating, floatFrom?.x, floatFrom?.y, floatTo?.x, floatTo?.y, floatDurationMs]);

  const effectivePos = floating ? floatPos : position;
  const scale = depthScale(effectivePos.y, depth) * (spec?.defaultScale ?? 1) * viewportScale;
  const label = fallbackLabel ?? id.replace(/-/g, ' ').toUpperCase();

  // Bei Float: Lauf-Richtung aus spawn→exit, nicht aus flipped-Prop
  const effectiveFlipped = floating
    ? floatTo!.x < floatFrom!.x
    : flipped;
  // The cyclist source faces left; the other NPC originals face right.
  const flipStyle = (id === 'fahrradfahrer' ? !effectiveFlipped : effectiveFlipped) ? 'scaleX(-1)' : '';

  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    left: `${effectivePos.x}%`,
    top: `${effectivePos.y}%`,
    transform: `translate(-50%, -100%) scale(${scale})`,
    transformOrigin: '50% 100%',
    pointerEvents: onPick ? 'auto' : 'none',
    cursor: onPick ? 'pointer' : 'default',
    zIndex: Math.round(effectivePos.y * 10),
    transition: floating
      ? `left ${floatDurationMs}ms linear, top ${floatDurationMs}ms linear`
      : undefined,
  };

  return (
    <div
      className={`npc-sprite ${floating ? 'npc-floating' : ''}`}
      role={onPick ? 'button' : undefined}
      tabIndex={onPick ? 0 : undefined}
      aria-label={onPick ? label : undefined}
      onKeyDown={(e) => { if (onPick && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); onPick(); } }}
      style={containerStyle}
      onClick={
        onPick
          ? (e) => {
              e.stopPropagation();
              onPick();
            }
          : undefined
      }
      onMouseEnter={onHover ? () => onHover(true) : undefined}
      onMouseLeave={onHover ? () => onHover(false) : undefined}
    >
      {url ? (
        <img
          src={url}
          alt={label}
          draggable={false}
          style={{
            display: 'block',
            width: 128,
            height: 128,
            objectFit: 'contain',
            objectPosition: 'center bottom',
            imageRendering: 'pixelated',
            transform: flipStyle,
            pointerEvents: 'none',
          }}
        />
      ) : (
        <div
          style={{
            width: 100,
            height: 100,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.45)',
            border: '2px dashed rgba(255,255,255,0.5)',
            color: '#fff',
            fontFamily: 'VT323, monospace',
            fontSize: 18,
            padding: 4,
            textAlign: 'center',
            borderRadius: 4,
          }}
        >
          {label}
        </div>
      )}
      {speech && (
        <div
          style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255,255,255,0.92)',
            color: '#222',
            padding: '4px 8px',
            borderRadius: 4,
            border: '2px solid #000',
            fontFamily: 'VT323, monospace',
            fontSize: 14,
            whiteSpace: 'nowrap',
            marginBottom: 8,
            pointerEvents: 'none',
          }}
        >
          {speech}
        </div>
      )}
    </div>
  );
}
