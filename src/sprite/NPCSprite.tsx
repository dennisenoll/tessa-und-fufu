import { DepthAnchors, NPCEventDefinition, Point, SpriteSpec } from '../types';
import { depthScale } from '../walkbox';

interface Props {
  event: NPCEventDefinition;
  url: string | null;
  spec?: SpriteSpec;
  position: Point;
  depth: DepthAnchors;
  flipped?: boolean;
  speech?: string;
  fallbackLabel?: string;
}

export function NPCSprite({
  event,
  url,
  spec,
  position,
  depth,
  flipped,
  speech,
  fallbackLabel,
}: Props) {
  const scale = depthScale(position.y, depth) * (spec?.defaultScale ?? 1);
  const label = fallbackLabel ?? event.id.replace(/-/g, ' ').toUpperCase();
  const flipStyle = flipped ? 'scaleX(-1)' : '';
  return (
    <div
      className="npc-sprite"
      style={{
        position: 'absolute',
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -100%) scale(${scale})`,
        transformOrigin: '50% 100%',
        pointerEvents: 'none',
        zIndex: Math.round(position.y * 10),
      }}
    >
      {url ? (
        <img
          src={url}
          alt={label}
          style={{
            display: 'block',
            width: 128,
            height: 128,
            imageRendering: 'pixelated',
            transform: flipStyle,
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
