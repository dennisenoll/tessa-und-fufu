import {
  BellDuelPair,
  ComboDef,
  Hotspot,
  InventoryItem,
  PassantDialogOption,
  RandomEvent,
  Verb,
  GameState,
} from './types';

export const VERB_LABELS: Record<Verb, string> = {
  look: 'Schau an',
  take: 'Nimm',
  use: 'Benutze',
  talk: 'Rede mit',
  sniff: 'Schnüffle an',
  bark: 'Bellen',
  combine: 'Kombiniere',
  gaze: 'Majestätisch Blicken',
  judge: 'Urteilen',
  pee: 'Pinkeln',
};

export const VERB_ORDER: Verb[] = [
  'look',
  'take',
  'use',
  'talk',
  'sniff',
  'bark',
  'combine',
  'gaze',
  'judge',
  'pee',
];

export const ITEMS: Record<string, InventoryItem> = {
  'eichen-notiz': { id: 'eichen-notiz', name: 'Abgeschriebene Eichen-Notiz', glyph: 'EN', color: '#ddc494', description: 'Eine Kopie aus der separaten Geocache-Nische. Drei Wellen, ein Gedanke, ein freier Platz für die Sonne. Der Cache blieb vollständig an seinem Ort.' },
  'spiel-brombeeren': { id: 'spiel-brombeeren', name: 'Drei Zauber-Brombeeren', glyph: 'BB', color: '#9671bc', description: 'Eine Portion für die sprechenden Schildkröten. Fufu bewacht sie mit der Entschlossenheit einer Finanzaufsicht.' },
  zauberkurbel: { id: 'zauberkurbel', name: 'Zauberkurbel', glyph: 'KU', color: '#c59b58', description: 'Aus dem übersehenen Kasten am gelben Tor. Passt zum Wasserzeichen bei den Schildkröten; kann Wasser offenbar zum Umdenken bewegen.' },
  knochen: {
    id: 'knochen', name: 'Der legendäre Knochen von Kassel', glyph: 'KN', color: '#f4d57a',
    description: 'So viel Aufwand für einen Knochen. Tessa würde es wieder tun. Fufu hat bereits eine Beschwerde formuliert.',
  },
  'tessa-fell': {
    id: 'tessa-fell',
    name: 'Tessas FLAUSCHE-Fell',
    glyph: 'FE',
    color: '#c69152',
    description:
      'Ein konzeptionelles Stück Plüschigkeit. Wirkt auf karge Wiesen, Mülleimer und Hosenbeine erstaunlich flauschmachend.',
  },
  'fufu-blick': {
    id: 'fufu-blick',
    name: 'Fufu-Blick',
    glyph: 'BL',
    color: '#d9c9a3',
    description: 'Ein Blick. Aristokratisch. Trocken. Beendet Diskussionen, bevor sie beginnen.',
  },
  leckerli: {
    id: 'leckerli',
    name: 'Leckerli',
    glyph: 'LK',
    color: '#a3691e',
    description: 'Ein Stück getrocknetes Etwas. Funktioniert in 87% aller diplomatischen Lagen.',
  },
  kotbeutel: {
    id: 'kotbeutel',
    name: 'Kotbeutel (halb vergessen)',
    glyph: 'KB',
    color: '#3a6b3a',
    description: 'Er ist da. Er ist leer. Er ist Symbol.',
  },
  stock: {
    id: 'stock',
    name: 'Philosophischer Stock',
    glyph: 'ST',
    color: '#7a5230',
    description:
      'Nicht jeder Stock ist ein Sinnangebot. Dieser vielleicht doch.',
  },
  socke: {
    id: 'socke',
    name: 'Sokratische Socke',
    glyph: 'SO',
    color: '#7a7ab0',
    description:
      'Eine einsame Socke. Niemand hat sie verloren, und doch ist sie hier. Stellt nur Fragen, gibt keine Antworten.',
  },
  becher: {
    id: 'becher',
    name: 'Kaffeebecher der Erleuchtung',
    glyph: 'BE',
    color: '#bd5b3f',
    description: 'Noch lauwarm. Geruch: Hafer, Hoffnung, Hetze. Spiegelt mehr als er sollte.',
  },
  mopsorden: {
    id: 'mopsorden',
    name: 'Mopsorden der feuchten Aussprache',
    glyph: 'MO',
    color: '#d2b04a',
    description:
      'Wird dir verliehen für siegreiches Bellen gegen einen heiseren Adel.',
  },
  'stock-socken-hybrid': {
    id: 'stock-socken-hybrid',
    name: 'Sokratischer Stockphilosoph',
    glyph: 'HY',
    color: '#8b6f7a',
    description:
      'Stock plus Socke ergibt mehr Wahrheit als beides einzeln. Hält das Tor für argumentationsfähig.',
  },
};

export const STARTING_INVENTORY: string[] = [
  'tessa-fell',
  'fufu-blick',
  'leckerli',
  'kotbeutel',
  'stock',
];

