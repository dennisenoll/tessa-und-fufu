import { useEffect, useState } from 'react';
import { speech } from '../speech';
import { spoken } from '../speech/cues';
import './ListenButton.css';

export function ListenButton({ label, ids }: { label: string; ids: readonly string[] }) {
  const [enabled, setEnabled] = useState(speech.getStatus().enabled);
  useEffect(() => speech.subscribe(status => setEnabled(status.enabled)), []);
  return <button type="button" className="listen-button" disabled={!enabled} title={enabled ? label : 'Zuerst Stimmen einschalten'}
    onClick={event => { event.stopPropagation(); speech.playSequence(`listen:${ids.join(':')}`, spoken(ids)); }}>{label}</button>;
}
