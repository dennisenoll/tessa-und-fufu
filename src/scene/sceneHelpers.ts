import { HotspotDefinition, Point, SceneDefinition } from '../types';
import { nearestWalkablePoint } from '../walkbox';

export function findHotspotDefinition(
  scene: SceneDefinition,
  id: string,
): HotspotDefinition | undefined {
  return scene.hotspots.find((h) => h.id === id);
}

export function getInteractionPoint(
  scene: SceneDefinition,
  hotspotId: string,
): Point | null {
  const h = findHotspotDefinition(scene, hotspotId);
  if (!h) return null;
  if (h.interactAt) return h.interactAt;
  if (h.rect) {
    const cx = h.rect.x + h.rect.w / 2;
    const cy = h.rect.y + h.rect.h + 4;
    return nearestWalkablePoint(
      { x: cx, y: Math.min(98, cy) },
      scene.walkboxes,
      scene.blockedAreas,
    );
  }
  return null;
}
