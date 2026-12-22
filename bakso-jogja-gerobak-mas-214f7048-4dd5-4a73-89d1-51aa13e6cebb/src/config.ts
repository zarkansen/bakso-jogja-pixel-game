import type {
  CustomerArchetype,
  CustomerArchetypeId,
  IngredientDef,
  IngredientId,
  UpgradeDef,
  UpgradeLevels,
} from './types';

export const INGREDIENTS: IngredientDef[] = [
  // Base
  { id: 'mie_kuning', name: 'Mie Kuning', shortName: 'Mie', category: 'base', colour: '#f4c445', price: 4000 },
  { id: 'bihun', name: 'Bihun', shortName: 'Bihun', category: 'base', colour: '#f7f2e3', price: 4000 },

  // Meatballs
  { id: 'bakso_halus', name: 'Bakso Halus', shortName: 'Halus', category: 'meatball', colour: '#b88c6c', price: 8000 },
  { id: 'bakso_urat', name: 'Bakso Urat', shortName: 'Urat', category: 'meatball', colour: '#946246', price: 9500 },
  { id: 'bakso_telur', name: 'Bakso Telur', shortName: 'Telur', category: 'meatball', colour: '#d99b52', price: 11000 },

  // Sides
  { id: 'tahu', name: 'Tahu', shortName: 'Tahu', category: 'side', colour: '#e6be7a', price: 3000 },
  { id: 'pangsit', name: 'Pangsit', shortName: 'Pangsit', category: 'side', colour: '#e8a23c', price: 3500 },
  { id: 'sayur_sawi', name: 'Sayur Sawi', shortName: 'Sawi', category: 'side', colour: '#59b55c', price: 2500 },

  // Toppings
  { id: 'bawang_goreng', name: 'Bawang Goreng', shortName: 'Bawang', category: 'topping', colour: '#a8652b', price: 2000 },
  { id: 'seledri', name: 'Seledri', shortName: 'Seledri', category: 'topping', colour: '#89d45d', price: 1500 },

  // Condiments
  { id: 'sambal', name: 'Sambal', shortName: 'Sambal', category: 'condiment', colour: '#d93829', price: 2000 },
  { id: 'kecap_manis', name: 'Kecap Manis', shortName: 'Kecap', category: 'condiment', colour: '#3d2219', price: 1500 },
  { id: 'saus', name: 'Saus', shortName: 'Saus', category: 'condiment', colour: '#e65835', price: 1500 },
];

export const INGREDIENT_MAP: Record<IngredientId, IngredientDef> = Object.fromEntries(
  INGREDIENTS.map((item) => [item.id, item])
) as Record<IngredientId, IngredientDef>;

export const CUSTOMER_ARCHETYPES: Record<CustomerArchetypeId, CustomerArchetype> = {
  student: {
    id: 'student',
    label: 'Mahasiswa',
    spriteKey: 'cust_student',
    patienceSec: 36,
    tipMultiplier: 1.0,
  },
  batik: {
    id: 'batik',
    label: 'Local',
    spriteKey: 'cust_batik',
    patienceSec: 40,
    tipMultiplier: 1.25,
  },
  tourist: {
    id: 'tourist',
    label: 'Tourist',
    spriteKey: 'cust_tourist',
    patienceSec: 44,
    tipMultiplier: 1.45,
  },
  pengamen: {
    id: 'pengamen',
    label: 'Pengamen',
    spriteKey: 'cust_pengamen',
    patienceSec: 42,
    tipMultiplier: 1.15,
  },
};

export const UPGRADES: UpgradeDef[] = [
  {
    id: 'quickPot',
    name: 'Quick-Cook Pot',
    description: 'Boils and ladles hot Kuah twice as fast per tier.',
    maxLevel: 2,
    costs: [45000, 95000],
  },
  {
    id: 'extraSpace',
    name: 'Extra Cart Space',
    description: 'Adds another prep bowl slot on the gerobak counter.',
    maxLevel: 2,
    costs: [55000, 120000],
  },
  {
    id: 'premiumSpices',
    name: 'Premium Spices',
    description: 'Artisanal chilli paste & sweet soy sauce double your tips.',
    maxLevel: 2,
    costs: [60000, 130000],
  },
  {
    id: 'jogjaLanterns',
    name: 'Jogja Lanterns',
    description: 'Warm hanging batik lanterns boost customer patience.',
    maxLevel: 2,
    costs: [40000, 90000],
  },
];

export const DEFAULT_UPGRADES: UpgradeLevels = {
  quickPot: 0,
  extraSpace: 0,
  premiumSpices: 0,
  jogjaLanterns: 0,
};

export function getDayConfig(day: number) {
  const clampedDay = Math.max(1, day);
  return {
    day: clampedDay,
    shiftDurationSec: 95, // 18:00 to 00:00 in ~95 seconds of cozy play
    dailyTarget: 55000 + (clampedDay - 1) * 32000,
    spawnIntervalSec: Math.max(4.6, 8.8 - (clampedDay - 1) * 0.7),
    maxSimultaneousCustomers: clampedDay === 1 ? 2 : 3,
    allowBothNoodles: clampedDay >= 2,
    maxSides: clampedDay === 1 ? 1 : 2,
    maxCondiments: clampedDay === 1 ? 1 : 2,
  };
}

export function formatRupiah(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  return `Rp ${rounded.toLocaleString('en-GB')}`;
}

export function formatShiftClock(elapsedSec: number, durationSec: number): string {
  const ratio = Math.max(0, Math.min(1, elapsedSec / Math.max(1, durationSec)));
  // 18:00 (1080 mins) to 24:00 (1440 mins) = 360 in-game minutes
  const totalMins = Math.floor(ratio * 360);
  const hour = (18 + Math.floor(totalMins / 60)) % 24;
  const min = Math.floor((totalMins % 60) / 5) * 5;
  return `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}
