import EventEmitter from 'eventemitter3';
import {
  CUSTOMER_ARCHETYPES,
  DEFAULT_UPGRADES,
  INGREDIENT_MAP,
  UPGRADES,
  getDayConfig,
} from './config';
import type {
  BowlState,
  CustomerArchetypeId,
  CustomerEntity,
  GameScreen,
  GameSnapshot,
  IngredientId,
  OrderSpec,
  PengamenState,
  SaveData,
  UpgradeId,
  UpgradeLevels,
} from './types';

export interface ServeResult {
  success: boolean;
  customerId: number;
  earned: number;
  tip: number;
  combo: number;
  spilled: boolean;
  reason?: string;
}

export class GameController extends EventEmitter {
  screen: GameScreen = 'title';
  paused = false;

  day = 1;
  cash = 0;
  bestCash = 0;
  totalBowlsServed = 0;
  upgrades: UpgradeLevels = { ...DEFAULT_UPGRADES };
  hasExistingSave = false;

  // Per-shift state
  shiftTimeSec = 0;
  shiftDurationSec = 95;
  dailyTarget = 55000;
  shiftEarnings = 0;
  bowlsServedToday = 0;
  combo = 0;
  lives = 3; // patience losses tracked gently (never instant fail, target is main goal)

  // Stations
  bowls: BowlState[] = [];
  activeSlot = 0;

  // Customers
  customers: CustomerEntity[] = [];
  private nextCustomerId = 1;
  private spawnTimer = 1.4;

  // Pengamen street musician buff
  pengamen: PengamenState = {
    active: false,
    timer: 0,
    duration: 12,
    cooldown: 22,
    side: 'right',
  };

  // Ambient boil sound timer
  private boilTimer = 0;

  constructor() {
    super();
    this.rebuildBowls();
  }

  hydrate(save: SaveData, hasExistingSave: boolean, bestCash: number): void {
    this.day = save.day;
    this.cash = save.cash;
    this.totalBowlsServed = save.totalBowlsServed;
    this.upgrades = { ...DEFAULT_UPGRADES, ...save.upgrades };
    this.hasExistingSave = hasExistingSave;
    this.bestCash = Math.max(bestCash, save.cash);
    this.rebuildBowls();
    this.emit('state-changed');
  }

  exportSave(): SaveData {
    return {
      schemaVersion: 1,
      day: this.day,
      cash: Math.round(this.cash),
      totalBowlsServed: this.totalBowlsServed,
      upgrades: { ...this.upgrades },
    };
  }

  getSlotCount(): number {
    return 1 + this.upgrades.extraSpace;
  }

  getLadleDurationSec(): number {
    // Base 1.8s, Quick-Cook Pot halves it per level (0.9s -> 0.45s)
    return 1.8 / Math.pow(2, this.upgrades.quickPot);
  }

  getPatienceMultiplier(): number {
    return 1 + this.upgrades.jogjaLanterns * 0.25;
  }

  getTipMultiplier(): number {
    // Premium spices double tips at lvl 1, triple at lvl 2
    return 1 + this.upgrades.premiumSpices;
  }

  getComboMultiplier(): number {
    if (this.combo <= 1) return 1.0;
    if (this.combo === 2) return 1.25;
    if (this.combo === 3) return 1.5;
    if (this.combo === 4) return 2.0;
    return 2.5;
  }

  private createEmptyBowl(slotIndex: number): BowlState {
    return {
      slotIndex,
      ingredients: [],
      hasBroth: false,
      ladlingProgress: 0,
      isLadling: false,
      spilled: false,
      spillTapsLeft: 0,
    };
  }

  rebuildBowls(): void {
    const count = this.getSlotCount();
    this.bowls = Array.from({ length: count }, (_, i) => this.createEmptyBowl(i));
    this.activeSlot = Math.min(this.activeSlot, count - 1);
  }

  startNewGame(): void {
    this.day = 1;
    this.cash = 0;
    this.totalBowlsServed = 0;
    this.upgrades = { ...DEFAULT_UPGRADES };
    this.hasExistingSave = false;
    this.startShift();
    this.emit('new-game');
  }

