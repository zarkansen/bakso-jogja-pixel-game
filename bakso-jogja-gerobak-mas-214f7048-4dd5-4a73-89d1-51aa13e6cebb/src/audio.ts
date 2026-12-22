import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_jogja.mp3',
  clink: 'assets/audio/sfx_clink.wav',
  ladle: 'assets/audio/sfx_ladle.wav',
  coin: 'assets/audio/sfx_coin.wav',
  trash: 'assets/audio/sfx_trash.wav',
  spill: 'assets/audio/sfx_spill.wav',
  wipe: 'assets/audio/sfx_wipe.wav',
  boil: 'assets/audio/sfx_boil.wav',
  strum: 'assets/audio/sfx_strum.wav',
  upgrade: 'assets/audio/sfx_upgrade.wav',
  click: 'assets/audio/sfx_click.wav',
};

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'bakso_jogja_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.mgr.load(TRACKS);
    } catch {
      // Ignore audio preload failures in restricted environments
    }
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  play(key: keyof typeof TRACKS, volume = 0.7, jitter = 0.05): void {
    this.mgr.playSfx(key, { volume, jitter });
  }

  playBoilPulse(): void {
    this.mgr.playSfx('boil', { volume: 0.22, jitter: 0.04, minGapMs: 1800 });
  }

  toggleMute(): boolean {
    this.mgr.unlock();
    const muted = this.mgr.toggleMute();
    if (!muted && !this.bgmStarted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