export const HOTSPOTS: Hotspot[] = [
  {
    id: 'wiese',
    name: 'Wiese',
    x: 2,
    y: 55,
    w: 32,
    h: 38,
    look: 'Eine Wiese. Biologisch betrachtet Gras. Emotional betrachtet eine Einladung zur Eskalation.',
    sniff:
      'Du erkennst drei Hunde, zwei Enten und eine Entscheidung, die jemand bereut.',
    bark: 'Die Wiese rauscht. Vielleicht zustimmend. Schwer zu sagen.',
    gaze: 'Tessa blickt majestätisch. Die Wiese fühlt sich kurz wertgeschätzt.',
    judge: 'Fufu urteilt: zu grün. Zu ehrlich. Zu sehr Wiese.',
    pee: 'Du markierst die Wiese. Die Wiese ist diskret und gibt nichts weiter — außer an die nächsten drei Hunde.',
  },
  {
    id: 'bank',
    name: 'Bank',
    x: 5,
    y: 47,
    w: 14,
    h: 10,
    look: 'Eine Bank. Für Menschen ein Sitzmöbel. Für Hunde eine Pinnwand aus Gerüchen.',
    sniff: 'Hier saß jemand mit Käsebrötchen und ungelösten Problemen.',
    bark: 'Die Bank antwortet mit der Würde des Unbewegten.',
    judge: 'Fufu urteilt: stabil. Untätig. Vorbildlich.',
    pee: 'Du pinkelst gegen ein Bein der Bank. Die Bank weiß jetzt mehr von dir, als ihr beiden lieb ist.',
  },
  {
    id: 'müll',
    name: 'Mülleimer',
    x: 80,
    y: 50,
    w: 8,
    h: 22,
    look: 'Ein Tempel der verbotenen Aromen.',
    sniff: 'Du siehst kurz den Quellcode des Universums.',
    bark: 'Der Mülleimer brummt zurück. Bauchig. Beleidigt.',
    pee: 'Du pinkelst gegen den Mülleimer. Tempel und Pinkler werden eins. Niemand fotografiert.',
  },
  {
    id: 'tor',
    name: 'Tor',
    x: 42,
    y: 22,
    w: 18,
    h: 55,
    look: 'Schmiedeeisen. Ornament. Grenze. Symbol. Heute geschlossen.',
    bark: 'Das Tor bellt nicht zurück. Vorerst.',
    sniff: 'Es riecht nach Park, Geschichte und einer leisen Drohung.',
    pee: 'Du pinkelst gegen das Tor. Es bleibt geschlossen, aber jetzt mit Botschaft.',
  },
  {
    id: 'pfeiler',
    name: 'Sandstein-Pfeiler (links)',
    x: 33,
    y: 20,
    w: 8,
    h: 55,
    look: 'Ein Sandsteinpfeiler. Älter als jeder anwesende Hund. Wahrscheinlich auch klüger.',
    bark: 'Der Pfeiler ignoriert dich mit der Geduld eines Jahrhunderts.',
    sniff: 'Drei Generationen Hund haben hier ihren Standpunkt hinterlassen.',
    pee: 'Du reihst dich ein in die Generationen, die hier ihren Standpunkt hinterlassen haben. Der Pfeiler hat schon mehr gesehen.',
  },
  {
    id: 'pfeiler-rechts',
    name: 'Sandstein-Pfeiler (rechts)',
    x: 47,
    y: 20,
    w: 8,
    h: 55,
    look: 'Der Zwilling des linken Pfeilers. Trägt dieselbe Würde in spiegelverkehrt.',
    bark: 'Der rechte Pfeiler antwortet exakt so präzise nicht wie der linke.',
    sniff: 'Andere Hunde, andere Geschichten. Selbes Steinmehl im Hintergrund.',
    pee: 'Du markierst auch den rechten. Symmetrie ist ein Grundwert.',
  },
  {
    id: 'tafel',
    name: 'Info-Tafel',
    x: 33,
    y: 40,
    w: 7,
    h: 11,
    look: 'Eine Info-Tafel mit verblasster Schrift. Sinngemäß: alles erlaubt, wenn niemand zusieht.',
    sniff: 'Sie riecht nach Papier, Klebstoff und kommunalem Pflichtgefühl.',
    pee: 'Auf eine Info-Tafel pinkeln ist ein hermeneutischer Akt. Der Text wird damit Teil eines neuen Texts.',
  },
  {
    id: 'haus',
    name: 'Häuschen',
    x: 62,
    y: 14,
    w: 22,
    h: 52,
    look: 'Ein gelbes Häuschen mit grünen Fensterläden. Es wirkt, als hätte es alles gesehen und nichts weitererzählt.',
    bark: 'Aus dem Häuschen bellt nichts zurück. Verdächtig.',
    pee: 'Du pinkelst gegen das Häuschen. Es schweigt weiter, aber jetzt mit Notiz.',
  },
  {
    id: 'treppe',
    name: 'Treppe',
    x: 85,
    y: 44,
    w: 13,
    h: 40,
    look: 'Eine Treppe mit Geländer. Hochgehen wäre eine Möglichkeit. Unten bleiben auch.',
    sniff: 'Hier wurden Schuhe getragen, die müde waren, bevor sie ankamen.',
    bark: 'Die Treppe bleibt Stufe für Stufe Treppe.',
    pee: 'Du pinkelst auf die unterste Stufe. Schwerkraft erledigt den Rest. Sehr ökonomisch.',
  },
  {
    id: 'laterne',
    name: 'Laterne',
    x: 71,
    y: 6,
    w: 6,
    h: 38,
    look: 'Eine Laterne. Nachts erhellt sie das, was tagsüber niemand sehen wollte.',
    bark: 'Die Laterne summt höflich, sagt aber nichts.',
    pee: 'Du pinkelst gegen die Laterne. Klassiker. Sehr Bilderbuch. Du fühlst dich kurz wie ein Symbol.',
  },
  {
    id: 'pfütze',
    name: 'Pfütze',
    x: 30,
    y: 86,
    w: 18,
    h: 9,
    look: 'Eine Pfütze. Sie spiegelt mehr, als sie sollte.',
    sniff: 'Du riechst Regen, Asphalt und etwas Unausgesprochenes.',
    sniffStages: [
      'Du riechst Regen, Asphalt und etwas Unausgesprochenes.',
      'Du riechst die gleiche Mischung, etwas hängender. Wie ein Gedanke, der sich noch nicht entschieden hat.',
      'Die Pfütze flüstert: Auch das Festhalten ist nur eine Form des Trinkens.',
    ],
    bark: 'Die Pfütze antwortet in Wellenringen. Sehr poetisch.',
    pee: 'Du pinkelst in die Pfütze. Die Pfütze wird etwas mehr Pfütze. Sie nimmt es würdevoll entgegen.',
  },
  {
    id: 'fahrradstaender',
    name: 'Fahrradständer',
    x: 53,
    y: 60,
    w: 9,
    h: 22,
    look: 'Ein leerer Fahrradständer. Räder kommen, Räder gehen, der Ständer bleibt.',
    sniff: 'Nach Metall, Regen und der Resignation eines verlorenen Rades.',
    bark: 'Echo bellt zurück. Du bist nicht allein. Oder doch. Schwer zu sagen.',
    pee: 'Du pinkelst gegen den Fahrradständer. Genau dafür wurde er aus deiner Sicht erfunden.',
  },
  {
    id: 'schild',
    name: 'Schild',
    x: 18,
    y: 70,
    w: 13,
    h: 9,
    look: 'Hier steht: "Hunde dürfen hier nur philosophisch bellen."',
    sniff: 'Es riecht nach Tinte, Witterung und gemeintem Ernst.',
    bark: 'Du bellst kurz im Modus Spätstoa. Das Schild nickt.',
    pee: 'Du pinkelst auf das Schild. „Hunde dürfen hier nur philosophisch..." Du beendest den Satz auf deine Weise.',
  },
];

