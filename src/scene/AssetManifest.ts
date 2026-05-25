import { useEffect, useState } from 'react';
import { AssetManifest, AssetManifestEntry } from '../types';
import { resolveAssetUrl } from '../levels/parkplatz/assets';

export interface AssetStatus {
  loaded: AssetManifestEntry[];
  missing: AssetManifestEntry[];
  urls: Record<string, string>;
}

const cache = new Map<string, AssetStatus>();

export async function validateManifest(manifest: AssetManifest): Promise<AssetStatus> {
  const cached = cache.get(manifest.scene);
  if (cached) return cached;

  const loaded: AssetManifestEntry[] = [];
  const missing: AssetManifestEntry[] = [];
  const urls: Record<string, string> = {};

  await Promise.all(
    manifest.entries.map(async (entry) => {
      const url = resolveAssetUrl(entry.path);
      if (!url) {
        missing.push(entry);
        return;
      }
      const ok = await probeImage(url);
      if (ok) {
        loaded.push(entry);
        urls[entry.key] = url;
      } else {
        missing.push(entry);
      }
    }),
  );

  const status: AssetStatus = { loaded, missing, urls };
  cache.set(manifest.scene, status);
  logStatus(manifest.scene, status);
  return status;
}

function probeImage(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

function logStatus(scene: string, status: AssetStatus) {
  const total = status.loaded.length + status.missing.length;
  const requiredMissing = status.missing.filter((e) => e.required);
  console.info(
    `[AssetManifest:${scene}] ${status.loaded.length}/${total} loaded` +
      (status.missing.length > 0 ? `, ${status.missing.length} missing` : ''),
  );
  if (requiredMissing.length > 0) {
    console.warn(
      `[AssetManifest:${scene}] ${requiredMissing.length} REQUIRED assets missing:`,
      requiredMissing.map((e) => e.path),
    );
  }
  if (status.missing.length > 0 && import.meta.env.DEV) {
    console.groupCollapsed(`[AssetManifest:${scene}] missing list`);
    for (const e of status.missing) {
      console.log(`  ${e.required ? 'REQ' : 'opt'}  ${e.kind.padEnd(12)}  ${e.path}`);
    }
    console.groupEnd();
  }
}

export function useAssetStatus(manifest: AssetManifest): AssetStatus | null {
  const [status, setStatus] = useState<AssetStatus | null>(null);
  useEffect(() => {
    let cancelled = false;
    validateManifest(manifest).then((s) => {
      if (!cancelled) setStatus(s);
    });
    return () => {
      cancelled = true;
    };
  }, [manifest]);
  return status;
}

export function getAssetUrl(status: AssetStatus | null, key: string): string | null {
  return status?.urls[key] ?? null;
}
