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
 * End credits take priority, then an active duel, then the current location.
 * Parking-lot quest flags must not leak its old finale into the wider adventure.
 * Pure so the scene transitions can be checked without an AudioContext.
 */
export function selectMusicTrack(state: GameState): MusicTrackKey {
  if (state.showCredits || state.gameEnded) {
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

  switch (state.world.scene) {
    case 'eiche':
    case 'schildkroeten':
      return 'stage-chill';
    case 'brombeeren':
      return 'stage-flausch';
    case 'kirschgarten':
      return 'duel-finale';
    case 'bruecke':
      return 'stage-normal';
    case 'schwaneninsel':
      return 'stage-finale';
  }

  // The open gate is the start of the journey, not the end credits.
  if (state.gateOpen || state.questStage >= 4) return 'stage-chill';

  // Röchelieu's entrance belongs only to the original gate scene.
  if (state.röchelieuActive || state.questStage === 3) {
    return 'duel-finale';
  }

  // 4. Dackel event currently active
  if (state.currentRandomEvent?.id === 'seniorin-dackel') {
    return 'stage-dackel';
  }

  // The three gate trials.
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