  startShift(): void {
    const cfg = getDayConfig(this.day);
    this.screen = 'playing';
    this.paused = false;
    this.shiftTimeSec = 0;
    this.shiftDurationSec = cfg.shiftDurationSec;
    this.dailyTarget = cfg.dailyTarget;
    this.shiftEarnings = 0;
    this.bowlsServedToday = 0;
    this.combo = 0;
    this.lives = 3;
    this.customers = [];
    this.spawnTimer = 0.8;
    this.pengamen = {
      active: false,
      timer: 0,
      duration: 13,
      cooldown: 18,
      side: Math.random() < 0.5 ? 'left' : 'right',
    };
    this.rebuildBowls();
    // Spawn first customer promptly so the player has immediate action
    this.spawnCustomer();
    this.emit('shift-started');
    this.emit('state-changed');
  }

  retryDay(): void {
    this.startShift();
  }

  nextDay(): void {
    this.day += 1;
    this.hasExistingSave = true;
    this.startShift();
    this.emit('save-requested');
  }

  selectSlot(index: number): void {
    if (index < 0 || index >= this.bowls.length) return;
    const bowl = this.bowls[index];
    if (bowl.spilled) {
      this.wipeSpill(index);
      return;
    }
    this.activeSlot = index;
    this.emit('sfx', 'click');
    this.emit('state-changed');
  }

  wipeSpill(slotIndex = this.activeSlot): boolean {
    const bowl = this.bowls[slotIndex];
    if (!bowl || !bowl.spilled) return false;
    bowl.spillTapsLeft -= 1;
    this.emit('sfx', 'wipe');
    if (bowl.spillTapsLeft <= 0) {
      this.bowls[slotIndex] = this.createEmptyBowl(slotIndex);
      this.emit('toast', { text: 'Station clean!', colour: '#79f28b' });
    }
    this.emit('state-changed');
    return true;
  }

  addIngredient(id: IngredientId): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const bowl = this.bowls[this.activeSlot];
    if (!bowl) return false;
    if (bowl.spilled) {
      this.wipeSpill(this.activeSlot);
      return false;
    }
    if (bowl.isLadling) return false;

    const def = INGREDIENT_MAP[id];
    if (!def) return false;

    // For meatballs, replace any existing meatball so the player can easily adjust
    if (def.category === 'meatball') {
      const existingIdx = bowl.ingredients.findIndex(
        (ing) => INGREDIENT_MAP[ing].category === 'meatball'
      );
      if (existingIdx >= 0) {
        if (bowl.ingredients[existingIdx] === id) {
          this.emit('sfx', 'clink');
          return true;
        }
        bowl.ingredients.splice(existingIdx, 1);
      }
    }