export const DYNAMIC_HOTSPOTS: Record<string, Hotspot> = {
  passant: {
    id: 'passant',
    name: 'Passant',
    x: 60,
    y: 70,
    w: 8,
    h: 22,
    look: 'Ein Passant. Halbentkoffeinisiert, gehverloren, wohlmeinend.',
    talk: '__open_passant_dialog__',
    bark: 'Der Passant nickt höflich, als sei das eine Sprache, die er versteht.',
    sniff: 'Hafer-Latte, Bürostuhl, ungeklärte Verwandtschaft.',
    pee: 'Du markierst das Hosenbein des Passanten. Er bemerkt es nicht. Es passt zu seinem Tag.',
  },
  taube: {
    id: 'taube',
    name: 'Taube',
    x: 45,
    y: 78,
    w: 7,
    h: 9,
    look: 'Die Taube blinzelt nicht. Sie hockt mitten auf dem Weg, als hätte sie ihn versprochen zu bewachen.',
    talk: 'Die Taube blinzelt nicht. Sie weiß zu viel.',
    bark: 'Die Taube weicht exakt null Zentimeter zurück.',
    sniff: 'Sie riecht nach Brötchenresten und stiller Überlegenheit.',
    judge: 'Fufu urteilt: hat Recht. Vermutlich in allem.',
    pee: 'Du pinkelst in Richtung Taube. Sie blinzelt zum ersten Mal. Aus Mitleid.',
  },
  'anderer-hund': {
    id: 'anderer-hund',
    name: 'Mila, Karims Schäferhündin',
    x: 22,
    y: 65,
    w: 9,
    h: 18,
    look: 'Mila, Karims Schäferhündin. Aufmerksam, sachlich und davon überzeugt, dass selbst eine Wiese eine Zuständigkeitsordnung braucht.',
    bark: 'Mila hebt das Kinn. Karim sieht aus, als kenne er die nächste Ansprache bereits.',
    sniff: 'Trockenfutter, Mineralwasser, Selbstbild.',
    judge: 'Fufu urteilt: solide Provokation. Nicht ganz erstklassig.',
    pee: 'Du markierst einen freien Grasbüschel mit Abstand zu Mila. Sie überlegt, ob dafür ein Formular fehlt.',
  },
  dackel: {
    id: 'dackel',
    name: 'Dackel',
    x: 67,
    y: 68,
    w: 7,
    h: 14,
    look: 'Ein Dackel, lang wie ein Argument.',
    bark: 'Der Dackel knurrt. Er kennt das Spiel.',
    sniff: 'Erdgeruch, Wurst, alte Beleidigung.',
    pee: 'Du pinkelst respektvoll neben den Dackel. Er knurrt anerkennend. Profis erkennen Profis.',
  },
  röchelieu: {
    id: 'röchelieu',
    name: 'Röchelieu',
    x: 47,
    y: 50,
    w: 9,
    h: 22,
    look: 'Röchelieu. Mops. Heiser. Hofduellant. Khrrr.',
    talk: 'Khrrr... Sprecht nicht. Bellt. Wenn ihr es noch könnt.',
    bark: 'Röchelieu hebt eine Augenbraue. Das Duell beginnt.',
    sniff: 'Veilchenpastillen, Stoßgebete, alte Familienwappen.',
    pee: 'Khrrr... „Banal." Röchelieu blickt nicht einmal hin. Das Duell beginnt trotzdem.',
  },
  jogger: {
    id: 'jogger',
    name: 'Jogger',
    x: 50,
    y: 80,
    w: 8,
    h: 18,
    look: 'Ein Jogger in rot. Schwer atmend. Schaut nirgendwo hin außer nach vorn.',
    bark: 'Der Jogger beschleunigt minimal. Vielleicht aus Höflichkeit.',
    sniff: 'Schweiß, Funktionswäsche, Selbstdisziplin.',
    pee: 'Du markierst die Strecke. Der Jogger merkt es nicht. Er hat einen Pulsmesser.',
  },
  fahrradfahrer: {
    id: 'fahrradfahrer',
    name: 'Fahrradfahrer',
    x: 50,
    y: 80,
    w: 10,
    h: 16,
    look: 'Ein Fahrradfahrer. Klingelt aggressiv, fährt aber Schritttempo.',
    bark: 'Du bellst in die Klingelfrequenz. Er klingelt zurück. Patt.',
    sniff: 'Gummi, Ärger, ungelüftete Lycra.',
    pee: 'Du pinkelst gegen den Reifen. Der Fahrradfahrer registriert es als Aero-Update.',
  },
  postbote: {
    id: 'postbote',
    name: 'Postbote',
    x: 50,
    y: 80,
    w: 9,
    h: 18,
    look: 'Ein Postbote auf E-Roller. Liefert nichts. Symbolisch.',
    bark: 'Der Postbote nickt würdevoll. Bellen gehört zu seinem Berufsalltag.',
    sniff: 'Papierstaub, Diesel, eine ungelesene Mahnung.',
    pee: 'Du pinkelst die berufliche Stille des Postboten an. Er nimmt es als Zustellnachweis.',
  },
  labrador: {
    id: 'labrador',
    name: 'Labrador',
    x: 50,
    y: 85,
    w: 9,
    h: 14,
    look: 'Ein Labrador. Frisst gerade Luft. Aus Prinzip.',
    bark: 'Der Labrador bellt höflich zurück. Es ist die rituelle Form.',
    sniff: 'Bachlauf, Stockholz, eine entfernte Brötchentüte.',
    pee: 'Du pinkelst neben den Labrador. Er pinkelt zurück. Gleichstand.',
  },
  kind: {
    id: 'kind',
    name: 'Kind',
    x: 50,
    y: 85,
    w: 7,
    h: 16,
    look: 'Ein Kind. Ruft: "LÖWE!" — meint dich.',
    bark: 'Du bellst. Das Kind ruft noch lauter: "EIN BELLENDER LÖWE!"',
    sniff: 'Apfelschorle, Sandkasten, ein vergessenes Versprechen.',
    pee: 'Du markierst den Schatten des Kindes. Das Kind klatscht. Es versteht alles.',
  },
  knochen: {
    id: 'knochen',
    name: 'Knochen',
    x: 18,
    y: 70,
    w: 8,
    h: 8,
    look: 'Der Knochen der kontemplativen Gassirunde. Glitzernd. Würdig. Bereit.',
    take: {
      itemId: '__end__',
      narration:
        'Du nimmst den Knochen. Er fühlt sich an wie ein Schlusswort, das man nicht aussprechen muss.',
    },
    sniff: 'Er riecht nach Erde, Jahrzehnten und dem stillen Versprechen, dass etwas wartet.',
  },
};

