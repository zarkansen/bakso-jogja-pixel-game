import Phaser from 'phaser';
import type { GameController } from '../state';
import type { CustomerEntity } from '../types';

interface CustomerSpriteEntry {
  sprite: Phaser.GameObjects.Image;
  shadow: Phaser.GameObjects.Ellipse;
  bobPhase: number;
}

interface SteamPuff {
  rect: Phaser.GameObjects.Rectangle;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface MusicNote {
  text: Phaser.GameObjects.Text;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export class StreetScene extends Phaser.Scene {
  private ctrl!: GameController;

  // World layers
  private bgImage!: Phaser.GameObjects.Image;
  private nightOverlay!: Phaser.GameObjects.Rectangle;
  private stars: Phaser.GameObjects.Rectangle[] = [];
  private sidewalkGraphics!: Phaser.GameObjects.Graphics;
  private stringLightsGraphics!: Phaser.GameObjects.Graphics;
  private lightBulbs: { x: number; y: number; phase: number; glow: Phaser.GameObjects.Arc }[] = [];
  private foliage: Phaser.GameObjects.Ellipse[] = [];

  // Passing Becak
  private becak!: Phaser.GameObjects.Image;
  private becakDir = 1;
  private becakCooldown = 6;
  private becakActive = false;

  // Gerobak Cart & Lanterns
  private cartShadow!: Phaser.GameObjects.Ellipse;
  private cartSprite!: Phaser.GameObjects.Image;
  private lanterns: Phaser.GameObjects.Image[] = [];
  private lanternGlows: Phaser.GameObjects.Arc[] = [];

  // Pengamen sidewalk performer
  private pengamenSprite!: Phaser.GameObjects.Image;
  private pengamenShadow!: Phaser.GameObjects.Ellipse;
  private noteTimer = 0;

  // Customers
  private customerSprites = new Map<number, CustomerSpriteEntry>();

  // Particles
  private steamPuffs: SteamPuff[] = [];
  private steamTimer = 0;
  private musicNotes: MusicNote[] = [];

  // Layout metrics
  private stageHeight = 400;
  private groundY = 350;
  private elapsedVisual = 0;

  private onResizeBound?: () => void;
  private onOrderServedBound?: (payload: any) => void;
  private onUpgradeBound?: () => void;

  constructor() {
    super({ key: 'StreetScene' });
  }

  init(data: { controller: GameController }): void {
    this.ctrl = data.controller;
    this.customerSprites.clear();
    this.steamPuffs = [];
    this.musicNotes = [];
    this.stars = [];
    this.lightBulbs = [];
    this.foliage = [];
    this.lanterns = [];
    this.lanternGlows = [];
    this.becakActive = false;
    this.becakCooldown = 4;
    this.elapsedVisual = 0;
  }

  preload(): void {
    this.load.image('malioboro_street', 'assets/backgrounds/malioboro_street.png');
    this.load.image('gerobak_cart', 'assets/sprites/gerobak_cart.png');
    this.load.image('cust_student', 'assets/sprites/cust_student.png');
    this.load.image('cust_batik', 'assets/sprites/cust_batik.png');
    this.load.image('cust_tourist', 'assets/sprites/cust_tourist.png');
    this.load.image('cust_pengamen', 'assets/sprites/cust_pengamen.png');
    this.load.image('becak', 'assets/sprites/becak.png');
    this.load.image('bakso_bowl', 'assets/sprites/bakso_bowl.png');
    this.load.image('jogja_lantern', 'assets/sprites/jogja_lantern.png');
  }

  create(): void {
    // 1. Background panorama
    this.bgImage = this.add.image(0, 0, 'malioboro_street').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Evening-to-Midnight twilight overlay
    this.nightOverlay = this.add.rectangle(0, 0, 1280, 720, 0x0e0a26, 0).setOrigin(0, 0).setDepth(2);

    // 3. Twinkling night stars
    for (let i = 0; i < 24; i++) {
      const star = this.add.rectangle(0, 0, i % 3 === 0 ? 4 : 2, i % 3 === 0 ? 4 : 2, 0xfff3c4, 0).setDepth(3);
      star.setData('nx', ((i * 73 + 17) % 94 + 3) / 100);
      star.setData('ny', ((i * 41 + 9) % 34 + 6) / 100);
      star.setData('phase', i * 0.9);
      this.stars.push(star);
    }

    // 4. Sidewalk cobblestone & angkringan batik kerb graphics
    this.sidewalkGraphics = this.add.graphics().setDepth(4);

    // 5. Swaying tropical plant silhouettes on edges
    for (let i = 0; i < 6; i++) {
      const leaf = this.add.ellipse(0, 0, 48, 22, i % 2 === 0 ? 0x265934 : 0x357542, 0.95).setDepth(5);
      leaf.setData('side', i < 3 ? 'left' : 'right');
      leaf.setData('idx', i % 3);
      this.foliage.push(leaf);
    }

    // 6. Overhead glowing string lights
    this.stringLightsGraphics = this.add.graphics().setDepth(6);
    for (let i = 0; i < 12; i++) {
      const glow = this.add.circle(0, 0, 12, 0xffc75f, 0.25).setDepth(6);
      this.lightBulbs.push({ x: 0, y: 0, phase: i * 0.65, glow });
    }

    // 7. Passing Becak pedicab
    this.becak = this.add.image(-200, 0, 'becak').setOrigin(0.5, 1).setDepth(7).setVisible(false);

    // 8. Pengamen sidewalk performer (periodic patience boost)
    this.pengamenShadow = this.add.ellipse(0, 0, 52, 14, 0x000000, 0.35).setDepth(8).setVisible(false);
    this.pengamenSprite = this.add.image(0, 0, 'cust_pengamen').setOrigin(0.5, 1).setDepth(9).setVisible(false);

    // 9. Gerobak Bakso Cart (hero landmark in the scene)
    this.cartShadow = this.add.ellipse(0, 0, 220, 28, 0x000000, 0.42).setDepth(10);
    this.cartSprite = this.add.image(0, 0, 'gerobak_cart').setOrigin(0.5, 1).setDepth(11);

    // 10. Decorative Jogja Lanterns (unlocked via upgrade)
    for (let i = 0; i < 2; i++) {
      const glow = this.add.circle(0, 0, 28, 0xffa834, 0.22).setDepth(11).setVisible(false);
      const lantern = this.add.image(0, 0, 'jogja_lantern').setOrigin(0.5, 0).setDepth(12).setVisible(false);
      this.lanternGlows.push(glow);
      this.lanterns.push(lantern);
    }

    // Bind events
    this.onOrderServedBound = (payload: any) => this.playServeEffect(payload);
    this.ctrl.on('order-served', this.onOrderServedBound);

    this.onUpgradeBound = () => this.syncLanterns();
    this.ctrl.on('upgrade-bought', this.onUpgradeBound);

    this.onResizeBound = () => this.layoutScene();
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
      if (this.onOrderServedBound) this.ctrl.off('order-served', this.onOrderServedBound);
      if (this.onUpgradeBound) this.ctrl.off('upgrade-bought', this.onUpgradeBound);
    });

    this.layoutScene();
    this.syncLanterns();
  }

