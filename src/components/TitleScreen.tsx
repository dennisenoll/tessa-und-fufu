import { TITLE_URL } from '../assets';
import { worldArt } from '../world/art';
import './TitleScreen.css';
import { useEffect } from 'react';
import { speech } from '../speech';
import { HEAR } from '../speech/cues';
import { ListenButton } from './ListenButton';
import { SpeechToggle } from './SpeechToggle';

export function TitleScreen({ onStart, onContinue }: { onStart: () => void; onContinue?: () => void }) {
  useEffect(() => () => speech.stop(), []);
  return <main className="title-screen title-screen--fufu-plan">
    <div className="title-scene">
      <img className="title-scene-art" src={worldArt('title') ?? TITLE_URL}
        alt="Tessa und Fufu am See. Ein kleiner schwarzer Hund steht weit entfernt auf dem Weg zum Tempel." />
      <img className="title-distant-dog" src={worldArt('npc-sunny')} alt="" aria-hidden="true" />
      <aside className="title-fufu-thought" aria-label="Fufus kühner Plan">
        <span className="title-thought-label">Fufu denkt</span>
        <p>„Der Hund da hinten.<br />Ich sollte mich vorstellen.“</p>
      </aside>
      <svg className="title-thought-trail" viewBox="0 0 1600 900" aria-hidden="true" focusable="false">
        <ellipse cx="936" cy="705" rx="10" ry="8" />
        <ellipse cx="968" cy="729" rx="8" ry="6" />
        <ellipse cx="999" cy="749" rx="6" ry="4.5" />
        <ellipse cx="1032" cy="762" rx="4" ry="3" />
      </svg>
    </div>
    <div className="title-copy">
      <p className="eyebrow">Testfassung zur Hörabnahme · Die Karlsaue ruft.</p>
      <h1>Tessa <span>&amp; Fufu</span></h1>
      <h2>Der legendäre Knochen der Aue</h2>
      <p>Ein gelbes Tor, ein uralter Baum und eine Insel voller Versprechen.
        Zwei Hündinnen treten die Reise an. Eine davon hat Brombeeren eingeplant.</p>
      <blockquote>„Ich habe einen Plan.“ <span>— Tessa</span><br />
        „Ich gehe schon mal vor.“ <span>— Fufu</span></blockquote>
      <div className="title-actions">
        {onContinue && <button className="start-adventure" onClick={onContinue}>Spaziergang fortsetzen</button>}
        <div className="title-audio-controls">
          <ListenButton label="Fufus Gedanken anhören" ids={HEAR.title} />
          <SpeechToggle />
        </div>
        <button className={onContinue ? 'new-adventure' : 'start-adventure'} onClick={onStart}>{onContinue ? 'Von vorne schnüffeln' : 'Leinen los!'}</button>
      </div>
      <p className="title-instructions">Verb wählen. Objekt anklicken. Unfug ausprobieren.<br />
        Die Porträts wechseln den Hund. Escape verwirft den Plan.</p>
    </div>
    <p className="title-footer">Keine Eile. Keine Sackgassen. Gelegentlich ein Mops.</p>
  </main>;
}