export const COMBOS: ComboDef[] = [
  {
    a: 'tessa-fell',
    b: 'wiese',
    result:
      'Die Wiese wird flauschig. Vom Tor her ein leises Knarren — als hätte jemand zugesehen und genickt. Vielleicht lohnt ein Blick auf die Info-Tafel am linken Pfeiler.',
    effect: {
      questAdvance: 1,
      achievement: 'fell-mit-wiese',
      glitter: true,
      setFlag: { fluffLevel: 30 },
    },
  },
  {
    a: 'leckerli',
    b: 'passant',
    result: 'Der Passant ist beleidigt. Er ist nicht der Hund.',
  },
  {
    a: 'kotbeutel',
    b: 'pfütze',
    result: 'Nicht alles lässt sich eintüten.',
  },
  {
    a: 'fufu-blick',
    b: 'anderer-hund',
    result: 'Fufu wirft Mila einen stillen Blick zu. Tessa übernimmt das anschließende Wortgefecht.',
    effect: { startDuel: 'normal' },
  },
  {
    a: 'fufu-blick',
    b: 'dackel',
    result: 'Fufu fixiert den Dackel. Der Dackel macht sich länger.',
    effect: { startDuel: 'dackel' },
  },
  {
    a: 'tessa-fell',
    b: 'pfütze',
    result: 'Eine hydrodynamische Katastrophe in Zeitlupe.',
  },
  {
    a: 'stock',
    b: 'wiese',
    result: 'Der Stock liegt da, als hätte er bereits alles gesagt.',
  },
  {
    a: 'stock',
    b: 'taube',
    result:
      'Die Taube hält den Stock für ein schlechtes Argument. Aber sie wackelt einmal mit dem Kopf und gibt den Weg frei.',
    effect: {
      setFlag: { taubeDistracted: true },
    },
  },
  {
    a: 'socke',
    b: 'stock',
    result: 'Eine Konstruktion, die nur in einem Hundekopf Sinn ergibt. Also Sinn.',
    effect: {
      removeItems: ['socke', 'stock'],
      addItems: ['stock-socken-hybrid'],
      setFlag: { stockSockeCombined: true },
    },
  },
  {
    a: 'becher',
    b: 'müll',
    result: 'Endlich Heimkehr.',
  },
  {
    a: 'leckerli',
    b: 'röchelieu',
    result:
      'Röchelieu schnaubt: "Khrrr... Bestechung ist unter meinem Stand. Reicht es noch?"',
  },
  {
    a: 'fufu-blick',
    b: 'müll',
    result: 'Der Mülleimer entschuldigt sich für Inhalt und Existenz.',
    effect: { achievement: 'müll-entschuldigt', toast: 'Mülleimer entschuldigt sich.' },
    requiresDog: 'fufu',
  },
  {
    a: 'leckerli',
    b: 'taube',
    result: 'Die Taube nimmt es als selbstverständlich. Wie alles.',
    effect: {
      removeItems: ['leckerli'],
      setFlag: { taubeDistracted: true },
    },
  },
  {
    a: 'becher',
    b: 'pfütze',
    result:
      'In der Reflexion erscheint kurz die Silhouette eines Knochens. Der Erzähler räuspert sich: "Der legendäre Knochen von Kassel — irgendwo hinter dem Tor."',
    effect: { achievement: 'reflexion-meister' },
  },
  {
    a: 'tessa-fell',
    b: 'müll',
    result: 'Der Mülleimer wird flauschig. Eine Beleidigung für beide Seiten.',
  },
  {
    a: 'tessa-fell',
    b: 'bank',
    result:
      'Die Bank wird zur Flauschbank. Eine Seniorin setzt sich, steht wieder auf, sagt: "Nein, das ist mir zu intim."',
  },
  {
    a: 'fufu-blick',
    b: 'taube',
    result: 'Die Taube erwidert den Blick. Du verlierst ein leises Duell.',
  },
  {
    a: 'stock',
    b: 'müll',
    result: 'Der Stock landet im Mülleimer. Nicht jeder Wurf will gewinnen.',
  },
  {
    a: 'stock',
    b: 'pfütze',
    result: 'Plotsch. Der Stock dümpelt. Wie ein Gedanke, der niemanden findet.',
  },
  {
    a: 'kotbeutel',
    b: 'müll',
    result:
      'Der Kotbeutel kommt nach Hause. Niemand weint. Niemand lacht. Es ist gut so.',
  },
  {
    a: 'becher',
    b: 'passant',
    result:
      'Du reichst dem Passanten seinen Becher. Er sagt: "Behaltet ihn. Ich brauche eine Pause vom Konsum."',
  },
  {
    a: 'stock-socken-hybrid',
    b: 'wiese',
    result:
      'Der Hybrid steht auf der Wiese, als hätte er einen Termin. Die Wiese tut so, als sei sie pünktlich.',
  },
];

