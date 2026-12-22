import {
  INGREDIENTS,
  INGREDIENT_MAP,
  UPGRADES,
  formatRupiah,
  formatShiftClock,
} from './config';
import type { GameAudio } from './audio';
import type { GameController } from './state';
import type { BowlState, CustomerEntity } from './types';

export class GameUI {
  private ctrl: GameController;
  private audio: GameAudio;

  // Top HUD
  private hudBar = document.getElementById('hud-bar')!;
  private hudDay = document.getElementById('hud-day')!;
  private hudClock = document.getElementById('hud-clock')!;
  private hudShiftRp = document.getElementById('hud-shift-rp')!;
  private hudTargetRp = document.getElementById('hud-target-rp')!;
  private hudTargetBar = document.getElementById('hud-target-bar')!;
  private hudTargetPill = document.getElementById('hud-target-pill')!;
  private hudCash = document.getElementById('hud-cash')!;
  private comboBadge = document.getElementById('combo-badge')!;
  private musicBadge = document.getElementById('music-badge')!;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  // Station
  private stationPanel = document.getElementById('station-panel')!;
  private bowlSlotsEl = document.getElementById('bowl-slots')!;
  private ingredientGridEl = document.getElementById('ingredient-grid')!;
  private btnKuah = document.getElementById('btn-kuah') as HTMLButtonElement;
  private btnTrash = document.getElementById('btn-trash') as HTMLButtonElement;

  // Customer bubbles
  private bubblesEl = document.getElementById('customer-bubbles')!;
  private bubbleNodes = new Map<number, HTMLDivElement>();

  // Overlays
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;
  private titleBest = document.getElementById('title-best')!;

  private shopOverlay = document.getElementById('shop-overlay')!;
  private shopTitle = document.getElementById('shop-title')!;
  private shopEarned = document.getElementById('shop-earned')!;
  private shopBowls = document.getElementById('shop-bowls')!;
  private shopCash = document.getElementById('shop-cash')!;
  private shopGrid = document.getElementById('shop-grid')!;
  private btnNextDay = document.getElementById('btn-next-day') as HTMLButtonElement;

  private gameOverOverlay = document.getElementById('gameover-overlay')!;
  private goDay = document.getElementById('go-day')!;
  private goEarned = document.getElementById('go-earned')!;
  private goTarget = document.getElementById('go-target')!;
  private btnRetryDay = document.getElementById('btn-retry-day') as HTMLButtonElement;
  private btnNewGame = document.getElementById('btn-new-game') as HTMLButtonElement;

  private toastEl: HTMLDivElement;
  private toastTimer: number | null = null;
  private rafId = 0;

  constructor(ctrl: GameController, audio: GameAudio) {
    this.ctrl = ctrl;
    this.audio = audio;

    // Floating toast notification
    this.toastEl = document.createElement('div');
    this.toastEl.style.cssText =
      'position:fixed;top:58px;left:50%;transform:translateX(-50%);z-index:40;padding:6px 12px;' +
      'background:rgba(28,15,10,0.92);border:2px solid #f4c445;color:#fff6e0;font-size:12px;' +
      'font-family:Silkscreen,monospace;pointer-events:none;opacity:0;transition:opacity 0.2s ease;text-align:center;';
    document.body.appendChild(this.toastEl);

    this.buildIngredientButtons();
    this.bindControls();
    this.bindEvents();
    this.syncAll();
    this.startFrameLoop();
  }

