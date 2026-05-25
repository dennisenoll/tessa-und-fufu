import { useEffect, useRef, useState } from 'react';
import { HotspotDefinition, OccluderDefinition, Polygon, SceneDefinition } from '../types';
import './editor.css';

interface Props {
  scene: SceneDefinition;
  onHotspotsChange?: (hs: HotspotDefinition[]) => void;
  onEditModeChange?: (active: boolean) => void;
}

type HotspotRect = { x: number; y: number; w: number; h: number };
type DragMode =
  | { kind: 'move'; startMouseX: number; startMouseY: number; startRect: HotspotRect }
  | { kind: 'resize'; corner: 'tl' | 'tr' | 'bl' | 'br'; startMouseX: number; startMouseY: number; startRect: HotspotRect }
  | { kind: 'interact'; startMouseX: number; startMouseY: number; startInteract: { x: number; y: number } };

export function HotspotEditor({ scene, onHotspotsChange, onEditModeChange }: Props) {
  const [showHotspots, setShowHotspots] = useState(false);
  const [showWalk, setShowWalk] = useState(false);
  const [showOccluders, setShowOccluders] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hotspots, setHotspots] = useState<HotspotDefinition[]>(scene.hotspots);
  const sceneRectRef = useRef<DOMRect | null>(null);
  const dragRef = useRef<{ mode: DragMode; targetId: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHotspots(scene.hotspots);
  }, [scene.hotspots]);

  useEffect(() => {
    onEditModeChange?.(editMode);
  }, [editMode, onEditModeChange]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!e.ctrlKey || !e.shiftKey) return;
      const key = e.key.toLowerCase();
      if (key === 'h') {
        e.preventDefault();
        setShowHotspots((v) => !v);
      } else if (key === 'w') {
        e.preventDefault();
        setShowWalk((v) => !v);
      } else if (key === 'o') {
        e.preventDefault();
        setShowOccluders((v) => !v);
      } else if (key === 'e') {
        e.preventDefault();
        setEditMode((v) => !v);
        setShowHotspots(true);
      } else if (key === 's') {
        e.preventDefault();
        exportToClipboard(hotspots);
      }
    };

    const keyMove = (e: KeyboardEvent) => {
      if (!editMode || !selectedId) return;
      const step = e.shiftKey ? 0.25 : 1;
      const resize = e.altKey;
      let dx = 0, dy = 0;
      if (e.key === 'ArrowLeft') dx = -step;
      else if (e.key === 'ArrowRight') dx = step;
      else if (e.key === 'ArrowUp') dy = -step;
      else if (e.key === 'ArrowDown') dy = step;
      else return;
      e.preventDefault();

      setHotspots((list) => {
        const next = list.map((h) => {
          if (h.id !== selectedId || !h.rect) return h;
          const r = h.rect;
          if (resize) {
            return { ...h, rect: { ...r, w: Math.max(1, r.w + dx), h: Math.max(1, r.h + dy) } };
          }
          return { ...h, rect: { ...r, x: clamp(r.x + dx), y: clamp(r.y + dy) } };
        });
        onHotspotsChange?.(next);
        return next;
      });
    };

    window.addEventListener('keydown', handler);
    window.addEventListener('keydown', keyMove);
    return () => {
      window.removeEventListener('keydown', handler);
      window.removeEventListener('keydown', keyMove);
    };
  }, [hotspots, editMode, selectedId, onHotspotsChange]);

  useEffect(() => {
    if (!containerRef.current) return;
    const scene = containerRef.current.closest('.scene') as HTMLElement | null;
    const update = () => {
      sceneRectRef.current = scene?.getBoundingClientRect() ?? null;
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    if (!editMode) return;
    const onMove = (e: MouseEvent) => {
      const drag = dragRef.current;
      const rect = sceneRectRef.current;
      if (!drag || !rect) return;
      const dxPercent = ((e.clientX - getStartX(drag.mode)) / rect.width) * 100;
      const dyPercent = ((e.clientY - getStartY(drag.mode)) / rect.height) * 100;

      setHotspots((list) =>
        list.map((h) => {
          if (h.id !== drag.targetId) return h;
          if (drag.mode.kind === 'interact') {
            const ix = clamp(drag.mode.startInteract.x + dxPercent);
            const iy = clamp(drag.mode.startInteract.y + dyPercent);
            const next = { ...h, interactAt: { x: round2(ix), y: round2(iy) } };
            onHotspotsChange?.(applyMap(list, h.id, next));
            return next;
          }
          if (!h.rect) return h;
          if (drag.mode.kind === 'move') {
            const r = drag.mode.startRect;
            const next = {
              ...h,
              rect: { ...h.rect, x: round2(clamp(r.x + dxPercent)), y: round2(clamp(r.y + dyPercent)) },
            };
            onHotspotsChange?.(applyMap(list, h.id, next));
            return next;
          }
          const r = drag.mode.startRect;
          let nx = r.x, ny = r.y, nw = r.w, nh = r.h;
          if (drag.mode.corner === 'tl') {
            nx = r.x + dxPercent; ny = r.y + dyPercent;
            nw = r.w - dxPercent; nh = r.h - dyPercent;
          } else if (drag.mode.corner === 'tr') {
            ny = r.y + dyPercent;
            nw = r.w + dxPercent; nh = r.h - dyPercent;
          } else if (drag.mode.corner === 'bl') {
            nx = r.x + dxPercent;
            nw = r.w - dxPercent; nh = r.h + dyPercent;
          } else {
            nw = r.w + dxPercent; nh = r.h + dyPercent;
          }
          if (nw < 1) nw = 1;
          if (nh < 1) nh = 1;
          const next = {
            ...h,
            rect: { x: round2(nx), y: round2(ny), w: round2(nw), h: round2(nh) },
          };
          onHotspotsChange?.(applyMap(list, h.id, next));
          return next;
        }),
      );
    };
    const onUp = () => {
      dragRef.current = null;
      document.body.style.userSelect = '';
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [editMode, onHotspotsChange]);

  const startDrag = (
    e: React.MouseEvent,
    targetId: string,
    mode: DragMode,
  ) => {
    e.stopPropagation();
    e.preventDefault();
    dragRef.current = { mode, targetId };
    document.body.style.userSelect = 'none';
    setSelectedId(targetId);
  };

  if (!showHotspots && !showWalk && !showOccluders) {
    return (
      <div ref={containerRef} className="hotspot-editor-hint">
        Dev: Ctrl+Shift+H Hotspots · Ctrl+Shift+W Walkbox · Ctrl+Shift+O Occluders · Ctrl+Shift+E Edit · Ctrl+Shift+S Export
      </div>
    );
  }

  const selectedHotspot = hotspots.find((h) => h.id === selectedId);

  return (
    <div ref={containerRef} className={`hotspot-editor-root ${editMode ? 'edit-mode' : ''}`}>
      <div className="hotspot-editor-hint">
        Dev: Ctrl+Shift+H Hotspots · Ctrl+Shift+W Walkbox · Ctrl+Shift+O Occluders · Ctrl+Shift+E Edit · Ctrl+Shift+S Export
        {editMode && (
          <span style={{ color: '#f4d57a', marginLeft: 12 }}>
            EDIT — drag boxes/corners · drag pink dot for interactAt · Shift+arrows fein
          </span>
        )}
      </div>

      {showWalk && <WalkOverlay walkboxes={scene.walkboxes} blocked={scene.blockedAreas} />}
      {showOccluders && <OccluderOverlay occluders={scene.occluders} />}

      {showHotspots && (
        <div className="hotspot-overlay">
          {hotspots.filter((h) => h.rect).map((h) => (
            <HotspotBox
              key={h.id}
              hotspot={h}
              rect={h.rect!}
              selected={selectedId === h.id}
              editMode={editMode}
              onSelect={() => setSelectedId(h.id)}
              onStartMove={(e) => startDrag(e, h.id, {
                kind: 'move',
                startMouseX: e.clientX,
                startMouseY: e.clientY,
                startRect: { ...h.rect! },
              })}
              onStartResize={(e, corner) => startDrag(e, h.id, {
                kind: 'resize',
                corner,
                startMouseX: e.clientX,
                startMouseY: e.clientY,
                startRect: { ...h.rect! },
              })}
              onStartInteractDrag={(e) => {
                if (!h.interactAt) return;
                startDrag(e, h.id, {
                  kind: 'interact',
                  startMouseX: e.clientX,
                  startMouseY: e.clientY,
                  startInteract: { ...h.interactAt },
                });
              }}
            />
          ))}
        </div>
      )}

      {editMode && selectedHotspot?.rect && (
        <div
          className="hotspot-tooltip"
          style={{
            left: `${selectedHotspot.rect.x + selectedHotspot.rect.w / 2}%`,
            top: `${selectedHotspot.rect.y}%`,
          }}
        >
          {selectedHotspot.name} · x:{selectedHotspot.rect.x.toFixed(1)} y:{selectedHotspot.rect.y.toFixed(1)} w:{selectedHotspot.rect.w.toFixed(1)} h:{selectedHotspot.rect.h.toFixed(1)}
          {selectedHotspot.interactAt && (
            <> · ix:{selectedHotspot.interactAt.x.toFixed(1)} iy:{selectedHotspot.interactAt.y.toFixed(1)}</>
          )}
        </div>
      )}
    </div>
  );
}

function HotspotBox({
  hotspot,
  rect,
  selected,
  editMode,
  onSelect,
  onStartMove,
  onStartResize,
  onStartInteractDrag,
}: {
  hotspot: HotspotDefinition;
  rect: HotspotRect;
  selected: boolean;
  editMode: boolean;
  onSelect: () => void;
  onStartMove: (e: React.MouseEvent) => void;
  onStartResize: (e: React.MouseEvent, corner: 'tl' | 'tr' | 'bl' | 'br') => void;
  onStartInteractDrag: (e: React.MouseEvent) => void;
}) {
  return (
    <div
      className={`editor-hotspot ${selected ? 'selected' : ''} ${editMode ? 'editable' : ''}`}
      style={{
        left: `${rect.x}%`,
        top: `${rect.y}%`,
        width: `${rect.w}%`,
        height: `${rect.h}%`,
      }}
      onMouseDown={(e) => {
        if (!editMode) return;
        if (e.button !== 0) return;
        onSelect();
        onStartMove(e);
      }}
      onClick={(e) => {
        if (!editMode) return;
        e.stopPropagation();
        onSelect();
      }}
    >
      <span className="editor-label">{hotspot.name}</span>
      {hotspot.interactAt && (
        <div
          className={`interact-dot ${editMode ? 'draggable' : ''}`}
          style={{
            left: `${((hotspot.interactAt.x - rect.x) / rect.w) * 100}%`,
            top: `${((hotspot.interactAt.y - rect.y) / rect.h) * 100}%`,
          }}
          title="interactAt"
          onMouseDown={(e) => {
            if (!editMode) return;
            e.stopPropagation();
            onStartInteractDrag(e);
          }}
        />
      )}
      {editMode && selected && (
        <>
          <div className="resize-handle tl" onMouseDown={(e) => onStartResize(e, 'tl')} />
          <div className="resize-handle tr" onMouseDown={(e) => onStartResize(e, 'tr')} />
          <div className="resize-handle bl" onMouseDown={(e) => onStartResize(e, 'bl')} />
          <div className="resize-handle br" onMouseDown={(e) => onStartResize(e, 'br')} />
        </>
      )}
    </div>
  );
}

function WalkOverlay({ walkboxes, blocked }: { walkboxes: Polygon[]; blocked: Polygon[] }) {
  return (
    <svg className="editor-svg-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
      {walkboxes.map((poly, i) => (
        <polygon
          key={`w-${i}`}
          points={poly.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="rgba(60, 200, 80, 0.18)"
          stroke="rgba(60, 200, 80, 0.85)"
          strokeWidth="0.25"
        />
      ))}
      {blocked.map((poly, i) => (
        <polygon
          key={`b-${i}`}
          points={poly.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="rgba(220, 50, 50, 0.18)"
          stroke="rgba(220, 50, 50, 0.85)"
          strokeWidth="0.25"
        />
      ))}
    </svg>
  );
}

function OccluderOverlay({ occluders }: { occluders: OccluderDefinition[] }) {
  return (
    <svg className="editor-svg-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
      {occluders.map((occ) => (
        <polygon
          key={occ.id}
          points={occ.polygon.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="rgba(60, 120, 220, 0.22)"
          stroke="rgba(60, 120, 220, 0.9)"
          strokeWidth="0.3"
        />
      ))}
    </svg>
  );
}

function clamp(v: number): number {
  return Math.max(0, Math.min(100, v));
}

function round2(v: number): number {
  return Math.round(v * 10) / 10;
}

function getStartX(mode: DragMode): number {
  return mode.startMouseX;
}

function getStartY(mode: DragMode): number {
  return mode.startMouseY;
}

function applyMap(
  list: HotspotDefinition[],
  id: string,
  next: HotspotDefinition,
): HotspotDefinition[] {
  return list.map((h) => (h.id === id ? next : h));
}

function exportToClipboard(hotspots: HotspotDefinition[]) {
  const ts = hotspots
    .map((h) => {
      const rect = h.rect
        ? `rect: { x: ${h.rect.x}, y: ${h.rect.y}, w: ${h.rect.w}, h: ${h.rect.h} }`
        : '';
      const interact = h.interactAt
        ? `interactAt: { x: ${h.interactAt.x}, y: ${h.interactAt.y} }`
        : '';
      const visibleIf = h.visibleIf ? `visibleIf: '${h.visibleIf}'` : '';
      const parts = [
        `  id: '${h.id}'`,
        `  name: '${h.name}'`,
        rect && `  ${rect}`,
        interact && `  ${interact}`,
        visibleIf && `  ${visibleIf}`,
      ].filter(Boolean);
      return `{\n${parts.join(',\n')},\n}`;
    })
    .join(',\n');
  const out = `[\n${ts}\n]`;
  navigator.clipboard
    .writeText(out)
    .then(() => console.info('[HotspotEditor] copied to clipboard'))
    .catch((err) => console.warn('[HotspotEditor] clipboard failed', err));
}
