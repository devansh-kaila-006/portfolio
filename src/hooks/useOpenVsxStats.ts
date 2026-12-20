import { useEffect, useState } from 'react';
import type { OpenVsxState } from '../types';

// Verified via Open VSX Registry API on Dec 19, 2026
export const OPEN_VSX_FALLBACK: OpenVsxState = {
  agentic: {
    downloads: 7243,
    version: '0.0.4',
    updatedAt: '2026-09-16',
  },
  standup: {
    downloads: 6770,
    version: '2.0.2',
    updatedAt: '2026-10-09',
  },
  total: 14013,
  status: 'fallback',
};

const CACHE_KEY = 'devansh-openvsx-cache-v1';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const AGENTIC_API = 'https://open-vsx.org/api/devansh-kaila-006/agentic-ide-assistant';
const STANDUP_API = 'https://open-vsx.org/api/devansh-kaila-006/standup-autobot';

interface OpenVsxApiResponse {
  downloadCount?: number;
  version?: string;
  timestamp?: string;
}

interface CachedPayload {
  ts: number;
  data: OpenVsxState;
}

function readCache(): OpenVsxState | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data?.total > 0) {
      return parsed.data;
    }
  } catch {
    // Ignore storage/parse errors
  }
  return null;
}

function writeCache(data: OpenVsxState) {
  try {
    const payload: CachedPayload = { ts: Date.now(), data };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota errors
  }
}

export function formatDownloadCount(count: number): string {
  return count.toLocaleString('en-US');
}

export function useOpenVsxStats(): OpenVsxState {
  const [state, setState] = useState<OpenVsxState>(() => {
    if (typeof window !== 'undefined') {
      const cached = readCache();
      if (cached) return cached;
    }
    return {
      ...OPEN_VSX_FALLBACK,
      status: 'loading',
    };
  });

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setState(cached);
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4500);

    async function fetchStats() {
      try {
        const [agenticRes, standupRes] = await Promise.all([
          fetch(AGENTIC_API, { signal: controller.signal }),
          fetch(STANDUP_API, { signal: controller.signal }),
        ]);

        if (!agenticRes.ok || !standupRes.ok) {
          throw new Error('Open VSX API returned a non-OK response');
        }

        const [agenticJson, standupJson] = (await Promise.all([
          agenticRes.json(),
          standupRes.json(),
        ])) as [OpenVsxApiResponse, OpenVsxApiResponse];

        const agenticDownloads =
          typeof agenticJson.downloadCount === 'number' && agenticJson.downloadCount > 0
            ? agenticJson.downloadCount
            : OPEN_VSX_FALLBACK.agentic.downloads;

        const standupDownloads =
          typeof standupJson.downloadCount === 'number' && standupJson.downloadCount > 0
            ? standupJson.downloadCount
            : OPEN_VSX_FALLBACK.standup.downloads;

        const next: OpenVsxState = {
          agentic: {
            downloads: agenticDownloads,
            version: agenticJson.version ?? OPEN_VSX_FALLBACK.agentic.version,
            updatedAt: agenticJson.timestamp?.slice(0, 10) ?? OPEN_VSX_FALLBACK.agentic.updatedAt,
          },
          standup: {
            downloads: standupDownloads,
            version: standupJson.version ?? OPEN_VSX_FALLBACK.standup.version,
            updatedAt: standupJson.timestamp?.slice(0, 10) ?? OPEN_VSX_FALLBACK.standup.updatedAt,
          },
          total: agenticDownloads + standupDownloads,
          status: 'live',
        };

        if (!controller.signal.aborted) {
          writeCache(next);
          setState(next);
        }
      } catch {
        if (!controller.signal.aborted) {
          setState(OPEN_VSX_FALLBACK);
        }
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    fetchStats();

    return () => {
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, []);

  return state;
}
