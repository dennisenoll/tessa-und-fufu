import { QuestHookDefinition } from '../../types';

export const parkplatzQuestHooks: QuestHookDefinition[] = [
  {
    id: 'flausch-discovered',
    trigger: 'flag',
    flagName: 'fluffLevel>=30',
    onFire: 'set-flag',
    params: { flag: 'questStage', value: 1 },
  },
  {
    id: 'knochen-hint-found',
    trigger: 'flag',
    flagName: 'pfützeBecher',
    onFire: 'set-flag',
    params: { flag: 'questStage', value: 2 },
  },
  {
    id: 'roechelieu-spawn',
    trigger: 'flag',
    flagName: 'passantTalkedRight && taubeDistracted && normalDuelWon && stockSockeCombined',
    onFire: 'spawn-npc',
    params: { eventId: 'roechelieu-arrives' },
  },
  {
    id: 'knochen-reveal',
    trigger: 'flag',
    flagName: 'röchelieuDefeated',
    onFire: 'set-flag',
    params: { flag: 'knochenVisible', value: true },
  },
  {
    id: 'game-end',
    trigger: 'flag',
    flagName: 'inventory.includes(knochen)',
    onFire: 'end-game',
  },
];
