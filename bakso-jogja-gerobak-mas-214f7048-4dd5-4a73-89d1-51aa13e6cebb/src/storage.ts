import { deleteState, loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { DEFAULT_UPGRADES } from './config';
import type { SaveData, UpgradeLevels } from './types';

const SAVE_KEY = 'bakso_jogja_save_v1';
const BEST_KEY = 'bakso_jogja_best_rp';

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  day: 1,
  cash: 0,
  totalBowlsServed: 0,
  upgrades: { ...DEFAULT_UPGRADES },
};

function clampInt(val: unknown, fallback: number, min = 0, max = 99999999): number {
  const n = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(n)));
}

function hydrateUpgrades(raw: unknown): UpgradeLevels {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  return {
    quickPot: clampInt(obj.quickPot, 0, 0, 2),
    extraSpace: clampInt(obj.extraSpace, 0, 0, 2),
    premiumSpices: clampInt(obj.premiumSpices, 0, 0, 2),
    jogjaLanterns: clampInt(obj.jogjaLanterns, 0, 0, 2),
  };
}

export async function loadRunSave(): Promise<{ save: SaveData; hasExistingSave: boolean; bestCash: number }> {
  const raw = await loadState<SaveData | null>(SAVE_KEY, null);
  const bestRaw = await loadState<number>(BEST_KEY, 0);
  const bestCash = clampInt(bestRaw, 0);

  if (!raw || typeof raw !== 'object') {
    return {
      save: { ...DEFAULT_SAVE, upgrades: { ...DEFAULT_UPGRADES } },
      hasExistingSave: false,
      bestCash,
    };
  }

  const hydrated: SaveData = {
    schemaVersion: 1,
    day: clampInt(raw.day, 1, 1, 999),
    cash: clampInt(raw.cash, 0, 0),
    totalBowlsServed: clampInt(raw.totalBowlsServed, 0, 0),
    upgrades: hydrateUpgrades(raw.upgrades),
  };

  return {
    save: hydrated,
    hasExistingSave: hydrated.day > 1 || hydrated.cash > 0 || hydrated.totalBowlsServed > 0,
    bestCash,
  };
}

export async function saveRunProgress(save: SaveData, bestCash: number): Promise<void> {
  await saveState(SAVE_KEY, save);
  await saveState(BEST_KEY, Math.max(0, Math.round(bestCash)));
}

export async function clearRunSave(): Promise<void> {
  await deleteState(SAVE_KEY);
}

export function bindAutoSave(getSnapshot: () => SaveData): () => void {
  return registerAutoSave(() => getSnapshot(), {
    intervalMs: 12000,
    key: SAVE_KEY,
  });
}
