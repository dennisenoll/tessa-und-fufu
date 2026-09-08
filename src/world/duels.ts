import type { BellDuelPair } from '../types';

/** Dog dialogue is an audible thought overlay; body language remains stylized rhetoric. */
export const MILA_DUEL: BellDuelPair[] = [
  {
    provocation: 'Bitte treten Sie geordnet zurück. Diese Wiese unterliegt meiner Zuständigkeit.',
    correctCounter: 'Wie praktisch. Dann melden Sie sich bitte selbst als liegen gebliebenen Stock.',
    neutralCounter: 'Wir könnten uns die Wiese einfach teilen.',
    weakCounter: 'Entschuldigung. Ich wusste nicht, dass Gras eine Personalabteilung hat.',
    absurdCounter: 'Ich beantrage drei Durchschläge und einen Keks in DIN A4.',
    direction: 'Tessa stellt sich seitlich, hebt das Kinn und setzt einen kurzen, klaren Beller. Mila prüft innerlich die Zuständigkeit.', difficulty: 'easy',
  },
  {
    provocation: 'Karim nennt mich einen außergewöhnlich gut organisierten Hund.',
    correctCounter: 'Natürlich. Sogar dein Größenwahn liegt alphabetisch ab.',
    neutralCounter: 'Organisation hat sicher ihre Vorteile.',
    weakCounter: 'Mein Mensch sagt meistens nur „Tessa, nein“.',
    absurdCounter: 'Mein Stammbaum ist ein Bürostuhl. Wir rollen seit Generationen.',
    direction: 'Tessa macht die Brust breit und bleibt stehen. Karim räuspert sich. Fufu denkt: „Die Tagesordnung leidet.“', difficulty: 'easy',
  },
  {
    provocation: 'Ich habe das letzte Wort. Das wurde bereits schriftlich festgehalten.',
    correctCounter: 'Dann heb es gut auf. Es ist vermutlich dein einziges brauchbares.',
    neutralCounter: 'Ein letztes Wort wäre für alle angenehm.',
    weakCounter: 'Dürfte ich danach eventuell noch kurz winseln?',
    absurdCounter: 'Mein letztes Wort lautet Kartoffelgerichtsbarkeit.',
    direction: 'Ein tiefer, einzelner Beller. Tessa dreht sich gelassen zur Seite. Fufu betrachtet demonstrativ die nächste Wolke.', difficulty: 'easy',
  },
];

export const DACKEL_DUEL: BellDuelPair[] = [
  {
    provocation: 'Noch einen Schritt, Plüschgebirge, und du lernst Respekt!',
    correctCounter: 'Gern. Sag Bescheid, sobald er bis zu mir heraufkommt.',
    neutralCounter: 'Du hast dir einen sehr ordentlichen Standplatz ausgesucht.',
    weakCounter: 'Ich kann mich gern kleiner machen. Irgendwie.',
    absurdCounter: 'Bist du ein Hund oder ein ausgerolltes Fax?',
    direction: 'Tessa schaut nach unten. Sehr lange. Die Oma hält die Leine locker und seufzt: „Nicht schon wieder der Größenvergleich.“', difficulty: 'easy',
  },
  {
    provocation: 'In diesen kurzen Beinen steckt die Kraft von zehn Wölfen!',
    correctCounter: 'Wie umsichtig, sie so platzsparend zu verstauen.',
    neutralCounter: 'Kraft ist nicht allein eine Frage der Größe.',
    weakCounter: 'Oh. Dann nehme ich meine Pfoten lieber weg.',
    absurdCounter: 'Sind die Wölfe vakuumverpackt?',
    direction: 'Tessa setzt eine Pfote vor, bleibt mit Abstand stehen und bellt kurz. Der Dackel sortiert sein langes Argument.', difficulty: 'easy',
  },
  {
    provocation: 'Ich habe schon ganz andere Hunde in die Knie gezwungen!',
    correctCounter: 'Ja. Sonst hätten sie dich beim Gespräch nicht gesehen.',
    neutralCounter: 'Dann hast du bestimmt viel erlebt.',
    weakCounter: 'Wäre Hinsetzen ein akzeptabler Kompromiss?',
    absurdCounter: 'Ich kenne auch ein Sofa mit ähnlicher Wirkung.',
    direction: 'Tessa hält den Kopf ruhig. Ein Beller, dann abwenden. Fufu denkt: „Ein langer Hund. Ein erfreulich kurzes Protokoll.“', difficulty: 'easy',
  },
];

export const GATE_DUEL: BellDuelPair[] = [
  {
    provocation: 'Khrrr… Ich kämpfe mit der Eleganz eines königlichen Stiers.',
    correctCounter: 'Oh, wie passend. Du kämpfst wie eine Kuh.',
    neutralCounter: 'Der königliche Hof hat offenbar einen großen Stall.',
    weakCounter: 'Ich kenne mich mit Rindern leider nur geruchlich aus.',
    absurdCounter: 'Dann hätte ich gern einen Liter Argument, fettarm.',
    direction: 'Tessa hebt das Kinn. Ein kurzer Beller. Röchelieu vergisst für einen Moment seinen Titel.', difficulty: 'boss',
  },
  {
    provocation: 'Mein Adel reicht zurück bis zur Gründung dieser ehrwürdigen Schwelle.',
    correctCounter: 'Dann bist du also seit Generationen nicht weitergekommen.',
    neutralCounter: 'Ein alter Posten verdient eine gelegentliche Pause.',
    weakCounter: 'Beeindruckend. Wir könnten auch draußen bleiben.',
    absurdCounter: 'Ist der Stammbaum laminiert oder darf man daran pinkeln?',
    direction: 'Tessa stellt sich ruhig seitlich zum Tor. Fufu denkt: „Familientradition oder Stau. Eine Frage des Blickwinkels.“', difficulty: 'boss',
  },
  {
    provocation: 'Vor mir verstummen selbst die schärfsten Zungen der Aue.',
    correctCounter: 'Natürlich. Irgendwann ist Höflichkeit die einzige Antwort auf Monologe.',
    neutralCounter: 'Ein wenig Stille würde diesem Tor gut stehen.',
    weakCounter: 'Dann sollte ich vermutlich ebenfalls still sein.',
    absurdCounter: 'Meine Zunge besitzt leider keine Mops-Kompatibilität.',
    direction: 'Ein letzter tiefer Beller, dann Tessa abgewandt und gelassen. Fufu sagt nichts. Das tut sie ausgesprochen überzeugend.', difficulty: 'boss',
  },
];
