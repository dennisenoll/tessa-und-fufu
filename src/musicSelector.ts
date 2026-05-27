import { GameState } from './types';

/**
 * Keys for the 6 MP3 tracks in src/music/. The string matches the filename
 * (minus extension). selectMusicTrack maps GameState → key per the priority
 * rules below; AudioEngine.setMusicTrack consumes the key.
 */
export type MusicTrackKey =
  | 'stage-chill'
  | 'stage-flausch'
  | 'stage-normal'
  | 'stage-dackel'
  | 'stage-finale'
  | 'duel-finale';

/**
 * Pure mapping from game state to music track. Priority (top wins):
 *
 *   1. showCredits || gameEnded || questStage >= 4   → stage-finale
 *   2. active duel (state.duel != null && !finished):
 *        opponent === 'röchelieu'                    → duel-finale
 *        opponent === 'dackel'                       → stage-dackel
 *        opponent === 'normal'                       → stage-normal
 *   3. röchelieuActive || questStage === 3           → duel-finale
 *   4. currentRandomEvent?.id === 'seniorin-dackel'  → stage-dackel
 *   5. questStage === 2                              → stage-normal
 *   6. questStage === 1                              → stage-flausch
 *   7. default                                       → stage-chill
 *
 * Stays pure so it can be unit-tested without an AudioContext.
 */
export function selectMusicTrack(state: GameState): MusicTrackKey {
  // 1. Endgame / credits / post-Röchelieu
  if (state.showCredits || state.gameEnded || state.questStage >= 4) {
    return 'stage-finale';
  }

  // 2. Active duel — opponent decides
  if (state.duel && state.duel.finished == null) {
    switch (state.duel.opponent) {
      case 'röchelieu':
        return 'duel-finale';
      case 'dackel':
        return 'stage-dackel';
      case 'normal':
        return 'stage-normal';
    }
  }

  // 3. Röchelieu has arrived but duel not yet started, or Stage 3
  if (state.röchelieuActive || state.questStage === 3) {
    return 'duel-finale';
  }

  // 4. Dackel event currently active
  if (state.currentRandomEvent?.id === 'seniorin-dackel') {
    return 'stage-dackel';
  }

  // 5. Stage 2 — bone investigation
  if (state.questStage === 2) {
    return 'stage-normal';
  }

  // 6. Stage 1 — Flauschwiese
  if (state.questStage === 1) {
    return 'stage-flausch';
  }

  // 7. Default / Stage 0 — chill opening
  return 'stage-chill';
}
