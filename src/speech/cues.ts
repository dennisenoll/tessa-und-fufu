import type { BellDuelState, DogId } from '../types';
import { getDuelDelivery } from '../world/duelPresentation';
import type { PlaybackStep, SpeechLine, SpeechUtterance } from './types';

const quotedTurtleIds = [
  'schildkroete.betrachten.wiederbesuch.v1', 'schildkroete.insel.nachbeeren.v1',
  'schildkroete.insel.wegoffen.v1', 'schildkroete.insel.rueckblick.v1',
  'schildkroete.wasseruhr.mitkurbel.v1', 'schildkroete.wasseruhr.ohnekurbel.v1',
];
/** Six pure quotes use the narrator UI label. Preserve the imported manifest. */
export function additionalNarration(recordings: readonly SpeechLine[]): SpeechUtterance[] {
  return quotedTurtleIds.flatMap(id => {
    const line = recordings.find(item => item.id === id);
    return line ? [{ id: `ui.${id}`, text: `„${line.text}“`, speaker: 'narrator', lineIds: [id] }] : [];
  });
}

type Lookup = (text: string | null | undefined, speaker?: string | null) => string[];
const lines = (ids: readonly string[]): PlaybackStep[] => ids.map(id => ({ kind: 'line', id }));
export const HEAR = {
  title: ['fufu.titel.plan.v1', 'fufu.titel.vorgehen.v1'],
  notes: ['fufu.lernnotizen.motto.v1'],
  bastiHeading: ['basti.gespraechsueberschrift.v1'],
  berryExcuse: ['fufu.basti.ausrede.v1'],
} as const;
export const spoken = lines;
export const interludeIds: Record<string, string> = {
  'normal:1': 'duell.mila.r2.interlude.fufu.v1',
  'dackel:2': 'duell.dackel.r3.interlude.fufu.v1',
  'röchelieu:1': 'duell.roechelieu.r2.interlude.fufu.v1',
};
export function duelStart(duel: BellDuelState, lookup: Lookup, intro?: string, introSpeaker = 'narrator'): PlaybackStep[] {
  if (duel.finished) {
    return lines(duel.finished === 'win'
      ? lookup(duel.closingLine, duel.opponent === 'röchelieu' ? 'roechelieu' : 'narrator')
      : [duel.finished === 'draw' ? 'duell.ergebnis.gleichstand.v1' : 'duell.ergebnis.niederlage.v1']);
  }
  return lines([
    ...(duel.roundsPlayed === 0 ? lookup(intro, introSpeaker) : []),
    ...lookup(duel.pairs[duel.currentIndex]?.provocation, duel.opponent === 'normal' ? 'mila' : duel.opponent === 'dackel' ? 'dackel' : 'roechelieu'),
  ]);
}
export function duelReply(duel: BellDuelState, reply: number, dog: DogId, lookup: Lookup, barkOffset = duel.roundsPlayed): PlaybackStep[] {
  const answer = duel.options[reply];
  const pair = duel.pairs[duel.currentIndex];
  if (!answer || !pair || duel.finished) return [];
  const count = getDuelDelivery(pair, answer, dog).barkCount;
  const effects: PlaybackStep[] = Array.from({ length: count }, (_, i) => ({
    kind: 'effect', file: `bark.tessa.single-${(barkOffset + i) % 5 + 1}.mp3`, gapAfterMs: i < count - 1 ? 150 : 0,
  }));
  const feedback = reply === duel.correctIndex ? 'treffer' : reply === duel.drawIndex ? 'gleichstand' : 'verloren';
  const interlude = interludeIds[`${duel.opponent}:${duel.currentIndex}`];
  return [...effects, ...lines([...lookup(answer, dog), `duell.runde.${feedback}.v1`, ...(interlude ? [interlude] : [])])];
}
