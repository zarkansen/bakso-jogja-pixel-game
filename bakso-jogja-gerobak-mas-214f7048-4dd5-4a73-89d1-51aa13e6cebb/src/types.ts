export type IngredientCategory = 'base' | 'meatball' | 'side' | 'topping' | 'condiment';

export type IngredientId =
  | 'mie_kuning'
  | 'bihun'
  | 'bakso_halus'
  | 'bakso_urat'
  | 'bakso_telur'
  | 'tahu'
  | 'pangsit'
  | 'sayur_sawi'
  | 'bawang_goreng'
  | 'seledri'
  | 'sambal'
  | 'kecap_manis'
  | 'saus';

export interface IngredientDef {
  id: IngredientId;
  name: string;
  shortName: string;
  category: IngredientCategory;
  colour: string;
  price: number;
}

export type CustomerArchetypeId = 'student' | 'batik' | 'tourist' | 'pengamen';

export interface CustomerArchetype {
  id: CustomerArchetypeId;
  label: string;
  spriteKey: string;
  patienceSec: number;
  tipMultiplier: number;
}

export interface OrderSpec {
  bases: IngredientId[];
  meatball: IngredientId;
  sides: IngredientId[];
  toppings: IngredientId[];
  condiments: IngredientId[];
  requiresBroth: true;
  basePrice: number;
}

export interface BowlState {
  slotIndex: number;
  ingredients: IngredientId[];
  hasBroth: boolean;
  ladlingProgress: number; // 0..1 while ladling
  isLadling: boolean;
  spilled: boolean;
  spillTapsLeft: number;
}

export interface CustomerEntity {
  id: number;
  slotIndex: number; // 0, 1, 2
  archetype: CustomerArchetypeId;
  label: string;
  spriteKey: string;
  order: OrderSpec;
  patience: number;
  maxPatience: number;
  state: 'entering' | 'waiting' | 'happy' | 'leaving';
  spawnSide: 'left' | 'right';
  progress: number; // 0..1 walk progress
  screenX: number;
  screenY: number;
}

export interface PengamenState {
  active: boolean;
  timer: number;
  duration: number;
  cooldown: number;
  side: 'left' | 'right';
}

export type UpgradeId = 'quickPot' | 'extraSpace' | 'premiumSpices' | 'jogjaLanterns';

export interface UpgradeLevels {
  quickPot: number;
  extraSpace: number;
  premiumSpices: number;
  jogjaLanterns: number;
}

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  description: string;
  maxLevel: number;
  costs: number[];
}

export type GameScreen = 'title' | 'playing' | 'shop' | 'gameover';

export interface SaveData {
  schemaVersion: number;
  day: number;
  cash: number;
  totalBowlsServed: number;
  upgrades: UpgradeLevels;
}

export interface GameSnapshot {
  screen: GameScreen;
  score: number;
  lives: number;
  day: number;
  cash: number;
  shiftEarnings: number;
  dailyTarget: number;
  shiftTimeSec: number;
  shiftDurationSec: number;
  combo: number;
  bowlsServedToday: number;
  activeSlot: number;
  customersCount: number;
  pengamenActive: boolean;
  upgrades: UpgradeLevels;
  player: { x: number; y: number };
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startShift(): void;
  serveCustomer(customerId: number): boolean;
  addIngredient(id: IngredientId): boolean;
  ladleBroth(): boolean;
  trashActiveBowl(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