    if (!bowl.ingredients.includes(id)) {
      bowl.ingredients.push(id);
      this.emit('sfx', 'clink');
      this.emit('state-changed');
      return true;
    }
    return false;
  }

  ladleBroth(): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const bowl = this.bowls[this.activeSlot];
    if (!bowl) return false;
    if (bowl.spilled) {
      this.wipeSpill(this.activeSlot);
      return false;
    }
    if (bowl.hasBroth || bowl.isLadling) return false;
    if (bowl.ingredients.length === 0) {
      this.emit('toast', { text: 'Add noodles or bakso first!', colour: '#ffd26b' });
      return false;
    }

    bowl.isLadling = true;
    bowl.ladlingProgress = 0;
    this.emit('sfx', 'ladle');
    this.emit('state-changed');
    return true;
  }

  trashActiveBowl(): void {
    if (this.screen !== 'playing' || this.paused) return;
    const bowl = this.bowls[this.activeSlot];
    if (!bowl) return;
    if (bowl.spilled) {
      this.wipeSpill(this.activeSlot);
      return;
    }
    if (bowl.ingredients.length === 0 && !bowl.hasBroth && !bowl.isLadling) return;
    this.bowls[this.activeSlot] = this.createEmptyBowl(this.activeSlot);
    this.emit('sfx', 'trash');
    this.emit('state-changed');
  }

  doesBowlMatchOrder(bowl: BowlState, order: OrderSpec): boolean {
    if (!bowl || bowl.spilled || bowl.isLadling || !bowl.hasBroth) return false;
    const required = this.getRequiredIngredients(order);
    if (bowl.ingredients.length !== required.length) return false;
    return required.every((req) => bowl.ingredients.includes(req));
  }

  getRequiredIngredients(order: OrderSpec): IngredientId[] {
    return [
      ...order.bases,
      order.meatball,
      ...order.sides,
      ...order.toppings,
      ...order.condiments,
    ];
  }

  serveCustomer(customerId: number): ServeResult {
    const customer = this.customers.find((c) => c.id === customerId && c.state === 'waiting');
    if (!customer || this.screen !== 'playing' || this.paused) {
      return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
    }

    // Check active bowl first; if not matching, check if another ready bowl matches
    let chosenSlot = this.activeSlot;
    let bowl = this.bowls[chosenSlot];

    if (!this.doesBowlMatchOrder(bowl, customer.order)) {
      const altIndex = this.bowls.findIndex((b) => this.doesBowlMatchOrder(b, customer.order));
      if (altIndex >= 0) {
        chosenSlot = altIndex;
        bowl = this.bowls[altIndex];
      }
    }

    if (!bowl || bowl.spilled) {
      this.emit('toast', { text: 'Wipe the spill clean first!', colour: '#ff8a6b' });
      return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
    }

    if (bowl.ingredients.length === 0) {
      this.emit('toast', { text: 'Build a bowl before serving!', colour: '#ffd26b' });
      return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
    }

    if (bowl.isLadling) {
      this.emit('toast', { text: 'Kuah is still pouring...', colour: '#ffd26b' });
      return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
    }

    if (!bowl.hasBroth) {
      this.emit('toast', { text: 'Don\'t forget hot Kuah broth!', colour: '#ffd26b' });
      return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
    }

    // Check exact order match
    if (!this.doesBowlMatchOrder(bowl, customer.order)) {
      // Mismatched serve drops the bowl and creates a messy spill on the station!
      this.combo = 0;
      bowl.ingredients = [];
      bowl.hasBroth = false;
      bowl.isLadling = false;
      bowl.ladlingProgress = 0;
      bowl.spilled = true;
      bowl.spillTapsLeft = 2;
      this.emit('sfx', 'spill');
      this.emit('serve-failed', { customerId, slotIndex: chosenSlot });
      this.emit('toast', { text: 'Wrong order! Dropped bowl — tap slot to wipe!', colour: '#ff7a63' });
      this.emit('state-changed');
      return {
        success: false,
        customerId,
        earned: 0,
        tip: 0,
        combo: 0,
        spilled: true,
        reason: 'mismatch',
      };
    }

    // Success!
    this.combo += 1;
    const comboMult = this.getComboMultiplier();
    const arch = CUSTOMER_ARCHETYPES[customer.archetype];
    const patienceRatio = Math.max(0, customer.patience / customer.maxPatience);
    const basePay = customer.order.basePrice;
    const rawTip = Math.round(basePay * (0.15 + patienceRatio * 0.25) * arch.tipMultiplier * this.getTipMultiplier());
    const comboBonus = Math.round(basePay * (comboMult - 1));
    const totalEarned = basePay + rawTip + comboBonus;

    this.shiftEarnings += totalEarned;
    this.cash += totalEarned;
    this.bestCash = Math.max(this.bestCash, this.cash);
    this.bowlsServedToday += 1;
    this.totalBowlsServed += 1;

    // Reset served bowl slot
    this.bowls[chosenSlot] = this.createEmptyBowl(chosenSlot);

    // Customer happy departure
    customer.state = 'happy';
    customer.progress = 0;

    this.emit('sfx', 'coin');
    this.emit('order-served', {
      customerId,
      slotIndex: chosenSlot,
      earned: totalEarned,
      tip: rawTip,
      combo: this.combo,
      x: customer.screenX,
      y: customer.screenY,
    });
    this.emit('state-changed');

    return {
      success: true,
      customerId,
      earned: totalEarned,
      tip: rawTip,
      combo: this.combo,
      spilled: false,
    };
  }

  buyUpgrade(id: UpgradeId): boolean {
    const def = UPGRADES.find((u) => u.id === id);
    if (!def) return false;
    const currentLevel = this.upgrades[id];
    if (currentLevel >= def.maxLevel) return false;
    const cost = def.costs[currentLevel];
    if (this.cash < cost) return false;

    this.cash -= cost;
    this.upgrades[id] = currentLevel + 1;
    this.rebuildBowls();
    this.emit('sfx', 'upgrade');
    this.emit('upgrade-bought', { id, level: this.upgrades[id] });
    this.emit('save-requested');
    this.emit('state-changed');
    return true;
  }

  private generateOrder(): OrderSpec {
    const cfg = getDayConfig(this.day);

    // Base: Mie Kuning, Bihun, or both
    const bases: IngredientId[] = [];
    const baseRoll = Math.random();
    if (cfg.allowBothNoodles && baseRoll < 0.28) {
      bases.push('mie_kuning', 'bihun');
    } else if (baseRoll < 0.65) {
      bases.push('mie_kuning');
    } else {
      bases.push('bihun');
    }

    // Meatball
    const meatballs: IngredientId[] = ['bakso_halus', 'bakso_urat', 'bakso_telur'];
    const meatball = meatballs[Math.floor(Math.random() * meatballs.length)];

    // Sides (0 to maxSides)
    const sidePool: IngredientId[] = ['tahu', 'pangsit', 'sayur_sawi'];
    const sideCount = Math.min(cfg.maxSides, Math.random() < 0.35 ? 1 : cfg.maxSides);
    const sides = this.pickRandomSubset(sidePool, sideCount);

    // Toppings (at least 1 on Day 1+, often both)
    const toppingPool: IngredientId[] = ['bawang_goreng', 'seledri'];
    const toppingCount = Math.random() < 0.5 ? 1 : 2;
    const toppings = this.pickRandomSubset(toppingPool, toppingCount);

    // Optional condiments
    const condPool: IngredientId[] = ['sambal', 'kecap_manis', 'saus'];
    const condRoll = Math.random();
    const condCount = condRoll < 0.35 ? 0 : Math.min(cfg.maxCondiments, condRoll < 0.78 ? 1 : 2);
    const condiments = this.pickRandomSubset(condPool, condCount);

    const all = [...bases, meatball, ...sides, ...toppings, ...condiments];
    const sumPrice = all.reduce((acc, id) => acc + INGREDIENT_MAP[id].price, 0);
    const basePrice = Math.max(15000, sumPrice + 4000);

    return {
      bases,
      meatball,
      sides,
      toppings,
      condiments,
      requiresBroth: true,
      basePrice,
    };
  }

  private pickRandomSubset<T>(pool: T[], count: number): T[] {
    const copy = [...pool];
    const out: T[] = [];
    for (let i = 0; i < count && copy.length > 0; i++) {
      const idx = Math.floor(Math.random() * copy.length);
      out.push(copy.splice(idx, 1)[0]);
    }
    return out;
  }

  private spawnCustomer(): boolean {
    const cfg = getDayConfig(this.day);
    const activeCustomers = this.customers.filter((c) => c.state === 'entering' || c.state === 'waiting');
    if (activeCustomers.length >= cfg.maxSimultaneousCustomers) return false;

    const occupied = new Set(this.customers.map((c) => c.slotIndex));
    const openSlots = [0, 1, 2].filter((s) => !occupied.has(s));
    if (openSlots.length === 0) return false;

    // Prefer centre slot (1) first if empty, else random open slot
    const slotIndex = openSlots.includes(1) && activeCustomers.length === 0
      ? 1
      : openSlots[Math.floor(Math.random() * openSlots.length)];

    const archetypePool: CustomerArchetypeId[] = ['student', 'batik', 'tourist', 'pengamen'];
    const presentArchetypes = new Set(activeCustomers.map((c) => c.archetype));
    const distinctPool = archetypePool.filter((a) => !presentArchetypes.has(a));
    const choices = distinctPool.length > 0 ? distinctPool : archetypePool;
    const archetype = choices[Math.floor(Math.random() * choices.length)];
    const def = CUSTOMER_ARCHETYPES[archetype];
    const maxPatience = def.patienceSec * this.getPatienceMultiplier();

    const customer: CustomerEntity = {
      id: this.nextCustomerId++,
      slotIndex,
      archetype,
      label: def.label,
      spriteKey: def.spriteKey,
      order: this.generateOrder(),
      patience: maxPatience,
      maxPatience,
      state: 'entering',
      spawnSide: slotIndex === 0 ? 'left' : slotIndex === 2 ? 'right' : Math.random() < 0.5 ? 'left' : 'right',
      progress: 0,
      screenX: 0,
      screenY: 0,
    };

    this.customers.push(customer);
    this.emit('customer-spawned', customer);
    this.emit('state-changed');
    return true;
  }

  step(dt: number): void {
    if (this.screen !== 'playing' || this.paused) return;
    const clampedDt = Math.max(0, Math.min(dt, 0.25));

    // Advance shift clock
    this.shiftTimeSec += clampedDt;

    // Gentle boiling broth ambient sound
    this.boilTimer += clampedDt;
    if (this.boilTimer >= 3.2) {
      this.boilTimer = 0;
      this.emit('boil-pulse');
    }

    // Update broth ladling timers
    const ladleDur = this.getLadleDurationSec();
    let changed = false;
    for (const bowl of this.bowls) {
      if (bowl.isLadling) {
        bowl.ladlingProgress += clampedDt / ladleDur;
        if (bowl.ladlingProgress >= 1) {
          bowl.ladlingProgress = 1;
          bowl.isLadling = false;
          bowl.hasBroth = true;
          this.emit('sfx', 'clink');
        }
        changed = true;
      }
    }

    // Update Pengamen street musician periodic performances
    if (this.pengamen.active) {
      this.pengamen.timer -= clampedDt;
      if (this.pengamen.timer <= 0) {
        this.pengamen.active = false;
        this.pengamen.cooldown = 24 + Math.random() * 12;
        changed = true;
      }
    } else {
      this.pengamen.cooldown -= clampedDt;
      if (this.pengamen.cooldown <= 0 && this.shiftTimeSec < this.shiftDurationSec - 12) {
        this.pengamen.active = true;
        this.pengamen.timer = this.pengamen.duration;
        this.pengamen.side = Math.random() < 0.5 ? 'left' : 'right';
        this.emit('sfx', 'strum');
        this.emit('toast', { text: '♪ Pengamen playing! Patience boosted!', colour: '#9bf2a7' });
        changed = true;
      }
    }

    // Spawn customers while shift is still open
    const cfg = getDayConfig(this.day);
    if (this.shiftTimeSec < this.shiftDurationSec - 10) {
      this.spawnTimer -= clampedDt;
      if (this.spawnTimer <= 0) {
        this.spawnCustomer();
        this.spawnTimer = cfg.spawnIntervalSec * (0.85 + Math.random() * 0.3);
      }
    }

    // Update customers
    for (let i = this.customers.length - 1; i >= 0; i--) {
      const c = this.customers[i];
      if (c.state === 'entering') {
        c.progress += clampedDt / 0.85;
        if (c.progress >= 1) {
          c.progress = 1;
          c.state = 'waiting';
          changed = true;
        }
      } else if (c.state === 'waiting') {
        if (this.pengamen.active) {
          // Street musician boosts & gently restores patience while playing!
          c.patience = Math.min(c.maxPatience, c.patience + clampedDt * 1.4);
        } else {
          c.patience -= clampedDt;
        }
        if (c.patience <= 0) {
          c.patience = 0;
          c.state = 'leaving';
          c.progress = 0;
          this.combo = 0;
          this.lives = Math.max(0, this.lives - 1);
          this.emit('sfx', 'trash');
          this.emit('toast', { text: `${c.label} left impatiently!`, colour: '#ff8a6b' });
          changed = true;
        }
      } else if (c.state === 'happy' || c.state === 'leaving') {
        c.progress += clampedDt / 0.7;
        if (c.progress >= 1) {
          this.customers.splice(i, 1);
          changed = true;
        }
      }
    }

    // Check end of shift (Midnight 00:00)
    if (this.shiftTimeSec >= this.shiftDurationSec) {
      this.finishShift();
      return;
    }

    if (changed) {
      this.emit('state-changed');
    }
  }

  private finishShift(): void {
    this.shiftTimeSec = this.shiftDurationSec;
    this.customers = [];
    this.pengamen.active = false;
    if (this.shiftEarnings >= this.dailyTarget) {
      this.screen = 'shop';
      this.hasExistingSave = true;
      this.emit('sfx', 'upgrade');
      this.emit('save-requested');
    } else {
      this.screen = 'gameover';
      this.emit('sfx', 'spill');
    }
    this.emit('shift-ended', { won: this.screen === 'shop' });
    this.emit('state-changed');
  }

  getSnapshot(): GameSnapshot {
    return {
      screen: this.screen,
      score: Math.round(this.shiftEarnings),
      lives: this.lives,
      day: this.day,
      cash: Math.round(this.cash),
      shiftEarnings: Math.round(this.shiftEarnings),
      dailyTarget: this.dailyTarget,
      shiftTimeSec: Math.round(this.shiftTimeSec * 10) / 10,
      shiftDurationSec: this.shiftDurationSec,
      combo: this.combo,
      bowlsServedToday: this.bowlsServedToday,
      activeSlot: this.activeSlot,
      customersCount: this.customers.filter((c) => c.state === 'waiting' || c.state === 'entering').length,
      pengamenActive: this.pengamen.active,
      upgrades: { ...this.upgrades },
      player: { x: 0, y: 0 },
    };
  }
}
