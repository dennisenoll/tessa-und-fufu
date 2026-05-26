import { SceneDefinition } from '../../types';
import { parkplatzAssets } from './assets';
import { parkplatzHotspots, parkplatzDynamicHotspots } from './hotspots';
import { parkplatzEvents } from './events';
import { parkplatzQuestHooks } from './quest';

export const parkplatzLevel: SceneDefinition = {
  id: 'parkplatz',
  title: 'Vor dem Park',
  assets: {
    background: 'scene-bg',
  },
  size: { width: 1920, height: 1080, aspect: '16:9' },

  walkboxes: [
    [
      { x: 0, y: 62 },
      { x: 100, y: 62 },
      { x: 100, y: 100 },
      { x: 0, y: 100 },
    ],
    [
      { x: 0, y: 38 },
      { x: 30, y: 38 },
      { x: 30, y: 62 },
      { x: 0, y: 62 },
    ],
  ],

  blockedAreas: [
    [
      { x: 22, y: 47 },
      { x: 36, y: 47 },
      { x: 36, y: 58 },
      { x: 22, y: 58 },
    ],
    [
      { x: 36, y: 50 },
      { x: 42, y: 50 },
      { x: 42, y: 62 },
      { x: 36, y: 62 },
    ],
    [
      { x: 58, y: 50 },
      { x: 64, y: 50 },
      { x: 64, y: 62 },
      { x: 58, y: 62 },
    ],
    [
      { x: 42, y: 50 },
      { x: 58, y: 50 },
      { x: 58, y: 62 },
      { x: 42, y: 62 },
    ],
    [
      { x: 65, y: 48 },
      { x: 78, y: 48 },
      { x: 78, y: 62 },
      { x: 65, y: 62 },
    ],
    [
      { x: 80, y: 38 },
      { x: 100, y: 38 },
      { x: 100, y: 62 },
      { x: 80, y: 62 },
    ],
  ],

  occluders: [
    {
      id: 'bank-front',
      polygon: [
        { x: 22, y: 55 },
        { x: 36, y: 55 },
        { x: 36, y: 58 },
        { x: 22, y: 58 },
      ],
      baselineY: 58,
    },
    {
      id: 'pfeiler-links-front',
      polygon: [
        { x: 36, y: 45 },
        { x: 42, y: 45 },
        { x: 42, y: 62 },
        { x: 36, y: 62 },
      ],
      baselineY: 62,
    },
    {
      id: 'pfeiler-rechts-front',
      polygon: [
        { x: 58, y: 45 },
        { x: 64, y: 45 },
        { x: 64, y: 62 },
        { x: 58, y: 62 },
      ],
      baselineY: 62,
    },
    {
      id: 'treppe-front',
      polygon: [
        { x: 80, y: 52 },
        { x: 94, y: 52 },
        { x: 94, y: 62 },
        { x: 80, y: 62 },
      ],
      baselineY: 62,
    },
    {
      id: 'müll-front',
      polygon: [
        { x: 94, y: 55 },
        { x: 100, y: 55 },
        { x: 100, y: 62 },
        { x: 94, y: 62 },
      ],
      baselineY: 62,
    },
  ],

  depth: {
    nearY: 95,
    farY: 55,
    nearScale: 1.0,
    farScale: 0.55,
  },

  dogStartPositions: {
    tessa: { x: 15, y: 88 },
    fufu: { x: 30, y: 90 },
  },

  hotspots: [...parkplatzHotspots, ...parkplatzDynamicHotspots],
  props: [
    {
      id: 'knochen-prop',
      asset: 'prop-knochen',
      position: { x: 51, y: 48 },
      visibleIf: 'knochenVisible',
      anchor: 'bottom',
      baselineY: 48,
    },
  ],
  npcEvents: parkplatzEvents,
  exits: [],
  musicTheme: 'default',
  questHooks: parkplatzQuestHooks,
};

export { parkplatzAssets } from './assets';
export { parkplatzHotspots, parkplatzDynamicHotspots } from './hotspots';
export { parkplatzEvents } from './events';
export { parkplatzQuestHooks } from './quest';
