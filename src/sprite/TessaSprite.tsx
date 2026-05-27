import { DogAnimState } from '../types';
import { AssetStatus } from '../scene/AssetManifest';
import { resolveDogSprite } from './dogAssetResolver';
import './dog-sprite.css';

interface Props {
  state: DogAnimState;
  scale?: number;
  status?: AssetStatus | null;
}

const FUR = '#c69152';
const FUR_DARK = '#9c6634';
const FUR_LIGHT = '#e8b888';
const BLESS = '#f5e4c4';
const SNOUT = '#3a2820';
const OUTLINE = '#1a0f08';

/** Tessa is a larger dog than Fufu — render her 25% larger so the size
 *  difference between the two characters reads correctly. */
const TESSA_SIZE_MULTIPLIER = 1.25;

export function TessaSprite({ state, scale = 1, status }: Props) {
  const { url, flip } = resolveDogSprite('tessa', state, status ?? null);
  // .flipped wrapper class drives CSS scaleX(-1) on .dog-svg (used for both <img> and <svg>).
  // For PNG: flip == true when we mirror walk-right asset for walk-left state.
  // For SVG fallback: preserve legacy behavior (flip = state === 'walk-left').
  const flippedClass = url ? flip : state === 'walk-left';
  const effectiveScale = scale * TESSA_SIZE_MULTIPLIER;

  return (
    <div
      className={`dog-sprite tessa-sprite state-${state} ${flippedClass ? 'flipped' : ''}`}
      style={{ transform: `translate(-50%, -100%) scale(${effectiveScale})` }}
    >
      {url ? (
        <img
          src={url}
          alt="Tessa"
          className="dog-svg"
          draggable={false}
          style={{
            width: 120,
            height: 120,
            imageRendering: 'pixelated',
            pointerEvents: 'none',
          }}
        />
      ) : (
        <svg viewBox="0 0 100 100" className="dog-svg" width="120" height="120">
          <ellipse cx="50" cy="96" rx="28" ry="3" fill="rgba(0,0,0,0.3)" />

          {state === 'walk-up' || state === 'walk-down' ? (
            <TessaFrontBack state={state} />
          ) : (
            <TessaSide state={state} />
          )}
        </svg>
      )}
    </div>
  );
}

function TessaSide({ state }: { state: DogAnimState }) {
  return (
    <g className="tessa-side">
      <g className="legs back-legs">
        <rect x="58" y="65" width="9" height="25" rx="3" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
        <rect x="68" y="65" width="9" height="25" rx="3" fill={FUR} stroke={OUTLINE} strokeWidth="2" />
      </g>
      <g className="legs front-legs">
        <rect x="22" y="65" width="9" height="25" rx="3" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
        <rect x="32" y="65" width="9" height="25" rx="3" fill={FUR} stroke={OUTLINE} strokeWidth="2" />
      </g>

      <ellipse cx="50" cy="58" rx="34" ry="20" fill={FUR} stroke={OUTLINE} strokeWidth="2.5" />
      <ellipse cx="58" cy="68" rx="14" ry="9" fill={BLESS} opacity="0.85" />

      <path
        className="tail"
        d="M 80 50 Q 95 38 92 22"
        stroke={OUTLINE}
        strokeWidth="2.5"
        fill="none"
      />
      <path
        d="M 80 50 Q 95 38 92 22"
        stroke={FUR_LIGHT}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      <ellipse cx="22" cy="48" rx="20" ry="17" fill={FUR} stroke={OUTLINE} strokeWidth="2.5" />
      <path d="M 5 38 Q 0 38 4 58 Q 12 50 16 42 Z" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />

      <ellipse cx="10" cy="54" rx="10" ry="7" fill={SNOUT} stroke={OUTLINE} strokeWidth="1.5" />
      <ellipse cx="6" cy="52" rx="2" ry="2.5" fill={OUTLINE} />

      <circle cx="18" cy="44" r="2.2" fill={OUTLINE} />
      <circle cx="18.5" cy="43.5" r="0.7" fill="white" />

      {state === 'bark' && (
        <ellipse cx="6" cy="56" rx="4" ry="3" fill="#cc4444" stroke={OUTLINE} strokeWidth="1.5" />
      )}
    </g>
  );
}

function TessaFrontBack({ state }: { state: DogAnimState }) {
  const back = state === 'walk-up';
  return (
    <g className="tessa-frontback">
      <g className="legs">
        <rect x="32" y="72" width="9" height="20" rx="3" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
        <rect x="59" y="72" width="9" height="20" rx="3" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
      </g>
      <ellipse cx="50" cy="65" rx="28" ry="22" fill={FUR} stroke={OUTLINE} strokeWidth="2.5" />
      {!back && (
        <ellipse cx="50" cy="78" rx="14" ry="9" fill={BLESS} opacity="0.85" />
      )}
      <ellipse cx="50" cy="42" rx="22" ry="18" fill={FUR} stroke={OUTLINE} strokeWidth="2.5" />
      {back ? (
        <>
          <path d="M 32 30 Q 28 28 34 44 Q 40 38 42 32 Z" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
          <path d="M 68 30 Q 72 28 66 44 Q 60 38 58 32 Z" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
          <path
            d="M 50 22 Q 62 10 58 0"
            stroke={FUR_LIGHT}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ) : (
        <>
          <path d="M 32 32 Q 28 30 34 48 Q 40 42 42 36 Z" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
          <path d="M 68 32 Q 72 30 66 48 Q 60 42 58 36 Z" fill={FUR_DARK} stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="50" cy="50" rx="11" ry="7" fill={SNOUT} stroke={OUTLINE} strokeWidth="1.5" />
          <ellipse cx="50" cy="48" rx="2" ry="2.5" fill={OUTLINE} />
          <circle cx="42" cy="40" r="2.2" fill={OUTLINE} />
          <circle cx="58" cy="40" r="2.2" fill={OUTLINE} />
          <circle cx="42.5" cy="39.5" r="0.7" fill="white" />
          <circle cx="58.5" cy="39.5" r="0.7" fill="white" />
        </>
      )}
    </g>
  );
}
