import { DOG_LEARNING_SOURCES, OPERANT_QUADRANTS } from '../world/dogLearning';
import './DogLearningNotes.css';
import { useEffect } from 'react';
import { speech } from '../speech';
import { HEAR } from '../speech/cues';
import { ListenButton } from './ListenButton';

/** Optional reading only: opening a note never answers a question or changes progress. */
export function DogLearningNotes({ className = '' }: { className?: string }) {
  useEffect(() => () => speech.stop(), []);
  return <section className={`dog-learning-notes ${className}`} aria-label="Hundeerziehung 101">
    <p className="dog-learning-intro">Hundeerziehung 101 <span>Fufus Lernnotizen: „Erst verstehen. Dann beeindruckend schauen.“</span></p>
    <ListenButton label="Fufus Motto anhören" ids={HEAR.notes} />

    <details className="dog-learning-card">
      <summary>Pawlow oder Skinner? Zwei Lernwege</summary>
      <div className="dog-learning-content">
        <h4>Klassisch: Ein Reiz kündigt einen anderen an</h4>
        <p>Bei Pawlow wurde ein zunächst neutraler Ton mit Futter verknüpft. Später löste schon der Ton Speichelfluss aus. Der Hund lernt eine Vorhersage; dafür muss er sich das Futter nicht erst durch eine Handlung verdienen.</p>
        <p className="dog-learning-example">Im Park: Das vertraute Geräusch der Futterdose kann bereits eine Erwartungsreaktion auslösen.</p>
        <h4>Operant: Verhalten hat Folgen</h4>
        <p>Ein Verhalten wird durch seine Folgen künftig häufiger oder seltener. Hierzu gehören Verstärkung und Bestrafung, jeweils positiv oder negativ.</p>
        <p className="dog-learning-example">Tessa kehrt zurück → ein begehrtes Leckerli folgt → sie kehrt dadurch in vergleichbaren Situationen häufiger zurück. Das ist positive Verstärkung.</p>
        <p>Im Alltag können beide Lernwege zusammenwirken. „Futter kommt vor“ allein unterscheidet sie nicht.</p>
      </div>
    </details>

    <details className="dog-learning-card">
      <summary>+ / −: Vier Folgen, zwei einfache Fragen</summary>
      <div className="dog-learning-content">
        <p><strong>Was ändert sich?</strong> Positiv (+) = hinzufügen. Negativ (−) = entfernen.</p>
        <p><strong>Was geschieht mit dem Verhalten?</strong> Verstärkung = häufiger. Bestrafung = seltener.</p>
        <dl className="dog-learning-quadrants">
          {OPERANT_QUADRANTS.map(quadrant => <div key={quadrant.id} className="dog-learning-quadrant">
            <dt><span aria-hidden="true">{quadrant.sign}</span>{quadrant.title}</dt>
            <dd><strong>{quadrant.change}</strong><br />{quadrant.effect}<p>{quadrant.example}</p></dd>
          </div>)}
        </dl>
        <p className="dog-learning-key">Negativ verstärken ist also etwas anderes als negativ bestrafen. Die Wörter beschreiben Lernvorgänge, keine moralischen Noten.</p>
      </div>
    </details>

    <details className="dog-learning-card">
      <summary>Was ist für einen Hund eine Ressource?</summary>
      <div className="dog-learning-content">
        <p>Was aus Hundesicht bedeutsam ist, kann zur Ressource werden. Das sind auch Orte, Aktivitäten und soziale Kontakte.</p>
        <ul className="dog-learning-resources">
          <li>Ein ruhiger <strong>Liegeplatz</strong>, etwa bei der grünen Bank.</li>
          <li>Eine interessante <strong>Schnüffelstelle</strong>.</li>
          <li>Ein begehrter <strong>Stock</strong>.</li>
          <li>Passendes <strong>Futter</strong>.</li>
          <li>Ein <strong>Sozialpartner</strong>, besonders die vertraute Bezugsperson, häufig der eigene Halter oder die eigene Halterin.</li>
        </ul>
        <p>Ihr Wert hängt von Hund, Bedürfnis und Situation ab. Es gibt keine feste Rangfolge, in der der Mensch immer vor allen anderen Anreizen stehen muss.</p>
        <p className="dog-learning-example">Der Waschbär bindet Tessas Aufmerksamkeit in diesem Moment besonders stark. Aus stark aktivierter Jagd zurückzurufen kann schwierig sein. Das bedeutet weder, dass Rückruf immer unmöglich ist, noch dass die Bindung zum Menschen versagt hat.</p>
        <p>Was sich für einen Hund lohnt, wird häufig wiederholt. Schnüffeln oder Jagen können schon durch die Tätigkeit selbst lohnend sein, auch wenn der Mensch das Verhalten unerwünscht findet. Nicht jedes Verhalten ist deshalb vollständig erlernt: Bedürfnisse, angeborene Reaktionen und Situation wirken mit.</p>
        <p className="dog-learning-example">Führt Leinenziehen zur begehrten Schnüffelstelle und wird es dadurch häufiger, verstärkt der Zugang das Ziehen operant. Klassische Reizverknüpfungen können daneben mitwirken. Zugang zum Schnüffeln kann auch ruhiges Gehen mit lockerer Leine verstärken.</p>
      </div>
    </details>

    <details className="dog-learning-card">
      <summary>Eine Belohnung ist noch kein Wirkungsnachweis</summary>
      <div className="dog-learning-content">
        <p>„Belohnung“ beschreibt oft, was wir nett meinen. Ob etwas ein Verhalten tatsächlich verstärkt, zeigt sich daran, ob dieses Verhalten unter vergleichbaren Bedingungen häufiger wird. Ein einzelner Keks beweist das nicht.</p>
        <p>Timing, Situation und das, was der Hund gerade wertvoll findet, gehören zum Blick auf den Lernvorgang. Ein Preisetikett und ein besonders lauter Ruf garantieren keine Wirkung.</p>
        <p>Unser Spiel setzt auf Beobachten, passende angenehme Folgen und Situationen, die der Hund bewältigen kann. Schreckreize und körperliche Strafen sind keine Lösung. Das passt zur Empfehlung der tierärztlichen Fachgesellschaft AVSAB für belohnungsbasiertes Training.</p>
      </div>
    </details>

    <details className="dog-learning-card dog-learning-sources">
      <summary>Fufus Quellenzettel</summary>
      <div className="dog-learning-content">
        <ul>{DOG_LEARNING_SOURCES.map(source => <li key={source.id}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul>
        <p>Die Parkbeispiele übertragen die Begriffe auf unsere Spielwelt. Tessas Rückruf setzt ein vorher trainiertes Signal voraus. Die 1.000-Euro-Regel ist eine Entscheidungshilfe, keine Erfolgsgarantie.</p>
      </div>
    </details>
  </section>;
}
