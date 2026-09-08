export type DogId = 'tessa' | 'fufu';

export type Verb =
  | 'look'
  | 'take'
  | 'use'
  | 'talk'
  | 'sniff'
  | 'bark'
  | 'combine'
  | 'gaze'
  | 'judge'
  | 'pee';

export interface InventoryItem {
  id: string;
  name: string;
  glyph: string;
  color: string;
  description: string;
}

export interface Hotspot {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  visibleIf?: (s: GameState) => boolean;
  look?: string;
  sniff?: string;
  sniffStages?: string[];
  bark?: string;
  talk?: string;
  gaze?: string;
  judge?: string;
  pee?: string;
  take?: { itemId: string; narration: string };
  defaultUse?: string;
}

export interface ComboEffect {
  removeItems?: string[];
  addItems?: string[];
  setFlag?: Partial<GameState>;
  achievement?: string;
  questAdvance?: number;
  glitter?: boolean;
  startDuel?: 'normal' | 'röchelieu' | 'dackel';
  startDialog?: 'passant';
  endGame?: boolean;
  toast?: string;
}

export interface ComboDef {
  a: string;
  b: string;
  result: string;
  effect?: ComboEffect;
  requiresDog?: DogId;
}

export interface BellDuelPair {
  provocation: string;
  correctCounter: string;
  neutralCounter?: string;
  weakCounter?: string;
  absurdCounter?: string;
  direction?: string;
  difficulty: 'easy' | 'rhyme' | 'boss';
}

export interface BellDuelState {
  opponent: 'normal' | 'röchelieu' | 'dackel';
  opponentName: string;
  pairs: BellDuelPair[];
  currentIndex: number;
  playerDignity: number;
  opponentDignity: number;
  options: string[];
  correctIndex: number;
  drawIndex: number;
  roundsWon: number;
  roundsLost: number;
  roundsPlayed: number;
  lastOutcome: 'win' | 'draw' | 'lose' | null;
  perfect: boolean;
  finished: 'win' | 'draw' | 'lose' | null;
  closingLine?: string;
}

export interface PassantDialogOption {
  label: string;
  speaker: 'tessa' | 'fufu' | 'narrator';
  response: string;
  correct?: boolean;
}

export interface RandomEvent {
  id: string;
  weight: number;
  guaranteed?: boolean;
  available: (s: GameState) => boolean;
  onTrigger: (s: GameState) => Partial<GameState> & {
    narration?: string;
    addItem?: string;
    toast?: string;
    achievement?: string;
  };
  spriteLabel?: string;
}

export type SFX =
  | 'click'
  | 'bark-tessa'
  | 'bark-fufu'
  | 'pickup'
  | 'success'
  | 'fail'
  | 'hit'
  | 'röchel'
  | 'gate-open';

export interface ActionResult {
  narration?: string;
  toast?: string;
  achievement?: string;
  addItem?: string;
  removeItem?: string;
  removeItems?: string[];
  addItems?: string[];
  sfx?: SFX;
  startDuel?: 'normal' | 'röchelieu' | 'dackel';
  startDialog?: 'passant';
  glitter?: boolean;
  questAdvance?: number;
  setFlag?: Partial<GameState>;
  endGame?: boolean;
}

export type TargetKind = 'item' | 'hotspot' | 'dog';

export interface PendingAction {
  verb: Verb;
  primary?: string;
  primaryKind?: TargetKind;
  secondary?: string;
  secondaryKind?: TargetKind;
}

export interface ToastNotification {
  id: number;
  text: string;
}

export interface RandomEventState {
  id: string;
  startedAt: number;
  ttl: number;
  hotspotId?: string;
}

export interface GameState {
  world: WorldState;
  activeDog: DogId;
  inventory: string[];
  selectedVerb: Verb | null;
  pending: PendingAction | null;
  actionLine: string;
  narration: string | null;
  narrationSpeaker: 'tessa' | 'fufu' | 'narrator' | 'system' | null;

  questStage: number;
  passantTalkedRight: boolean;
  taubeDistracted: boolean;
  normalDuelWon: boolean;
  stockSockeCombined: boolean;
  röchelieuActive: boolean;
  /** Bridge-Phase: alle drei Prüfungen erfüllt, aber Röchelieu noch nicht
   *  gespawned. App.tsx hat einen useEffect, der nach 3s den eigentlichen
   *  Spawn auslöst (narrativer Beat). Nach Spawn wieder false. */
  röchelieuPending: boolean;
  röchelieuDefeated: boolean;
  knochenVisible: boolean;
  gateOpen: boolean;
  gameEnded: boolean;

  fluffLevel: number;
  fellWieseCount: number;
  pfützeSniffCount: number;

  sniffedObjects: string[];
  peedOnObjects: string[];
  peeCount: number;
  uselessCombos: number;
  bellDuelsWon: number;
  dignityLostTotal: number;

  hotspotFlags: Record<string, Record<string, boolean | number>>;

  achievementsUnlocked: string[];
  toast: ToastNotification | null;

  duel: BellDuelState | null;
  passantDialogOpen: boolean;

  currentRandomEvent: RandomEventState | null;
  nextRandomEventAt: number;

  musicOn: boolean;
  audioStarted: boolean;

  konamiActive: boolean;
  bergvogelfedernShown: boolean;
  hundAuflegenTriggered: boolean;

  tessaGazedFufuAt: number | null;
  fufuJudgedTessaAt: number | null;
  tessaSniffedFufu: boolean;
  fufuSniffedTessa: boolean;

  startTime: number;

  showCredits: boolean;
}

