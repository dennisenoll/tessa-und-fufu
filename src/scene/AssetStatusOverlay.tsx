import { useState } from 'react';
import { AssetStatus } from './AssetManifest';

interface Props {
  status: AssetStatus | null;
}

export function AssetStatusOverlay({ status }: Props) {
  const [open, setOpen] = useState(false);
  if (!import.meta.env.DEV || !new URLSearchParams(location.search).has('debug') || !status) return null;
  const total = status.loaded.length + status.missing.length;
  const missingCount = status.missing.length;
  const requiredMissing = status.missing.filter((e) => e.required).length;

  return (
    <div className={`asset-status-overlay ${requiredMissing > 0 ? 'warn' : ''}`}>
      <button
        className="asset-status-pill"
        onClick={() => setOpen((v) => !v)}
        type="button"
      >
        {status.loaded.length}/{total} assets
        {missingCount > 0 && <span className="missing-count"> · {missingCount} missing</span>}
      </button>
      {open && missingCount > 0 && (
        <div className="asset-status-list">
          {status.missing.map((e) => (
            <div key={e.key} className={`row ${e.required ? 'req' : 'opt'}`}>
              <span className="tag">{e.required ? 'REQ' : 'opt'}</span>
              <span className="kind">{e.kind}</span>
              <span className="path">{e.path}</span>
            </div>
          ))}
        </div>
      )}
      <style>{`
        .asset-status-overlay {
          position: absolute;
          top: 4px;
          right: 4px;
          z-index: 9500;
          font-family: monospace;
          font-size: 11px;
        }
        .asset-status-pill {
          background: rgba(0, 0, 0, 0.6);
          color: rgba(255, 255, 255, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 3px;
          padding: 3px 8px;
          cursor: pointer;
          font: inherit;
        }
        .asset-status-overlay.warn .asset-status-pill {
          background: rgba(170, 30, 30, 0.75);
          border-color: rgba(255, 80, 80, 0.7);
          color: #ffe6e6;
        }
        .missing-count {
          color: #ffd070;
        }
        .asset-status-list {
          margin-top: 4px;
          background: rgba(0, 0, 0, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          padding: 6px 8px;
          max-height: 280px;
          overflow-y: auto;
          color: rgba(255, 255, 255, 0.85);
          min-width: 280px;
        }
        .asset-status-list .row {
          display: grid;
          grid-template-columns: 36px 90px 1fr;
          gap: 6px;
          padding: 2px 0;
        }
        .asset-status-list .row.req .tag {
          color: #ff8888;
        }
        .asset-status-list .row.opt .tag {
          color: #888;
        }
        .asset-status-list .kind {
          color: #aaa;
        }
        .asset-status-list .path {
          color: #ddd;
        }
      `}</style>
    </div>
  );
}
