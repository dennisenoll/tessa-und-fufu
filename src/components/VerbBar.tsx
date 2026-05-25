import { VERB_LABELS, VERB_ORDER } from '../gameData';
import { DogId, Verb } from '../types';

interface Props {
  selected: Verb | null;
  onSelect: (v: Verb) => void;
  activeDog: DogId;
}

export function VerbBar({ selected, onSelect, activeDog }: Props) {
  return (
    <div className="verb-bar">
      {VERB_ORDER.map((v) => {
        const disabled =
          (v === 'gaze' && activeDog !== 'tessa') ||
          (v === 'judge' && activeDog !== 'fufu');
        return (
          <button
            key={v}
            className={`verb-btn ${selected === v ? 'selected' : ''} ${
              disabled ? 'disabled' : ''
            }`}
            disabled={disabled}
            onClick={() => onSelect(v)}
          >
            {VERB_LABELS[v]}
          </button>
        );
      })}
    </div>
  );
}