export type WorldSceneId = 'parkplatz' | 'eiche' | 'schildkroeten' | 'brombeeren' | 'kirschgarten' | 'bruecke' | 'schwaneninsel';
export type WorldWeather = 'klar' | 'daemmerung' | 'frost' | 'abgelassen';
export type WorldDialogId = 'cache' | 'basti' | 'schildkroeten' | 'mensch' | 'waschbaer-quiz' | 'raccoon-recall' | 'tempel' | null;
export interface WorldState {
  scene: WorldSceneId;
  visited: WorldSceneId[];
  flags: Record<string, boolean>;
  journal: string[];
  weather: WorldWeather;
  dialog: WorldDialogId;
}

// =====================================================================
// V2: Level- und Sprite-Schemas (Phase 1, noch nicht integriert)
// =====================================================================

export interface Point {
  x: number;
  y: number;
}

export type Polygon = Point[];

export interface OccluderDefinition {
  id: string;
  polygon: Polygon;
  baselineY: number;
}

export interface DepthAnchors {
  nearY: number;
  farY: number;
  nearScale: number;
  farScale: number;
}

export interface HotspotDefinition {
  id: string;
  name: string;
  polygon?: Polygon;
  rect?: { x: number; y: number; w: number; h: number };
  interactAt?: Point;
  visibleIf?: string;
}

export interface PropDefinition {
  id: string;
  asset: string;
  position: Point;
  visibleIf?: string;
  anchor?: 'bottom' | 'center';
  baselineY?: number;
}

export interface NPCCompanionDefinition {
  spriteAsset: string;
  offset: Point;
  defaultScale?: number;
  flipped?: boolean;
}

export interface NPCEventDefinition {
  id: string;
  spriteAsset: string;
  spawnPoint: Point;
  exitPoint: Point;
  pauseAt?: Point;
  pauseDurationMs?: number;
  speed: number;
  hitbox?: { w: number; h: number };
  speech?: { trigger: 'spawn' | 'pause' | 'click'; text: string }[];
  guaranteed?: boolean;
  weight?: number;
  availableIf?: string;
  onComplete?: string;
  companions?: NPCCompanionDefinition[];
  // Atmosphäre-NPCs: gleiten extrem langsam horizontal von spawnPoint zu
  // exitPoint. Kein Walk-Animation-Cycle, nur Position-Drift via CSS-
  // Transition. Wenn `float: true`, wird `pauseAt` ignoriert; der NPC ist
  // direkt am spawnPoint sichtbar und wandert während floatDurationMs zum
  // exitPoint. Klick auf den Sprite löst den V1-Hotspot mit gleicher ID aus.
  float?: boolean;
  floatDurationMs?: number;
}

export interface SceneExitDefinition {
  id: string;
  targetSceneId: string;
  triggerHotspotId: string;
  enterDogPosition: Point;
}

export interface QuestHookDefinition {
  id: string;
  trigger: 'enter' | 'leave' | 'flag';
  flagName?: string;
  onFire: 'spawn-npc' | 'set-flag' | 'narration' | 'end-game';
  params?: Record<string, string | number | boolean>;
}

export interface SceneAssets {
  background: string;
  foregroundOcclusion?: string;
  gateClosed?: string;
  gateOpen?: string;
  ambient?: string[];
}

export interface SceneDefinition {
  id: string;
  title: string;
  assets: SceneAssets;
  size: { width: number; height: number; aspect: string };
  walkboxes: Polygon[];
  blockedAreas: Polygon[];
  occluders: OccluderDefinition[];
  depth: DepthAnchors;
  dogStartPositions: Record<DogId, Point>;
  hotspots: HotspotDefinition[];
  props: PropDefinition[];
  npcEvents: NPCEventDefinition[];
  exits: SceneExitDefinition[];
  musicTheme: 'default' | 'outro' | 'röchelieu';
  questHooks: QuestHookDefinition[];
}

export type DogAnimState =
  | 'idle'
  | 'walk-left'
  | 'walk-right'
  | 'walk-up'
  | 'walk-down'
  | 'bark';

export interface DogState {
  position: Point;
  direction: 'left' | 'right' | 'up' | 'down';
  animState: DogAnimState;
  walkPath: Point[] | null;
  walkTarget: PendingAction | null;
}

export interface NPCRuntime {
  eventId: string;
  position: Point;
  startedAt: number;
  phase: 'walking-in' | 'paused' | 'walking-out' | 'finished';
  speechVisible: boolean;
  speechText?: string;
}

export interface SceneRuntimeState {
  sceneId: string;
  tessa: DogState;
  fufu: DogState;
  npcsActive: NPCRuntime[];
  hotspotFlags: Record<string, Record<string, boolean | number>>;
  propsVisible: Record<string, boolean>;
  gateOpen: boolean;
}

export interface SpriteSpec {
  anchorX: number;
  anchorY: number;
  defaultScale: number;
  hitbox?: { w: number; h: number };
  interactionPoint?: Point;
  frameCount?: number;
  frameDurationMs?: number;
}

export type AssetKind =
  | 'background'
  | 'npc-sprite'
  | 'item-icon'
  | 'prop'
  | 'fx'
  | 'occlusion'
  | 'dog-sprite'
  | 'gate';

export interface AssetManifestEntry {
  key: string;
  path: string;
  kind: AssetKind;
  required: boolean;
  fallback?: 'svg-placeholder' | 'hide';
  sprite?: SpriteSpec;
}

export interface AssetManifest {
  scene: string;
  entries: AssetManifestEntry[];
}
