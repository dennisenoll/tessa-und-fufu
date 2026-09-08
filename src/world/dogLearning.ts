/** Definitions checked against the publisher's Psychology 2e and AVSAB (see docs/DOG_LEARNING_SOURCES.md). */
export const DOG_LEARNING_SOURCES = [
  { id: 'classical', title: 'OpenStax · Klassische Konditionierung', url: 'https://openstax.org/books/psychology-2e/pages/6-2-classical-conditioning' },
  { id: 'operant', title: 'OpenStax · Operante Konditionierung', url: 'https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning' },
  { id: 'humane', title: 'AVSAB · Belohnungsbasiertes Hundetraining', url: 'https://avsab.org/resources/position-statements/' },
] as const;

export const OPERANT_QUADRANTS = [
  { id: 'positive-reinforcement', sign: '+', title: 'Positive Verstärkung', change: 'Etwas Angenehmes kommt hinzu.', effect: 'Das vorausgehende Verhalten wird häufiger.', example: 'Nach Tessas Rückkehr folgt ein begehrtes Leckerli. Kehrt sie dadurch in vergleichbaren Situationen häufiger zurück, wurde die Rückkehr positiv verstärkt.' },
  { id: 'negative-reinforcement', sign: '−', title: 'Negative Verstärkung', change: 'Etwas Unangenehmes fällt weg.', effect: 'Das vorausgehende Verhalten wird häufiger.', example: 'Das ist Entlastung als Folge eines Verhaltens. „Negativ“ bedeutet hier Entfernen, nicht Bestrafen. Im Spiel erzeugen wir dafür keinen Druck und keine Schreckreize.' },
  { id: 'positive-punishment', sign: '+', title: 'Positive Bestrafung', change: 'Etwas Unangenehmes kommt hinzu.', effect: 'Das vorausgehende Verhalten wird seltener.', example: '„Positiv“ beschreibt das Hinzufügen und ist kein Gütesiegel. Dies ist eine Begriffsdefinition; Schreckreize und körperliche Strafen sind keine Spiellösung.' },
  { id: 'negative-punishment', sign: '−', title: 'Negative Bestrafung', change: 'Etwas Angenehmes fällt weg.', effect: 'Das vorausgehende Verhalten wird seltener.', example: 'Endet zum Beispiel eine angenehme Aktivität als Folge eines Verhaltens und tritt dieses Verhalten danach seltener auf, beschreibt das negative Bestrafung.' },
] as const;

