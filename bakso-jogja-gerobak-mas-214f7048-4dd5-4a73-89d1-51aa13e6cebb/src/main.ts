import Phaser from 'phaser';
import { GameAudio } from './audio';
import { StreetScene } from './scenes/StreetScene';
import { GameController } from './state';
import { bindAutoSave, clearRunSave, loadRunSave, saveRunProgress } from './storage';
import type { IngredientId } from './types';
import { GameUI } from './ui';

async function bootstrap(): Promise<void> {
  // Wait for Silkscreen pixel fonts so canvas/UI text renders cleanly
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback
    }
  }

  const audio = new GameAudio();
  const controller = new GameController();

  // Load saved progress from platform storage
  const loaded = await loadRunSave();
  controller.hydrate(loaded.save, loaded.hasExistingSave, loaded.bestCash);

  // Preload audio buffers in background
  void audio.init();

  // Wire audio cues from controller
  controller.on('sfx', (key: any) => audio.play(key));
  controller.on('boil-pulse', () => audio.playBoilPulse());
  controller.on('save-requested', () => {
    void saveRunProgress(controller.exportSave(), controller.bestCash);
  });
  controller.on('new-game', () => {
    void clearRunSave();
  });

  // Auto-save on tab close & periodic checkpoint
  bindAutoSave(() => controller.exportSave());

  // Mount Phaser 4 scene
  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#191224',
    pixelArt: true,
    roundPixels: true,
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [StreetScene],
  });

  phaserGame.scene.start('StreetScene', { controller });

  // Mount responsive pixel-art HUD & station UI
  new GameUI(controller, audio);

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return controller.getSnapshot();
    },
    sim(seconds: number) {
      const stepSize = 1 / 60;
      const steps = Math.max(1, Math.round(seconds / stepSize));
      for (let i = 0; i < steps; i++) {
        controller.step(stepSize);
      }
    },
    pause() {
      controller.paused = true;
    },
    resume() {
      controller.paused = false;
    },
    startShift() {
      controller.startShift();
    },
    serveCustomer(customerId: number) {
      return controller.serveCustomer(customerId).success;
    },
    addIngredient(id: IngredientId) {
      return controller.addIngredient(id);
    },
    ladleBroth() {
      return controller.ladleBroth();
    },
    trashActiveBowl() {
      controller.trashActiveBowl();
    },
  };
}

void bootstrap();
