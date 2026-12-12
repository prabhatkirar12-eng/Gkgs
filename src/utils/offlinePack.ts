import type { LectureDeck } from '../types/lecture';

export const TOTAL_COURSE_LECTURES = 34;

export const OFFLINE_IMAGE_URLS: string[] = [
  '/src/assets/images/clay_hero_academy_1796964081760.jpg',
  '/src/assets/images/clay_india_compass_1796964081888.jpg',
  '/src/assets/images/clay_progress_trophy_1796964083377.jpg',
  '/src/assets/images/clay_science_atom_1796964083597.jpg',
  '/src/assets/images/geo_earth_layers_landforms_1796984925956.jpg',
  '/src/assets/images/geo_india_himalayas_plateaus_1796984925328.jpg',
  '/src/assets/images/geo_india_rivers_basins_1796984925555.jpg',
  '/src/assets/images/geo_india_soils_monsoon_1796984926038.jpg',
  '/src/assets/images/geo_india_transport_census_1796984927678.jpg',
  '/src/assets/images/geo_world_winds_latitudes_1796984925009.jpg',
];

export type InstallPlatformMode =
  | 'installed'
  | 'android-native'
  | 'android-manual'
  | 'ios-safari'
  | 'iframe-open-tab'
  | 'desktop-native'
  | 'desktop-manual';

export interface InstallPlatformInput {
  userAgent: string;
  isStandalone: boolean;
  isInIframe: boolean;
  hasNativePrompt: boolean;
}

export function detectInstallPlatform(input: InstallPlatformInput): InstallPlatformMode {
  if (input.isStandalone) {
    return 'installed';
  }
  const ua = input.userAgent.toLowerCase();
  const isIOS = /iphone|ipad|ipod/.test(ua);
  const isAndroid = /android/.test(ua);

  if (input.hasNativePrompt) {
    return isAndroid ? 'android-native' : 'desktop-native';
  }
  if (input.isInIframe) {
    return 'iframe-open-tab';
  }
  if (isIOS) {
    return 'ios-safari';
  }
  if (isAndroid) {
    return 'android-manual';
  }
  return 'desktop-manual';
}

export interface OfflinePackStatus {
  cachedCount: number;
  totalCount: number;
  percentage: number;
  isFullyOfflineReady: boolean;
  missingLectures: number[];
}

export function computeOfflinePackStatus(
  cachedLectureNumbers: number[],
  totalLectures: number = TOTAL_COURSE_LECTURES
): OfflinePackStatus {
  const safeTotal = Math.max(1, Math.floor(totalLectures));
  const validSet = new Set<number>();

  for (const num of cachedLectureNumbers) {
    if (typeof num === 'number' && Number.isInteger(num) && num >= 1 && num <= safeTotal) {
      validSet.add(num);
    }
  }

  const missingLectures: number[] = [];
  for (let i = 1; i <= safeTotal; i++) {
    if (!validSet.has(i)) {
      missingLectures.push(i);
    }
  }

  const cachedCount = validSet.size;
  const percentage = Math.round((cachedCount / safeTotal) * 100);

  return {
    cachedCount,
    totalCount: safeTotal,
    percentage,
    isFullyOfflineReady: cachedCount >= safeTotal,
    missingLectures,
  };
}

const OFFLINE_DB_NAME = 'parmar_offline_decks_v1';
const OFFLINE_STORE_NAME = 'decks';
const OFFLINE_DB_VERSION = 1;

function openOfflineDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(OFFLINE_DB_NAME, OFFLINE_DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(OFFLINE_STORE_NAME)) {
          db.createObjectStore(OFFLINE_STORE_NAME, { keyPath: 'lectureNumber' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function getOfflineDeck(lectureNumber: number): Promise<LectureDeck | null> {
  const db = await openOfflineDb();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(OFFLINE_STORE_NAME, 'readonly');
      const store = tx.objectStore(OFFLINE_STORE_NAME);
      const req = store.get(lectureNumber);
      req.onsuccess = () => {
        const result = req.result as LectureDeck | undefined;
        resolve(result ?? null);
      };
      req.onerror = () => resolve(null);
      tx.oncomplete = () => db.close();
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function saveOfflineDeck(deck: LectureDeck): Promise<void> {
  const db = await openOfflineDb();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(OFFLINE_STORE_NAME, 'readwrite');
      const store = tx.objectStore(OFFLINE_STORE_NAME);
      store.put(deck);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function listOfflineLectureNumbers(): Promise<number[]> {
  const db = await openOfflineDb();
  if (!db) return [];

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(OFFLINE_STORE_NAME, 'readonly');
      const store = tx.objectStore(OFFLINE_STORE_NAME);
      const req = store.getAllKeys();
      req.onsuccess = () => {
        const keys = Array.isArray(req.result)
          ? req.result
              .map((k) => Number(k))
              .filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_COURSE_LECTURES)
              .sort((a, b) => a - b)
          : [];
        resolve(keys);
      };
      req.onerror = () => resolve([]);
      tx.oncomplete = () => db.close();
    } catch {
      db.close();
      resolve([]);
    }
  });
}

export async function clearOfflineDecks(): Promise<void> {
  const db = await openOfflineDb();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(OFFLINE_STORE_NAME, 'readwrite');
      tx.objectStore(OFFLINE_STORE_NAME).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}