export const UNFITTING_DEFAULTS: string[] = [
  'Das ergibt nicht einmal in einem Traum Sinn.',
  'Selbst Fufu hebt eine Augenbraue. Beide.',
  'Tessa schaut. Du schämst dich automatisch.',
  'Der philosophische Stock schweigt vielsagend.',
  'Die Wiese rauscht missbilligend.',
  'Du spürst, wie das Universum kurz die Augen rollt.',
  'Nicht jede Idee verdient Ausführung. Das ist eine davon.',
  'Selbst Hunde haben Standards.',
  'Wäre das gut, hätte es bereits jemand im Internet gepostet.',
  'Du legst es kurz weg. Aus Respekt vor dir selbst.',
  'Ein Versuch. Ein gescheiterter.',
  'Die Vorstellung allein reicht als Bestrafung.',
  'Hier endet die Logik. Dort beginnt das Bellen.',
  'Du tust so, als sei nichts passiert. Das ist die richtige Strategie.',
  'Selbst Tauben würden das verweigern.',
];

export const VERB_FAILS: Record<Verb, string[]> = {
  look: ['Nichts Besonderes. Sehr besonders.'],
  take: [
    'Das nimmst du nicht. Nicht heute. Nicht so.',
    'Mitnehmen wäre zu menschlich.',
  ],
  use: ['Damit lässt sich hier nichts anfangen.'],
  talk: ['Hier redet niemand zurück. Vielleicht aus gutem Grund.'],
  sniff: ['Geruchstechnisch unauffällig. Verdächtig unauffällig.'],
  bark: ['Du bellst. Die Welt bleibt Welt.'],
  combine: ['Diese beiden Dinge mögen sich nicht.'],
  gaze: ['Tessa blickt majestätisch. Nichts ändert sich. Außer der Stimmung.'],
  judge: ['Fufu urteilt. Das Objekt schweigt schuldig.'],
  pee: [
    'Du markierst die Luft. Sie nimmt es zur Kenntnis und vergisst es sofort.',
    'Kurzer Strahl, große Geste. Die Welt rotiert weiter.',
    'Du pinkelst aus reiner Ordnungsliebe. Niemand dankt es.',
  ],
};

export const NARRATOR_ONELINERS: string[] = [
  'Nicht jeder Stock ist ein Sinnangebot.',
  'Die Leine ist nur sichtbar gewordene Bindungstheorie.',
  'Auch eine Pfütze kann ein Spiegel sein, wenn man tief genug schnüffelt.',
  'Das Bellen ist die Sprache, die man wählt, wenn die andere nicht reicht.',
  'Manche Wiesen sind weicher als die Wahrheit, und das ist okay.',
];

export const FUFU_FLAUSCH_COMMENT =
  'Diese Wiese ist nun sozial übergriffig weich.';

