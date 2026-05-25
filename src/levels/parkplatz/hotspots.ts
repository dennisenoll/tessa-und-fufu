import { HotspotDefinition } from '../../types';

export const parkplatzHotspots: HotspotDefinition[] = [
  {
    id: 'wiese',
    name: 'Wiese',
    rect: { x: 0, y: 38, w: 22.1, h: 18.2 },
    interactAt: { x: 16, y: 75 },
  },
  {
    id: 'bank',
    name: 'Bank',
    rect: { x: 22, y: 47, w: 9.3, h: 10.6 },
    interactAt: { x: 30.8, y: 60.4 },
  },
  {
    id: 'schild',
    name: 'Schild',
    rect: { x: 5.2, y: 58.8, w: 5.6, h: 8.2 },
    interactAt: { x: 8.4, y: 73 },
  },
  {
    id: 'pfeiler',
    name: 'Sandstein-Pfeiler (links)',
    rect: { x: 36.6, y: 45.6, w: 5, h: 8.6 },
    interactAt: { x: 38, y: 65 },
  },
  {
    id: 'pfeiler-rechts',
    name: 'Sandstein-Pfeiler (rechts)',
    rect: { x: 61.7, y: 22.2, w: 5.2, h: 31.5 },
    interactAt: { x: 60, y: 65 },
  },
  {
    id: 'tafel',
    name: 'Info-Tafel',
    rect: { x: 38, y: 36.4, w: 2.9, h: 7.8 },
    interactAt: { x: 38, y: 65 },
  },
  {
    id: 'tor',
    name: 'Tor',
    rect: { x: 43, y: 23.6, w: 18.3, h: 29.8 },
    interactAt: { x: 50, y: 68 },
  },
  {
    id: 'fahrradstaender',
    name: 'Fahrradständer',
    rect: { x: 67.3, y: 51, w: 8.4, h: 8.2 },
    interactAt: { x: 70.9, y: 62.8 },
  },
  {
    id: 'haus',
    name: 'Häuschen',
    rect: { x: 77.1, y: 4.9, w: 14.9, h: 48.2 },
    interactAt: { x: 78, y: 70 },
  },
  {
    id: 'treppe',
    name: 'Treppe',
    rect: { x: 79.6, y: 54.2, w: 14, h: 18 },
    interactAt: { x: 82, y: 68 },
  },
  {
    id: 'laterne',
    name: 'Laterne',
    rect: { x: 93, y: 12.5, w: 2.2, h: 63.8 },
    interactAt: { x: 92, y: 70 },
  },
  {
    id: 'müll',
    name: 'Mülleimer',
    rect: { x: 95, y: 61.9, w: 5, h: 14 },
    interactAt: { x: 93, y: 70 },
  },
  {
    id: 'pfütze',
    name: 'Pfütze',
    rect: { x: 23.7, y: 73.8, w: 19.9, h: 17.1 },
    interactAt: { x: 32, y: 90 },
  },
];

export const parkplatzDynamicHotspots: HotspotDefinition[] = [
  {
    id: 'passant',
    name: 'Passant',
    rect: { x: 38, y: 70, w: 8, h: 22 },
    interactAt: { x: 36, y: 92 },
    visibleIf: 'currentRandomEvent.id === passant-becher',
  },
  {
    id: 'taube',
    name: 'Taube',
    rect: { x: 45, y: 82, w: 7, h: 9 },
    interactAt: { x: 42, y: 94 },
    visibleIf: 'currentRandomEvent.id === taube',
  },
  {
    id: 'anderer-hund',
    name: 'Fremder Hund',
    rect: { x: 26, y: 72, w: 9, h: 18 },
    interactAt: { x: 33, y: 90 },
    visibleIf: 'currentRandomEvent.id === anderer-hund',
  },
  {
    id: 'dackel',
    name: 'Dackel',
    rect: { x: 60, y: 78, w: 8, h: 12 },
    interactAt: { x: 58, y: 92 },
    visibleIf: 'currentRandomEvent.id === seniorin-dackel',
  },
  {
    id: 'röchelieu',
    name: 'Röchelieu',
    rect: { x: 46, y: 60, w: 9, h: 22 },
    interactAt: { x: 50, y: 84 },
    visibleIf: 'röchelieuActive',
  },
  {
    id: 'knochen',
    name: 'Knochen',
    rect: { x: 49, y: 35, w: 4, h: 4 },
    interactAt: { x: 50, y: 65 },
    visibleIf: 'knochenVisible',
  },
];
