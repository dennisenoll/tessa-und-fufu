import { TITLE_URL } from '../assets';

export function TitleScreen({ onStart, onContinue }: { onStart: () => void; onContinue?: () => void }) {
  return <main className="title-screen" style={{ backgroundImage: `url(${TITLE_URL})` }}>
    <div className="title-copy">
      <p className="eyebrow">Ein philosophisch fragwürdiges Hunde-Adventure</p>
      <h1>Tessa <span>&amp; Fufu</span></h1>
      <h2>Benutze Fell mit Wiese</h2>
      <p>Hinter diesem Tor liegt der legendäre Knochen von Kassel.
        Davor stehen zwei Hunde. Und eine bemerkenswert unkooperative Welt.</p>
      <blockquote>„Ich habe einen Plan.“ <span>— Tessa</span><br />
        „Das befürchte ich.“ <span>— Fufu</span></blockquote>
      {onContinue && <button className="start-adventure" onClick={onContinue}>Spaziergang fortsetzen</button>}
      <button className={onContinue ? 'new-adventure' : 'start-adventure'} onClick={onStart}>{onContinue ? 'Von vorne schnüffeln' : 'Leinen los!'}</button>
      <p className="title-instructions">Verb wählen. Objekt anklicken. Unfug ausprobieren.<br />
        Die Porträts wechseln den Hund. Escape verwirft den Plan.</p>
    </div>
    <p className="title-footer">Keine Eile. Keine Sackgassen. Gelegentlich ein Mops.</p>
  </main>;
}