export const BELL_DUEL_EASY: BellDuelPair[] = [
  {
    provocation: 'Du bellst wie ein Staubsauger mit Bindungsproblem.',
    correctCounter: 'Passend. Du riechst wie ein voller Beutel.',
    difficulty: 'easy',
  },
  {
    provocation: 'Menschen knien vor mir, sobald ich auftauche.',
    correctCounter: 'Ja, um die Leine aus deinen Beinen zu wickeln.',
    difficulty: 'easy',
  },
  {
    provocation: 'Selbst die Waschbären am Baumkreis haben mehr Würde als du.',
    correctCounter: 'Schön, dass du dich endlich wieder mit deiner Familie triffst.',
    difficulty: 'easy',
  },
  {
    provocation: 'Meine Narbe stammt aus einem epischen Revierkampf.',
    correctCounter: 'Mit wem? Dem Gartenschlauch?',
    difficulty: 'easy',
  },
  {
    provocation: 'Dein Fell hat schon bessere Zeiten gesehen.',
    correctCounter: 'Das ist Patina. Bei dir \'ne ungeklärte Erbschaftsfrage.',
    difficulty: 'easy',
  },
  {
    provocation: 'Ich habe in jeder Hundeschule eine Akte.',
    correctCounter: 'Unter „Bitte nicht erneut aufnehmen“.',
    difficulty: 'easy',
  },
  {
    provocation: 'Meine Schnauze ist berühmt im ganzen Stadtteil.',
    correctCounter:
      'Das erklärt, warum in der Südstadt bald alle Fenster doppelt verglast sind.',
    difficulty: 'easy',
  },
  {
    provocation: 'Ich habe einmal einen Briefträger zum Weinen gebracht.',
    correctCounter: 'Durch deinen Anblick?',
    difficulty: 'easy',
  },
  {
    provocation: 'Du wirkst wie eine misslungene Kreuzung aus Hoffnung und Husten.',
    correctCounter:
      'Und du wie das, was übrig bleibt, wenn der Frisör resigniert.',
    difficulty: 'easy',
  },
  {
    provocation: 'Mein Herrchen ist Anwalt.',
    correctCounter: 'Dann frag ihn mal, ob Peinlichkeit strafmildernd wirkt.',
    difficulty: 'easy',
  },
  {
    provocation: 'Ich habe sogar den Brunnen zum Schweigen gebracht.',
    correctCounter:
      'Das war der Hausmeister. Er nennt es Winterpause.',
    difficulty: 'easy',
  },
  {
    provocation: 'Dein Bellen klingt wie ein defekter Föhn.',
    correctCounter: 'Dann stell dich näher ran. Vielleicht kriege ich deine Frisur noch gerettet.',
    difficulty: 'easy',
  },
];

export const BELL_DUEL_RHYME: BellDuelPair[] = [
  {
    provocation:
      'Dein Fell ist matt, dein Blick ist schwer, ich bell dich weg wie nie zuvor.',
    correctCounter:
      'Dein Reim ist krumm, dein Atem schal, ich bleibe stehen. Du bist egal.',
    difficulty: 'rhyme',
  },
  {
    provocation:
      'Ich bin der Schnellste auf dem Platz, du hingegen nur ein Klotz.',
    correctCounter:
      'Schnell und doof ist keine Kunst, du bist Geschwindigkeit ohne Substanz.',
    difficulty: 'rhyme',
  },
  {
    provocation:
      'Ich beiße in jeden Briefkasten rein, du wagst dich kaum aus dem Heim.',
    correctCounter:
      'Wer Briefkästen jagt, hat schon verloren, du bist im Streit mit deinen Ohren.',
    difficulty: 'rhyme',
  },
  {
    provocation:
      'Mein Stammbaum reicht zurück bis Rom, du dagegen wirkst wie ein Pseudonym.',
    correctCounter:
      'Dein Stammbaum ist ein Kreuzworträtsel, das niemand löst und niemand wettet.',
    difficulty: 'rhyme',
  },
  {
    provocation:
      'Ich war auf der Hundewiese König, du dort höchstens Tagessieger im Gewöhnlich.',
    correctCounter:
      'Der König röchelt, der Hofstaat lacht, du hast die Krone falsch herum gemacht.',
    difficulty: 'rhyme',
  },
  {
    provocation: 'Mein Bellen ist Sinfonie, deines klingt wie Bronchitis am Knie.',
    correctCounter:
      'Deine Sinfonie ist Hustenanfall, du bist Musikgeschichte im freien Fall.',
    difficulty: 'rhyme',
  },
  {
    provocation:
      'Du wirkst wie ein Gedicht, das niemand schreibt, und das auch besser unterbleibt.',
    correctCounter:
      'Du bist die Strophe, die man kürzt, weil sie das ganze Werk verstürzt.',
    difficulty: 'rhyme',
  },
  {
    provocation:
      'Ich bin der Sturm, ich bin der Wind, du bist das Blatt, das schon verschwind.',
    correctCounter:
      'Du bist der Wind aus einem Schlauch, ich bin der Baum. Du brichst am Bauch.',
    difficulty: 'rhyme',
  },
];

export const BELL_DUEL_BOSS: BellDuelPair[] = [
  { provocation: 'Khrrr… Ich kämpfe mit der Eleganz eines königlichen Stiers.', correctCounter: 'Oh, wie passend. Du kämpfst wie eine Kuh.', difficulty: 'boss' },
  {
    provocation:
      'Khrrr... Ihr seid das Plädoyer einer Generation ohne Metier.',
    correctCounter: 'Und du bist das Varieté einer Lunge ohne Karriere.',
    difficulty: 'boss',
  },
  {
    provocation:
      'Khrrr... Eure Odyssee endet hier, auf diesem unwürdigen Trottoir.',
    correctCounter:
      'Deine endet schon bei der nächsten Treppe. Wir hörens röcheln.',
    difficulty: 'boss',
  },
  {
    provocation:
      'Khrrr... Ich bin der letzte Großherzog der gepflegten Hundetracht.',
    correctCounter:
      'Khrrr… hörst du das? Das ist nicht Adel. Das ist dein Brustkorb, der um Republik bittet.',
    difficulty: 'boss',
  },
  {
    provocation:
      'Khrrr… Du bellst. Ich lasse Jahrhunderte aus meinem Brustkorb sprechen.',
    correctCounter:
      'Dann klingt Geschichte also wie ein nasser Blasebalg im Sterben.',
    difficulty: 'boss',
  },
  // Boss 5: CMI-Hommage im Spirit (Curse of Monkey Island Eltern-Diss-Pattern),
  // in Röchelieu-Diktion neu gefasst (Zuchtbuch/Fundbüro statt
  // sterilisieren/identifizieren). CMI-Original bleibt als Referenz im
  // Bell-Duell-V2-Plan (~/.claude/plans/ich-finde-dieses-duell-mutable-aho.md)
  // für späteres Drei-Zeilen-Pattern.
  {
    provocation:
      'Khrrr… Haben deine Eltern nach deinem Wurf das Zuchtbuch verbrannt?',
    correctCounter:
      'Immerhin stand ich drin. Bei dir war nur ein Pfotenabdruck im Fundbüro.',
    difficulty: 'boss',
  },
];

