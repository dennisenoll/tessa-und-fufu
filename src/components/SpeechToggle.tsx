import { useEffect, useState } from 'react';
import { speech } from '../speech';
import './SpeechToggle.css';

/** The same switch stays reachable inside the modal duel as in the toolbar. */
export function SpeechToggle() {
  const [enabled, setEnabled] = useState(speech.getStatus().enabled);
  useEffect(() => speech.subscribe(status => setEnabled(status.enabled)), []);
  return <button type="button" className="speech-toggle" aria-pressed={enabled} onClick={() => speech.setEnabled(!speech.getStatus().enabled)}>
    Stimmen {enabled ? 'an' : 'aus'}
  </button>;
}
