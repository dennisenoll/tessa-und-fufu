import { AssetManifest, AssetManifestEntry } from '../../types';

const assetUrls = import.meta.glob<string>(
  ['../../assets/*.{png,svg,webp}', '!../../assets/scene-bg.png', '!../../assets/scene-bg-gate-open.png', '!../../assets/fx-flauschwiese.png', '!../../assets/title-higgsfield.webp', '!../../assets/*checker.png', '!../../assets/title-higgsfield.png', '!../../assets/item-hybrid.png'],
  { eager: true, query: '?url', import: 'default' },
);

export function resolveAssetUrl(filename: string): string | null {
  const key = `../../assets/${filename}`;
  return assetUrls[key] ?? null;
}

const entries: AssetManifestEntry[] = [
  {
    key: 'scene-bg',
    path: 'scene-bg.webp',
    kind: 'background',
    required: true,
    fallback: 'hide',
  },
  {
    // Variant of scene-bg painted WITHOUT the gate — what the player sees
    // when the gate is open. Renders as a crossfading overlay on top of
    // scene-bg, opacity gated by state.gateOpen. Optional: if missing, the
    // game falls back to the static gate-in-bg look.
    key: 'scene-bg-gate-open',
    path: 'scene-bg-gate-open.webp',
    kind: 'background',
    required: false,
    fallback: 'hide',
  },

  {
    key: 'item-tessa-fell',
    path: 'item-tessa-fell.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-fufu-blick',
    path: 'item-fufu-blick.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-leckerli',
    path: 'item-leckerli.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-kotbeutel',
    path: 'item-kotbeutel.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-stock',
    path: 'item-stock.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-socke',
    path: 'item-socke.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-becher',
    path: 'item-becher.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-mopsorden',
    path: 'item-mopsorden.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-stock-socken-hybrid',
    path: 'item-stock-socken-hybrid.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },
  {
    key: 'item-knochen',
    path: 'item-knochen.png',
    kind: 'item-icon',
    required: false,
    fallback: 'svg-placeholder',
  },

  ...npcEntry('npc-jogger', { defaultScale: 1.8 }),
  ...npcEntry('npc-radfahrer', { defaultScale: 1.8 }),
  ...npcEntry('npc-passant', { defaultScale: 1.8 }),
  ...npcEntry('npc-seniorin', { defaultScale: 1.8 }),
  ...npcEntry('npc-dackel'),
  ...npcEntry('npc-labrador'),
  ...npcEntry('npc-postbote', { defaultScale: 1.8 }),
  ...npcEntry('npc-kind', { defaultScale: 1.5 }),
  ...npcEntry('npc-taube'),
  ...npcEntry('npc-fremderhund'),
  ...npcEntry('npc-roechelieu', { defaultScale: 1.5 }),

  {
    key: 'prop-knochen',
    path: 'prop-knochen.png',
    kind: 'prop',
    required: false,
    fallback: 'svg-placeholder',
    sprite: { anchorX: 0.5, anchorY: 1.0, defaultScale: 0.75 },
  },
  {
    key: 'prop-kaffeebecher-dropped',
    path: 'prop-kaffeebecher-dropped.png',
    kind: 'prop',
    required: false,
    fallback: 'hide',
    sprite: { anchorX: 0.5, anchorY: 0.8, defaultScale: 1.0 },
  },
  {
    key: 'prop-mysterioese-socke',
    path: 'prop-mysterioese-socke.png',
    kind: 'prop',
    required: false,
    fallback: 'hide',
    sprite: { anchorX: 0.5, anchorY: 0.8, defaultScale: 1.0 },
  },

  {
    key: 'fx-flauschwiese',
    path: 'fx-flauschwiese.webp',
    kind: 'fx',
    required: false,
    fallback: 'hide',
  },
  {
    key: 'scene-foreground-occlusion',
    path: 'scene-foreground-occlusion.png',
    kind: 'occlusion',
    required: false,
    fallback: 'hide',
  },

  {
    key: 'gate-left',
    path: 'gate-left.png',
    kind: 'gate',
    required: false,
    fallback: 'hide',
  },
  {
    key: 'gate-right',
    path: 'gate-right.png',
    kind: 'gate',
    required: false,
    fallback: 'hide',
  },

  ...dogEntry('tessa-idle'),
  ...dogEntry('tessa-walk-right'),
  ...dogEntry('tessa-walk-up'),
  ...dogEntry('tessa-walk-down'),
  ...dogEntry('tessa-bark'),
  ...dogEntry('fufu-idle'),
  ...dogEntry('fufu-walk-right'),
  ...dogEntry('fufu-walk-up'),
  ...dogEntry('fufu-walk-down'),
  ...dogEntry('fufu-bark'),
];

function npcEntry(
  key: string,
  overrides: Partial<{ defaultScale: number; frameCount: number }> = {},
): AssetManifestEntry[] {
  return [
    {
      key,
      path: `${key}.png`,
      kind: 'npc-sprite',
      required: false,
      fallback: 'svg-placeholder',
      sprite: {
        anchorX: 0.5,
        anchorY: 1.0,
        defaultScale: overrides.defaultScale ?? 1.0,
        frameCount: overrides.frameCount,
        frameDurationMs: 200,
      },
    },
  ];
}

function dogEntry(key: string): AssetManifestEntry[] {
  return [
    {
      key,
      path: `${key}.png`,
      kind: 'dog-sprite',
      required: false,
      fallback: 'svg-placeholder',
      sprite: {
        anchorX: 0.5,
        anchorY: 1.0,
        defaultScale: 1.0,
      },
    },
  ];
}

export const parkplatzAssets: AssetManifest = {
  scene: 'parkplatz',
  entries,
};