export const DUEL_VICTORY_LINES: string[] = [
  'Würde verteidigt. Welt geordnet.',
  'Der Gegner zieht ab wie ein nicht angekommener Witz.',
  'Sieg. Ohne Häme. Mit Haltung.',
  'Bellen ist die kürzeste Form von Recht haben.',
];

export const DUEL_DEFEAT_LINES: string[] = [
  'Du verlierst Würde, aber nicht dich selbst. Außer vielleicht kurz.',
  'Nicht jede Niederlage ist ein Versagen. Diese hier schon, aber nicht jede.',
  'Du gehst geschlagen. Aber stilvoll geschlagen.',
];

export const RÖCHELIEU_WIN_LINE =
  'Khrrr... Bravo. Möget ihr nie heiser werden.';

export const PASSANT_DIALOG: PassantDialogOption[] = [
  {
    label: '(Tessa) "Wir gehören eher einander."',
    speaker: 'tessa',
    response:
      'Der Passant nickt versonnen. "Die Taube weiß was. Sie weiß immer was. Aber sie redet nur mit Tieren, die sie für würdig hält."',
    correct: true,
  },
  {
    label: '(Fufu) "Ich gehöre niemandem. Auch nicht mir selbst."',
    speaker: 'fufu',
    response:
      'Der Passant blinzelt. Er sucht in seinem Wortschatz nach etwas, das er nicht findet, und geht weiter.',
  },
  {
    label: '"Wuff."',
    speaker: 'narrator',
    response: 'Der Passant sagt: "Verstehe." Geht weiter.',
  },
  {
    label: '(Tessa) "Haben Sie einen Knochen gesehen?"',
    speaker: 'tessa',
    response:
      'Der Passant: "Nur den, den ich mit meiner Mutter zu klären habe."',
  },
];

const eventTaubeBlocking: RandomEvent = {
  id: 'taube',
  weight: 30,
  guaranteed: false,
  available: (s) => s.questStage >= 2 && !s.taubeDistracted,
  onTrigger: () => ({
    currentRandomEvent: {
      id: 'taube',
      startedAt: Date.now(),
      ttl: 999999,
      hotspotId: 'taube',
    },
    narration:
      'Eine Taube setzt sich mitten auf den Weg. Sie wartet. Auf was, sagt sie nicht.',
  }),
  spriteLabel: 'TAUBE',
};

export const RANDOM_EVENTS: RandomEvent[] = [
  {
    id: 'jogger',
    weight: 3,
    available: (s) => !s.gameEnded,
    onTrigger: () => ({
      currentRandomEvent: { id: 'jogger', startedAt: Date.now(), ttl: 45000, hotspotId: 'jogger' },
      narration: 'Ein Jogger in rot läuft vorbei. Er ist im Modus.',
    }),
    spriteLabel: 'JOGGER',
  },
  {
    id: 'seniorin-dackel',
    weight: 2,
    available: (s) => !s.gameEnded && !s.inventory.includes('mopsorden'),
    onTrigger: () => ({
      currentRandomEvent: {
        id: 'seniorin-dackel',
        startedAt: Date.now(),
        ttl: 18000,
        hotspotId: 'dackel',
      },
      narration:
        'Eine Seniorin mit Dackel kommt vorbei. Der Dackel knurrt diplomatisch.',
    }),
    spriteLabel: 'DACKEL',
  },
  {
    id: 'kind',
    weight: 2,
    available: (s) => !s.gameEnded && s.activeDog === 'tessa',
    onTrigger: (s) => ({
      currentRandomEvent: { id: 'kind', startedAt: Date.now(), ttl: 40000, hotspotId: 'kind' },
      narration:
        'Ein Kind ruft: "Guck mal, ein Löwe!" Tessa nimmt das Kompliment würdevoll entgegen. Flauschlevel +5.',
      fluffLevel: Math.min(100, s.fluffLevel + 5),
    }),
    spriteLabel: 'KIND',
  },
  {
    id: 'fahrradfahrer',
    weight: 2,
    available: (s) => !s.gameEnded,
    onTrigger: () => ({
      currentRandomEvent: {
        id: 'fahrradfahrer',
        startedAt: Date.now(),
        ttl: 30000,
        hotspotId: 'fahrradfahrer',
      },
      narration:
        'Ein Fahrradfahrer klingelt aggressiv. Du bellst zurück im exakten Frequenzbereich der Klingel. Er ist verwirrt.',
    }),
    spriteLabel: 'RAD',
  },
  {
    id: 'labrador',
    weight: 2,
    available: (s) => !s.gameEnded,
    onTrigger: () => ({
      currentRandomEvent: {
        id: 'labrador',
        startedAt: Date.now(),
        ttl: 50000,
        hotspotId: 'labrador',
      },
      narration: 'Ein Labrador kommt von links und durchquert die Szene. Frisst gerade Luft. Aus Prinzip.',
    }),
    spriteLabel: 'LABRADOR',
  },
  {
    id: 'windstoss',
    weight: 3,
    available: (s) => !s.gameEnded,
    onTrigger: () => ({
      currentRandomEvent: {
        id: 'windstoss',
        startedAt: Date.now(),
        ttl: 3500,
      },
    }),
    spriteLabel: 'WIND',
  },
  eventTaubeBlocking,
  {
    id: 'anderer-hund',
    weight: 3,
    available: (s) =>
      !s.gameEnded && !s.normalDuelWon && s.questStage >= 2,
    onTrigger: () => ({
      currentRandomEvent: {
        id: 'anderer-hund',
        startedAt: Date.now(),
        ttl: 18000,
        hotspotId: 'anderer-hund',
      },
      narration:
        'Karim kommt mit Mila vorbei. Mila mustert euch wie eine unangekündigte Betriebsprüfung.',
    }),
    spriteLabel: 'HUND',
  },
  {
    id: 'passant-becher',
    weight: 30,
    available: (s) =>
      !s.gameEnded && s.questStage >= 1 && !s.inventory.includes('becher'),
    onTrigger: () => ({
      currentRandomEvent: {
        id: 'passant-becher',
        startedAt: Date.now(),
        ttl: 30000,
        hotspotId: 'passant',
      },
      narration:
        'Ein Passant kommt mit Kaffeebecher um die Ecke. Der Becher fällt. Du fängst ihn würdevoll auf.',
      addItem: 'becher',
    }),
    spriteLabel: 'PASSANT',
  },
  {
    id: 'postbote',
    weight: 1,
    available: (s) => !s.gameEnded,
    onTrigger: () => ({
      currentRandomEvent: {
        id: 'postbote',
        startedAt: Date.now(),
        ttl: 35000,
        hotspotId: 'postbote',
      },
      narration: 'Ein Postbote auf E-Roller. Er liefert nichts. Symbolisch.',
    }),
    spriteLabel: 'POST',
  },
];

