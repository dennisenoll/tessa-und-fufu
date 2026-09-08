import { DogId } from '../types';
import { TESSA_PORTRAIT_URL, FUFU_PORTRAIT_URL } from '../assets';
import { worldArt } from '../world/art';

interface Props {
  active: DogId;
  musicOn: boolean;
  onSwitch: (d: DogId) => void;
  onToggleMusic: () => void;
  onToggleFullscreen: () => void;
  questHint: string;
}

export function Portraits({
  active,
  musicOn,
  onSwitch,
  onToggleMusic,
  onToggleFullscreen,
  questHint,
}: Props) {
  return (
    <div className="portraits">
      <button
        className={`portrait ${active === 'tessa' ? 'active' : ''}`}
        onClick={() => onSwitch('tessa')}
        aria-label="Tessa wählen"
      >
        <div
          className="portrait-img tessa-portrait"
          style={{ backgroundImage: `url(${worldArt('portrait-tessa') ?? TESSA_PORTRAIT_URL})` }}
        >
          <div className="portrait-fallback">T</div>
        </div>
        <span className="portrait-name">Tessa</span>
      </button>
      <button
        className={`portrait ${active === 'fufu' ? 'active' : ''}`}
        onClick={() => onSwitch('fufu')}
        aria-label="Fufu wählen"
      >
        <div
          className="portrait-img fufu-portrait"
          style={{ backgroundImage: `url(${worldArt('portrait-fufu') ?? FUFU_PORTRAIT_URL})` }}
        >
          <div className="portrait-fallback">F</div>
        </div>
        <span className="portrait-name">Fufu</span>
      </button>
      <div className="settings-stack">
        <details className="quest-hint"><summary>Gedanken ordnen</summary><p>{questHint}</p></details>
        <button className="settings-btn" onClick={onToggleMusic}>
          ♪ Musik {musicOn ? 'an' : 'aus'}
        </button>
        <button className="settings-btn" onClick={onToggleFullscreen}>
          ⛶ Vollbild
        </button>
      </div>
    </div>
  );
}