  private buildIngredientButtons(): void {
    this.ingredientGridEl.innerHTML = '';
    for (const ing of INGREDIENTS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ing-btn cat-${ing.category}`;
      btn.dataset.ingId = ing.id;
      btn.innerHTML = `
        <span class="ing-swatch" style="background:${ing.colour}"></span>
        <span class="ing-name">${ing.name}</span>
      `;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.ctrl.addIngredient(ing.id);
      });
      this.ingredientGridEl.appendChild(btn);
    }
  }

  private bindControls(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.ctrl.startNewGame();
    });

    this.btnContinue.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.ctrl.startShift();
    });

    this.btnKuah.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.ctrl.ladleBroth();
    });

    this.btnTrash.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.ctrl.trashActiveBowl();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'SFX OFF' : 'SFX ON';
    });

    this.btnNextDay.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.ctrl.nextDay();
    });

    this.btnRetryDay.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.ctrl.retryDay();
    });

    this.btnNewGame.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.ctrl.startNewGame();
    });
  }

  private bindEvents(): void {
    this.ctrl.on('state-changed', () => this.syncAll());
    this.ctrl.on('toast', (payload: { text: string; colour?: string }) => {
      this.showToast(payload.text, payload.colour);
    });
  }

  private showToast(text: string, colour = '#fff6e0'): void {
    this.toastEl.textContent = text;
    this.toastEl.style.color = colour;
    this.toastEl.style.opacity = '1';
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.style.opacity = '0';
    }, 2000);
  }

  private renderBowlSvg(bowl: BowlState): string {
    if (bowl.spilled) {
      return `
        <svg viewBox="0 0 32 32" width="38" height="38" shape-rendering="crispEdges">
          <rect x="4" y="18" width="24" height="8" fill="#c7792b"/>
          <rect x="8" y="15" width="16" height="4" fill="#e09a3e"/>
          <rect x="6" y="24" width="6" height="3" fill="#b36520"/>
          <rect x="19" y="23" width="8" height="4" fill="#b36520"/>
          <rect x="12" y="12" width="8" height="6" fill="#fff7e4" stroke="#3b2217" stroke-width="1"/>
        </svg>`;
    }

    const hasMie = bowl.ingredients.includes('mie_kuning');
    const hasBihun = bowl.ingredients.includes('bihun');
    const hasHalus = bowl.ingredients.includes('bakso_halus');
    const hasUrat = bowl.ingredients.includes('bakso_urat');
    const hasTelur = bowl.ingredients.includes('bakso_telur');
    const hasTahu = bowl.ingredients.includes('tahu');
    const hasPangsit = bowl.ingredients.includes('pangsit');
    const hasSawi = bowl.ingredients.includes('sayur_sawi');
    const hasBawang = bowl.ingredients.includes('bawang_goreng');
    const hasSeledri = bowl.ingredients.includes('seledri');
    const hasSambal = bowl.ingredients.includes('sambal');
    const hasKecap = bowl.ingredients.includes('kecap_manis');
    const hasSaus = bowl.ingredients.includes('saus');

    return `
      <svg viewBox="0 0 32 32" width="38" height="38" shape-rendering="crispEdges">
        <!-- Ceramic bowl -->
        <rect x="4" y="16" width="24" height="8" fill="#fff7e4"/>
        <rect x="6" y="24" width="20" height="4" fill="#e8dcc0"/>
        <rect x="10" y="28" width="12" height="2" fill="#c9baa0"/>
        <rect x="4" y="15" width="24" height="2" fill="#d9573b"/>
        <!-- Broth -->
        ${bowl.hasBroth ? '<rect x="6" y="12" width="20" height="4" fill="#e39d3b"/>' : ''}
        <!-- Noodles -->
        ${hasMie ? '<rect x="7" y="13" width="9" height="3" fill="#f4c445"/>' : ''}
        ${hasBihun ? '<rect x="16" y="13" width="9" height="3" fill="#f7f2e3"/>' : ''}
        <!-- Sides -->
        ${hasSawi ? '<rect x="6" y="10" width="6" height="4" fill="#59b55c"/>' : ''}
        ${hasTahu ? '<rect x="20" y="10" width="5" height="4" fill="#e6be7a"/>' : ''}
        ${hasPangsit ? '<rect x="13" y="9" width="6" height="4" fill="#e8a23c"/>' : ''}
        <!-- Meatball -->
        ${hasHalus ? '<rect x="12" y="11" width="6" height="5" fill="#b88c6c"/>' : ''}
        ${hasUrat ? '<rect x="11" y="11" width="7" height="5" fill="#946246"/>' : ''}
        ${hasTelur ? '<rect x="11" y="10" width="8" height="6" fill="#d99b52"/><rect x="14" y="12" width="2" height="2" fill="#ffd966"/>' : ''}
        <!-- Toppings & Condiments -->
        ${hasBawang ? '<rect x="10" y="10" width="3" height="2" fill="#8f4c19"/><rect x="18" y="11" width="3" height="2" fill="#8f4c19"/>' : ''}
        ${hasSeledri ? '<rect x="15" y="10" width="3" height="2" fill="#89d45d"/>' : ''}
        ${hasSambal ? '<rect x="8" y="12" width="3" height="2" fill="#d93829"/>' : ''}
        ${hasKecap ? '<rect x="21" y="12" width="3" height="2" fill="#3d2219"/>' : ''}
        ${hasSaus ? '<rect x="15" y="13" width="3" height="2" fill="#e65835"/>' : ''}
      </svg>`;
  }

  private renderBowlSlots(): void {
    this.bowlSlotsEl.innerHTML = '';
    for (const bowl of this.ctrl.bowls) {
      const slot = document.createElement('div');
      slot.className = `bowl-slot${bowl.slotIndex === this.ctrl.activeSlot ? ' active' : ''}${bowl.spilled ? ' spilled' : ''}`;

      let statusHtml = '';
      if (bowl.spilled) {
        statusHtml = `<div class="spill-banner">SPILL! TAP TO WIPE (${bowl.spillTapsLeft})</div>`;
      } else if (bowl.isLadling) {
        const pct = Math.round(bowl.ladlingProgress * 100);
        statusHtml = `
          <div style="font-size:10px;color:#ffd26b;">Pouring Kuah...</div>
          <div class="ladle-bar-bg"><div class="ladle-bar-fill" style="width:${pct}%"></div></div>
        `;
      } else if (bowl.ingredients.length === 0) {
        statusHtml = `<div class="bowl-contents">Empty bowl — tap ingredients</div>`;
      } else {
        const chips = bowl.ingredients
          .map((id) => `<span class="bowl-chip">${INGREDIENT_MAP[id].shortName}</span>`)
          .join('');
        const brothChip = bowl.hasBroth
          ? `<span class="bowl-chip" style="background:#b86516;border-color:#ffd26b;">+Kuah</span>`
          : `<span class="bowl-chip" style="border-style:dashed;opacity:0.7;">Needs Kuah</span>`;
        statusHtml = `<div class="bowl-contents">${chips}${brothChip}</div>`;
      }

      slot.innerHTML = `
        <div class="bowl-visual">${this.renderBowlSvg(bowl)}</div>
        <div class="bowl-info">
          <div class="bowl-title-row">
            <span>BOWL #${bowl.slotIndex + 1}</span>
            <span>${bowl.hasBroth ? 'READY' : ''}</span>
          </div>
          ${statusHtml}
        </div>
      `;

      slot.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.ctrl.selectSlot(bowl.slotIndex);
      });
      this.bowlSlotsEl.appendChild(slot);
    }
  }

  private syncIngredientHighlights(): void {
    const activeBowl = this.ctrl.bowls[this.ctrl.activeSlot];
    const buttons = this.ingredientGridEl.querySelectorAll<HTMLButtonElement>('.ing-btn');
    buttons.forEach((btn) => {
      const id = btn.dataset.ingId as any;
      const inBowl = Boolean(activeBowl && !activeBowl.spilled && activeBowl.ingredients.includes(id));
      btn.classList.toggle('in-bowl', inBowl);
    });
    this.btnKuah.classList.toggle('ladling', Boolean(activeBowl?.isLadling));
  }

  private renderShop(): void {
    this.shopTitle.textContent = `DAY ${this.ctrl.day} COMPLETE!`;
    this.shopEarned.textContent = formatRupiah(this.ctrl.shiftEarnings);
    this.shopBowls.textContent = String(this.ctrl.bowlsServedToday);
    this.shopCash.textContent = formatRupiah(this.ctrl.cash);

    this.shopGrid.innerHTML = '';
    for (const up of UPGRADES) {
      const lvl = this.ctrl.upgrades[up.id];
      const maxed = lvl >= up.maxLevel;
      const cost = maxed ? 0 : up.costs[lvl];
      const canAfford = !maxed && this.ctrl.cash >= cost;

      const card = document.createElement('div');
      card.className = 'shop-item';
      card.innerHTML = `
        <div>
          <div class="shop-item-head">
            <span>${up.name}</span>
            <span class="shop-lvl">Lv ${lvl}/${up.maxLevel}</span>
          </div>
          <div class="shop-desc">${up.description}</div>
        </div>
        <button class="shop-buy-btn" type="button" ${!canAfford ? 'disabled' : ''}>
          ${maxed ? 'MAXED OUT' : `BUY ${formatRupiah(cost)}`}
        </button>
      `;
      const btn = card.querySelector('button')!;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.ctrl.buyUpgrade(up.id);
      });
      this.shopGrid.appendChild(card);
    }
  }

  syncAll(): void {
    const screen = this.ctrl.screen;
    this.hudBar.classList.toggle('visible', screen === 'playing');
    this.stationPanel.classList.toggle('visible', screen === 'playing');
    this.titleOverlay.classList.toggle('visible', screen === 'title');
    this.shopOverlay.classList.toggle('visible', screen === 'shop');
    this.gameOverOverlay.classList.toggle('visible', screen === 'gameover');

    this.btnMute.textContent = this.audio.isMuted() ? 'SFX OFF' : 'SFX ON';

    if (screen === 'title') {
      if (this.ctrl.hasExistingSave) {
        this.btnContinue.style.display = 'inline-block';
        this.btnContinue.textContent = `CONTINUE DAY ${this.ctrl.day}`;
      } else {
        this.btnContinue.style.display = 'none';
      }
      this.titleBest.textContent =
        this.ctrl.bestCash > 0 ? `Best Cash Reserve: ${formatRupiah(this.ctrl.bestCash)}` : '';
      this.clearBubbles();
      return;
    }

    if (screen === 'shop') {
      this.renderShop();
      this.clearBubbles();
      return;
    }

    if (screen === 'gameover') {
      this.goDay.textContent = String(this.ctrl.day);
      this.goEarned.textContent = formatRupiah(this.ctrl.shiftEarnings);
      this.goTarget.textContent = formatRupiah(this.ctrl.dailyTarget);
      this.clearBubbles();
      return;
    }

    // Playing HUD
    this.hudDay.textContent = String(this.ctrl.day);
    this.hudShiftRp.textContent = formatRupiah(this.ctrl.shiftEarnings);
    this.hudTargetRp.textContent = formatRupiah(this.ctrl.dailyTarget);
    this.hudCash.textContent = formatRupiah(this.ctrl.cash);

    const pct = Math.min(100, Math.round((this.ctrl.shiftEarnings / Math.max(1, this.ctrl.dailyTarget)) * 100));
    this.hudTargetBar.style.width = `${pct}%`;
    this.hudTargetPill.classList.toggle('target-met', this.ctrl.shiftEarnings >= this.ctrl.dailyTarget);

    this.comboBadge.classList.toggle('visible', this.ctrl.combo >= 2);
    this.comboBadge.textContent = `COMBO x${this.ctrl.getComboMultiplier().toFixed(2).replace(/\.00$/, '.0')}`;

    this.musicBadge.classList.toggle('visible', this.ctrl.pengamen.active);

    this.renderBowlSlots();
    this.syncIngredientHighlights();
  }

  private clearBubbles(): void {
    for (const node of this.bubbleNodes.values()) {
      node.remove();
    }
    this.bubbleNodes.clear();
  }

  private syncCustomerBubblesFrame(): void {
    if (this.ctrl.screen !== 'playing') {
      if (this.bubbleNodes.size > 0) this.clearBubbles();
      return;
    }

    // Update shift clock smoothly
    this.hudClock.textContent = formatShiftClock(this.ctrl.shiftTimeSec, this.ctrl.shiftDurationSec);

    // Update ladling bar smoothly if active
    const activeLadling = this.ctrl.bowls.some((b) => b.isLadling);
    if (activeLadling) {
      const fills = this.bowlSlotsEl.querySelectorAll<HTMLDivElement>('.ladle-bar-fill');
      let fillIdx = 0;
      for (const b of this.ctrl.bowls) {
        if (b.isLadling && fills[fillIdx]) {
          fills[fillIdx].style.width = `${Math.round(b.ladlingProgress * 100)}%`;
          fillIdx++;
        }
      }
    }

    const waiting = this.ctrl.customers.filter((c) => c.state === 'waiting');
    const activeIds = new Set(waiting.map((c) => c.id));

    for (const [id, node] of this.bubbleNodes.entries()) {
      if (!activeIds.has(id)) {
        node.remove();
        this.bubbleNodes.delete(id);
      }
    }

    const activeBowl = this.ctrl.bowls[this.ctrl.activeSlot];

    for (const c of waiting) {
      let node = this.bubbleNodes.get(c.id);
      if (!node) {
        node = this.createOrderBubble(c);
        this.bubblesEl.appendChild(node);
        this.bubbleNodes.set(c.id, node);
      }

      // Position above customer sprite, clamped safely inside viewport and below the top HUD bar
      const clampedX = Math.max(88, Math.min(window.innerWidth - 88, c.screenX));
      const hudBottom = this.hudBar.getBoundingClientRect().bottom || 48;
      const bubbleH = node.offsetHeight || 88;
      const minBottomY = hudBottom + bubbleH + 8;
      const clampedY = Math.max(minBottomY, c.screenY);
      node.style.left = `${clampedX}px`;
      node.style.top = `${clampedY}px`;

      // Highlight if any bowl matches this order
      const readyMatch = this.ctrl.bowls.some((b) => this.ctrl.doesBowlMatchOrder(b, c.order));
      node.classList.toggle('match-ready', readyMatch);

      // Highlight individual matched tags against active bowl
      const tags = node.querySelectorAll<HTMLSpanElement>('.ob-tag');
      tags.forEach((tag) => {
        const reqId = tag.dataset.reqId;
        if (reqId === 'kuah') {
          tag.classList.toggle('done', Boolean(activeBowl?.hasBroth));
        } else if (reqId) {
          tag.classList.toggle('done', Boolean(activeBowl && activeBowl.ingredients.includes(reqId as any)));
        }
      });

      // Patience bar
      const ratio = Math.max(0, Math.min(1, c.patience / Math.max(1, c.maxPatience)));
      const fill = node.querySelector<HTMLDivElement>('.ob-patience-fill')!;
      fill.style.width = `${Math.round(ratio * 100)}%`;
      fill.style.backgroundColor =
        ratio > 0.5 ? '#4fb35d' : ratio > 0.25 ? '#f4b942' : '#d9483b';
    }
  }

  private createOrderBubble(c: CustomerEntity): HTMLDivElement {
    const el = document.createElement('div');
    el.className = 'order-bubble';

    const reqIds = this.ctrl.getRequiredIngredients(c.order);
    const tagsHtml = reqIds
      .map((id) => {
        const def = INGREDIENT_MAP[id];
        return `<span class="ob-tag" data-req-id="${id}"><span class="ob-dot" style="background:${def.colour}"></span>${def.shortName}</span>`;
      })
      .join('');

    el.innerHTML = `
      <div class="ob-header">
        <span>${c.label}</span>
        <span class="ob-serve-hint">TAP TO SERVE</span>
      </div>
      <div class="ob-tags">
        ${tagsHtml}
        <span class="ob-tag" data-req-id="kuah"><span class="ob-dot" style="background:#e39d3b"></span>Kuah</span>
      </div>
      <div class="ob-patience-bg">
        <div class="ob-patience-fill" style="width:100%"></div>
      </div>
    `;

    el.addEventListener('click', (ev) => {
      ev.stopPropagation();
      this.audio.unlockAndStartBgm();
      this.ctrl.serveCustomer(c.id);
    });

    return el;
  }

  private startFrameLoop(): void {
    const tick = () => {
      this.syncCustomerBubblesFrame();
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  dispose(): void {
    window.cancelAnimationFrame(this.rafId);
  }
}
