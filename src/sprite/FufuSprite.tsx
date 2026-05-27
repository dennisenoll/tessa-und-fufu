import { DogAnimState } from '../types';
import { AssetStatus } from '../scene/AssetManifest';
import { resolveDogSprite } from './dogAssetResolver';
import './dog-sprite.css';

interface Props {
  state: DogAnimState;
  scale?: number;
  status?: AssetStatus | null;
}

const FUR = '#e8d4a8';
const FUR_DARK = '#b89668';
const FUR_LIGHT = '#f5e8c8';
const MASK = '#6a4a30';
const SNOUT = '#2a1810';
const OUTLINE = '#1a0f08';

export function FufuSprite({ state, scale = 1, status }: Props) {
  const { url, flip } = resolveDogSprite('fufu', state, status ?? null);
  // Same flip semantics as TessaSprite: PNG path uses resolver flip,
  // SVG fallback preserves legacy behavior (state === 'walk-left').
  const flippedClass = url ? flip : state === 'walk-left';

  return (
    <div
      className={`dog-sprite fufu-sprite state-${state} ${flippedClass ? 'flipped' : ''}`}
      style={{ transform: `translate(-50%, -100%) scale(${scale})` }}
    >
      {url ? (
        <img
          src={url}
          alt="Fufu"
          className="dog-svg"
          draggable={false}
          style={{
            width: 110,
            height: 110,
            imageRendering: 'pixelated',
            pointerEvents: 'none',
          }}
        />
      ) : (
        <svg viewBox="0 0 100 100" className="dog-svg" width="110" height="110">
          <ellipse cx="50" cy="96" rx="24" ry="3" fill="rgba(0,0,0,0.3)" />

          {state === 'walk-up' || state === 'walk-down' ? (
            <FufuFrontBack state={state} />
          ) : (
            <FufuSide state={state} />
          )}
        </svg>
      )}
    </div>
  );
}

function FufuSide({ state }: { state: DogAnimState }) {
  return (
    <g className="fufu-side">
      <g className="legs back-legs">
        <rect x="58" y="68" width="7" height="22" rx="2.5" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
        <rect x="67" y="68" width="7" height="22" rx="2.5" fill={FUR} stroke={OUTLINE} strokeWidth="2" />
      </g>
      <g className="legs front-legs">
        <rect x="26" y="68" width="7" height="22" rx="2.5" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
        <rect x="35" y="68" width="7" height="22" rx="2.5" fill={FUR} stroke={OUTLINE} strokeWidth="2" />
      </g>

      <ellipse cx="50" cy="60" rx="30" ry="16" fill={FUR} stroke={OUTLINE} strokeWidth="2.5" />
      <ellipse cx="56" cy="68" rx="12" ry="6" fill={FUR_LIGHT} opacity="0.9" />

      <path
        className="tail curled-tail"
        d="M 78 52 Q 92 42 88 30 Q 82 26 80 35"
        stroke={OUTLINE}
        strokeWidth="2.5"
        fill="none"
      />
      <path
        d="M 78 52 Q 92 42 88 30 Q 82 26 80 35"
        stroke={FUR_LIGHT}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      <ellipse cx="22" cy="48" rx="17" ry="15" fill={FUR} stroke={OUTLINE} strokeWidth="2.5" />

      <path d="M 14 32 L 8 18 L 20 30 Z" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 14 32 L 8 18 L 20 30 Z" fill={FUR} opacity="0.5" />

      <ellipse cx="22" cy="55" rx="14" ry="5" fill={MASK} opacity="0.7" />

      <ellipse cx="9" cy="54" rx="9" ry="6" fill={SNOUT} stroke={OUTLINE} strokeWidth="1.5" />
      <ellipse cx="5" cy="52" rx="2" ry="2.5" fill={OUTLINE} />

      <ellipse cx="18" cy="44" rx="1.8" ry="2.5" fill={OUTLINE} />
      <circle cx="18.5" cy="43.5" r="0.6" fill="white" />

      {state === 'bark' && (
        <ellipse cx="5" cy="56" rx="3.5" ry="2.5" fill="#cc4444" stroke={OUTLINE} strokeWidth="1.5" />
      )}
    </g>
  );
}

function FufuFrontBack({ state }: { state: DogAnimState }) {
  const back = state === 'walk-up';
  return (
    <g className="fufu-frontback">
      <g className="legs">
        <rect x="35" y="74" width="7" height="18" rx="2.5" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
        <rect x="58" y="74" width="7" height="18" rx="2.5" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
      </g>
      <ellipse cx="50" cy="65" rx="24" ry="18" fill={FUR} stroke={OUTLINE} strokeWidth="2.5" />
      {!back && (
        <ellipse cx="50" cy="76" rx="11" ry="7" fill={FUR_LIGHT} opacity="0.9" />
      )}
      <ellipse cx="50" cy="42" rx="18" ry="16" fill={FUR} stroke={OUTLINE} strokeWidth="2.5" />
      <path d="M 36 28 L 30 14 L 42 26 Z" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 64 28 L 70 14 L 58 26 Z" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
      {back ? (
        <path
          d="M 50 22 Q 60 12 56 4 Q 50 8 54 14"
          stroke={FUR_LIGHT}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      ) : (
        <>
          <ellipse cx="50" cy="48" rx="14" ry="4" fill={MASK} opacity="0.6" />
          <ellipse cx="50" cy="52" rx="10" ry="6" fill={SNOUT} stroke={OUTLINE} strokeWidth="1.5" />
          <ellipse cx="50" cy="50" rx="2" ry="2.5" fill={OUTLINE} />
          <ellipse cx="42" cy="40" rx="1.8" ry="2.5" fill={OUTLINE} />
          <ellipse cx="58" cy="40" rx="1.8" ry="2.5" fill={OUTLINE} />
          <circle cx="42.5" cy="39.5" r="0.6" fill="white" />
          <circle cx="58.5" cy="39.5" r="0.6" fill="white" />
        </>
      )}
    </g>
  );
}
