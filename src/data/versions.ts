// Version history is fetched at build time from the admin Worker
// (delta-admin-panel), which reads delta-data.json out of the R2 bucket.
// This file no longer hardcodes version data, it pulls the live JSON once
// per build. Releases are published through the Worker's admin panel, which
// uploads the file to R2 and updates this JSON automatically.
//
// Why build time, not the browser: fetching this client-side (like the old
// site did) means the page ships empty until that fetch succeeds for every
// visitor. Fetching it here means the data is already baked into the HTML
// by the time anyone sees the page.

export interface VersionEntry {
  version: string;
  fileSize: string;
  released: string;
  changelog: string[];
  downloadUrl?: string;
}

interface DeltaData {
  android: VersionEntry[];
  ios: VersionEntry[];
  windows: VersionEntry[];
}

const DATA_URL =
  'https://delta-admin-panel.rhnsardar4.workers.dev/delta-data.json';

// Hardcoded fallback, used only if the live fetch fails during a build
// (network issue, Worker temporarily unavailable, etc.) so the site doesn't
// break entirely and ship with zero version data.
const FALLBACK_DATA: DeltaData = {
  android: [
    {
      version: '2.710',
      fileSize: '170 MB',
      released: '2026-02-28',
      changelog: [
        'Updated for latest Roblox version',
        'Improved script execution stability',
        'Refined detection-avoidance handling',
        'Performance optimizations',
        'Bug fixes and improvements',
      ],
      downloadUrl: '',
    },
  ],
  ios: [
    {
      version: '2.710',
      fileSize: '112 MB',
      released: '2026-02-28',
      changelog: [
        'Full iOS 17/18 support',
        'Improved sideloading compatibility',
        'New touch-optimized interface',
        'Fixed script hub loading issues',
        'Better battery optimization',
      ],
      downloadUrl: '',
    },
  ],
  windows: [],
};

// Windows uses the Android build through an emulator (no separate native
// build), so its placeholder fallback mirrors the Android entry rather than
// duplicating a whole second hardcoded release.
const FALLBACK_WINDOWS_ENTRY: VersionEntry[] = FALLBACK_DATA.android;

let cachedData: DeltaData | null = null;

// Guarantees every platform array has at least one entry by the time any
// page reads it. This is the actual fix for a real crash: the iOS page
// (and Android/Windows, by the same pattern) reads versions[0] directly,
// so an empty array for a platform with no real releases yet throws
// "Cannot read properties of undefined" and takes the whole build down.
// Rather than patch each page individually, the guarantee lives here once,
// at the single source every page already reads from.
function ensureNonEmpty(data: DeltaData): DeltaData {
  return {
    android: data.android.length > 0 ? data.android : FALLBACK_DATA.android,
    ios: data.ios.length > 0 ? data.ios : FALLBACK_DATA.ios,
    windows: data.windows.length > 0 ? data.windows : FALLBACK_WINDOWS_ENTRY,
  };
}

export async function getDeltaData(): Promise<DeltaData> {
  if (cachedData) return cachedData;

  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Live data fetch failed with status ${response.status} (${DATA_URL})`);
    }
    const data = (await response.json()) as DeltaData;

    if (!data.android || !data.ios || !data.windows) {
      throw new Error('Fetched JSON is missing an expected platform key');
    }

    cachedData = ensureNonEmpty(data);
    return cachedData;
  } catch (err) {
    console.warn(
      `[versions] Falling back to hardcoded data, live fetch failed: ${
        err instanceof Error ? err.message : err
      }`
    );
    cachedData = FALLBACK_DATA;
    return FALLBACK_DATA;
  }
}
