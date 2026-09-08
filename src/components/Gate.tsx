import { useEffect } from 'react';
import { AssetStatus, getAssetUrl } from '../scene/AssetManifest';

interface GateProps {
  open: boolean;
  status: AssetStatus | null;
  left: number;
  top: number;
  width: number;
  height: number;
  zIndex?: number;
}

export function Gate({
  open,
  status,
  left,
  top,
  width,
  height,
  zIndex = 2,
}: GateProps) {
  const pngLeft = getAssetUrl(status, 'gate-left');
  const pngRight = getAssetUrl(status, 'gate-right');
  const debug = import.meta.env.DEV && new URLSearchParams(location.search).has('debug');

  useEffect(() => {
    if (debug) {
      console.log(
        `[Gate] render: open=${open}, pngLeft=${pngLeft ? 'yes' : 'no'}, pngRight=${pngRight ? 'yes' : 'no'}`,
      );
    }
  }, [open, pngLeft, pngRight, debug]);

  // Note: perspective, transform-style, transform-origin, transition and the
  // rotateY-on-open are all in styles.css (.gate-root, .gate-half, .gate-root-open).
  // Inline styles are kept to a minimum so the browser actually sees a stable
  // initial state, which is required for CSS transitions to fire.
  return (
    <div
      className={`gate-root ${open ? 'gate-root-open' : ''}`}
      style={{
        position: 'absolute',
        left: `${left}%`,
        top: `${top}%`,
        width: `${width}%`,
        height: `${height}%`,
        pointerEvents: 'none',
        zIndex,
        outline: debug ? '2px dashed magenta' : undefined,
      }}
    >
      <div className="gate-half gate-half-left">
        {pngLeft ? (
          <img
            src={pngLeft}
            alt=""
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              imageRendering: 'pixelated',
            }}
          />
        ) : (
          <GateHalfSvg side="left" />
        )}
      </div>

      <div className="gate-half gate-half-right">
        {pngRight ? (
          <img
            src={pngRight}
            alt=""
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              imageRendering: 'pixelated',
            }}
          />
        ) : (
          <GateHalfSvg side="right" />
        )}
      </div>
    </div>
  );
}

interface SvgProps {
  side: 'left' | 'right';
}

function GateHalfSvg({ side }: SvgProps) {
  return (
    <svg
      viewBox="0 0 256 1024"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        transform: side === 'right' ? 'scaleX(-1)' : undefined,
      }}
    >
      <g
        fill="#0c0a08"
        stroke="#0c0a08"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 4 188 Q 4 56, 132 56 L 256 56 L 256 188 Z" />

        <path
          d="M 28 178 Q 36 122, 82 122 Q 110 122, 110 152"
          fill="none"
          strokeWidth={5}
        />
        <path
          d="M 132 178 Q 132 96, 78 96"
          fill="none"
          strokeWidth={5}
        />
        <path
          d="M 184 178 Q 206 124, 238 138"
          fill="none"
          strokeWidth={5}
        />
        <circle cx="110" cy="152" r="6" />
        <circle cx="186" cy="142" r="5" />

        <rect x="0" y="186" width="256" height="14" />

        <polygon points="20,176 28,194 12,194" />
        <polygon points="65,176 73,194 57,194" />
        <polygon points="110,176 118,194 102,194" />
        <polygon points="155,176 163,194 147,194" />
        <polygon points="200,176 208,194 192,194" />
        <polygon points="245,176 253,194 237,194" />

        <rect x="20" y="200" width="8" height="660" />
        <rect x="65" y="200" width="8" height="660" />
        <rect x="110" y="200" width="8" height="660" />
        <rect x="155" y="200" width="8" height="660" />
        <rect x="200" y="200" width="8" height="660" />
        <rect x="245" y="200" width="8" height="660" />

        <circle cx="128" cy="510" r="16" fill="none" strokeWidth={5} />
        <line
          x1="28"
          y1="510"
          x2="112"
          y2="510"
          stroke="#0c0a08"
          strokeWidth={3}
        />
        <line
          x1="144"
          y1="510"
          x2="253"
          y2="510"
          stroke="#0c0a08"
          strokeWidth={3}
        />

        <rect x="0" y="860" width="256" height="14" />

        <rect x="20" y="874" width="8" height="22" />
        <rect x="65" y="874" width="8" height="22" />
        <rect x="110" y="874" width="8" height="22" />
        <rect x="155" y="874" width="8" height="22" />
        <rect x="200" y="874" width="8" height="22" />
        <rect x="245" y="874" width="8" height="22" />

        <rect x="0" y="994" width="256" height="22" />
      </g>
    </svg>
  );
}