// Existing question/choice IDs stay stable so previously earned observations survive.
export const RACCOON_QUESTIONS = [
  { id: 'appetenz', question: 'Was beschreibt Jagd-Appetenz?', choices: [
    { id: 'appetenz-richtig', label: 'Bereitschaft und Suchverhalten: der Hund richtet sich auf mögliche Beute aus.' },
    { id: 'appetenz-falsch-1', label: 'Absichtlichen Ungehorsam, um Menschen zu ärgern.' },
    { id: 'appetenz-falsch-2', label: 'Ein festes Zeitfenster, das bei jedem Hund gleich lang ist.' },
  ], feedback: 'Appetenz meint hier die Bereitschaft und das Suchen nach passenden auslösenden Reizen. Das ist keine moralische Entscheidung gegen den Menschen.' },
  { id: 'lernen', question: 'Was kann klassische Konditionierung nach Pawlow hier erklären?', choices: [
    { id: 'lernen-richtig', label: 'Ein zuvor neutraler Reiz kündigt etwas Bedeutsames an und kann eine gelernte Erwartungsreaktion auslösen.' },
    { id: 'lernen-falsch-1', label: 'Dass der Hund zuerst einen gesprochenen Befehl verstehen muss.' },
    { id: 'lernen-falsch-2', label: 'Dass jede sichtbare Reaktion vollständig erlernt sein muss.' },
  ], feedback: 'Klassisch werden Reize verknüpft: Ein Hinweis kündigt zum Beispiel Futter an. Operant geht es dagegen um Folgen eines Verhaltens. Beide Lernwege können zusammenwirken; sie erklären nicht automatisch das gesamte Jagdverhalten.' },
  { id: 'signale', question: 'Was hilft beim Beobachten vor dem Losrennen?', choices: [
    { id: 'signale-richtig', label: 'Blick, Körperausrichtung, Spannung und Bewegung zusammen im jeweiligen Kontext lesen.' },
    { id: 'signale-falsch-1', label: 'Ein einziges Rutensignal als sichere Vorhersage nehmen.' },
    { id: 'signale-falsch-2', label: 'Annehmen, dass ein stiller Hund immer entspannt ist.' },
  ], feedback: 'Körpersignale brauchen Kontext. Eine einzelne Geste ist kein sicherer Schlüssel zu jedem Hund. Was als Nächstes hilft, hängt von der konkreten Situation ab.' },
  { id: 'vorzeichen', question: 'Fufu sortiert die Begriffe. Was bedeuten „positiv“ und „negativ“ bei operanten Folgen?', choices: [
    { id: 'vorzeichen-richtig', label: 'Positiv: etwas hinzufügen. Negativ: etwas entfernen. Erst die Verhaltenswirkung unterscheidet Verstärkung und Bestrafung.' },
    { id: 'vorzeichen-falsch-1', label: 'Positiv heißt immer freundlich, negativ heißt immer grausam.' },
    { id: 'vorzeichen-falsch-2', label: 'Positiv heißt Belohnen, negativ heißt Bestrafen.' },
  ], feedback: 'Plus und Minus beschreiben, was sich ändert. Verstärkung bedeutet: Verhalten wird häufiger. Bestrafung bedeutet: Verhalten wird seltener. Alle vier Kombinationen gehören zur operanten Konditionierung.' },
  { id: 'rueckkehr-belohnung', question: 'Tessa kehrt zurück, bekommt ein begehrtes Leckerli und kehrt dadurch künftig häufiger zurück. Was wurde beschrieben?', choices: [
    { id: 'rueckkehr-belohnung-richtig', label: 'Positive Verstärkung: Leckerli hinzu, Rückkehr häufiger.' },
    { id: 'rueckkehr-belohnung-falsch-1', label: 'Negative Verstärkung, weil der Abstand zum Menschen verschwindet.' },
    { id: 'rueckkehr-belohnung-falsch-2', label: 'Ausschließlich klassische Konditionierung, weil Futter vorkommt.' },
  ], feedback: 'Die Rückkehr hat eine angenehme Folge und wird dadurch häufiger: positive Verstärkung, also operantes Lernen. Ein Leckerli allein beweist diesen Effekt noch nicht; entscheidend ist die spätere Veränderung des Verhaltens.' },
  { id: 'angenehmes-entfaellt', question: 'Als Folge eines Verhaltens fällt etwas Angenehmes weg. Das Verhalten wird danach seltener. Welcher Begriff passt?', choices: [
    { id: 'angenehmes-entfaellt-richtig', label: 'Negative Bestrafung: Angenehmes weg, Verhalten seltener.' },
    { id: 'angenehmes-entfaellt-falsch-1', label: 'Negative Verstärkung: Das Wort „negativ“ reicht zur Zuordnung.' },
    { id: 'angenehmes-entfaellt-falsch-2', label: 'Positive Bestrafung: Jede Bestrafung fügt etwas hinzu.' },
  ], feedback: 'Negative Bestrafung entfernt etwas Angenehmes und verringert das vorausgehende Verhalten. Negative Verstärkung entfernt etwas Unangenehmes und erhöht Verhalten. Die Begriffe unterscheiden sich in beiden Punkten.' },
  { id: 'ressourcen', question: 'Futter, Stock, Schnüffelstelle oder der vertraute Mensch: Was zählt aus Hundesicht gerade als wertvolle Ressource?', choices: [
    { id: 'ressourcen-richtig', label: 'Das hängt von Hund und Situation ab. Gerade kann auch ein Jagdobjekt Tessas Aufmerksamkeit besonders stark binden.' },
    { id: 'ressourcen-falsch-1', label: 'Die vertraute Bezugsperson muss in jedem Moment stärker reizen als alles andere.' },
    { id: 'ressourcen-falsch-2', label: 'Nur Dinge, die ein Mensch kaufen kann; Orte und Sozialpartner zählen nicht.' },
  ], feedback: 'Ressourcen sind aus Hundesicht bedeutsame Dinge, Orte, Aktivitäten und soziale Kontakte: etwa Futter, Stock, Liegeplatz, Schnüffeln oder die vertraute Bezugsperson. Ihr Wert ist situationsabhängig. Der Waschbär bindet Tessas Aufmerksamkeit gerade besonders stark; das ist kein Urteil über ihre Bindung.' },
  { id: 'lohnt-sich', question: 'Warum wird manches Verhalten oft wiederholt, obwohl der Mensch es gar nicht belohnt?', choices: [
    { id: 'lohnt-sich-richtig', label: 'Es kann sich für den Hund selbst lohnen: etwa Schnüffeln oder Jagen. Lohnende Folgen begünstigen Wiederholung.' },
    { id: 'lohnt-sich-falsch-1', label: 'Nur der Mensch kann dafür sorgen, dass sich Verhalten für einen Hund lohnt.' },
    { id: 'lohnt-sich-falsch-2', label: 'Jedes Verhalten ist vollständig erlernt; angeborene Reaktionen und Bedürfnisse spielen keine Rolle.' },
  ], feedback: 'Verhalten, das sich für ein Tier lohnt, wird häufig wiederholt. Auch die Tätigkeit selbst kann lohnend sein, ohne Keks vom Menschen. Das ist eine hilfreiche Lernregel, aber keine vollständige Erklärung jedes Verhaltens: Bedürfnisse, angeborene Reaktionen und Kontext wirken ebenfalls mit.' },
  { id: 'leinenzug', question: 'Ein Hund zieht und kommt gerade dadurch zur begehrten Schnüffelstelle. Welches Verhalten kann sich hier lohnen?', choices: [
    { id: 'leinenzug-richtig', label: 'Das Ziehen: Zugang zum Schnüffeln kann es operant verstärken.' },
    { id: 'leinenzug-falsch-1', label: 'Das ist ausschließlich klassische Konditionierung; die Folge des Ziehens spielt keine Rolle.' },
    { id: 'leinenzug-falsch-2', label: 'Keines: Schnüffeln kann grundsätzlich keine Belohnung sein.' },
  ], feedback: 'Führt Ziehen zum begehrten Schnüffeln und wird es dadurch häufiger, ist es operant positiv verstärkt. Begleitende klassische Reizverknüpfungen sind zusätzlich möglich. Zugang zum Schnüffeln kann auch ruhiges Gehen mit lockerer Leine verstärken; lockere Leine ist deshalb nicht unmöglich.' },
] as const;
