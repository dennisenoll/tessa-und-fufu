import type { BellDuelPair, DogId } from '../types';
import { DACKEL_DUEL, GATE_DUEL, MILA_DUEL } from './duels';

export type DuelMotion = 'plant' | 'sidestep' | 'incline' | 'pivot';
export interface DuelDelivery {
  stance: string;
  bark: string;
  barkCount: 0 | 1 | 2 | 3;
  position: string;
  motion: DuelMotion;
}
type CounterKind = 'correctCounter' | 'neutralCounter' | 'weakCounter' | 'absurdCounter';
type RoundDelivery = Record<CounterKind, DuelDelivery>;
const delivery = (stance: string, bark: string, position: string, motion: DuelMotion, barkCount: 0 | 1 | 2 | 3): DuelDelivery => ({ stance, bark, position, motion, barkCount });

// A delivery belongs to its sentence, never to the sentence's shuffled button index.
// Every kind uses several postures: posture alone cannot reveal the winning rhetoric.
const rounds: RoundDelivery[] = [
  {
    correctCounter: delivery('Kinn ruhig halten', 'ein trockener Beller', 'seitlich zur Wiese', 'sidestep', 1),
    neutralCounter: delivery('Ohren aufmerksam', 'zwei kurze Beller', 'am Wegrand stehen bleiben', 'plant', 2),
    weakCounter: delivery('Kopf leicht neigen', 'ein fragender Belllaut', 'mit Abstand zur Zuständigkeit', 'incline', 1),
    absurdCounter: delivery('Brust amtlich breit', 'drei gestanzte Wuffs', 'eine Pfote nach vorn', 'plant', 3),
  },
  {
    correctCounter: delivery('Brust breit, Kopf ruhig', 'ein tiefer Beller', 'den Standplatz halten', 'plant', 1),
    neutralCounter: delivery('Kopf anerkennend neigen', 'ein kurzer Belllaut', 'auf gleicher Höhe bleiben', 'incline', 1),
    weakCounter: delivery('Ohren zum Menschen drehen', 'zwei deutliche Wuffs', 'einen Seitenschritt machen', 'sidestep', 2),
    absurdCounter: delivery('Sich würdevoll eindrehen', 'ein rollendes Wuff', 'halb zum eigenen Stammbaum', 'pivot', 1),
  },
  {
    correctCounter: delivery('Kopf gelassen wenden', 'ein tiefer Schlussbeller', 'seitlich aus dem Wortwechsel', 'pivot', 1),
    neutralCounter: delivery('Das Kinn senken', 'ein kurzer Beller', 'die Gesprächsmitte halten', 'incline', 1),
    weakCounter: delivery('Brust hoch, Ohren wach', 'zwei bittende Belllaute', 'einen Pfotenschritt vor', 'plant', 2),
    absurdCounter: delivery('Kopf feierlich aufrichten', 'zwei harte Wuffs', 'neben die imaginäre Akte', 'sidestep', 2),
  },
  {
    correctCounter: delivery('Sehr lange nach unten schauen', 'ein knapper Beller', 'über dem Größenvergleich stehen', 'incline', 1),
    neutralCounter: delivery('Brust aufrecht halten', 'ein ruhiger Wuff', 'mit reichlich Abstand stehen', 'plant', 1),
    weakCounter: delivery('Sich prüfend halb wenden', 'zwei klare Belllaute', 'die eigene Größe abschätzen', 'pivot', 2),
    absurdCounter: delivery('Die Ohren zum Fax drehen', 'zwei trockene Wuffs', 'seitlich am Papierstau vorbei', 'sidestep', 2),
  },
  {
    correctCounter: delivery('Eine Pfote entschieden setzen', 'ein kurzer Beller', 'vor, aber mit Abstand', 'plant', 1),
    neutralCounter: delivery('Den Kopf offen halten', 'zwei leise Wuffs', 'seitlich Platz lassen', 'sidestep', 2),
    weakCounter: delivery('Das Kinn bedächtig heben', 'ein langer Belllaut', 'über den eigenen Pfoten', 'incline', 1),
    absurdCounter: delivery('Sich zur Verpackung wenden', 'ein luftdichter Wuff', 'halb aus dem Größenvergleich', 'pivot', 1),
  },
  {
    correctCounter: delivery('Kopf ruhig, dann abwenden', 'ein einzelner Beller', 'aus dem langen Argument treten', 'pivot', 1),
    neutralCounter: delivery('Den Kopf interessiert neigen', 'zwei kleine Wuffs', 'am Rand seiner Erzählung', 'incline', 2),
    weakCounter: delivery('Brust höflich breit', 'ein deutlicher Belllaut', 'vor dem möglichen Sitzplatz', 'plant', 1),
    absurdCounter: delivery('Ohren in Richtung Sofa', 'ein knapper Wuff', 'einen Polsterschritt zur Seite', 'sidestep', 1),
  },
  {
    correctCounter: delivery('Das Kinn königlich heben', 'ein kurzer Beller', 'vor der Schwelle stehen bleiben', 'incline', 1),
    neutralCounter: delivery('Brust ruhig aufrichten', 'ein tiefer Wuff', 'am Rand des Hofstaats', 'plant', 1),
    weakCounter: delivery('Die Ohren zum Stall drehen', 'zwei deutliche Belllaute', 'seitlich zur Schwelle', 'sidestep', 2),
    absurdCounter: delivery('Sich würdevoll eindrehen', 'zwei bestellende Wuffs', 'zum imaginären Milchtresen', 'pivot', 2),
  },
  {
    correctCounter: delivery('Kopf ruhig und hoch halten', 'ein trockener Belllaut', 'seitlich zum Tor stehen', 'sidestep', 1),
    neutralCounter: delivery('Den Kopf zur Pause wenden', 'zwei kurze Wuffs', 'halb aus dem Hofzeremoniell', 'pivot', 2),
    weakCounter: delivery('Ohren aufmerksam heben', 'ein langer Beller', 'am bisherigen Platz bleiben', 'incline', 1),
    absurdCounter: delivery('Brust amtlich breit', 'ein knapper Wuff', 'eine Pfote Richtung Stammbaum', 'plant', 1),
  },
  {
    correctCounter: delivery('Kopf gelassen abwenden', 'ein letzter tiefer Beller', 'aus dem Monolog treten', 'pivot', 1),
    neutralCounter: delivery('Ohren ruhig halten', 'ein kurzer Wuff', 'seitlich zur Gesprächspause', 'sidestep', 1),
    weakCounter: delivery('Das Kinn würdevoll heben', 'zwei klare Belllaute', 'unter der ehrwürdigen Schwelle', 'incline', 2),
    absurdCounter: delivery('Brust voll Überzeugung', 'drei sehr kleine Wuffs', 'eine Pfote vor dem Publikum', 'plant', 3),
  },
];

