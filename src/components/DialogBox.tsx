import { PASSANT_DIALOG } from '../gameData';

interface Props {
  open: boolean;
  onSelect: (idx: number) => void;
  responseLine: string | null;
  onDismiss: () => void;
}

export function DialogBox({ open, onSelect, responseLine, onDismiss }: Props) {
  if (!open) return null;
  return (
    <div className="dialog-box">
      <div className="dialog-prompt">
        PASSANT: &quot;Sind das Ihre Hunde?&quot;
      </div>
      {!responseLine && (
        <div className="dialog-options">
          {PASSANT_DIALOG.map((opt, idx) => (
            <button
              key={idx}
              className="dialog-option"
              onClick={() => onSelect(idx)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
      {responseLine && (
        <div className="dialog-response">
          <p>{responseLine}</p>
          <button className="dialog-continue" onClick={onDismiss}>
            Weiter
          </button>
        </div>
      )}
    </div>
  );
}