export const SOCKE_FROM_MÜLL_SNIFF: { itemId: string; narration: string } = {
  itemId: 'socke',
  narration:
    'Du schnüffelst tief am Mülleimer und ziehst eine mysteriöse Socke hervor. Niemand erhebt Einspruch.',
};

export const ACHIEVEMENT_LABELS: Record<string, string> = {
  'fell-mit-wiese': 'Benutze Fell mit Wiese',
  'röchelieu-überröchelt': 'Röchelieu überröchelt',
  'würde-verteidigt': 'Würde verteidigt',
  'stock-entdeckt': 'Philosophischer Stock entdeckt',
  'pfützenmetaphysik': 'Pfützenmetaphysik',
  'flauschlevel-bedenklich': 'Flauschlevel: bedenklich',
  'scumm-denker': 'SCUMM-Denker:in',
  'tor-zur-welt': 'Tor zur Welt',
  'müll-entschuldigt': 'Mülleimer entschuldigt sich',
  'echo-allein': 'Echo bellt zurück',
  'hund-auflegen': 'Hund. Auflegen.',
  'symbiose': 'Symbiose der Persönlichkeiten',
  'gegenseitiges-vertrauen': 'Gegenseitiges Vertrauen',
  'reflexion-meister': 'Reflexion in der Pfütze',
  'erstes-pinkeln': 'Markiert',
  'hydraulisch-zuverlässig': 'Hydraulisch zuverlässig',
  'universalmarker': 'Universalmarker',
  'pinkler-gegen-anderen-hund': 'Diplomatie der höchsten Klasse',
};

export interface DogDescription {
  look: string;
  sniff: string;
  bark: string;
  talk: string;
  gaze?: string;
  judge?: string;
}

export const DOG_DESCRIPTIONS: Record<'tessa' | 'fufu', DogDescription> = {
  tessa: {
    look: 'Tessa. Leonberger. Goldbraunes Plüschtier mit der ruhigen Überzeugung, dass alles gut wird.',
    sniff: 'Sie riecht nach warmem Fell, Heuwiese und der leisen Andeutung von Käse aus einem früheren Leben.',
    bark: 'Tessa wuffft sanft zurück. Ihr Bellen ist mehr ein Vorschlag als ein Befehl.',
    talk: 'Tessa hört zu. Lange. Dann legt sie den Kopf schief, als hätte sie eine Antwort, die du dir selbst sagen sollst.',
    gaze: 'Tessa würdigt Fufu mit einem Blick, der selbst Fufu kurz ergreift. Es entsteht eine Pause, in der nichts gesagt werden muss.',
    judge: 'Tessa urteilt nicht. Sie schaut. Das ist schon das Urteil.',
  },
  fufu: {
    look: 'Fufu. Akita-Mix. Beige-creme mit dunkler Maske, aufrechten Ohren, eingerolltem Schwanz. Trägt ihren Adel mit minimaler Anstrengung.',
    sniff: 'Sie riecht nach Spitzohren, Reisigfeuer und der präzisen Note einer ungestellten Frage.',
    bark: 'Fufu antwortet mit einem einzigen Blick. Knapp. Aristokratisch. Endgültig.',
    talk: 'Fufu antwortet mit einem einzelnen Wort: „Wuff." Du verstehst alles und nichts.',
    gaze: 'Fufu schaut Tessa lange an. Sie findet keinen Anlass zur Geste.',
    judge: 'Fufu urteilt: zu groß. Zu freundlich. Zu plüschig. Bestanden.',
  },
};

export const DOG_SELF_REFUSAL: Record<string, string> = {
  look: 'Du schaust auf dich selbst. Es ändert nichts. Schön war\'s.',
  sniff: 'Du schnüffelst an dir selbst. Vertraut. Etwas einsam.',
  bark: 'Du bellst dich selbst an. Du bist nicht beeindruckt.',
  talk: 'Selbstgespräche unter Hunden sind eine zweifelhafte Disziplin.',
  gaze: 'Tessa würdigt sich selbst. Auch das ein gültiger Modus.',
  judge: 'Fufu urteilt über Fufu. Das Urteil bleibt unter uns.',
  take: 'Du nimmst dich nicht mit. Du bist schon da.',
  use: 'Auch das ist nicht der Weg.',
  combine: 'Kombiniere dich nicht selbst. Bleib intakt.',
  pee: 'Auf dich selbst pinkeln ist unter eurer Würde. Knapp.',
};