const knownPairs = [...MILA_DUEL, ...DACKEL_DUEL, ...GATE_DUEL];
const byProvocation = new Map(knownPairs.map((pair, i) => [pair.provocation, rounds[i]]));
// The original directions start with one particular Tessa delivery. Only their
// observer/opponent reaction is valid after *every* answer; the chosen delivery
// above is the sole authority for Tessa's stance, positioning and bark count.
const reactionStarts = ['Mila', 'Karim', 'Fufu', 'Die Oma', 'Der Dackel', 'Fufu', 'Röchelieu', 'Fufu', 'Fufu'];
const reactionByProvocation = new Map(knownPairs.map((pair, i) => [pair.provocation, reactionStarts[i]]));
const kinds: CounterKind[] = ['correctCounter', 'neutralCounter', 'weakCounter', 'absurdCounter'];

export function getDuelDelivery(pair: BellDuelPair, answer: string, dog: DogId = 'tessa'): DuelDelivery {
  const kind = kinds.find(key => pair[key] === answer);
  const found = kind ? byProvocation.get(pair.provocation)?.[kind] : undefined;
  const selected = found ?? delivery('Kopf ruhig halten', 'ein einzelner Belllaut', 'mit Abstand stehen bleiben', 'plant', 1);
  return dog === 'fufu'
    ? { ...selected, bark: 'kein Laut — nur ein langer Blick', barkCount: 0 }
    : selected;
}

export function getDuelInterlude(pair: BellDuelPair): string {
  const marker = reactionByProvocation.get(pair.provocation);
  const start = marker ? pair.direction?.indexOf(marker) ?? -1 : -1;
  return start >= 0 ? pair.direction!.slice(start) : 'Fufu betrachtet den Wortwechsel schweigend.';
}