  private getStationReservedHeight(): number {
    const h = this.scale.height;
    const w = this.scale.width;
    if (this.ctrl.screen !== 'playing') return 0;
    if (h <= 460) return Math.min(138, h * 0.37);
    if (w <= 600) return Math.min(260, h * 0.36);
    return Math.min(165, h * 0.25);
  }

  layoutScene(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    const stationH = this.getStationReservedHeight();
    this.stageHeight = Math.max(220, h - stationH);
    const walkTop = this.stageHeight * 0.77;
    this.groundY = this.stageHeight * 0.91;

    // Cover background across the sky/street area above the sidewalk so Tugu Jogja & trees stay visible
    const bgTex = this.textures.get('malioboro_street').getSourceImage() as HTMLImageElement;
    if (bgTex && bgTex.width > 0) {
      const scaleX = w / bgTex.width;
      const scaleY = (walkTop + 20) / bgTex.height;
      const scale = Math.max(scaleX, scaleY);
      this.bgImage.setOrigin(0.5, 1).setPosition(w / 2, walkTop + 18).setScale(scale);
    }

    this.nightOverlay.setSize(w, h);

    // Position stars
    for (const star of this.stars) {
      star.setPosition(
        (star.getData('nx') as number) * w,
        (star.getData('ny') as number) * this.stageHeight
      );
    }

    // Redraw cobblestone sidewalk & batik kerb
    this.sidewalkGraphics.clear();
    const walkHeight = h - walkTop;
    this.sidewalkGraphics.fillStyle(0x40333c, 1);
    this.sidewalkGraphics.fillRect(0, walkTop, w, walkHeight);
    // Warm kerb edge
    this.sidewalkGraphics.fillStyle(0x7c5d52, 1);
    this.sidewalkGraphics.fillRect(0, walkTop, w, 6);
    // Subtle pixel cobblestone bricks
    this.sidewalkGraphics.fillStyle(0x52424a, 0.65);
    const tileW = 48;
    for (let row = 0; row < 4; row++) {
      const y = walkTop + 12 + row * 24;
      const offset = (row % 2) * (tileW / 2);
      for (let x = -tileW; x < w + tileW; x += tileW) {
        this.sidewalkGraphics.fillRect(x + offset, y, tileW - 6, 16);
      }
    }

    // Batik-trimmed angkringan side bench hint on far right
    if (w >= 640) {
      const benchX = w - 115;
      const benchY = walkTop - 6;
      this.sidewalkGraphics.fillStyle(0x593422, 1);
      this.sidewalkGraphics.fillRect(benchX, benchY, 94, 24);
      this.sidewalkGraphics.fillStyle(0xc78d3c, 1);
      this.sidewalkGraphics.fillRect(benchX + 4, benchY + 3, 86, 8);
    }

    // Foliage clusters
    for (const leaf of this.foliage) {
      const side = leaf.getData('side') as string;
      const idx = leaf.getData('idx') as number;
      const baseX = side === 'left' ? 18 + idx * 24 : w - 18 - idx * 24;
      const baseY = walkTop - 10 - idx * 14;
      leaf.setData('baseX', baseX);
      leaf.setData('baseY', baseY);
      leaf.setPosition(baseX, baseY);
    }

    // Overhead string lights catenary
    this.stringLightsGraphics.clear();
    const wireY = Math.max(46, this.stageHeight * 0.14);
    this.stringLightsGraphics.lineStyle(2, 0x24172b, 0.85);
    this.stringLightsGraphics.beginPath();
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = t * w;
      const sag = Math.sin(t * Math.PI) * Math.min(36, this.stageHeight * 0.08);
      if (i === 0) this.stringLightsGraphics.moveTo(px, wireY + sag);
      else this.stringLightsGraphics.lineTo(px, wireY + sag);
    }
    this.stringLightsGraphics.strokePath();

