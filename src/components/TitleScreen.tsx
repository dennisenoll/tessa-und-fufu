import { TITLE_URL } from '../assets';
import { worldArt } from '../world/art';

export function TitleScreen({ onStart, onContinue }: { onStart: () => void; onContinue?: () => void }) {
  return <main className="title-screen" style={{ backgroundImage: `url(${worldArt('title') ?? TITLE_URL})` }}>
    <div className="title-copy">
      <p className="eyebrow">Die Karlsaue ruft. Fufu erwägt eine Antwort.</p>
      <h1>Tessa <span>&amp; Fufu</span></h1>
      <h2>Der legendäre Knochen der Aue</h2>
      <p>Ein gelbes Tor, ein uralter Baum und eine Insel voller Versprechen.
        Zwei Hündinnen treten die Reise an. Eine davon hat Brombeeren eingeplant.</p>
      <blockquote>„Ich habe einen Plan.“ <span>— Tessa</span><br />
        „Meiner führt weiter.“ <span>— Fufu</span></blockquote>
      {onContinue && <button className="start-adventure" onClick={onContinue}>Spaziergang fortsetzen</button>}
      <button className={onContinue ? 'new-adventure' : 'start-adventure'} onClick={onStart}>{onContinue ? 'Von vorne schnüffeln' : 'Leinen los!'}</button>
      <p className="title-instructions">Verb wählen. Objekt anklicken. Unfug ausprobieren.<br />
        Die Porträts wechseln den Hund. Escape verwirft den Plan.</p>
    </div>
    <p className="title-footer">Keine Eile. Keine Sackgassen. Gelegentlich ein Mops.</p>
  </main>;
}