    for (let i = 0; i < this.lightBulbs.length; i++) {
      const t = (i + 0.5) / this.lightBulbs.length;
      const px = t * w;
      const sag = Math.sin(t * Math.PI) * Math.min(36, this.stageHeight * 0.08);
      this.lightBulbs[i].x = px;
      this.lightBulbs[i].y = wireY + sag + 4;
      this.lightBulbs[i].glow.setPosition(px, wireY + sag + 4);
      this.stringLightsGraphics.fillStyle(0xffe082, 1);
      this.stringLightsGraphics.fillRect(px - 3, wireY + sag + 1, 6, 6);
    }

    // Cart sizing & placement (keep visible on left during title too)
    const cartScale = Phaser.Math.Clamp(this.stageHeight / 680, 0.34, 0.58);
    const cartX = w * 0.19;
    const cartY = this.groundY + 6;
    this.cartSprite.setPosition(cartX, cartY).setScale(cartScale);
    this.cartShadow.setPosition(cartX, cartY - 4).setSize(340 * cartScale, 28 * cartScale);

    // Lanterns hanging under cart roof eaves
    const lanternScale = cartScale * 0.42;
    const roofY = cartY - 265 * cartScale;
    const offsets = [-135 * cartScale, 135 * cartScale];
    for (let i = 0; i < 2; i++) {
      const lx = cartX + offsets[i];
      this.lanterns[i].setPosition(lx, roofY).setScale(lanternScale);
      this.lanternGlows[i].setPosition(lx, roofY + 34 * lanternScale).setRadius(34 * cartScale);
    }

    // Becak scale
    const becakScale = Phaser.Math.Clamp(this.stageHeight / 760, 0.28, 0.44);
    this.becak.setScale(becakScale);
    this.becak.y = this.stageHeight * 0.77;

    // Pengamen scale
    const custScale = Phaser.Math.Clamp(this.stageHeight / 540, 0.42, 0.68);
    this.pengamenSprite.setScale(custScale);
    this.pengamenShadow.setScale(custScale);

    this.syncLanterns();
  }

  private syncLanterns(): void {
    const level = this.ctrl.upgrades.jogjaLanterns;
    for (let i = 0; i < 2; i++) {
      const visible = i < level;
      this.lanterns[i]?.setVisible(visible);
      this.lanternGlows[i]?.setVisible(visible);
    }
  }

  private getCustomerSlotPosition(slotIndex: number): { x: number; y: number } {
    const w = this.scale.width;
    // Place the 3 customer slots cleanly across the right-side sidewalk next to the gerobak
    const fractions = w < 600 ? [0.42, 0.64, 0.85] : [0.44, 0.63, 0.82];
    return {
      x: w * fractions[slotIndex],
      y: this.groundY + 6,
    };
  }

  private playServeEffect(payload: { earned: number; tip: number; combo: number; x: number; y: number }): void {
    const startX = this.cartSprite.x + 20;
    const startY = this.cartSprite.y - this.cartSprite.displayHeight * 0.5;
    const targetX = payload.x || this.scale.width * 0.55;
    const targetY = (payload.y || this.groundY) - 64;

    // Flying bakso bowl arc
    const bowl = this.add.image(startX, startY, 'bakso_bowl').setScale(0.22).setDepth(25);
    this.tweens.add({
      targets: bowl,
      x: targetX,
      y: targetY - 18,
      scale: 0.28,
      duration: 320,
      ease: 'Quad.easeOut',
      onComplete: () => {
        bowl.destroy();
      },
    });

    // Floating Rupiah text popup
    const label = payload.combo >= 2
      ? `+Rp ${payload.earned.toLocaleString('en-GB')}\nCOMBO x${payload.combo}!`
      : `+Rp ${payload.earned.toLocaleString('en-GB')}`;
    const txt = this.add
      .text(targetX, targetY - 36, label, {
        fontFamily: 'Silkscreen, monospace',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#ffe066',
        stroke: '#24120b',
        strokeThickness: 4,
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(26);

    this.tweens.add({
      targets: txt,
      y: targetY - 90,
      alpha: 0,
      duration: 1050,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.elapsedVisual += dt;

    // Advance simulation when playing
    if (this.ctrl.screen === 'playing' && !this.ctrl.paused) {
      this.ctrl.step(dt);
    }

    // Re-check stage height if screen switched between title/playing
    const desiredStage = Math.max(220, this.scale.height - this.getStationReservedHeight());
    if (Math.abs(desiredStage - this.stageHeight) > 4) {
      this.layoutScene();
    }

    // 1. Evening-to-Midnight sky transition
    const timeRatio = this.ctrl.screen === 'playing'
      ? Phaser.Math.Clamp(this.ctrl.shiftTimeSec / Math.max(1, this.ctrl.shiftDurationSec), 0, 1)
      : 0.18;
    this.nightOverlay.setAlpha(timeRatio * 0.58);

    // 2. Twinkling stars as night deepens
    const starVis = Phaser.Math.Clamp((timeRatio - 0.3) / 0.5, 0, 1);
    for (const star of this.stars) {
      const p = star.getData('phase') as number;
      star.setAlpha(starVis * (0.45 + 0.55 * Math.sin(this.elapsedVisual * 2.4 + p)));
    }

    // 3. Flickering string lights
    for (const bulb of this.lightBulbs) {
      const flicker = 0.18 + 0.14 * Math.sin(this.elapsedVisual * 3.8 + bulb.phase);
      bulb.glow.setAlpha(flicker + timeRatio * 0.18);
    }

    // 4. Swaying tropical leaves
    for (const leaf of this.foliage) {
      const bx = (leaf.getData('baseX') as number) || 0;
      const idx = (leaf.getData('idx') as number) || 0;
      leaf.x = bx + Math.sin(this.elapsedVisual * 1.6 + idx * 1.2) * 3;
      leaf.rotation = Math.sin(this.elapsedVisual * 1.4 + idx) * 0.06;
    }

    // 5. Swaying Jogja lanterns
    for (let i = 0; i < this.lanterns.length; i++) {
      if (this.lanterns[i].visible) {
        const sway = Math.sin(this.elapsedVisual * 2.1 + i * 1.5) * 0.08;
        this.lanterns[i].setRotation(sway);
        this.lanternGlows[i].setAlpha(0.2 + 0.12 * Math.sin(this.elapsedVisual * 4.5 + i));
      }
    }

    // 6. Rising steam puffs from the broth pot on the right side of the cart
    this.steamTimer += dt;
    if (this.steamTimer >= 0.24) {
      this.steamTimer = 0;
      const potX = this.cartSprite.x + this.cartSprite.displayWidth * 0.18;
      const potY = this.cartSprite.y - this.cartSprite.displayHeight * 0.48;
      const size = Phaser.Math.Between(5, 9);
      const puff = this.add.rectangle(
        potX + Phaser.Math.Between(-10, 10),
        potY,
        size,
        size,
        0xfff7e6,
        0.55
      ).setDepth(13);
      this.steamPuffs.push({
        rect: puff,
        vx: Phaser.Math.FloatBetween(-8, 10),
        vy: Phaser.Math.FloatBetween(-28, -42),
        life: 0,
        maxLife: Phaser.Math.FloatBetween(1.1, 1.7),
      });
    }
    for (let i = this.steamPuffs.length - 1; i >= 0; i--) {
      const p = this.steamPuffs[i];
      p.life += dt;
      p.rect.x += p.vx * dt;
      p.rect.y += p.vy * dt;
      const t = p.life / p.maxLife;
      p.rect.setAlpha(Math.max(0, 0.55 * (1 - t)));
      p.rect.setScale(1 + t * 0.8);
      if (p.life >= p.maxLife) {
        p.rect.destroy();
        this.steamPuffs.splice(i, 1);
      }
    }

    // 7. Passing Becak pedicab
    if (!this.becakActive) {
      this.becakCooldown -= dt;
      if (this.becakCooldown <= 0) {
        this.becakActive = true;
        this.becakDir = Math.random() < 0.5 ? 1 : -1;
        this.becak.setFlipX(this.becakDir < 0);
        this.becak.x = this.becakDir > 0 ? -120 : this.scale.width + 120;
        this.becak.setVisible(true);
      }
    } else {
      this.becak.x += this.becakDir * 58 * dt;
      this.becak.y = this.stageHeight * 0.77 + Math.sin(this.elapsedVisual * 9) * 1.5;
      if (
        (this.becakDir > 0 && this.becak.x > this.scale.width + 140) ||
        (this.becakDir < 0 && this.becak.x < -140)
      ) {
        this.becakActive = false;
        this.becak.setVisible(false);
        this.becakCooldown = 10 + Math.random() * 10;
      }
    }

    // 8. Pengamen sidewalk performance
    if (this.ctrl.pengamen.active && this.ctrl.screen === 'playing') {
      const px = this.scale.width * 0.93;
      const py = this.groundY + 4;
      this.pengamenSprite.setVisible(true);
      this.pengamenShadow.setVisible(true);
      this.pengamenSprite.setPosition(px, py + Math.sin(this.elapsedVisual * 7) * 3);
      this.pengamenShadow.setPosition(px, py - 2);

      this.noteTimer += dt;
      if (this.noteTimer >= 0.55) {
        this.noteTimer = 0;
        const sym = Math.random() < 0.5 ? '♪' : '♫';
        const note = this.add
          .text(px - 10 + Phaser.Math.Between(-14, 14), py - this.pengamenSprite.displayHeight * 0.75, sym, {
            fontFamily: 'Silkscreen, monospace',
            fontSize: '16px',
            color: '#9bf2a7',
            stroke: '#1b0e09',
            strokeThickness: 3,
          })
          .setOrigin(0.5)
          .setDepth(20);
        this.musicNotes.push({
          text: note,
          vx: Phaser.Math.FloatBetween(-16, 16),
          vy: -32,
          life: 0,
          maxLife: 1.3,
        });
      }
    } else {
      this.pengamenSprite.setVisible(false);
      this.pengamenShadow.setVisible(false);
    }

    for (let i = this.musicNotes.length - 1; i >= 0; i--) {
      const n = this.musicNotes[i];
      n.life += dt;
      n.text.x += n.vx * dt;
      n.text.y += n.vy * dt;
      n.text.setAlpha(Math.max(0, 1 - n.life / n.maxLife));
      if (n.life >= n.maxLife) {
        n.text.destroy();
        this.musicNotes.splice(i, 1);
      }
    }

    // 9. Sync Customers
    this.syncCustomers();
  }

  private syncCustomers(): void {
    const activeIds = new Set(this.ctrl.customers.map((c) => c.id));
    for (const [id, entry] of this.customerSprites.entries()) {
      if (!activeIds.has(id)) {
        entry.sprite.destroy();
        entry.shadow.destroy();
        this.customerSprites.delete(id);
      }
    }

    const custScale = Phaser.Math.Clamp(this.stageHeight / 520, 0.44, 0.72);

    for (const c of this.ctrl.customers) {
      let entry = this.customerSprites.get(c.id);
      if (!entry) {
        const shadow = this.add.ellipse(0, 0, 56, 14, 0x000000, 0.36).setDepth(13);
        const sprite = this.add
          .image(0, 0, c.spriteKey)
          .setOrigin(0.5, 1)
          .setDepth(14)
          .setInteractive({ useHandCursor: true });

        const custId = c.id;
        sprite.on('pointerdown', () => {
          this.ctrl.serveCustomer(custId);
        });

        entry = { sprite, shadow, bobPhase: c.id * 1.3 };
        this.customerSprites.set(c.id, entry);
      }

      const target = this.getCustomerSlotPosition(c.slotIndex);
      const offX = c.spawnSide === 'left' ? -80 : this.scale.width + 80;
      let x = target.x;
      let y = target.y;

      if (c.state === 'entering') {
        x = Phaser.Math.Linear(offX, target.x, Phaser.Math.Easing.Cubic.Out(c.progress));
        y = target.y - Math.abs(Math.sin(c.progress * Math.PI * 3)) * 6;
      } else if (c.state === 'waiting') {
        y = target.y - Math.abs(Math.sin(this.elapsedVisual * 3.4 + entry.bobPhase)) * 3.5;
      } else if (c.state === 'happy') {
        x = Phaser.Math.Linear(target.x, offX, Phaser.Math.Easing.Cubic.In(c.progress));
        y = target.y - Math.abs(Math.sin(c.progress * Math.PI * 4)) * 10;
      } else {
        x = Phaser.Math.Linear(target.x, offX, c.progress);
      }

      entry.sprite.setScale(custScale);
      entry.sprite.setPosition(x, y);
      entry.shadow.setPosition(x, target.y - 2).setScale(custScale);

      // Update world-to-screen anchor for floating order bubble
      c.screenX = x;
      c.screenY = y - entry.sprite.displayHeight - 8;
    }
  }
}
