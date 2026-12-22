(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-HBOLNA/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-HBOLNA/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }
  async function deleteState(key) {
    const storage = getPillowfort()?.storage;
    if (storage?.delete) {
      try {
        await callHostStorage(storage, () => storage.delete(key));
        return;
      } catch {
      }
    }
    try {
      globalThis.localStorage?.removeItem(key);
    } catch {
    }
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/audio.ts
  var TRACKS = {
    bgm: "assets/audio/bgm_jogja.mp3",
    clink: "assets/audio/sfx_clink.wav",
    ladle: "assets/audio/sfx_ladle.wav",
    coin: "assets/audio/sfx_coin.wav",
    trash: "assets/audio/sfx_trash.wav",
    spill: "assets/audio/sfx_spill.wav",
    wipe: "assets/audio/sfx_wipe.wav",
    boil: "assets/audio/sfx_boil.wav",
    strum: "assets/audio/sfx_strum.wav",
    upgrade: "assets/audio/sfx_upgrade.wav",
    click: "assets/audio/sfx_click.wav"
  };
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "bakso_jogja_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.mgr.load(TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key, volume = 0.7, jitter = 0.05) {
      this.mgr.playSfx(key, { volume, jitter });
    }
    playBoilPulse() {
      this.mgr.playSfx("boil", { volume: 0.22, jitter: 0.04, minGapMs: 1800 });
    }
    toggleMute() {
      this.mgr.unlock();
      const muted = this.mgr.toggleMute();
      if (!muted && !this.bgmStarted) {
        this.unlockAndStartBgm();
      }
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/scenes/StreetScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var StreetScene = class extends import_phaser.default.Scene {
    ctrl;
    // World layers
    bgImage;
    nightOverlay;
    stars = [];
    sidewalkGraphics;
    stringLightsGraphics;
    lightBulbs = [];
    foliage = [];
    // Passing Becak
    becak;
    becakDir = 1;
    becakCooldown = 6;
    becakActive = false;
    // Gerobak Cart & Lanterns
    cartShadow;
    cartSprite;
    lanterns = [];
    lanternGlows = [];
    // Pengamen sidewalk performer
    pengamenSprite;
    pengamenShadow;
    noteTimer = 0;
    // Customers
    customerSprites = /* @__PURE__ */ new Map();
    // Particles
    steamPuffs = [];
    steamTimer = 0;
    musicNotes = [];
    // Layout metrics
    stageHeight = 400;
    groundY = 350;
    elapsedVisual = 0;
    onResizeBound;
    onOrderServedBound;
    onUpgradeBound;
    constructor() {
      super({ key: "StreetScene" });
    }
    init(data) {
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
    preload() {
      this.load.image("malioboro_street", "assets/backgrounds/malioboro_street.png");
      this.load.image("gerobak_cart", "assets/sprites/gerobak_cart.png");
      this.load.image("cust_student", "assets/sprites/cust_student.png");
      this.load.image("cust_batik", "assets/sprites/cust_batik.png");
      this.load.image("cust_tourist", "assets/sprites/cust_tourist.png");
      this.load.image("cust_pengamen", "assets/sprites/cust_pengamen.png");
      this.load.image("becak", "assets/sprites/becak.png");
      this.load.image("bakso_bowl", "assets/sprites/bakso_bowl.png");
      this.load.image("jogja_lantern", "assets/sprites/jogja_lantern.png");
    }
    create() {
      this.bgImage = this.add.image(0, 0, "malioboro_street").setOrigin(0.5, 0.5).setDepth(0);
      this.nightOverlay = this.add.rectangle(0, 0, 1280, 720, 920102, 0).setOrigin(0, 0).setDepth(2);
      for (let i = 0; i < 24; i++) {
        const star = this.add.rectangle(0, 0, i % 3 === 0 ? 4 : 2, i % 3 === 0 ? 4 : 2, 16774084, 0).setDepth(3);
        star.setData("nx", ((i * 73 + 17) % 94 + 3) / 100);
        star.setData("ny", ((i * 41 + 9) % 34 + 6) / 100);
        star.setData("phase", i * 0.9);
        this.stars.push(star);
      }
      this.sidewalkGraphics = this.add.graphics().setDepth(4);
      for (let i = 0; i < 6; i++) {
        const leaf = this.add.ellipse(0, 0, 48, 22, i % 2 === 0 ? 2513204 : 3503426, 0.95).setDepth(5);
        leaf.setData("side", i < 3 ? "left" : "right");
        leaf.setData("idx", i % 3);
        this.foliage.push(leaf);
      }
      this.stringLightsGraphics = this.add.graphics().setDepth(6);
      for (let i = 0; i < 12; i++) {
        const glow = this.add.circle(0, 0, 12, 16762719, 0.25).setDepth(6);
        this.lightBulbs.push({ x: 0, y: 0, phase: i * 0.65, glow });
      }
      this.becak = this.add.image(-200, 0, "becak").setOrigin(0.5, 1).setDepth(7).setVisible(false);
      this.pengamenShadow = this.add.ellipse(0, 0, 52, 14, 0, 0.35).setDepth(8).setVisible(false);
      this.pengamenSprite = this.add.image(0, 0, "cust_pengamen").setOrigin(0.5, 1).setDepth(9).setVisible(false);
      this.cartShadow = this.add.ellipse(0, 0, 220, 28, 0, 0.42).setDepth(10);
      this.cartSprite = this.add.image(0, 0, "gerobak_cart").setOrigin(0.5, 1).setDepth(11);
      for (let i = 0; i < 2; i++) {
        const glow = this.add.circle(0, 0, 28, 16754740, 0.22).setDepth(11).setVisible(false);
        const lantern = this.add.image(0, 0, "jogja_lantern").setOrigin(0.5, 0).setDepth(12).setVisible(false);
        this.lanternGlows.push(glow);
        this.lanterns.push(lantern);
      }
      this.onOrderServedBound = (payload) => this.playServeEffect(payload);
      this.ctrl.on("order-served", this.onOrderServedBound);
      this.onUpgradeBound = () => this.syncLanterns();
      this.ctrl.on("upgrade-bought", this.onUpgradeBound);
      this.onResizeBound = () => this.layoutScene();
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
        if (this.onOrderServedBound) this.ctrl.off("order-served", this.onOrderServedBound);
        if (this.onUpgradeBound) this.ctrl.off("upgrade-bought", this.onUpgradeBound);
      });
      this.layoutScene();
      this.syncLanterns();
    }
    getStationReservedHeight() {
      const h = this.scale.height;
      const w = this.scale.width;
      if (this.ctrl.screen !== "playing") return 0;
      if (h <= 460) return Math.min(138, h * 0.37);
      if (w <= 600) return Math.min(260, h * 0.36);
      return Math.min(165, h * 0.25);
    }
    layoutScene() {
      const w = this.scale.width;
      const h = this.scale.height;
      const stationH = this.getStationReservedHeight();
      this.stageHeight = Math.max(220, h - stationH);
      const walkTop = this.stageHeight * 0.77;
      this.groundY = this.stageHeight * 0.91;
      const bgTex = this.textures.get("malioboro_street").getSourceImage();
      if (bgTex && bgTex.width > 0) {
        const scaleX = w / bgTex.width;
        const scaleY = (walkTop + 20) / bgTex.height;
        const scale = Math.max(scaleX, scaleY);
        this.bgImage.setOrigin(0.5, 1).setPosition(w / 2, walkTop + 18).setScale(scale);
      }
      this.nightOverlay.setSize(w, h);
      for (const star of this.stars) {
        star.setPosition(
          star.getData("nx") * w,
          star.getData("ny") * this.stageHeight
        );
      }
      this.sidewalkGraphics.clear();
      const walkHeight = h - walkTop;
      this.sidewalkGraphics.fillStyle(4207420, 1);
      this.sidewalkGraphics.fillRect(0, walkTop, w, walkHeight);
      this.sidewalkGraphics.fillStyle(8150354, 1);
      this.sidewalkGraphics.fillRect(0, walkTop, w, 6);
      this.sidewalkGraphics.fillStyle(5390922, 0.65);
      const tileW = 48;
      for (let row = 0; row < 4; row++) {
        const y = walkTop + 12 + row * 24;
        const offset = row % 2 * (tileW / 2);
        for (let x = -tileW; x < w + tileW; x += tileW) {
          this.sidewalkGraphics.fillRect(x + offset, y, tileW - 6, 16);
        }
      }
      if (w >= 640) {
        const benchX = w - 115;
        const benchY = walkTop - 6;
        this.sidewalkGraphics.fillStyle(5846050, 1);
        this.sidewalkGraphics.fillRect(benchX, benchY, 94, 24);
        this.sidewalkGraphics.fillStyle(13077820, 1);
        this.sidewalkGraphics.fillRect(benchX + 4, benchY + 3, 86, 8);
      }
      for (const leaf of this.foliage) {
        const side = leaf.getData("side");
        const idx = leaf.getData("idx");
        const baseX = side === "left" ? 18 + idx * 24 : w - 18 - idx * 24;
        const baseY = walkTop - 10 - idx * 14;
        leaf.setData("baseX", baseX);
        leaf.setData("baseY", baseY);
        leaf.setPosition(baseX, baseY);
      }
      this.stringLightsGraphics.clear();
      const wireY = Math.max(46, this.stageHeight * 0.14);
      this.stringLightsGraphics.lineStyle(2, 2365227, 0.85);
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
        this.stringLightsGraphics.fillStyle(16769154, 1);
        this.stringLightsGraphics.fillRect(px - 3, wireY + sag + 1, 6, 6);
      }
      const cartScale = import_phaser.default.Math.Clamp(this.stageHeight / 680, 0.34, 0.58);
      const cartX = w * 0.19;
      const cartY = this.groundY + 6;
      this.cartSprite.setPosition(cartX, cartY).setScale(cartScale);
      this.cartShadow.setPosition(cartX, cartY - 4).setSize(340 * cartScale, 28 * cartScale);
      const lanternScale = cartScale * 0.42;
      const roofY = cartY - 265 * cartScale;
      const offsets = [-135 * cartScale, 135 * cartScale];
      for (let i = 0; i < 2; i++) {
        const lx = cartX + offsets[i];
        this.lanterns[i].setPosition(lx, roofY).setScale(lanternScale);
        this.lanternGlows[i].setPosition(lx, roofY + 34 * lanternScale).setRadius(34 * cartScale);
      }
      const becakScale = import_phaser.default.Math.Clamp(this.stageHeight / 760, 0.28, 0.44);
      this.becak.setScale(becakScale);
      this.becak.y = this.stageHeight * 0.77;
      const custScale = import_phaser.default.Math.Clamp(this.stageHeight / 540, 0.42, 0.68);
      this.pengamenSprite.setScale(custScale);
      this.pengamenShadow.setScale(custScale);
      this.syncLanterns();
    }
    syncLanterns() {
      const level = this.ctrl.upgrades.jogjaLanterns;
      for (let i = 0; i < 2; i++) {
        const visible = i < level;
        this.lanterns[i]?.setVisible(visible);
        this.lanternGlows[i]?.setVisible(visible);
      }
    }
    getCustomerSlotPosition(slotIndex) {
      const w = this.scale.width;
      const fractions = w < 600 ? [0.42, 0.64, 0.85] : [0.44, 0.63, 0.82];
      return {
        x: w * fractions[slotIndex],
        y: this.groundY + 6
      };
    }
    playServeEffect(payload) {
      const startX = this.cartSprite.x + 20;
      const startY = this.cartSprite.y - this.cartSprite.displayHeight * 0.5;
      const targetX = payload.x || this.scale.width * 0.55;
      const targetY = (payload.y || this.groundY) - 64;
      const bowl = this.add.image(startX, startY, "bakso_bowl").setScale(0.22).setDepth(25);
      this.tweens.add({
        targets: bowl,
        x: targetX,
        y: targetY - 18,
        scale: 0.28,
        duration: 320,
        ease: "Quad.easeOut",
        onComplete: () => {
          bowl.destroy();
        }
      });
      const label = payload.combo >= 2 ? `+Rp ${payload.earned.toLocaleString("en-GB")}
COMBO x${payload.combo}!` : `+Rp ${payload.earned.toLocaleString("en-GB")}`;
      const txt = this.add.text(targetX, targetY - 36, label, {
        fontFamily: "Silkscreen, monospace",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#ffe066",
        stroke: "#24120b",
        strokeThickness: 4,
        align: "center"
      }).setOrigin(0.5).setDepth(26);
      this.tweens.add({
        targets: txt,
        y: targetY - 90,
        alpha: 0,
        duration: 1050,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.elapsedVisual += dt;
      if (this.ctrl.screen === "playing" && !this.ctrl.paused) {
        this.ctrl.step(dt);
      }
      const desiredStage = Math.max(220, this.scale.height - this.getStationReservedHeight());
      if (Math.abs(desiredStage - this.stageHeight) > 4) {
        this.layoutScene();
      }
      const timeRatio = this.ctrl.screen === "playing" ? import_phaser.default.Math.Clamp(this.ctrl.shiftTimeSec / Math.max(1, this.ctrl.shiftDurationSec), 0, 1) : 0.18;
      this.nightOverlay.setAlpha(timeRatio * 0.58);
      const starVis = import_phaser.default.Math.Clamp((timeRatio - 0.3) / 0.5, 0, 1);
      for (const star of this.stars) {
        const p = star.getData("phase");
        star.setAlpha(starVis * (0.45 + 0.55 * Math.sin(this.elapsedVisual * 2.4 + p)));
      }
      for (const bulb of this.lightBulbs) {
        const flicker = 0.18 + 0.14 * Math.sin(this.elapsedVisual * 3.8 + bulb.phase);
        bulb.glow.setAlpha(flicker + timeRatio * 0.18);
      }
      for (const leaf of this.foliage) {
        const bx = leaf.getData("baseX") || 0;
        const idx = leaf.getData("idx") || 0;
        leaf.x = bx + Math.sin(this.elapsedVisual * 1.6 + idx * 1.2) * 3;
        leaf.rotation = Math.sin(this.elapsedVisual * 1.4 + idx) * 0.06;
      }
      for (let i = 0; i < this.lanterns.length; i++) {
        if (this.lanterns[i].visible) {
          const sway = Math.sin(this.elapsedVisual * 2.1 + i * 1.5) * 0.08;
          this.lanterns[i].setRotation(sway);
          this.lanternGlows[i].setAlpha(0.2 + 0.12 * Math.sin(this.elapsedVisual * 4.5 + i));
        }
      }
      this.steamTimer += dt;
      if (this.steamTimer >= 0.24) {
        this.steamTimer = 0;
        const potX = this.cartSprite.x + this.cartSprite.displayWidth * 0.18;
        const potY = this.cartSprite.y - this.cartSprite.displayHeight * 0.48;
        const size = import_phaser.default.Math.Between(5, 9);
        const puff = this.add.rectangle(
          potX + import_phaser.default.Math.Between(-10, 10),
          potY,
          size,
          size,
          16775142,
          0.55
        ).setDepth(13);
        this.steamPuffs.push({
          rect: puff,
          vx: import_phaser.default.Math.FloatBetween(-8, 10),
          vy: import_phaser.default.Math.FloatBetween(-28, -42),
          life: 0,
          maxLife: import_phaser.default.Math.FloatBetween(1.1, 1.7)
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
        if (this.becakDir > 0 && this.becak.x > this.scale.width + 140 || this.becakDir < 0 && this.becak.x < -140) {
          this.becakActive = false;
          this.becak.setVisible(false);
          this.becakCooldown = 10 + Math.random() * 10;
        }
      }
      if (this.ctrl.pengamen.active && this.ctrl.screen === "playing") {
        const px = this.scale.width * 0.93;
        const py = this.groundY + 4;
        this.pengamenSprite.setVisible(true);
        this.pengamenShadow.setVisible(true);
        this.pengamenSprite.setPosition(px, py + Math.sin(this.elapsedVisual * 7) * 3);
        this.pengamenShadow.setPosition(px, py - 2);
        this.noteTimer += dt;
        if (this.noteTimer >= 0.55) {
          this.noteTimer = 0;
          const sym = Math.random() < 0.5 ? "\u266A" : "\u266B";
          const note = this.add.text(px - 10 + import_phaser.default.Math.Between(-14, 14), py - this.pengamenSprite.displayHeight * 0.75, sym, {
            fontFamily: "Silkscreen, monospace",
            fontSize: "16px",
            color: "#9bf2a7",
            stroke: "#1b0e09",
            strokeThickness: 3
          }).setOrigin(0.5).setDepth(20);
          this.musicNotes.push({
            text: note,
            vx: import_phaser.default.Math.FloatBetween(-16, 16),
            vy: -32,
            life: 0,
            maxLife: 1.3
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
      this.syncCustomers();
    }
    syncCustomers() {
      const activeIds = new Set(this.ctrl.customers.map((c) => c.id));
      for (const [id, entry] of this.customerSprites.entries()) {
        if (!activeIds.has(id)) {
          entry.sprite.destroy();
          entry.shadow.destroy();
          this.customerSprites.delete(id);
        }
      }
      const custScale = import_phaser.default.Math.Clamp(this.stageHeight / 520, 0.44, 0.72);
      for (const c of this.ctrl.customers) {
        let entry = this.customerSprites.get(c.id);
        if (!entry) {
          const shadow = this.add.ellipse(0, 0, 56, 14, 0, 0.36).setDepth(13);
          const sprite = this.add.image(0, 0, c.spriteKey).setOrigin(0.5, 1).setDepth(14).setInteractive({ useHandCursor: true });
          const custId = c.id;
          sprite.on("pointerdown", () => {
            this.ctrl.serveCustomer(custId);
          });
          entry = { sprite, shadow, bobPhase: c.id * 1.3 };
          this.customerSprites.set(c.id, entry);
        }
        const target = this.getCustomerSlotPosition(c.slotIndex);
        const offX = c.spawnSide === "left" ? -80 : this.scale.width + 80;
        let x = target.x;
        let y = target.y;
        if (c.state === "entering") {
          x = import_phaser.default.Math.Linear(offX, target.x, import_phaser.default.Math.Easing.Cubic.Out(c.progress));
          y = target.y - Math.abs(Math.sin(c.progress * Math.PI * 3)) * 6;
        } else if (c.state === "waiting") {
          y = target.y - Math.abs(Math.sin(this.elapsedVisual * 3.4 + entry.bobPhase)) * 3.5;
        } else if (c.state === "happy") {
          x = import_phaser.default.Math.Linear(target.x, offX, import_phaser.default.Math.Easing.Cubic.In(c.progress));
          y = target.y - Math.abs(Math.sin(c.progress * Math.PI * 4)) * 10;
        } else {
          x = import_phaser.default.Math.Linear(target.x, offX, c.progress);
        }
        entry.sprite.setScale(custScale);
        entry.sprite.setPosition(x, y);
        entry.shadow.setPosition(x, target.y - 2).setScale(custScale);
        c.screenX = x;
        c.screenY = y - entry.sprite.displayHeight - 8;
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/config.ts
  var INGREDIENTS = [
    // Base
    { id: "mie_kuning", name: "Mie Kuning", shortName: "Mie", category: "base", colour: "#f4c445", price: 4e3 },
    { id: "bihun", name: "Bihun", shortName: "Bihun", category: "base", colour: "#f7f2e3", price: 4e3 },
    // Meatballs
    { id: "bakso_halus", name: "Bakso Halus", shortName: "Halus", category: "meatball", colour: "#b88c6c", price: 8e3 },
    { id: "bakso_urat", name: "Bakso Urat", shortName: "Urat", category: "meatball", colour: "#946246", price: 9500 },
    { id: "bakso_telur", name: "Bakso Telur", shortName: "Telur", category: "meatball", colour: "#d99b52", price: 11e3 },
    // Sides
    { id: "tahu", name: "Tahu", shortName: "Tahu", category: "side", colour: "#e6be7a", price: 3e3 },
    { id: "pangsit", name: "Pangsit", shortName: "Pangsit", category: "side", colour: "#e8a23c", price: 3500 },
    { id: "sayur_sawi", name: "Sayur Sawi", shortName: "Sawi", category: "side", colour: "#59b55c", price: 2500 },
    // Toppings
    { id: "bawang_goreng", name: "Bawang Goreng", shortName: "Bawang", category: "topping", colour: "#a8652b", price: 2e3 },
    { id: "seledri", name: "Seledri", shortName: "Seledri", category: "topping", colour: "#89d45d", price: 1500 },
    // Condiments
    { id: "sambal", name: "Sambal", shortName: "Sambal", category: "condiment", colour: "#d93829", price: 2e3 },
    { id: "kecap_manis", name: "Kecap Manis", shortName: "Kecap", category: "condiment", colour: "#3d2219", price: 1500 },
    { id: "saus", name: "Saus", shortName: "Saus", category: "condiment", colour: "#e65835", price: 1500 }
  ];
  var INGREDIENT_MAP = Object.fromEntries(
    INGREDIENTS.map((item) => [item.id, item])
  );
  var CUSTOMER_ARCHETYPES = {
    student: {
      id: "student",
      label: "Mahasiswa",
      spriteKey: "cust_student",
      patienceSec: 36,
      tipMultiplier: 1
    },
    batik: {
      id: "batik",
      label: "Local",
      spriteKey: "cust_batik",
      patienceSec: 40,
      tipMultiplier: 1.25
    },
    tourist: {
      id: "tourist",
      label: "Tourist",
      spriteKey: "cust_tourist",
      patienceSec: 44,
      tipMultiplier: 1.45
    },
    pengamen: {
      id: "pengamen",
      label: "Pengamen",
      spriteKey: "cust_pengamen",
      patienceSec: 42,
      tipMultiplier: 1.15
    }
  };
  var UPGRADES = [
    {
      id: "quickPot",
      name: "Quick-Cook Pot",
      description: "Boils and ladles hot Kuah twice as fast per tier.",
      maxLevel: 2,
      costs: [45e3, 95e3]
    },
    {
      id: "extraSpace",
      name: "Extra Cart Space",
      description: "Adds another prep bowl slot on the gerobak counter.",
      maxLevel: 2,
      costs: [55e3, 12e4]
    },
    {
      id: "premiumSpices",
      name: "Premium Spices",
      description: "Artisanal chilli paste & sweet soy sauce double your tips.",
      maxLevel: 2,
      costs: [6e4, 13e4]
    },
    {
      id: "jogjaLanterns",
      name: "Jogja Lanterns",
      description: "Warm hanging batik lanterns boost customer patience.",
      maxLevel: 2,
      costs: [4e4, 9e4]
    }
  ];
  var DEFAULT_UPGRADES = {
    quickPot: 0,
    extraSpace: 0,
    premiumSpices: 0,
    jogjaLanterns: 0
  };
  function getDayConfig(day) {
    const clampedDay = Math.max(1, day);
    return {
      day: clampedDay,
      shiftDurationSec: 95,
      // 18:00 to 00:00 in ~95 seconds of cozy play
      dailyTarget: 55e3 + (clampedDay - 1) * 32e3,
      spawnIntervalSec: Math.max(4.6, 8.8 - (clampedDay - 1) * 0.7),
      maxSimultaneousCustomers: clampedDay === 1 ? 2 : 3,
      allowBothNoodles: clampedDay >= 2,
      maxSides: clampedDay === 1 ? 1 : 2,
      maxCondiments: clampedDay === 1 ? 1 : 2
    };
  }
  function formatRupiah(amount) {
    const rounded = Math.max(0, Math.round(amount));
    return `Rp ${rounded.toLocaleString("en-GB")}`;
  }
  function formatShiftClock(elapsedSec, durationSec) {
    const ratio = Math.max(0, Math.min(1, elapsedSec / Math.max(1, durationSec)));
    const totalMins = Math.floor(ratio * 360);
    const hour = (18 + Math.floor(totalMins / 60)) % 24;
    const min = Math.floor(totalMins % 60 / 5) * 5;
    return `${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
  }

  // src/state.ts
  var GameController = class extends eventemitter3_default {
    screen = "title";
    paused = false;
    day = 1;
    cash = 0;
    bestCash = 0;
    totalBowlsServed = 0;
    upgrades = { ...DEFAULT_UPGRADES };
    hasExistingSave = false;
    // Per-shift state
    shiftTimeSec = 0;
    shiftDurationSec = 95;
    dailyTarget = 55e3;
    shiftEarnings = 0;
    bowlsServedToday = 0;
    combo = 0;
    lives = 3;
    // patience losses tracked gently (never instant fail, target is main goal)
    // Stations
    bowls = [];
    activeSlot = 0;
    // Customers
    customers = [];
    nextCustomerId = 1;
    spawnTimer = 1.4;
    // Pengamen street musician buff
    pengamen = {
      active: false,
      timer: 0,
      duration: 12,
      cooldown: 22,
      side: "right"
    };
    // Ambient boil sound timer
    boilTimer = 0;
    constructor() {
      super();
      this.rebuildBowls();
    }
    hydrate(save, hasExistingSave, bestCash) {
      this.day = save.day;
      this.cash = save.cash;
      this.totalBowlsServed = save.totalBowlsServed;
      this.upgrades = { ...DEFAULT_UPGRADES, ...save.upgrades };
      this.hasExistingSave = hasExistingSave;
      this.bestCash = Math.max(bestCash, save.cash);
      this.rebuildBowls();
      this.emit("state-changed");
    }
    exportSave() {
      return {
        schemaVersion: 1,
        day: this.day,
        cash: Math.round(this.cash),
        totalBowlsServed: this.totalBowlsServed,
        upgrades: { ...this.upgrades }
      };
    }
    getSlotCount() {
      return 1 + this.upgrades.extraSpace;
    }
    getLadleDurationSec() {
      return 1.8 / Math.pow(2, this.upgrades.quickPot);
    }
    getPatienceMultiplier() {
      return 1 + this.upgrades.jogjaLanterns * 0.25;
    }
    getTipMultiplier() {
      return 1 + this.upgrades.premiumSpices;
    }
    getComboMultiplier() {
      if (this.combo <= 1) return 1;
      if (this.combo === 2) return 1.25;
      if (this.combo === 3) return 1.5;
      if (this.combo === 4) return 2;
      return 2.5;
    }
    createEmptyBowl(slotIndex) {
      return {
        slotIndex,
        ingredients: [],
        hasBroth: false,
        ladlingProgress: 0,
        isLadling: false,
        spilled: false,
        spillTapsLeft: 0
      };
    }
    rebuildBowls() {
      const count = this.getSlotCount();
      this.bowls = Array.from({ length: count }, (_, i) => this.createEmptyBowl(i));
      this.activeSlot = Math.min(this.activeSlot, count - 1);
    }
    startNewGame() {
      this.day = 1;
      this.cash = 0;
      this.totalBowlsServed = 0;
      this.upgrades = { ...DEFAULT_UPGRADES };
      this.hasExistingSave = false;
      this.startShift();
      this.emit("new-game");
    }
    startShift() {
      const cfg = getDayConfig(this.day);
      this.screen = "playing";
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
        side: Math.random() < 0.5 ? "left" : "right"
      };
      this.rebuildBowls();
      this.spawnCustomer();
      this.emit("shift-started");
      this.emit("state-changed");
    }
    retryDay() {
      this.startShift();
    }
    nextDay() {
      this.day += 1;
      this.hasExistingSave = true;
      this.startShift();
      this.emit("save-requested");
    }
    selectSlot(index) {
      if (index < 0 || index >= this.bowls.length) return;
      const bowl = this.bowls[index];
      if (bowl.spilled) {
        this.wipeSpill(index);
        return;
      }
      this.activeSlot = index;
      this.emit("sfx", "click");
      this.emit("state-changed");
    }
    wipeSpill(slotIndex = this.activeSlot) {
      const bowl = this.bowls[slotIndex];
      if (!bowl || !bowl.spilled) return false;
      bowl.spillTapsLeft -= 1;
      this.emit("sfx", "wipe");
      if (bowl.spillTapsLeft <= 0) {
        this.bowls[slotIndex] = this.createEmptyBowl(slotIndex);
        this.emit("toast", { text: "Station clean!", colour: "#79f28b" });
      }
      this.emit("state-changed");
      return true;
    }
    addIngredient(id) {
      if (this.screen !== "playing" || this.paused) return false;
      const bowl = this.bowls[this.activeSlot];
      if (!bowl) return false;
      if (bowl.spilled) {
        this.wipeSpill(this.activeSlot);
        return false;
      }
      if (bowl.isLadling) return false;
      const def = INGREDIENT_MAP[id];
      if (!def) return false;
      if (def.category === "meatball") {
        const existingIdx = bowl.ingredients.findIndex(
          (ing) => INGREDIENT_MAP[ing].category === "meatball"
        );
        if (existingIdx >= 0) {
          if (bowl.ingredients[existingIdx] === id) {
            this.emit("sfx", "clink");
            return true;
          }
          bowl.ingredients.splice(existingIdx, 1);
        }
      }
      if (!bowl.ingredients.includes(id)) {
        bowl.ingredients.push(id);
        this.emit("sfx", "clink");
        this.emit("state-changed");
        return true;
      }
      return false;
    }
    ladleBroth() {
      if (this.screen !== "playing" || this.paused) return false;
      const bowl = this.bowls[this.activeSlot];
      if (!bowl) return false;
      if (bowl.spilled) {
        this.wipeSpill(this.activeSlot);
        return false;
      }
      if (bowl.hasBroth || bowl.isLadling) return false;
      if (bowl.ingredients.length === 0) {
        this.emit("toast", { text: "Add noodles or bakso first!", colour: "#ffd26b" });
        return false;
      }
      bowl.isLadling = true;
      bowl.ladlingProgress = 0;
      this.emit("sfx", "ladle");
      this.emit("state-changed");
      return true;
    }
    trashActiveBowl() {
      if (this.screen !== "playing" || this.paused) return;
      const bowl = this.bowls[this.activeSlot];
      if (!bowl) return;
      if (bowl.spilled) {
        this.wipeSpill(this.activeSlot);
        return;
      }
      if (bowl.ingredients.length === 0 && !bowl.hasBroth && !bowl.isLadling) return;
      this.bowls[this.activeSlot] = this.createEmptyBowl(this.activeSlot);
      this.emit("sfx", "trash");
      this.emit("state-changed");
    }
    doesBowlMatchOrder(bowl, order) {
      if (!bowl || bowl.spilled || bowl.isLadling || !bowl.hasBroth) return false;
      const required = this.getRequiredIngredients(order);
      if (bowl.ingredients.length !== required.length) return false;
      return required.every((req) => bowl.ingredients.includes(req));
    }
    getRequiredIngredients(order) {
      return [
        ...order.bases,
        order.meatball,
        ...order.sides,
        ...order.toppings,
        ...order.condiments
      ];
    }
    serveCustomer(customerId) {
      const customer = this.customers.find((c) => c.id === customerId && c.state === "waiting");
      if (!customer || this.screen !== "playing" || this.paused) {
        return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
      }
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
        this.emit("toast", { text: "Wipe the spill clean first!", colour: "#ff8a6b" });
        return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
      }
      if (bowl.ingredients.length === 0) {
        this.emit("toast", { text: "Build a bowl before serving!", colour: "#ffd26b" });
        return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
      }
      if (bowl.isLadling) {
        this.emit("toast", { text: "Kuah is still pouring...", colour: "#ffd26b" });
        return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
      }
      if (!bowl.hasBroth) {
        this.emit("toast", { text: "Don't forget hot Kuah broth!", colour: "#ffd26b" });
        return { success: false, customerId, earned: 0, tip: 0, combo: this.combo, spilled: false };
      }
      if (!this.doesBowlMatchOrder(bowl, customer.order)) {
        this.combo = 0;
        bowl.ingredients = [];
        bowl.hasBroth = false;
        bowl.isLadling = false;
        bowl.ladlingProgress = 0;
        bowl.spilled = true;
        bowl.spillTapsLeft = 2;
        this.emit("sfx", "spill");
        this.emit("serve-failed", { customerId, slotIndex: chosenSlot });
        this.emit("toast", { text: "Wrong order! Dropped bowl \u2014 tap slot to wipe!", colour: "#ff7a63" });
        this.emit("state-changed");
        return {
          success: false,
          customerId,
          earned: 0,
          tip: 0,
          combo: 0,
          spilled: true,
          reason: "mismatch"
        };
      }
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
      this.bowls[chosenSlot] = this.createEmptyBowl(chosenSlot);
      customer.state = "happy";
      customer.progress = 0;
      this.emit("sfx", "coin");
      this.emit("order-served", {
        customerId,
        slotIndex: chosenSlot,
        earned: totalEarned,
        tip: rawTip,
        combo: this.combo,
        x: customer.screenX,
        y: customer.screenY
      });
      this.emit("state-changed");
      return {
        success: true,
        customerId,
        earned: totalEarned,
        tip: rawTip,
        combo: this.combo,
        spilled: false
      };
    }
    buyUpgrade(id) {
      const def = UPGRADES.find((u) => u.id === id);
      if (!def) return false;
      const currentLevel = this.upgrades[id];
      if (currentLevel >= def.maxLevel) return false;
      const cost = def.costs[currentLevel];
      if (this.cash < cost) return false;
      this.cash -= cost;
      this.upgrades[id] = currentLevel + 1;
      this.rebuildBowls();
      this.emit("sfx", "upgrade");
      this.emit("upgrade-bought", { id, level: this.upgrades[id] });
      this.emit("save-requested");
      this.emit("state-changed");
      return true;
    }
    generateOrder() {
      const cfg = getDayConfig(this.day);
      const bases = [];
      const baseRoll = Math.random();
      if (cfg.allowBothNoodles && baseRoll < 0.28) {
        bases.push("mie_kuning", "bihun");
      } else if (baseRoll < 0.65) {
        bases.push("mie_kuning");
      } else {
        bases.push("bihun");
      }
      const meatballs = ["bakso_halus", "bakso_urat", "bakso_telur"];
      const meatball = meatballs[Math.floor(Math.random() * meatballs.length)];
      const sidePool = ["tahu", "pangsit", "sayur_sawi"];
      const sideCount = Math.min(cfg.maxSides, Math.random() < 0.35 ? 1 : cfg.maxSides);
      const sides = this.pickRandomSubset(sidePool, sideCount);
      const toppingPool = ["bawang_goreng", "seledri"];
      const toppingCount = Math.random() < 0.5 ? 1 : 2;
      const toppings = this.pickRandomSubset(toppingPool, toppingCount);
      const condPool = ["sambal", "kecap_manis", "saus"];
      const condRoll = Math.random();
      const condCount = condRoll < 0.35 ? 0 : Math.min(cfg.maxCondiments, condRoll < 0.78 ? 1 : 2);
      const condiments = this.pickRandomSubset(condPool, condCount);
      const all = [...bases, meatball, ...sides, ...toppings, ...condiments];
      const sumPrice = all.reduce((acc, id) => acc + INGREDIENT_MAP[id].price, 0);
      const basePrice = Math.max(15e3, sumPrice + 4e3);
      return {
        bases,
        meatball,
        sides,
        toppings,
        condiments,
        requiresBroth: true,
        basePrice
      };
    }
    pickRandomSubset(pool, count) {
      const copy = [...pool];
      const out = [];
      for (let i = 0; i < count && copy.length > 0; i++) {
        const idx = Math.floor(Math.random() * copy.length);
        out.push(copy.splice(idx, 1)[0]);
      }
      return out;
    }
    spawnCustomer() {
      const cfg = getDayConfig(this.day);
      const activeCustomers = this.customers.filter((c) => c.state === "entering" || c.state === "waiting");
      if (activeCustomers.length >= cfg.maxSimultaneousCustomers) return false;
      const occupied = new Set(this.customers.map((c) => c.slotIndex));
      const openSlots = [0, 1, 2].filter((s) => !occupied.has(s));
      if (openSlots.length === 0) return false;
      const slotIndex = openSlots.includes(1) && activeCustomers.length === 0 ? 1 : openSlots[Math.floor(Math.random() * openSlots.length)];
      const archetypePool = ["student", "batik", "tourist", "pengamen"];
      const presentArchetypes = new Set(activeCustomers.map((c) => c.archetype));
      const distinctPool = archetypePool.filter((a) => !presentArchetypes.has(a));
      const choices = distinctPool.length > 0 ? distinctPool : archetypePool;
      const archetype = choices[Math.floor(Math.random() * choices.length)];
      const def = CUSTOMER_ARCHETYPES[archetype];
      const maxPatience = def.patienceSec * this.getPatienceMultiplier();
      const customer = {
        id: this.nextCustomerId++,
        slotIndex,
        archetype,
        label: def.label,
        spriteKey: def.spriteKey,
        order: this.generateOrder(),
        patience: maxPatience,
        maxPatience,
        state: "entering",
        spawnSide: slotIndex === 0 ? "left" : slotIndex === 2 ? "right" : Math.random() < 0.5 ? "left" : "right",
        progress: 0,
        screenX: 0,
        screenY: 0
      };
      this.customers.push(customer);
      this.emit("customer-spawned", customer);
      this.emit("state-changed");
      return true;
    }
    step(dt) {
      if (this.screen !== "playing" || this.paused) return;
      const clampedDt = Math.max(0, Math.min(dt, 0.25));
      this.shiftTimeSec += clampedDt;
      this.boilTimer += clampedDt;
      if (this.boilTimer >= 3.2) {
        this.boilTimer = 0;
        this.emit("boil-pulse");
      }
      const ladleDur = this.getLadleDurationSec();
      let changed = false;
      for (const bowl of this.bowls) {
        if (bowl.isLadling) {
          bowl.ladlingProgress += clampedDt / ladleDur;
          if (bowl.ladlingProgress >= 1) {
            bowl.ladlingProgress = 1;
            bowl.isLadling = false;
            bowl.hasBroth = true;
            this.emit("sfx", "clink");
          }
          changed = true;
        }
      }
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
          this.pengamen.side = Math.random() < 0.5 ? "left" : "right";
          this.emit("sfx", "strum");
          this.emit("toast", { text: "\u266A Pengamen playing! Patience boosted!", colour: "#9bf2a7" });
          changed = true;
        }
      }
      const cfg = getDayConfig(this.day);
      if (this.shiftTimeSec < this.shiftDurationSec - 10) {
        this.spawnTimer -= clampedDt;
        if (this.spawnTimer <= 0) {
          this.spawnCustomer();
          this.spawnTimer = cfg.spawnIntervalSec * (0.85 + Math.random() * 0.3);
        }
      }
      for (let i = this.customers.length - 1; i >= 0; i--) {
        const c = this.customers[i];
        if (c.state === "entering") {
          c.progress += clampedDt / 0.85;
          if (c.progress >= 1) {
            c.progress = 1;
            c.state = "waiting";
            changed = true;
          }
        } else if (c.state === "waiting") {
          if (this.pengamen.active) {
            c.patience = Math.min(c.maxPatience, c.patience + clampedDt * 1.4);
          } else {
            c.patience -= clampedDt;
          }
          if (c.patience <= 0) {
            c.patience = 0;
            c.state = "leaving";
            c.progress = 0;
            this.combo = 0;
            this.lives = Math.max(0, this.lives - 1);
            this.emit("sfx", "trash");
            this.emit("toast", { text: `${c.label} left impatiently!`, colour: "#ff8a6b" });
            changed = true;
          }
        } else if (c.state === "happy" || c.state === "leaving") {
          c.progress += clampedDt / 0.7;
          if (c.progress >= 1) {
            this.customers.splice(i, 1);
            changed = true;
          }
        }
      }
      if (this.shiftTimeSec >= this.shiftDurationSec) {
        this.finishShift();
        return;
      }
      if (changed) {
        this.emit("state-changed");
      }
    }
    finishShift() {
      this.shiftTimeSec = this.shiftDurationSec;
      this.customers = [];
      this.pengamen.active = false;
      if (this.shiftEarnings >= this.dailyTarget) {
        this.screen = "shop";
        this.hasExistingSave = true;
        this.emit("sfx", "upgrade");
        this.emit("save-requested");
      } else {
        this.screen = "gameover";
        this.emit("sfx", "spill");
      }
      this.emit("shift-ended", { won: this.screen === "shop" });
      this.emit("state-changed");
    }
    getSnapshot() {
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
        customersCount: this.customers.filter((c) => c.state === "waiting" || c.state === "entering").length,
        pengamenActive: this.pengamen.active,
        upgrades: { ...this.upgrades },
        player: { x: 0, y: 0 }
      };
    }
  };

  // src/storage.ts
  var SAVE_KEY = "bakso_jogja_save_v1";
  var BEST_KEY = "bakso_jogja_best_rp";
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    day: 1,
    cash: 0,
    totalBowlsServed: 0,
    upgrades: { ...DEFAULT_UPGRADES }
  };
  function clampInt(val, fallback, min = 0, max = 99999999) {
    const n = typeof val === "number" ? val : Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.floor(n)));
  }
  function hydrateUpgrades(raw) {
    const obj = raw && typeof raw === "object" ? raw : {};
    return {
      quickPot: clampInt(obj.quickPot, 0, 0, 2),
      extraSpace: clampInt(obj.extraSpace, 0, 0, 2),
      premiumSpices: clampInt(obj.premiumSpices, 0, 0, 2),
      jogjaLanterns: clampInt(obj.jogjaLanterns, 0, 0, 2)
    };
  }
  async function loadRunSave() {
    const raw = await loadState(SAVE_KEY, null);
    const bestRaw = await loadState(BEST_KEY, 0);
    const bestCash = clampInt(bestRaw, 0);
    if (!raw || typeof raw !== "object") {
      return {
        save: { ...DEFAULT_SAVE, upgrades: { ...DEFAULT_UPGRADES } },
        hasExistingSave: false,
        bestCash
      };
    }
    const hydrated = {
      schemaVersion: 1,
      day: clampInt(raw.day, 1, 1, 999),
      cash: clampInt(raw.cash, 0, 0),
      totalBowlsServed: clampInt(raw.totalBowlsServed, 0, 0),
      upgrades: hydrateUpgrades(raw.upgrades)
    };
    return {
      save: hydrated,
      hasExistingSave: hydrated.day > 1 || hydrated.cash > 0 || hydrated.totalBowlsServed > 0,
      bestCash
    };
  }
  async function saveRunProgress(save, bestCash) {
    await saveState(SAVE_KEY, save);
    await saveState(BEST_KEY, Math.max(0, Math.round(bestCash)));
  }
  async function clearRunSave() {
    await deleteState(SAVE_KEY);
  }
  function bindAutoSave(getSnapshot) {
    return registerAutoSave(() => getSnapshot(), {
      intervalMs: 12e3,
      key: SAVE_KEY
    });
  }

  // src/ui.ts
  var GameUI = class {
    ctrl;
    audio;
    // Top HUD
    hudBar = document.getElementById("hud-bar");
    hudDay = document.getElementById("hud-day");
    hudClock = document.getElementById("hud-clock");
    hudShiftRp = document.getElementById("hud-shift-rp");
    hudTargetRp = document.getElementById("hud-target-rp");
    hudTargetBar = document.getElementById("hud-target-bar");
    hudTargetPill = document.getElementById("hud-target-pill");
    hudCash = document.getElementById("hud-cash");
    comboBadge = document.getElementById("combo-badge");
    musicBadge = document.getElementById("music-badge");
    btnMute = document.getElementById("btn-mute");
    // Station
    stationPanel = document.getElementById("station-panel");
    bowlSlotsEl = document.getElementById("bowl-slots");
    ingredientGridEl = document.getElementById("ingredient-grid");
    btnKuah = document.getElementById("btn-kuah");
    btnTrash = document.getElementById("btn-trash");
    // Customer bubbles
    bubblesEl = document.getElementById("customer-bubbles");
    bubbleNodes = /* @__PURE__ */ new Map();
    // Overlays
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    btnContinue = document.getElementById("btn-continue");
    titleBest = document.getElementById("title-best");
    shopOverlay = document.getElementById("shop-overlay");
    shopTitle = document.getElementById("shop-title");
    shopEarned = document.getElementById("shop-earned");
    shopBowls = document.getElementById("shop-bowls");
    shopCash = document.getElementById("shop-cash");
    shopGrid = document.getElementById("shop-grid");
    btnNextDay = document.getElementById("btn-next-day");
    gameOverOverlay = document.getElementById("gameover-overlay");
    goDay = document.getElementById("go-day");
    goEarned = document.getElementById("go-earned");
    goTarget = document.getElementById("go-target");
    btnRetryDay = document.getElementById("btn-retry-day");
    btnNewGame = document.getElementById("btn-new-game");
    toastEl;
    toastTimer = null;
    rafId = 0;
    constructor(ctrl, audio) {
      this.ctrl = ctrl;
      this.audio = audio;
      this.toastEl = document.createElement("div");
      this.toastEl.style.cssText = "position:fixed;top:58px;left:50%;transform:translateX(-50%);z-index:40;padding:6px 12px;background:rgba(28,15,10,0.92);border:2px solid #f4c445;color:#fff6e0;font-size:12px;font-family:Silkscreen,monospace;pointer-events:none;opacity:0;transition:opacity 0.2s ease;text-align:center;";
      document.body.appendChild(this.toastEl);
      this.buildIngredientButtons();
      this.bindControls();
      this.bindEvents();
      this.syncAll();
      this.startFrameLoop();
    }
    buildIngredientButtons() {
      this.ingredientGridEl.innerHTML = "";
      for (const ing of INGREDIENTS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `ing-btn cat-${ing.category}`;
        btn.dataset.ingId = ing.id;
        btn.innerHTML = `
        <span class="ing-swatch" style="background:${ing.colour}"></span>
        <span class="ing-name">${ing.name}</span>
      `;
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.ctrl.addIngredient(ing.id);
        });
        this.ingredientGridEl.appendChild(btn);
      }
    }
    bindControls() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.ctrl.startNewGame();
      });
      this.btnContinue.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.ctrl.startShift();
      });
      this.btnKuah.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.ctrl.ladleBroth();
      });
      this.btnTrash.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.ctrl.trashActiveBowl();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "SFX OFF" : "SFX ON";
      });
      this.btnNextDay.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.ctrl.nextDay();
      });
      this.btnRetryDay.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.ctrl.retryDay();
      });
      this.btnNewGame.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.ctrl.startNewGame();
      });
    }
    bindEvents() {
      this.ctrl.on("state-changed", () => this.syncAll());
      this.ctrl.on("toast", (payload) => {
        this.showToast(payload.text, payload.colour);
      });
    }
    showToast(text, colour = "#fff6e0") {
      this.toastEl.textContent = text;
      this.toastEl.style.color = colour;
      this.toastEl.style.opacity = "1";
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastEl.style.opacity = "0";
      }, 2e3);
    }
    renderBowlSvg(bowl) {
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
      const hasMie = bowl.ingredients.includes("mie_kuning");
      const hasBihun = bowl.ingredients.includes("bihun");
      const hasHalus = bowl.ingredients.includes("bakso_halus");
      const hasUrat = bowl.ingredients.includes("bakso_urat");
      const hasTelur = bowl.ingredients.includes("bakso_telur");
      const hasTahu = bowl.ingredients.includes("tahu");
      const hasPangsit = bowl.ingredients.includes("pangsit");
      const hasSawi = bowl.ingredients.includes("sayur_sawi");
      const hasBawang = bowl.ingredients.includes("bawang_goreng");
      const hasSeledri = bowl.ingredients.includes("seledri");
      const hasSambal = bowl.ingredients.includes("sambal");
      const hasKecap = bowl.ingredients.includes("kecap_manis");
      const hasSaus = bowl.ingredients.includes("saus");
      return `
      <svg viewBox="0 0 32 32" width="38" height="38" shape-rendering="crispEdges">
        <!-- Ceramic bowl -->
        <rect x="4" y="16" width="24" height="8" fill="#fff7e4"/>
        <rect x="6" y="24" width="20" height="4" fill="#e8dcc0"/>
        <rect x="10" y="28" width="12" height="2" fill="#c9baa0"/>
        <rect x="4" y="15" width="24" height="2" fill="#d9573b"/>
        <!-- Broth -->
        ${bowl.hasBroth ? '<rect x="6" y="12" width="20" height="4" fill="#e39d3b"/>' : ""}
        <!-- Noodles -->
        ${hasMie ? '<rect x="7" y="13" width="9" height="3" fill="#f4c445"/>' : ""}
        ${hasBihun ? '<rect x="16" y="13" width="9" height="3" fill="#f7f2e3"/>' : ""}
        <!-- Sides -->
        ${hasSawi ? '<rect x="6" y="10" width="6" height="4" fill="#59b55c"/>' : ""}
        ${hasTahu ? '<rect x="20" y="10" width="5" height="4" fill="#e6be7a"/>' : ""}
        ${hasPangsit ? '<rect x="13" y="9" width="6" height="4" fill="#e8a23c"/>' : ""}
        <!-- Meatball -->
        ${hasHalus ? '<rect x="12" y="11" width="6" height="5" fill="#b88c6c"/>' : ""}
        ${hasUrat ? '<rect x="11" y="11" width="7" height="5" fill="#946246"/>' : ""}
        ${hasTelur ? '<rect x="11" y="10" width="8" height="6" fill="#d99b52"/><rect x="14" y="12" width="2" height="2" fill="#ffd966"/>' : ""}
        <!-- Toppings & Condiments -->
        ${hasBawang ? '<rect x="10" y="10" width="3" height="2" fill="#8f4c19"/><rect x="18" y="11" width="3" height="2" fill="#8f4c19"/>' : ""}
        ${hasSeledri ? '<rect x="15" y="10" width="3" height="2" fill="#89d45d"/>' : ""}
        ${hasSambal ? '<rect x="8" y="12" width="3" height="2" fill="#d93829"/>' : ""}
        ${hasKecap ? '<rect x="21" y="12" width="3" height="2" fill="#3d2219"/>' : ""}
        ${hasSaus ? '<rect x="15" y="13" width="3" height="2" fill="#e65835"/>' : ""}
      </svg>`;
    }
    renderBowlSlots() {
      this.bowlSlotsEl.innerHTML = "";
      for (const bowl of this.ctrl.bowls) {
        const slot = document.createElement("div");
        slot.className = `bowl-slot${bowl.slotIndex === this.ctrl.activeSlot ? " active" : ""}${bowl.spilled ? " spilled" : ""}`;
        let statusHtml = "";
        if (bowl.spilled) {
          statusHtml = `<div class="spill-banner">SPILL! TAP TO WIPE (${bowl.spillTapsLeft})</div>`;
        } else if (bowl.isLadling) {
          const pct = Math.round(bowl.ladlingProgress * 100);
          statusHtml = `
          <div style="font-size:10px;color:#ffd26b;">Pouring Kuah...</div>
          <div class="ladle-bar-bg"><div class="ladle-bar-fill" style="width:${pct}%"></div></div>
        `;
        } else if (bowl.ingredients.length === 0) {
          statusHtml = `<div class="bowl-contents">Empty bowl \u2014 tap ingredients</div>`;
        } else {
          const chips = bowl.ingredients.map((id) => `<span class="bowl-chip">${INGREDIENT_MAP[id].shortName}</span>`).join("");
          const brothChip = bowl.hasBroth ? `<span class="bowl-chip" style="background:#b86516;border-color:#ffd26b;">+Kuah</span>` : `<span class="bowl-chip" style="border-style:dashed;opacity:0.7;">Needs Kuah</span>`;
          statusHtml = `<div class="bowl-contents">${chips}${brothChip}</div>`;
        }
        slot.innerHTML = `
        <div class="bowl-visual">${this.renderBowlSvg(bowl)}</div>
        <div class="bowl-info">
          <div class="bowl-title-row">
            <span>BOWL #${bowl.slotIndex + 1}</span>
            <span>${bowl.hasBroth ? "READY" : ""}</span>
          </div>
          ${statusHtml}
        </div>
      `;
        slot.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.ctrl.selectSlot(bowl.slotIndex);
        });
        this.bowlSlotsEl.appendChild(slot);
      }
    }
    syncIngredientHighlights() {
      const activeBowl = this.ctrl.bowls[this.ctrl.activeSlot];
      const buttons = this.ingredientGridEl.querySelectorAll(".ing-btn");
      buttons.forEach((btn) => {
        const id = btn.dataset.ingId;
        const inBowl = Boolean(activeBowl && !activeBowl.spilled && activeBowl.ingredients.includes(id));
        btn.classList.toggle("in-bowl", inBowl);
      });
      this.btnKuah.classList.toggle("ladling", Boolean(activeBowl?.isLadling));
    }
    renderShop() {
      this.shopTitle.textContent = `DAY ${this.ctrl.day} COMPLETE!`;
      this.shopEarned.textContent = formatRupiah(this.ctrl.shiftEarnings);
      this.shopBowls.textContent = String(this.ctrl.bowlsServedToday);
      this.shopCash.textContent = formatRupiah(this.ctrl.cash);
      this.shopGrid.innerHTML = "";
      for (const up of UPGRADES) {
        const lvl = this.ctrl.upgrades[up.id];
        const maxed = lvl >= up.maxLevel;
        const cost = maxed ? 0 : up.costs[lvl];
        const canAfford = !maxed && this.ctrl.cash >= cost;
        const card = document.createElement("div");
        card.className = "shop-item";
        card.innerHTML = `
        <div>
          <div class="shop-item-head">
            <span>${up.name}</span>
            <span class="shop-lvl">Lv ${lvl}/${up.maxLevel}</span>
          </div>
          <div class="shop-desc">${up.description}</div>
        </div>
        <button class="shop-buy-btn" type="button" ${!canAfford ? "disabled" : ""}>
          ${maxed ? "MAXED OUT" : `BUY ${formatRupiah(cost)}`}
        </button>
      `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.ctrl.buyUpgrade(up.id);
        });
        this.shopGrid.appendChild(card);
      }
    }
    syncAll() {
      const screen = this.ctrl.screen;
      this.hudBar.classList.toggle("visible", screen === "playing");
      this.stationPanel.classList.toggle("visible", screen === "playing");
      this.titleOverlay.classList.toggle("visible", screen === "title");
      this.shopOverlay.classList.toggle("visible", screen === "shop");
      this.gameOverOverlay.classList.toggle("visible", screen === "gameover");
      this.btnMute.textContent = this.audio.isMuted() ? "SFX OFF" : "SFX ON";
      if (screen === "title") {
        if (this.ctrl.hasExistingSave) {
          this.btnContinue.style.display = "inline-block";
          this.btnContinue.textContent = `CONTINUE DAY ${this.ctrl.day}`;
        } else {
          this.btnContinue.style.display = "none";
        }
        this.titleBest.textContent = this.ctrl.bestCash > 0 ? `Best Cash Reserve: ${formatRupiah(this.ctrl.bestCash)}` : "";
        this.clearBubbles();
        return;
      }
      if (screen === "shop") {
        this.renderShop();
        this.clearBubbles();
        return;
      }
      if (screen === "gameover") {
        this.goDay.textContent = String(this.ctrl.day);
        this.goEarned.textContent = formatRupiah(this.ctrl.shiftEarnings);
        this.goTarget.textContent = formatRupiah(this.ctrl.dailyTarget);
        this.clearBubbles();
        return;
      }
      this.hudDay.textContent = String(this.ctrl.day);
      this.hudShiftRp.textContent = formatRupiah(this.ctrl.shiftEarnings);
      this.hudTargetRp.textContent = formatRupiah(this.ctrl.dailyTarget);
      this.hudCash.textContent = formatRupiah(this.ctrl.cash);
      const pct = Math.min(100, Math.round(this.ctrl.shiftEarnings / Math.max(1, this.ctrl.dailyTarget) * 100));
      this.hudTargetBar.style.width = `${pct}%`;
      this.hudTargetPill.classList.toggle("target-met", this.ctrl.shiftEarnings >= this.ctrl.dailyTarget);
      this.comboBadge.classList.toggle("visible", this.ctrl.combo >= 2);
      this.comboBadge.textContent = `COMBO x${this.ctrl.getComboMultiplier().toFixed(2).replace(/\.00$/, ".0")}`;
      this.musicBadge.classList.toggle("visible", this.ctrl.pengamen.active);
      this.renderBowlSlots();
      this.syncIngredientHighlights();
    }
    clearBubbles() {
      for (const node of this.bubbleNodes.values()) {
        node.remove();
      }
      this.bubbleNodes.clear();
    }
    syncCustomerBubblesFrame() {
      if (this.ctrl.screen !== "playing") {
        if (this.bubbleNodes.size > 0) this.clearBubbles();
        return;
      }
      this.hudClock.textContent = formatShiftClock(this.ctrl.shiftTimeSec, this.ctrl.shiftDurationSec);
      const activeLadling = this.ctrl.bowls.some((b) => b.isLadling);
      if (activeLadling) {
        const fills = this.bowlSlotsEl.querySelectorAll(".ladle-bar-fill");
        let fillIdx = 0;
        for (const b of this.ctrl.bowls) {
          if (b.isLadling && fills[fillIdx]) {
            fills[fillIdx].style.width = `${Math.round(b.ladlingProgress * 100)}%`;
            fillIdx++;
          }
        }
      }
      const waiting = this.ctrl.customers.filter((c) => c.state === "waiting");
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
        const clampedX = Math.max(88, Math.min(window.innerWidth - 88, c.screenX));
        const hudBottom = this.hudBar.getBoundingClientRect().bottom || 48;
        const bubbleH = node.offsetHeight || 88;
        const minBottomY = hudBottom + bubbleH + 8;
        const clampedY = Math.max(minBottomY, c.screenY);
        node.style.left = `${clampedX}px`;
        node.style.top = `${clampedY}px`;
        const readyMatch = this.ctrl.bowls.some((b) => this.ctrl.doesBowlMatchOrder(b, c.order));
        node.classList.toggle("match-ready", readyMatch);
        const tags = node.querySelectorAll(".ob-tag");
        tags.forEach((tag) => {
          const reqId = tag.dataset.reqId;
          if (reqId === "kuah") {
            tag.classList.toggle("done", Boolean(activeBowl?.hasBroth));
          } else if (reqId) {
            tag.classList.toggle("done", Boolean(activeBowl && activeBowl.ingredients.includes(reqId)));
          }
        });
        const ratio = Math.max(0, Math.min(1, c.patience / Math.max(1, c.maxPatience)));
        const fill = node.querySelector(".ob-patience-fill");
        fill.style.width = `${Math.round(ratio * 100)}%`;
        fill.style.backgroundColor = ratio > 0.5 ? "#4fb35d" : ratio > 0.25 ? "#f4b942" : "#d9483b";
      }
    }
    createOrderBubble(c) {
      const el = document.createElement("div");
      el.className = "order-bubble";
      const reqIds = this.ctrl.getRequiredIngredients(c.order);
      const tagsHtml = reqIds.map((id) => {
        const def = INGREDIENT_MAP[id];
        return `<span class="ob-tag" data-req-id="${id}"><span class="ob-dot" style="background:${def.colour}"></span>${def.shortName}</span>`;
      }).join("");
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
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this.audio.unlockAndStartBgm();
        this.ctrl.serveCustomer(c.id);
      });
      return el;
    }
    startFrameLoop() {
      const tick = () => {
        this.syncCustomerBubblesFrame();
        this.rafId = window.requestAnimationFrame(tick);
      };
      this.rafId = window.requestAnimationFrame(tick);
    }
    dispose() {
      window.cancelAnimationFrame(this.rafId);
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new GameAudio();
    const controller = new GameController();
    const loaded = await loadRunSave();
    controller.hydrate(loaded.save, loaded.hasExistingSave, loaded.bestCash);
    void audio.init();
    controller.on("sfx", (key) => audio.play(key));
    controller.on("boil-pulse", () => audio.playBoilPulse());
    controller.on("save-requested", () => {
      void saveRunProgress(controller.exportSave(), controller.bestCash);
    });
    controller.on("new-game", () => {
      void clearRunSave();
    });
    bindAutoSave(() => controller.exportSave());
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#191224",
      pixelArt: true,
      roundPixels: true,
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [StreetScene]
    });
    phaserGame.scene.start("StreetScene", { controller });
    new GameUI(controller, audio);
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return controller.getSnapshot();
      },
      sim(seconds) {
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
      serveCustomer(customerId) {
        return controller.serveCustomer(customerId).success;
      },
      addIngredient(id) {
        return controller.addIngredient(id);
      },
      ladleBroth() {
        return controller.ladleBroth();
      },
      trashActiveBowl() {
        controller.trashActiveBowl();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUhCT0xOQS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvU3RyZWV0U2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvY29uZmlnLnRzIiwgIi4uL3NyYy9zdGF0ZS50cyIsICIuLi9zcmMvc3RvcmFnZS50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgU3RyZWV0U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9TdHJlZXRTY2VuZSc7XG5pbXBvcnQgeyBHYW1lQ29udHJvbGxlciB9IGZyb20gJy4vc3RhdGUnO1xuaW1wb3J0IHsgYmluZEF1dG9TYXZlLCBjbGVhclJ1blNhdmUsIGxvYWRSdW5TYXZlLCBzYXZlUnVuUHJvZ3Jlc3MgfSBmcm9tICcuL3N0b3JhZ2UnO1xuaW1wb3J0IHR5cGUgeyBJbmdyZWRpZW50SWQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEdhbWVVSSB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIFNpbGtzY3JlZW4gcGl4ZWwgZm9udHMgc28gY2FudmFzL1VJIHRleHQgcmVuZGVycyBjbGVhbmx5XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgd2l0aCBmYWxsYmFja1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICBjb25zdCBjb250cm9sbGVyID0gbmV3IEdhbWVDb250cm9sbGVyKCk7XG5cbiAgLy8gTG9hZCBzYXZlZCBwcm9ncmVzcyBmcm9tIHBsYXRmb3JtIHN0b3JhZ2VcbiAgY29uc3QgbG9hZGVkID0gYXdhaXQgbG9hZFJ1blNhdmUoKTtcbiAgY29udHJvbGxlci5oeWRyYXRlKGxvYWRlZC5zYXZlLCBsb2FkZWQuaGFzRXhpc3RpbmdTYXZlLCBsb2FkZWQuYmVzdENhc2gpO1xuXG4gIC8vIFByZWxvYWQgYXVkaW8gYnVmZmVycyBpbiBiYWNrZ3JvdW5kXG4gIHZvaWQgYXVkaW8uaW5pdCgpO1xuXG4gIC8vIFdpcmUgYXVkaW8gY3VlcyBmcm9tIGNvbnRyb2xsZXJcbiAgY29udHJvbGxlci5vbignc2Z4JywgKGtleTogYW55KSA9PiBhdWRpby5wbGF5KGtleSkpO1xuICBjb250cm9sbGVyLm9uKCdib2lsLXB1bHNlJywgKCkgPT4gYXVkaW8ucGxheUJvaWxQdWxzZSgpKTtcbiAgY29udHJvbGxlci5vbignc2F2ZS1yZXF1ZXN0ZWQnLCAoKSA9PiB7XG4gICAgdm9pZCBzYXZlUnVuUHJvZ3Jlc3MoY29udHJvbGxlci5leHBvcnRTYXZlKCksIGNvbnRyb2xsZXIuYmVzdENhc2gpO1xuICB9KTtcbiAgY29udHJvbGxlci5vbignbmV3LWdhbWUnLCAoKSA9PiB7XG4gICAgdm9pZCBjbGVhclJ1blNhdmUoKTtcbiAgfSk7XG5cbiAgLy8gQXV0by1zYXZlIG9uIHRhYiBjbG9zZSAmIHBlcmlvZGljIGNoZWNrcG9pbnRcbiAgYmluZEF1dG9TYXZlKCgpID0+IGNvbnRyb2xsZXIuZXhwb3J0U2F2ZSgpKTtcblxuICAvLyBNb3VudCBQaGFzZXIgNCBzY2VuZVxuICBjb25zdCBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxOTEyMjQnLFxuICAgIHBpeGVsQXJ0OiB0cnVlLFxuICAgIHJvdW5kUGl4ZWxzOiB0cnVlLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHNjZW5lOiBbU3RyZWV0U2NlbmVdLFxuICB9KTtcblxuICBwaGFzZXJHYW1lLnNjZW5lLnN0YXJ0KCdTdHJlZXRTY2VuZScsIHsgY29udHJvbGxlciB9KTtcblxuICAvLyBNb3VudCByZXNwb25zaXZlIHBpeGVsLWFydCBIVUQgJiBzdGF0aW9uIFVJXG4gIG5ldyBHYW1lVUkoY29udHJvbGxlciwgYXVkaW8pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBwaGFzZXJHYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gY29udHJvbGxlci5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcFNpemUgPSAxIC8gNjA7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAvIHN0ZXBTaXplKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgY29udHJvbGxlci5zdGVwKHN0ZXBTaXplKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgY29udHJvbGxlci5wYXVzZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgY29udHJvbGxlci5wYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIHN0YXJ0U2hpZnQoKSB7XG4gICAgICBjb250cm9sbGVyLnN0YXJ0U2hpZnQoKTtcbiAgICB9LFxuICAgIHNlcnZlQ3VzdG9tZXIoY3VzdG9tZXJJZDogbnVtYmVyKSB7XG4gICAgICByZXR1cm4gY29udHJvbGxlci5zZXJ2ZUN1c3RvbWVyKGN1c3RvbWVySWQpLnN1Y2Nlc3M7XG4gICAgfSxcbiAgICBhZGRJbmdyZWRpZW50KGlkOiBJbmdyZWRpZW50SWQpIHtcbiAgICAgIHJldHVybiBjb250cm9sbGVyLmFkZEluZ3JlZGllbnQoaWQpO1xuICAgIH0sXG4gICAgbGFkbGVCcm90aCgpIHtcbiAgICAgIHJldHVybiBjb250cm9sbGVyLmxhZGxlQnJvdGgoKTtcbiAgICB9LFxuICAgIHRyYXNoQWN0aXZlQm93bCgpIHtcbiAgICAgIGNvbnRyb2xsZXIudHJhc2hBY3RpdmVCb3dsKCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9qb2dqYS5tcDMnLFxuICBjbGluazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpbmsud2F2JyxcbiAgbGFkbGU6ICdhc3NldHMvYXVkaW8vc2Z4X2xhZGxlLndhdicsXG4gIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgdHJhc2g6ICdhc3NldHMvYXVkaW8vc2Z4X3RyYXNoLndhdicsXG4gIHNwaWxsOiAnYXNzZXRzL2F1ZGlvL3NmeF9zcGlsbC53YXYnLFxuICB3aXBlOiAnYXNzZXRzL2F1ZGlvL3NmeF93aXBlLndhdicsXG4gIGJvaWw6ICdhc3NldHMvYXVkaW8vc2Z4X2JvaWwud2F2JyxcbiAgc3RydW06ICdhc3NldHMvYXVkaW8vc2Z4X3N0cnVtLndhdicsXG4gIHVwZ3JhZGU6ICdhc3NldHMvYXVkaW8vc2Z4X3VwZ3JhZGUud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2Jha3NvX2pvZ2phX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBpbml0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgdGhpcy5tZ3IubG9hZChUUkFDS1MpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGF1ZGlvIHByZWxvYWQgZmFpbHVyZXMgaW4gcmVzdHJpY3RlZCBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleToga2V5b2YgdHlwZW9mIFRSQUNLUywgdm9sdW1lID0gMC43LCBqaXR0ZXIgPSAwLjA1KTogdm9pZCB7XG4gICAgdGhpcy5tZ3IucGxheVNmeChrZXksIHsgdm9sdW1lLCBqaXR0ZXIgfSk7XG4gIH1cblxuICBwbGF5Qm9pbFB1bHNlKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2JvaWwnLCB7IHZvbHVtZTogMC4yMiwgaml0dGVyOiAwLjA0LCBtaW5HYXBNczogMTgwMCB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gICAgaWYgKCFtdXRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgfVxuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB0eXBlIHsgR2FtZUNvbnRyb2xsZXIgfSBmcm9tICcuLi9zdGF0ZSc7XG5pbXBvcnQgdHlwZSB7IEN1c3RvbWVyRW50aXR5IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgQ3VzdG9tZXJTcHJpdGVFbnRyeSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBzaGFkb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICBib2JQaGFzZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU3RlYW1QdWZmIHtcbiAgcmVjdDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBNdXNpY05vdGUge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBTdHJlZXRTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgY3RybCE6IEdhbWVDb250cm9sbGVyO1xuXG4gIC8vIFdvcmxkIGxheWVyc1xuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbmlnaHRPdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBzdGFyczogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZVtdID0gW107XG4gIHByaXZhdGUgc2lkZXdhbGtHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzdHJpbmdMaWdodHNHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBsaWdodEJ1bGJzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBwaGFzZTogbnVtYmVyOyBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjIH1bXSA9IFtdO1xuICBwcml2YXRlIGZvbGlhZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlW10gPSBbXTtcblxuICAvLyBQYXNzaW5nIEJlY2FrXG4gIHByaXZhdGUgYmVjYWshOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgYmVjYWtEaXIgPSAxO1xuICBwcml2YXRlIGJlY2FrQ29vbGRvd24gPSA2O1xuICBwcml2YXRlIGJlY2FrQWN0aXZlID0gZmFsc2U7XG5cbiAgLy8gR2Vyb2JhayBDYXJ0ICYgTGFudGVybnNcbiAgcHJpdmF0ZSBjYXJ0U2hhZG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIHByaXZhdGUgY2FydFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBsYW50ZXJuczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBsYW50ZXJuR2xvd3M6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmNbXSA9IFtdO1xuXG4gIC8vIFBlbmdhbWVuIHNpZGV3YWxrIHBlcmZvcm1lclxuICBwcml2YXRlIHBlbmdhbWVuU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHBlbmdhbWVuU2hhZG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIHByaXZhdGUgbm90ZVRpbWVyID0gMDtcblxuICAvLyBDdXN0b21lcnNcbiAgcHJpdmF0ZSBjdXN0b21lclNwcml0ZXMgPSBuZXcgTWFwPG51bWJlciwgQ3VzdG9tZXJTcHJpdGVFbnRyeT4oKTtcblxuICAvLyBQYXJ0aWNsZXNcbiAgcHJpdmF0ZSBzdGVhbVB1ZmZzOiBTdGVhbVB1ZmZbXSA9IFtdO1xuICBwcml2YXRlIHN0ZWFtVGltZXIgPSAwO1xuICBwcml2YXRlIG11c2ljTm90ZXM6IE11c2ljTm90ZVtdID0gW107XG5cbiAgLy8gTGF5b3V0IG1ldHJpY3NcbiAgcHJpdmF0ZSBzdGFnZUhlaWdodCA9IDQwMDtcbiAgcHJpdmF0ZSBncm91bmRZID0gMzUwO1xuICBwcml2YXRlIGVsYXBzZWRWaXN1YWwgPSAwO1xuXG4gIHByaXZhdGUgb25SZXNpemVCb3VuZD86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25PcmRlclNlcnZlZEJvdW5kPzogKHBheWxvYWQ6IGFueSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblVwZ3JhZGVCb3VuZD86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdTdHJlZXRTY2VuZScgfSk7XG4gIH1cblxuICBpbml0KGRhdGE6IHsgY29udHJvbGxlcjogR2FtZUNvbnRyb2xsZXIgfSk6IHZvaWQge1xuICAgIHRoaXMuY3RybCA9IGRhdGEuY29udHJvbGxlcjtcbiAgICB0aGlzLmN1c3RvbWVyU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuc3RlYW1QdWZmcyA9IFtdO1xuICAgIHRoaXMubXVzaWNOb3RlcyA9IFtdO1xuICAgIHRoaXMuc3RhcnMgPSBbXTtcbiAgICB0aGlzLmxpZ2h0QnVsYnMgPSBbXTtcbiAgICB0aGlzLmZvbGlhZ2UgPSBbXTtcbiAgICB0aGlzLmxhbnRlcm5zID0gW107XG4gICAgdGhpcy5sYW50ZXJuR2xvd3MgPSBbXTtcbiAgICB0aGlzLmJlY2FrQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5iZWNha0Nvb2xkb3duID0gNDtcbiAgICB0aGlzLmVsYXBzZWRWaXN1YWwgPSAwO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21hbGlvYm9yb19zdHJlZXQnLCAnYXNzZXRzL2JhY2tncm91bmRzL21hbGlvYm9yb19zdHJlZXQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdnZXJvYmFrX2NhcnQnLCAnYXNzZXRzL3Nwcml0ZXMvZ2Vyb2Jha19jYXJ0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY3VzdF9zdHVkZW50JywgJ2Fzc2V0cy9zcHJpdGVzL2N1c3Rfc3R1ZGVudC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2N1c3RfYmF0aWsnLCAnYXNzZXRzL3Nwcml0ZXMvY3VzdF9iYXRpay5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2N1c3RfdG91cmlzdCcsICdhc3NldHMvc3ByaXRlcy9jdXN0X3RvdXJpc3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjdXN0X3BlbmdhbWVuJywgJ2Fzc2V0cy9zcHJpdGVzL2N1c3RfcGVuZ2FtZW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZWNhaycsICdhc3NldHMvc3ByaXRlcy9iZWNhay5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Jha3NvX2Jvd2wnLCAnYXNzZXRzL3Nwcml0ZXMvYmFrc29fYm93bC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2pvZ2phX2xhbnRlcm4nLCAnYXNzZXRzL3Nwcml0ZXMvam9namFfbGFudGVybi5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyAxLiBCYWNrZ3JvdW5kIHBhbm9yYW1hXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ21hbGlvYm9yb19zdHJlZXQnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gRXZlbmluZy10by1NaWRuaWdodCB0d2lsaWdodCBvdmVybGF5XG4gICAgdGhpcy5uaWdodE92ZXJsYXkgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMTI4MCwgNzIwLCAweDBlMGEyNiwgMCkuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDIpO1xuXG4gICAgLy8gMy4gVHdpbmtsaW5nIG5pZ2h0IHN0YXJzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyNDsgaSsrKSB7XG4gICAgICBjb25zdCBzdGFyID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIGkgJSAzID09PSAwID8gNCA6IDIsIGkgJSAzID09PSAwID8gNCA6IDIsIDB4ZmZmM2M0LCAwKS5zZXREZXB0aCgzKTtcbiAgICAgIHN0YXIuc2V0RGF0YSgnbngnLCAoKGkgKiA3MyArIDE3KSAlIDk0ICsgMykgLyAxMDApO1xuICAgICAgc3Rhci5zZXREYXRhKCdueScsICgoaSAqIDQxICsgOSkgJSAzNCArIDYpIC8gMTAwKTtcbiAgICAgIHN0YXIuc2V0RGF0YSgncGhhc2UnLCBpICogMC45KTtcbiAgICAgIHRoaXMuc3RhcnMucHVzaChzdGFyKTtcbiAgICB9XG5cbiAgICAvLyA0LiBTaWRld2FsayBjb2JibGVzdG9uZSAmIGFuZ2tyaW5nYW4gYmF0aWsga2VyYiBncmFwaGljc1xuICAgIHRoaXMuc2lkZXdhbGtHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG5cbiAgICAvLyA1LiBTd2F5aW5nIHRyb3BpY2FsIHBsYW50IHNpbGhvdWV0dGVzIG9uIGVkZ2VzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgIGNvbnN0IGxlYWYgPSB0aGlzLmFkZC5lbGxpcHNlKDAsIDAsIDQ4LCAyMiwgaSAlIDIgPT09IDAgPyAweDI2NTkzNCA6IDB4MzU3NTQyLCAwLjk1KS5zZXREZXB0aCg1KTtcbiAgICAgIGxlYWYuc2V0RGF0YSgnc2lkZScsIGkgPCAzID8gJ2xlZnQnIDogJ3JpZ2h0Jyk7XG4gICAgICBsZWFmLnNldERhdGEoJ2lkeCcsIGkgJSAzKTtcbiAgICAgIHRoaXMuZm9saWFnZS5wdXNoKGxlYWYpO1xuICAgIH1cblxuICAgIC8vIDYuIE92ZXJoZWFkIGdsb3dpbmcgc3RyaW5nIGxpZ2h0c1xuICAgIHRoaXMuc3RyaW5nTGlnaHRzR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDYpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTI7IGkrKykge1xuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxMiwgMHhmZmM3NWYsIDAuMjUpLnNldERlcHRoKDYpO1xuICAgICAgdGhpcy5saWdodEJ1bGJzLnB1c2goeyB4OiAwLCB5OiAwLCBwaGFzZTogaSAqIDAuNjUsIGdsb3cgfSk7XG4gICAgfVxuXG4gICAgLy8gNy4gUGFzc2luZyBCZWNhayBwZWRpY2FiXG4gICAgdGhpcy5iZWNhayA9IHRoaXMuYWRkLmltYWdlKC0yMDAsIDAsICdiZWNhaycpLnNldE9yaWdpbigwLjUsIDEpLnNldERlcHRoKDcpLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gOC4gUGVuZ2FtZW4gc2lkZXdhbGsgcGVyZm9ybWVyIChwZXJpb2RpYyBwYXRpZW5jZSBib29zdClcbiAgICB0aGlzLnBlbmdhbWVuU2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgwLCAwLCA1MiwgMTQsIDB4MDAwMDAwLCAwLjM1KS5zZXREZXB0aCg4KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLnBlbmdhbWVuU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2N1c3RfcGVuZ2FtZW4nKS5zZXRPcmlnaW4oMC41LCAxKS5zZXREZXB0aCg5KS5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIDkuIEdlcm9iYWsgQmFrc28gQ2FydCAoaGVybyBsYW5kbWFyayBpbiB0aGUgc2NlbmUpXG4gICAgdGhpcy5jYXJ0U2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgwLCAwLCAyMjAsIDI4LCAweDAwMDAwMCwgMC40Mikuc2V0RGVwdGgoMTApO1xuICAgIHRoaXMuY2FydFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdnZXJvYmFrX2NhcnQnKS5zZXRPcmlnaW4oMC41LCAxKS5zZXREZXB0aCgxMSk7XG5cbiAgICAvLyAxMC4gRGVjb3JhdGl2ZSBKb2dqYSBMYW50ZXJucyAodW5sb2NrZWQgdmlhIHVwZ3JhZGUpXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyOyBpKyspIHtcbiAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMjgsIDB4ZmZhODM0LCAwLjIyKS5zZXREZXB0aCgxMSkuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBjb25zdCBsYW50ZXJuID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2pvZ2phX2xhbnRlcm4nKS5zZXRPcmlnaW4oMC41LCAwKS5zZXREZXB0aCgxMikuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLmxhbnRlcm5HbG93cy5wdXNoKGdsb3cpO1xuICAgICAgdGhpcy5sYW50ZXJucy5wdXNoKGxhbnRlcm4pO1xuICAgIH1cblxuICAgIC8vIEJpbmQgZXZlbnRzXG4gICAgdGhpcy5vbk9yZGVyU2VydmVkQm91bmQgPSAocGF5bG9hZDogYW55KSA9PiB0aGlzLnBsYXlTZXJ2ZUVmZmVjdChwYXlsb2FkKTtcbiAgICB0aGlzLmN0cmwub24oJ29yZGVyLXNlcnZlZCcsIHRoaXMub25PcmRlclNlcnZlZEJvdW5kKTtcblxuICAgIHRoaXMub25VcGdyYWRlQm91bmQgPSAoKSA9PiB0aGlzLnN5bmNMYW50ZXJucygpO1xuICAgIHRoaXMuY3RybC5vbigndXBncmFkZS1ib3VnaHQnLCB0aGlzLm9uVXBncmFkZUJvdW5kKTtcblxuICAgIHRoaXMub25SZXNpemVCb3VuZCA9ICgpID0+IHRoaXMubGF5b3V0U2NlbmUoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5vblJlc2l6ZUJvdW5kKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICAgIGlmICh0aGlzLm9uT3JkZXJTZXJ2ZWRCb3VuZCkgdGhpcy5jdHJsLm9mZignb3JkZXItc2VydmVkJywgdGhpcy5vbk9yZGVyU2VydmVkQm91bmQpO1xuICAgICAgaWYgKHRoaXMub25VcGdyYWRlQm91bmQpIHRoaXMuY3RybC5vZmYoJ3VwZ3JhZGUtYm91Z2h0JywgdGhpcy5vblVwZ3JhZGVCb3VuZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxheW91dFNjZW5lKCk7XG4gICAgdGhpcy5zeW5jTGFudGVybnMoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0U3RhdGlvblJlc2VydmVkSGVpZ2h0KCk6IG51bWJlciB7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGlmICh0aGlzLmN0cmwuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiAwO1xuICAgIGlmIChoIDw9IDQ2MCkgcmV0dXJuIE1hdGgubWluKDEzOCwgaCAqIDAuMzcpO1xuICAgIGlmICh3IDw9IDYwMCkgcmV0dXJuIE1hdGgubWluKDI2MCwgaCAqIDAuMzYpO1xuICAgIHJldHVybiBNYXRoLm1pbigxNjUsIGggKiAwLjI1KTtcbiAgfVxuXG4gIGxheW91dFNjZW5lKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBjb25zdCBzdGF0aW9uSCA9IHRoaXMuZ2V0U3RhdGlvblJlc2VydmVkSGVpZ2h0KCk7XG4gICAgdGhpcy5zdGFnZUhlaWdodCA9IE1hdGgubWF4KDIyMCwgaCAtIHN0YXRpb25IKTtcbiAgICBjb25zdCB3YWxrVG9wID0gdGhpcy5zdGFnZUhlaWdodCAqIDAuNzc7XG4gICAgdGhpcy5ncm91bmRZID0gdGhpcy5zdGFnZUhlaWdodCAqIDAuOTE7XG5cbiAgICAvLyBDb3ZlciBiYWNrZ3JvdW5kIGFjcm9zcyB0aGUgc2t5L3N0cmVldCBhcmVhIGFib3ZlIHRoZSBzaWRld2FsayBzbyBUdWd1IEpvZ2phICYgdHJlZXMgc3RheSB2aXNpYmxlXG4gICAgY29uc3QgYmdUZXggPSB0aGlzLnRleHR1cmVzLmdldCgnbWFsaW9ib3JvX3N0cmVldCcpLmdldFNvdXJjZUltYWdlKCkgYXMgSFRNTEltYWdlRWxlbWVudDtcbiAgICBpZiAoYmdUZXggJiYgYmdUZXgud2lkdGggPiAwKSB7XG4gICAgICBjb25zdCBzY2FsZVggPSB3IC8gYmdUZXgud2lkdGg7XG4gICAgICBjb25zdCBzY2FsZVkgPSAod2Fsa1RvcCArIDIwKSAvIGJnVGV4LmhlaWdodDtcbiAgICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpO1xuICAgICAgdGhpcy5iZ0ltYWdlLnNldE9yaWdpbigwLjUsIDEpLnNldFBvc2l0aW9uKHcgLyAyLCB3YWxrVG9wICsgMTgpLnNldFNjYWxlKHNjYWxlKTtcbiAgICB9XG5cbiAgICB0aGlzLm5pZ2h0T3ZlcmxheS5zZXRTaXplKHcsIGgpO1xuXG4gICAgLy8gUG9zaXRpb24gc3RhcnNcbiAgICBmb3IgKGNvbnN0IHN0YXIgb2YgdGhpcy5zdGFycykge1xuICAgICAgc3Rhci5zZXRQb3NpdGlvbihcbiAgICAgICAgKHN0YXIuZ2V0RGF0YSgnbngnKSBhcyBudW1iZXIpICogdyxcbiAgICAgICAgKHN0YXIuZ2V0RGF0YSgnbnknKSBhcyBudW1iZXIpICogdGhpcy5zdGFnZUhlaWdodFxuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBSZWRyYXcgY29iYmxlc3RvbmUgc2lkZXdhbGsgJiBiYXRpayBrZXJiXG4gICAgdGhpcy5zaWRld2Fsa0dyYXBoaWNzLmNsZWFyKCk7XG4gICAgY29uc3Qgd2Fsa0hlaWdodCA9IGggLSB3YWxrVG9wO1xuICAgIHRoaXMuc2lkZXdhbGtHcmFwaGljcy5maWxsU3R5bGUoMHg0MDMzM2MsIDEpO1xuICAgIHRoaXMuc2lkZXdhbGtHcmFwaGljcy5maWxsUmVjdCgwLCB3YWxrVG9wLCB3LCB3YWxrSGVpZ2h0KTtcbiAgICAvLyBXYXJtIGtlcmIgZWRnZVxuICAgIHRoaXMuc2lkZXdhbGtHcmFwaGljcy5maWxsU3R5bGUoMHg3YzVkNTIsIDEpO1xuICAgIHRoaXMuc2lkZXdhbGtHcmFwaGljcy5maWxsUmVjdCgwLCB3YWxrVG9wLCB3LCA2KTtcbiAgICAvLyBTdWJ0bGUgcGl4ZWwgY29iYmxlc3RvbmUgYnJpY2tzXG4gICAgdGhpcy5zaWRld2Fsa0dyYXBoaWNzLmZpbGxTdHlsZSgweDUyNDI0YSwgMC42NSk7XG4gICAgY29uc3QgdGlsZVcgPSA0ODtcbiAgICBmb3IgKGxldCByb3cgPSAwOyByb3cgPCA0OyByb3crKykge1xuICAgICAgY29uc3QgeSA9IHdhbGtUb3AgKyAxMiArIHJvdyAqIDI0O1xuICAgICAgY29uc3Qgb2Zmc2V0ID0gKHJvdyAlIDIpICogKHRpbGVXIC8gMik7XG4gICAgICBmb3IgKGxldCB4ID0gLXRpbGVXOyB4IDwgdyArIHRpbGVXOyB4ICs9IHRpbGVXKSB7XG4gICAgICAgIHRoaXMuc2lkZXdhbGtHcmFwaGljcy5maWxsUmVjdCh4ICsgb2Zmc2V0LCB5LCB0aWxlVyAtIDYsIDE2KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBCYXRpay10cmltbWVkIGFuZ2tyaW5nYW4gc2lkZSBiZW5jaCBoaW50IG9uIGZhciByaWdodFxuICAgIGlmICh3ID49IDY0MCkge1xuICAgICAgY29uc3QgYmVuY2hYID0gdyAtIDExNTtcbiAgICAgIGNvbnN0IGJlbmNoWSA9IHdhbGtUb3AgLSA2O1xuICAgICAgdGhpcy5zaWRld2Fsa0dyYXBoaWNzLmZpbGxTdHlsZSgweDU5MzQyMiwgMSk7XG4gICAgICB0aGlzLnNpZGV3YWxrR3JhcGhpY3MuZmlsbFJlY3QoYmVuY2hYLCBiZW5jaFksIDk0LCAyNCk7XG4gICAgICB0aGlzLnNpZGV3YWxrR3JhcGhpY3MuZmlsbFN0eWxlKDB4Yzc4ZDNjLCAxKTtcbiAgICAgIHRoaXMuc2lkZXdhbGtHcmFwaGljcy5maWxsUmVjdChiZW5jaFggKyA0LCBiZW5jaFkgKyAzLCA4NiwgOCk7XG4gICAgfVxuXG4gICAgLy8gRm9saWFnZSBjbHVzdGVyc1xuICAgIGZvciAoY29uc3QgbGVhZiBvZiB0aGlzLmZvbGlhZ2UpIHtcbiAgICAgIGNvbnN0IHNpZGUgPSBsZWFmLmdldERhdGEoJ3NpZGUnKSBhcyBzdHJpbmc7XG4gICAgICBjb25zdCBpZHggPSBsZWFmLmdldERhdGEoJ2lkeCcpIGFzIG51bWJlcjtcbiAgICAgIGNvbnN0IGJhc2VYID0gc2lkZSA9PT0gJ2xlZnQnID8gMTggKyBpZHggKiAyNCA6IHcgLSAxOCAtIGlkeCAqIDI0O1xuICAgICAgY29uc3QgYmFzZVkgPSB3YWxrVG9wIC0gMTAgLSBpZHggKiAxNDtcbiAgICAgIGxlYWYuc2V0RGF0YSgnYmFzZVgnLCBiYXNlWCk7XG4gICAgICBsZWFmLnNldERhdGEoJ2Jhc2VZJywgYmFzZVkpO1xuICAgICAgbGVhZi5zZXRQb3NpdGlvbihiYXNlWCwgYmFzZVkpO1xuICAgIH1cblxuICAgIC8vIE92ZXJoZWFkIHN0cmluZyBsaWdodHMgY2F0ZW5hcnlcbiAgICB0aGlzLnN0cmluZ0xpZ2h0c0dyYXBoaWNzLmNsZWFyKCk7XG4gICAgY29uc3Qgd2lyZVkgPSBNYXRoLm1heCg0NiwgdGhpcy5zdGFnZUhlaWdodCAqIDAuMTQpO1xuICAgIHRoaXMuc3RyaW5nTGlnaHRzR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4MjQxNzJiLCAwLjg1KTtcbiAgICB0aGlzLnN0cmluZ0xpZ2h0c0dyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgIGNvbnN0IHN0ZXBzID0gMjQ7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgY29uc3QgdCA9IGkgLyBzdGVwcztcbiAgICAgIGNvbnN0IHB4ID0gdCAqIHc7XG4gICAgICBjb25zdCBzYWcgPSBNYXRoLnNpbih0ICogTWF0aC5QSSkgKiBNYXRoLm1pbigzNiwgdGhpcy5zdGFnZUhlaWdodCAqIDAuMDgpO1xuICAgICAgaWYgKGkgPT09IDApIHRoaXMuc3RyaW5nTGlnaHRzR3JhcGhpY3MubW92ZVRvKHB4LCB3aXJlWSArIHNhZyk7XG4gICAgICBlbHNlIHRoaXMuc3RyaW5nTGlnaHRzR3JhcGhpY3MubGluZVRvKHB4LCB3aXJlWSArIHNhZyk7XG4gICAgfVxuICAgIHRoaXMuc3RyaW5nTGlnaHRzR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmxpZ2h0QnVsYnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHQgPSAoaSArIDAuNSkgLyB0aGlzLmxpZ2h0QnVsYnMubGVuZ3RoO1xuICAgICAgY29uc3QgcHggPSB0ICogdztcbiAgICAgIGNvbnN0IHNhZyA9IE1hdGguc2luKHQgKiBNYXRoLlBJKSAqIE1hdGgubWluKDM2LCB0aGlzLnN0YWdlSGVpZ2h0ICogMC4wOCk7XG4gICAgICB0aGlzLmxpZ2h0QnVsYnNbaV0ueCA9IHB4O1xuICAgICAgdGhpcy5saWdodEJ1bGJzW2ldLnkgPSB3aXJlWSArIHNhZyArIDQ7XG4gICAgICB0aGlzLmxpZ2h0QnVsYnNbaV0uZ2xvdy5zZXRQb3NpdGlvbihweCwgd2lyZVkgKyBzYWcgKyA0KTtcbiAgICAgIHRoaXMuc3RyaW5nTGlnaHRzR3JhcGhpY3MuZmlsbFN0eWxlKDB4ZmZlMDgyLCAxKTtcbiAgICAgIHRoaXMuc3RyaW5nTGlnaHRzR3JhcGhpY3MuZmlsbFJlY3QocHggLSAzLCB3aXJlWSArIHNhZyArIDEsIDYsIDYpO1xuICAgIH1cblxuICAgIC8vIENhcnQgc2l6aW5nICYgcGxhY2VtZW50IChrZWVwIHZpc2libGUgb24gbGVmdCBkdXJpbmcgdGl0bGUgdG9vKVxuICAgIGNvbnN0IGNhcnRTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuc3RhZ2VIZWlnaHQgLyA2ODAsIDAuMzQsIDAuNTgpO1xuICAgIGNvbnN0IGNhcnRYID0gdyAqIDAuMTk7XG4gICAgY29uc3QgY2FydFkgPSB0aGlzLmdyb3VuZFkgKyA2O1xuICAgIHRoaXMuY2FydFNwcml0ZS5zZXRQb3NpdGlvbihjYXJ0WCwgY2FydFkpLnNldFNjYWxlKGNhcnRTY2FsZSk7XG4gICAgdGhpcy5jYXJ0U2hhZG93LnNldFBvc2l0aW9uKGNhcnRYLCBjYXJ0WSAtIDQpLnNldFNpemUoMzQwICogY2FydFNjYWxlLCAyOCAqIGNhcnRTY2FsZSk7XG5cbiAgICAvLyBMYW50ZXJucyBoYW5naW5nIHVuZGVyIGNhcnQgcm9vZiBlYXZlc1xuICAgIGNvbnN0IGxhbnRlcm5TY2FsZSA9IGNhcnRTY2FsZSAqIDAuNDI7XG4gICAgY29uc3Qgcm9vZlkgPSBjYXJ0WSAtIDI2NSAqIGNhcnRTY2FsZTtcbiAgICBjb25zdCBvZmZzZXRzID0gWy0xMzUgKiBjYXJ0U2NhbGUsIDEzNSAqIGNhcnRTY2FsZV07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyOyBpKyspIHtcbiAgICAgIGNvbnN0IGx4ID0gY2FydFggKyBvZmZzZXRzW2ldO1xuICAgICAgdGhpcy5sYW50ZXJuc1tpXS5zZXRQb3NpdGlvbihseCwgcm9vZlkpLnNldFNjYWxlKGxhbnRlcm5TY2FsZSk7XG4gICAgICB0aGlzLmxhbnRlcm5HbG93c1tpXS5zZXRQb3NpdGlvbihseCwgcm9vZlkgKyAzNCAqIGxhbnRlcm5TY2FsZSkuc2V0UmFkaXVzKDM0ICogY2FydFNjYWxlKTtcbiAgICB9XG5cbiAgICAvLyBCZWNhayBzY2FsZVxuICAgIGNvbnN0IGJlY2FrU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnN0YWdlSGVpZ2h0IC8gNzYwLCAwLjI4LCAwLjQ0KTtcbiAgICB0aGlzLmJlY2FrLnNldFNjYWxlKGJlY2FrU2NhbGUpO1xuICAgIHRoaXMuYmVjYWsueSA9IHRoaXMuc3RhZ2VIZWlnaHQgKiAwLjc3O1xuXG4gICAgLy8gUGVuZ2FtZW4gc2NhbGVcbiAgICBjb25zdCBjdXN0U2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnN0YWdlSGVpZ2h0IC8gNTQwLCAwLjQyLCAwLjY4KTtcbiAgICB0aGlzLnBlbmdhbWVuU3ByaXRlLnNldFNjYWxlKGN1c3RTY2FsZSk7XG4gICAgdGhpcy5wZW5nYW1lblNoYWRvdy5zZXRTY2FsZShjdXN0U2NhbGUpO1xuXG4gICAgdGhpcy5zeW5jTGFudGVybnMoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0xhbnRlcm5zKCk6IHZvaWQge1xuICAgIGNvbnN0IGxldmVsID0gdGhpcy5jdHJsLnVwZ3JhZGVzLmpvZ2phTGFudGVybnM7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyOyBpKyspIHtcbiAgICAgIGNvbnN0IHZpc2libGUgPSBpIDwgbGV2ZWw7XG4gICAgICB0aGlzLmxhbnRlcm5zW2ldPy5zZXRWaXNpYmxlKHZpc2libGUpO1xuICAgICAgdGhpcy5sYW50ZXJuR2xvd3NbaV0/LnNldFZpc2libGUodmlzaWJsZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRDdXN0b21lclNsb3RQb3NpdGlvbihzbG90SW5kZXg6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgLy8gUGxhY2UgdGhlIDMgY3VzdG9tZXIgc2xvdHMgY2xlYW5seSBhY3Jvc3MgdGhlIHJpZ2h0LXNpZGUgc2lkZXdhbGsgbmV4dCB0byB0aGUgZ2Vyb2Jha1xuICAgIGNvbnN0IGZyYWN0aW9ucyA9IHcgPCA2MDAgPyBbMC40MiwgMC42NCwgMC44NV0gOiBbMC40NCwgMC42MywgMC44Ml07XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHcgKiBmcmFjdGlvbnNbc2xvdEluZGV4XSxcbiAgICAgIHk6IHRoaXMuZ3JvdW5kWSArIDYsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheVNlcnZlRWZmZWN0KHBheWxvYWQ6IHsgZWFybmVkOiBudW1iZXI7IHRpcDogbnVtYmVyOyBjb21ibzogbnVtYmVyOyB4OiBudW1iZXI7IHk6IG51bWJlciB9KTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRYID0gdGhpcy5jYXJ0U3ByaXRlLnggKyAyMDtcbiAgICBjb25zdCBzdGFydFkgPSB0aGlzLmNhcnRTcHJpdGUueSAtIHRoaXMuY2FydFNwcml0ZS5kaXNwbGF5SGVpZ2h0ICogMC41O1xuICAgIGNvbnN0IHRhcmdldFggPSBwYXlsb2FkLnggfHwgdGhpcy5zY2FsZS53aWR0aCAqIDAuNTU7XG4gICAgY29uc3QgdGFyZ2V0WSA9IChwYXlsb2FkLnkgfHwgdGhpcy5ncm91bmRZKSAtIDY0O1xuXG4gICAgLy8gRmx5aW5nIGJha3NvIGJvd2wgYXJjXG4gICAgY29uc3QgYm93bCA9IHRoaXMuYWRkLmltYWdlKHN0YXJ0WCwgc3RhcnRZLCAnYmFrc29fYm93bCcpLnNldFNjYWxlKDAuMjIpLnNldERlcHRoKDI1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogYm93bCxcbiAgICAgIHg6IHRhcmdldFgsXG4gICAgICB5OiB0YXJnZXRZIC0gMTgsXG4gICAgICBzY2FsZTogMC4yOCxcbiAgICAgIGR1cmF0aW9uOiAzMjAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgYm93bC5kZXN0cm95KCk7XG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgLy8gRmxvYXRpbmcgUnVwaWFoIHRleHQgcG9wdXBcbiAgICBjb25zdCBsYWJlbCA9IHBheWxvYWQuY29tYm8gPj0gMlxuICAgICAgPyBgK1JwICR7cGF5bG9hZC5lYXJuZWQudG9Mb2NhbGVTdHJpbmcoJ2VuLUdCJyl9XFxuQ09NQk8geCR7cGF5bG9hZC5jb21ib30hYFxuICAgICAgOiBgK1JwICR7cGF5bG9hZC5lYXJuZWQudG9Mb2NhbGVTdHJpbmcoJ2VuLUdCJyl9YDtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodGFyZ2V0WCwgdGFyZ2V0WSAtIDM2LCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU2lsa3NjcmVlbiwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTA2NicsXG4gICAgICAgIHN0cm9rZTogJyMyNDEyMGInLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgyNik7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogdGFyZ2V0WSAtIDkwLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTA1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuZWxhcHNlZFZpc3VhbCArPSBkdDtcblxuICAgIC8vIEFkdmFuY2Ugc2ltdWxhdGlvbiB3aGVuIHBsYXlpbmdcbiAgICBpZiAodGhpcy5jdHJsLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLmN0cmwucGF1c2VkKSB7XG4gICAgICB0aGlzLmN0cmwuc3RlcChkdCk7XG4gICAgfVxuXG4gICAgLy8gUmUtY2hlY2sgc3RhZ2UgaGVpZ2h0IGlmIHNjcmVlbiBzd2l0Y2hlZCBiZXR3ZWVuIHRpdGxlL3BsYXlpbmdcbiAgICBjb25zdCBkZXNpcmVkU3RhZ2UgPSBNYXRoLm1heCgyMjAsIHRoaXMuc2NhbGUuaGVpZ2h0IC0gdGhpcy5nZXRTdGF0aW9uUmVzZXJ2ZWRIZWlnaHQoKSk7XG4gICAgaWYgKE1hdGguYWJzKGRlc2lyZWRTdGFnZSAtIHRoaXMuc3RhZ2VIZWlnaHQpID4gNCkge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZSgpO1xuICAgIH1cblxuICAgIC8vIDEuIEV2ZW5pbmctdG8tTWlkbmlnaHQgc2t5IHRyYW5zaXRpb25cbiAgICBjb25zdCB0aW1lUmF0aW8gPSB0aGlzLmN0cmwuc2NyZWVuID09PSAncGxheWluZydcbiAgICAgID8gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5jdHJsLnNoaWZ0VGltZVNlYyAvIE1hdGgubWF4KDEsIHRoaXMuY3RybC5zaGlmdER1cmF0aW9uU2VjKSwgMCwgMSlcbiAgICAgIDogMC4xODtcbiAgICB0aGlzLm5pZ2h0T3ZlcmxheS5zZXRBbHBoYSh0aW1lUmF0aW8gKiAwLjU4KTtcblxuICAgIC8vIDIuIFR3aW5rbGluZyBzdGFycyBhcyBuaWdodCBkZWVwZW5zXG4gICAgY29uc3Qgc3RhclZpcyA9IFBoYXNlci5NYXRoLkNsYW1wKCh0aW1lUmF0aW8gLSAwLjMpIC8gMC41LCAwLCAxKTtcbiAgICBmb3IgKGNvbnN0IHN0YXIgb2YgdGhpcy5zdGFycykge1xuICAgICAgY29uc3QgcCA9IHN0YXIuZ2V0RGF0YSgncGhhc2UnKSBhcyBudW1iZXI7XG4gICAgICBzdGFyLnNldEFscGhhKHN0YXJWaXMgKiAoMC40NSArIDAuNTUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWRWaXN1YWwgKiAyLjQgKyBwKSkpO1xuICAgIH1cblxuICAgIC8vIDMuIEZsaWNrZXJpbmcgc3RyaW5nIGxpZ2h0c1xuICAgIGZvciAoY29uc3QgYnVsYiBvZiB0aGlzLmxpZ2h0QnVsYnMpIHtcbiAgICAgIGNvbnN0IGZsaWNrZXIgPSAwLjE4ICsgMC4xNCAqIE1hdGguc2luKHRoaXMuZWxhcHNlZFZpc3VhbCAqIDMuOCArIGJ1bGIucGhhc2UpO1xuICAgICAgYnVsYi5nbG93LnNldEFscGhhKGZsaWNrZXIgKyB0aW1lUmF0aW8gKiAwLjE4KTtcbiAgICB9XG5cbiAgICAvLyA0LiBTd2F5aW5nIHRyb3BpY2FsIGxlYXZlc1xuICAgIGZvciAoY29uc3QgbGVhZiBvZiB0aGlzLmZvbGlhZ2UpIHtcbiAgICAgIGNvbnN0IGJ4ID0gKGxlYWYuZ2V0RGF0YSgnYmFzZVgnKSBhcyBudW1iZXIpIHx8IDA7XG4gICAgICBjb25zdCBpZHggPSAobGVhZi5nZXREYXRhKCdpZHgnKSBhcyBudW1iZXIpIHx8IDA7XG4gICAgICBsZWFmLnggPSBieCArIE1hdGguc2luKHRoaXMuZWxhcHNlZFZpc3VhbCAqIDEuNiArIGlkeCAqIDEuMikgKiAzO1xuICAgICAgbGVhZi5yb3RhdGlvbiA9IE1hdGguc2luKHRoaXMuZWxhcHNlZFZpc3VhbCAqIDEuNCArIGlkeCkgKiAwLjA2O1xuICAgIH1cblxuICAgIC8vIDUuIFN3YXlpbmcgSm9namEgbGFudGVybnNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMubGFudGVybnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmICh0aGlzLmxhbnRlcm5zW2ldLnZpc2libGUpIHtcbiAgICAgICAgY29uc3Qgc3dheSA9IE1hdGguc2luKHRoaXMuZWxhcHNlZFZpc3VhbCAqIDIuMSArIGkgKiAxLjUpICogMC4wODtcbiAgICAgICAgdGhpcy5sYW50ZXJuc1tpXS5zZXRSb3RhdGlvbihzd2F5KTtcbiAgICAgICAgdGhpcy5sYW50ZXJuR2xvd3NbaV0uc2V0QWxwaGEoMC4yICsgMC4xMiAqIE1hdGguc2luKHRoaXMuZWxhcHNlZFZpc3VhbCAqIDQuNSArIGkpKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA2LiBSaXNpbmcgc3RlYW0gcHVmZnMgZnJvbSB0aGUgYnJvdGggcG90IG9uIHRoZSByaWdodCBzaWRlIG9mIHRoZSBjYXJ0XG4gICAgdGhpcy5zdGVhbVRpbWVyICs9IGR0O1xuICAgIGlmICh0aGlzLnN0ZWFtVGltZXIgPj0gMC4yNCkge1xuICAgICAgdGhpcy5zdGVhbVRpbWVyID0gMDtcbiAgICAgIGNvbnN0IHBvdFggPSB0aGlzLmNhcnRTcHJpdGUueCArIHRoaXMuY2FydFNwcml0ZS5kaXNwbGF5V2lkdGggKiAwLjE4O1xuICAgICAgY29uc3QgcG90WSA9IHRoaXMuY2FydFNwcml0ZS55IC0gdGhpcy5jYXJ0U3ByaXRlLmRpc3BsYXlIZWlnaHQgKiAwLjQ4O1xuICAgICAgY29uc3Qgc2l6ZSA9IFBoYXNlci5NYXRoLkJldHdlZW4oNSwgOSk7XG4gICAgICBjb25zdCBwdWZmID0gdGhpcy5hZGQucmVjdGFuZ2xlKFxuICAgICAgICBwb3RYICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMTAsIDEwKSxcbiAgICAgICAgcG90WSxcbiAgICAgICAgc2l6ZSxcbiAgICAgICAgc2l6ZSxcbiAgICAgICAgMHhmZmY3ZTYsXG4gICAgICAgIDAuNTVcbiAgICAgICkuc2V0RGVwdGgoMTMpO1xuICAgICAgdGhpcy5zdGVhbVB1ZmZzLnB1c2goe1xuICAgICAgICByZWN0OiBwdWZmLFxuICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC04LCAxMCksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTI4LCAtNDIpLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS4xLCAxLjcpLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSB0aGlzLnN0ZWFtUHVmZnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnN0ZWFtUHVmZnNbaV07XG4gICAgICBwLmxpZmUgKz0gZHQ7XG4gICAgICBwLnJlY3QueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnJlY3QueSArPSBwLnZ5ICogZHQ7XG4gICAgICBjb25zdCB0ID0gcC5saWZlIC8gcC5tYXhMaWZlO1xuICAgICAgcC5yZWN0LnNldEFscGhhKE1hdGgubWF4KDAsIDAuNTUgKiAoMSAtIHQpKSk7XG4gICAgICBwLnJlY3Quc2V0U2NhbGUoMSArIHQgKiAwLjgpO1xuICAgICAgaWYgKHAubGlmZSA+PSBwLm1heExpZmUpIHtcbiAgICAgICAgcC5yZWN0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5zdGVhbVB1ZmZzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiBQYXNzaW5nIEJlY2FrIHBlZGljYWJcbiAgICBpZiAoIXRoaXMuYmVjYWtBY3RpdmUpIHtcbiAgICAgIHRoaXMuYmVjYWtDb29sZG93biAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmJlY2FrQ29vbGRvd24gPD0gMCkge1xuICAgICAgICB0aGlzLmJlY2FrQWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5iZWNha0RpciA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyAxIDogLTE7XG4gICAgICAgIHRoaXMuYmVjYWsuc2V0RmxpcFgodGhpcy5iZWNha0RpciA8IDApO1xuICAgICAgICB0aGlzLmJlY2FrLnggPSB0aGlzLmJlY2FrRGlyID4gMCA/IC0xMjAgOiB0aGlzLnNjYWxlLndpZHRoICsgMTIwO1xuICAgICAgICB0aGlzLmJlY2FrLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYmVjYWsueCArPSB0aGlzLmJlY2FrRGlyICogNTggKiBkdDtcbiAgICAgIHRoaXMuYmVjYWsueSA9IHRoaXMuc3RhZ2VIZWlnaHQgKiAwLjc3ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkVmlzdWFsICogOSkgKiAxLjU7XG4gICAgICBpZiAoXG4gICAgICAgICh0aGlzLmJlY2FrRGlyID4gMCAmJiB0aGlzLmJlY2FrLnggPiB0aGlzLnNjYWxlLndpZHRoICsgMTQwKSB8fFxuICAgICAgICAodGhpcy5iZWNha0RpciA8IDAgJiYgdGhpcy5iZWNhay54IDwgLTE0MClcbiAgICAgICkge1xuICAgICAgICB0aGlzLmJlY2FrQWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuYmVjYWsuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHRoaXMuYmVjYWtDb29sZG93biA9IDEwICsgTWF0aC5yYW5kb20oKSAqIDEwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDguIFBlbmdhbWVuIHNpZGV3YWxrIHBlcmZvcm1hbmNlXG4gICAgaWYgKHRoaXMuY3RybC5wZW5nYW1lbi5hY3RpdmUgJiYgdGhpcy5jdHJsLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBjb25zdCBweCA9IHRoaXMuc2NhbGUud2lkdGggKiAwLjkzO1xuICAgICAgY29uc3QgcHkgPSB0aGlzLmdyb3VuZFkgKyA0O1xuICAgICAgdGhpcy5wZW5nYW1lblNwcml0ZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5wZW5nYW1lblNoYWRvdy5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5wZW5nYW1lblNwcml0ZS5zZXRQb3NpdGlvbihweCwgcHkgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWRWaXN1YWwgKiA3KSAqIDMpO1xuICAgICAgdGhpcy5wZW5nYW1lblNoYWRvdy5zZXRQb3NpdGlvbihweCwgcHkgLSAyKTtcblxuICAgICAgdGhpcy5ub3RlVGltZXIgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5ub3RlVGltZXIgPj0gMC41NSkge1xuICAgICAgICB0aGlzLm5vdGVUaW1lciA9IDA7XG4gICAgICAgIGNvbnN0IHN5bSA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyAnXHUyNjZBJyA6ICdcdTI2NkInO1xuICAgICAgICBjb25zdCBub3RlID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dChweCAtIDEwICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMTQsIDE0KSwgcHkgLSB0aGlzLnBlbmdhbWVuU3ByaXRlLmRpc3BsYXlIZWlnaHQgKiAwLjc1LCBzeW0sIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdTaWxrc2NyZWVuLCBtb25vc3BhY2UnLFxuICAgICAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgICAgIGNvbG9yOiAnIzliZjJhNycsXG4gICAgICAgICAgICBzdHJva2U6ICcjMWIwZTA5JyxcbiAgICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAgIC5zZXREZXB0aCgyMCk7XG4gICAgICAgIHRoaXMubXVzaWNOb3Rlcy5wdXNoKHtcbiAgICAgICAgICB0ZXh0OiBub3RlLFxuICAgICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTE2LCAxNiksXG4gICAgICAgICAgdnk6IC0zMixcbiAgICAgICAgICBsaWZlOiAwLFxuICAgICAgICAgIG1heExpZmU6IDEuMyxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGVuZ2FtZW5TcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnBlbmdhbWVuU2hhZG93LnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSB0aGlzLm11c2ljTm90ZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IG4gPSB0aGlzLm11c2ljTm90ZXNbaV07XG4gICAgICBuLmxpZmUgKz0gZHQ7XG4gICAgICBuLnRleHQueCArPSBuLnZ4ICogZHQ7XG4gICAgICBuLnRleHQueSArPSBuLnZ5ICogZHQ7XG4gICAgICBuLnRleHQuc2V0QWxwaGEoTWF0aC5tYXgoMCwgMSAtIG4ubGlmZSAvIG4ubWF4TGlmZSkpO1xuICAgICAgaWYgKG4ubGlmZSA+PSBuLm1heExpZmUpIHtcbiAgICAgICAgbi50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5tdXNpY05vdGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA5LiBTeW5jIEN1c3RvbWVyc1xuICAgIHRoaXMuc3luY0N1c3RvbWVycygpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQ3VzdG9tZXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQodGhpcy5jdHJsLmN1c3RvbWVycy5tYXAoKGMpID0+IGMuaWQpKTtcbiAgICBmb3IgKGNvbnN0IFtpZCwgZW50cnldIG9mIHRoaXMuY3VzdG9tZXJTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBlbnRyeS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICBlbnRyeS5zaGFkb3cuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmN1c3RvbWVyU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGN1c3RTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuc3RhZ2VIZWlnaHQgLyA1MjAsIDAuNDQsIDAuNzIpO1xuXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY3RybC5jdXN0b21lcnMpIHtcbiAgICAgIGxldCBlbnRyeSA9IHRoaXMuY3VzdG9tZXJTcHJpdGVzLmdldChjLmlkKTtcbiAgICAgIGlmICghZW50cnkpIHtcbiAgICAgICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgwLCAwLCA1NiwgMTQsIDB4MDAwMDAwLCAwLjM2KS5zZXREZXB0aCgxMyk7XG4gICAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKDAsIDAsIGMuc3ByaXRlS2V5KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAgIC5zZXREZXB0aCgxNClcbiAgICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICAgIGNvbnN0IGN1c3RJZCA9IGMuaWQ7XG4gICAgICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5jdHJsLnNlcnZlQ3VzdG9tZXIoY3VzdElkKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgZW50cnkgPSB7IHNwcml0ZSwgc2hhZG93LCBib2JQaGFzZTogYy5pZCAqIDEuMyB9O1xuICAgICAgICB0aGlzLmN1c3RvbWVyU3ByaXRlcy5zZXQoYy5pZCwgZW50cnkpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmdldEN1c3RvbWVyU2xvdFBvc2l0aW9uKGMuc2xvdEluZGV4KTtcbiAgICAgIGNvbnN0IG9mZlggPSBjLnNwYXduU2lkZSA9PT0gJ2xlZnQnID8gLTgwIDogdGhpcy5zY2FsZS53aWR0aCArIDgwO1xuICAgICAgbGV0IHggPSB0YXJnZXQueDtcbiAgICAgIGxldCB5ID0gdGFyZ2V0Lnk7XG5cbiAgICAgIGlmIChjLnN0YXRlID09PSAnZW50ZXJpbmcnKSB7XG4gICAgICAgIHggPSBQaGFzZXIuTWF0aC5MaW5lYXIob2ZmWCwgdGFyZ2V0LngsIFBoYXNlci5NYXRoLkVhc2luZy5DdWJpYy5PdXQoYy5wcm9ncmVzcykpO1xuICAgICAgICB5ID0gdGFyZ2V0LnkgLSBNYXRoLmFicyhNYXRoLnNpbihjLnByb2dyZXNzICogTWF0aC5QSSAqIDMpKSAqIDY7XG4gICAgICB9IGVsc2UgaWYgKGMuc3RhdGUgPT09ICd3YWl0aW5nJykge1xuICAgICAgICB5ID0gdGFyZ2V0LnkgLSBNYXRoLmFicyhNYXRoLnNpbih0aGlzLmVsYXBzZWRWaXN1YWwgKiAzLjQgKyBlbnRyeS5ib2JQaGFzZSkpICogMy41O1xuICAgICAgfSBlbHNlIGlmIChjLnN0YXRlID09PSAnaGFwcHknKSB7XG4gICAgICAgIHggPSBQaGFzZXIuTWF0aC5MaW5lYXIodGFyZ2V0LngsIG9mZlgsIFBoYXNlci5NYXRoLkVhc2luZy5DdWJpYy5JbihjLnByb2dyZXNzKSk7XG4gICAgICAgIHkgPSB0YXJnZXQueSAtIE1hdGguYWJzKE1hdGguc2luKGMucHJvZ3Jlc3MgKiBNYXRoLlBJICogNCkpICogMTA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB4ID0gUGhhc2VyLk1hdGguTGluZWFyKHRhcmdldC54LCBvZmZYLCBjLnByb2dyZXNzKTtcbiAgICAgIH1cblxuICAgICAgZW50cnkuc3ByaXRlLnNldFNjYWxlKGN1c3RTY2FsZSk7XG4gICAgICBlbnRyeS5zcHJpdGUuc2V0UG9zaXRpb24oeCwgeSk7XG4gICAgICBlbnRyeS5zaGFkb3cuc2V0UG9zaXRpb24oeCwgdGFyZ2V0LnkgLSAyKS5zZXRTY2FsZShjdXN0U2NhbGUpO1xuXG4gICAgICAvLyBVcGRhdGUgd29ybGQtdG8tc2NyZWVuIGFuY2hvciBmb3IgZmxvYXRpbmcgb3JkZXIgYnViYmxlXG4gICAgICBjLnNjcmVlblggPSB4O1xuICAgICAgYy5zY3JlZW5ZID0geSAtIGVudHJ5LnNwcml0ZS5kaXNwbGF5SGVpZ2h0IC0gODtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgdHlwZSB7XG4gIEN1c3RvbWVyQXJjaGV0eXBlLFxuICBDdXN0b21lckFyY2hldHlwZUlkLFxuICBJbmdyZWRpZW50RGVmLFxuICBJbmdyZWRpZW50SWQsXG4gIFVwZ3JhZGVEZWYsXG4gIFVwZ3JhZGVMZXZlbHMsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgSU5HUkVESUVOVFM6IEluZ3JlZGllbnREZWZbXSA9IFtcbiAgLy8gQmFzZVxuICB7IGlkOiAnbWllX2t1bmluZycsIG5hbWU6ICdNaWUgS3VuaW5nJywgc2hvcnROYW1lOiAnTWllJywgY2F0ZWdvcnk6ICdiYXNlJywgY29sb3VyOiAnI2Y0YzQ0NScsIHByaWNlOiA0MDAwIH0sXG4gIHsgaWQ6ICdiaWh1bicsIG5hbWU6ICdCaWh1bicsIHNob3J0TmFtZTogJ0JpaHVuJywgY2F0ZWdvcnk6ICdiYXNlJywgY29sb3VyOiAnI2Y3ZjJlMycsIHByaWNlOiA0MDAwIH0sXG5cbiAgLy8gTWVhdGJhbGxzXG4gIHsgaWQ6ICdiYWtzb19oYWx1cycsIG5hbWU6ICdCYWtzbyBIYWx1cycsIHNob3J0TmFtZTogJ0hhbHVzJywgY2F0ZWdvcnk6ICdtZWF0YmFsbCcsIGNvbG91cjogJyNiODhjNmMnLCBwcmljZTogODAwMCB9LFxuICB7IGlkOiAnYmFrc29fdXJhdCcsIG5hbWU6ICdCYWtzbyBVcmF0Jywgc2hvcnROYW1lOiAnVXJhdCcsIGNhdGVnb3J5OiAnbWVhdGJhbGwnLCBjb2xvdXI6ICcjOTQ2MjQ2JywgcHJpY2U6IDk1MDAgfSxcbiAgeyBpZDogJ2Jha3NvX3RlbHVyJywgbmFtZTogJ0Jha3NvIFRlbHVyJywgc2hvcnROYW1lOiAnVGVsdXInLCBjYXRlZ29yeTogJ21lYXRiYWxsJywgY29sb3VyOiAnI2Q5OWI1MicsIHByaWNlOiAxMTAwMCB9LFxuXG4gIC8vIFNpZGVzXG4gIHsgaWQ6ICd0YWh1JywgbmFtZTogJ1RhaHUnLCBzaG9ydE5hbWU6ICdUYWh1JywgY2F0ZWdvcnk6ICdzaWRlJywgY29sb3VyOiAnI2U2YmU3YScsIHByaWNlOiAzMDAwIH0sXG4gIHsgaWQ6ICdwYW5nc2l0JywgbmFtZTogJ1BhbmdzaXQnLCBzaG9ydE5hbWU6ICdQYW5nc2l0JywgY2F0ZWdvcnk6ICdzaWRlJywgY29sb3VyOiAnI2U4YTIzYycsIHByaWNlOiAzNTAwIH0sXG4gIHsgaWQ6ICdzYXl1cl9zYXdpJywgbmFtZTogJ1NheXVyIFNhd2knLCBzaG9ydE5hbWU6ICdTYXdpJywgY2F0ZWdvcnk6ICdzaWRlJywgY29sb3VyOiAnIzU5YjU1YycsIHByaWNlOiAyNTAwIH0sXG5cbiAgLy8gVG9wcGluZ3NcbiAgeyBpZDogJ2Jhd2FuZ19nb3JlbmcnLCBuYW1lOiAnQmF3YW5nIEdvcmVuZycsIHNob3J0TmFtZTogJ0Jhd2FuZycsIGNhdGVnb3J5OiAndG9wcGluZycsIGNvbG91cjogJyNhODY1MmInLCBwcmljZTogMjAwMCB9LFxuICB7IGlkOiAnc2VsZWRyaScsIG5hbWU6ICdTZWxlZHJpJywgc2hvcnROYW1lOiAnU2VsZWRyaScsIGNhdGVnb3J5OiAndG9wcGluZycsIGNvbG91cjogJyM4OWQ0NWQnLCBwcmljZTogMTUwMCB9LFxuXG4gIC8vIENvbmRpbWVudHNcbiAgeyBpZDogJ3NhbWJhbCcsIG5hbWU6ICdTYW1iYWwnLCBzaG9ydE5hbWU6ICdTYW1iYWwnLCBjYXRlZ29yeTogJ2NvbmRpbWVudCcsIGNvbG91cjogJyNkOTM4MjknLCBwcmljZTogMjAwMCB9LFxuICB7IGlkOiAna2VjYXBfbWFuaXMnLCBuYW1lOiAnS2VjYXAgTWFuaXMnLCBzaG9ydE5hbWU6ICdLZWNhcCcsIGNhdGVnb3J5OiAnY29uZGltZW50JywgY29sb3VyOiAnIzNkMjIxOScsIHByaWNlOiAxNTAwIH0sXG4gIHsgaWQ6ICdzYXVzJywgbmFtZTogJ1NhdXMnLCBzaG9ydE5hbWU6ICdTYXVzJywgY2F0ZWdvcnk6ICdjb25kaW1lbnQnLCBjb2xvdXI6ICcjZTY1ODM1JywgcHJpY2U6IDE1MDAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBJTkdSRURJRU5UX01BUDogUmVjb3JkPEluZ3JlZGllbnRJZCwgSW5ncmVkaWVudERlZj4gPSBPYmplY3QuZnJvbUVudHJpZXMoXG4gIElOR1JFRElFTlRTLm1hcCgoaXRlbSkgPT4gW2l0ZW0uaWQsIGl0ZW1dKVxuKSBhcyBSZWNvcmQ8SW5ncmVkaWVudElkLCBJbmdyZWRpZW50RGVmPjtcblxuZXhwb3J0IGNvbnN0IENVU1RPTUVSX0FSQ0hFVFlQRVM6IFJlY29yZDxDdXN0b21lckFyY2hldHlwZUlkLCBDdXN0b21lckFyY2hldHlwZT4gPSB7XG4gIHN0dWRlbnQ6IHtcbiAgICBpZDogJ3N0dWRlbnQnLFxuICAgIGxhYmVsOiAnTWFoYXNpc3dhJyxcbiAgICBzcHJpdGVLZXk6ICdjdXN0X3N0dWRlbnQnLFxuICAgIHBhdGllbmNlU2VjOiAzNixcbiAgICB0aXBNdWx0aXBsaWVyOiAxLjAsXG4gIH0sXG4gIGJhdGlrOiB7XG4gICAgaWQ6ICdiYXRpaycsXG4gICAgbGFiZWw6ICdMb2NhbCcsXG4gICAgc3ByaXRlS2V5OiAnY3VzdF9iYXRpaycsXG4gICAgcGF0aWVuY2VTZWM6IDQwLFxuICAgIHRpcE11bHRpcGxpZXI6IDEuMjUsXG4gIH0sXG4gIHRvdXJpc3Q6IHtcbiAgICBpZDogJ3RvdXJpc3QnLFxuICAgIGxhYmVsOiAnVG91cmlzdCcsXG4gICAgc3ByaXRlS2V5OiAnY3VzdF90b3VyaXN0JyxcbiAgICBwYXRpZW5jZVNlYzogNDQsXG4gICAgdGlwTXVsdGlwbGllcjogMS40NSxcbiAgfSxcbiAgcGVuZ2FtZW46IHtcbiAgICBpZDogJ3BlbmdhbWVuJyxcbiAgICBsYWJlbDogJ1BlbmdhbWVuJyxcbiAgICBzcHJpdGVLZXk6ICdjdXN0X3BlbmdhbWVuJyxcbiAgICBwYXRpZW5jZVNlYzogNDIsXG4gICAgdGlwTXVsdGlwbGllcjogMS4xNSxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBVUEdSQURFUzogVXBncmFkZURlZltdID0gW1xuICB7XG4gICAgaWQ6ICdxdWlja1BvdCcsXG4gICAgbmFtZTogJ1F1aWNrLUNvb2sgUG90JyxcbiAgICBkZXNjcmlwdGlvbjogJ0JvaWxzIGFuZCBsYWRsZXMgaG90IEt1YWggdHdpY2UgYXMgZmFzdCBwZXIgdGllci4nLFxuICAgIG1heExldmVsOiAyLFxuICAgIGNvc3RzOiBbNDUwMDAsIDk1MDAwXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZXh0cmFTcGFjZScsXG4gICAgbmFtZTogJ0V4dHJhIENhcnQgU3BhY2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnQWRkcyBhbm90aGVyIHByZXAgYm93bCBzbG90IG9uIHRoZSBnZXJvYmFrIGNvdW50ZXIuJyxcbiAgICBtYXhMZXZlbDogMixcbiAgICBjb3N0czogWzU1MDAwLCAxMjAwMDBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwcmVtaXVtU3BpY2VzJyxcbiAgICBuYW1lOiAnUHJlbWl1bSBTcGljZXMnLFxuICAgIGRlc2NyaXB0aW9uOiAnQXJ0aXNhbmFsIGNoaWxsaSBwYXN0ZSAmIHN3ZWV0IHNveSBzYXVjZSBkb3VibGUgeW91ciB0aXBzLicsXG4gICAgbWF4TGV2ZWw6IDIsXG4gICAgY29zdHM6IFs2MDAwMCwgMTMwMDAwXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnam9namFMYW50ZXJucycsXG4gICAgbmFtZTogJ0pvZ2phIExhbnRlcm5zJyxcbiAgICBkZXNjcmlwdGlvbjogJ1dhcm0gaGFuZ2luZyBiYXRpayBsYW50ZXJucyBib29zdCBjdXN0b21lciBwYXRpZW5jZS4nLFxuICAgIG1heExldmVsOiAyLFxuICAgIGNvc3RzOiBbNDAwMDAsIDkwMDAwXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1VQR1JBREVTOiBVcGdyYWRlTGV2ZWxzID0ge1xuICBxdWlja1BvdDogMCxcbiAgZXh0cmFTcGFjZTogMCxcbiAgcHJlbWl1bVNwaWNlczogMCxcbiAgam9namFMYW50ZXJuczogMCxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXREYXlDb25maWcoZGF5OiBudW1iZXIpIHtcbiAgY29uc3QgY2xhbXBlZERheSA9IE1hdGgubWF4KDEsIGRheSk7XG4gIHJldHVybiB7XG4gICAgZGF5OiBjbGFtcGVkRGF5LFxuICAgIHNoaWZ0RHVyYXRpb25TZWM6IDk1LCAvLyAxODowMCB0byAwMDowMCBpbiB+OTUgc2Vjb25kcyBvZiBjb3p5IHBsYXlcbiAgICBkYWlseVRhcmdldDogNTUwMDAgKyAoY2xhbXBlZERheSAtIDEpICogMzIwMDAsXG4gICAgc3Bhd25JbnRlcnZhbFNlYzogTWF0aC5tYXgoNC42LCA4LjggLSAoY2xhbXBlZERheSAtIDEpICogMC43KSxcbiAgICBtYXhTaW11bHRhbmVvdXNDdXN0b21lcnM6IGNsYW1wZWREYXkgPT09IDEgPyAyIDogMyxcbiAgICBhbGxvd0JvdGhOb29kbGVzOiBjbGFtcGVkRGF5ID49IDIsXG4gICAgbWF4U2lkZXM6IGNsYW1wZWREYXkgPT09IDEgPyAxIDogMixcbiAgICBtYXhDb25kaW1lbnRzOiBjbGFtcGVkRGF5ID09PSAxID8gMSA6IDIsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRSdXBpYWgoYW1vdW50OiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCByb3VuZGVkID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChhbW91bnQpKTtcbiAgcmV0dXJuIGBScCAke3JvdW5kZWQudG9Mb2NhbGVTdHJpbmcoJ2VuLUdCJyl9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdFNoaWZ0Q2xvY2soZWxhcHNlZFNlYzogbnVtYmVyLCBkdXJhdGlvblNlYzogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgcmF0aW8gPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBlbGFwc2VkU2VjIC8gTWF0aC5tYXgoMSwgZHVyYXRpb25TZWMpKSk7XG4gIC8vIDE4OjAwICgxMDgwIG1pbnMpIHRvIDI0OjAwICgxNDQwIG1pbnMpID0gMzYwIGluLWdhbWUgbWludXRlc1xuICBjb25zdCB0b3RhbE1pbnMgPSBNYXRoLmZsb29yKHJhdGlvICogMzYwKTtcbiAgY29uc3QgaG91ciA9ICgxOCArIE1hdGguZmxvb3IodG90YWxNaW5zIC8gNjApKSAlIDI0O1xuICBjb25zdCBtaW4gPSBNYXRoLmZsb29yKCh0b3RhbE1pbnMgJSA2MCkgLyA1KSAqIDU7XG4gIHJldHVybiBgJHtTdHJpbmcoaG91cikucGFkU3RhcnQoMiwgJzAnKX06JHtTdHJpbmcobWluKS5wYWRTdGFydCgyLCAnMCcpfWA7XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIENVU1RPTUVSX0FSQ0hFVFlQRVMsXG4gIERFRkFVTFRfVVBHUkFERVMsXG4gIElOR1JFRElFTlRfTUFQLFxuICBVUEdSQURFUyxcbiAgZ2V0RGF5Q29uZmlnLFxufSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgdHlwZSB7XG4gIEJvd2xTdGF0ZSxcbiAgQ3VzdG9tZXJBcmNoZXR5cGVJZCxcbiAgQ3VzdG9tZXJFbnRpdHksXG4gIEdhbWVTY3JlZW4sXG4gIEdhbWVTbmFwc2hvdCxcbiAgSW5ncmVkaWVudElkLFxuICBPcmRlclNwZWMsXG4gIFBlbmdhbWVuU3RhdGUsXG4gIFNhdmVEYXRhLFxuICBVcGdyYWRlSWQsXG4gIFVwZ3JhZGVMZXZlbHMsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNlcnZlUmVzdWx0IHtcbiAgc3VjY2VzczogYm9vbGVhbjtcbiAgY3VzdG9tZXJJZDogbnVtYmVyO1xuICBlYXJuZWQ6IG51bWJlcjtcbiAgdGlwOiBudW1iZXI7XG4gIGNvbWJvOiBudW1iZXI7XG4gIHNwaWxsZWQ6IGJvb2xlYW47XG4gIHJlYXNvbj86IHN0cmluZztcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVDb250cm9sbGVyIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcGF1c2VkID0gZmFsc2U7XG5cbiAgZGF5ID0gMTtcbiAgY2FzaCA9IDA7XG4gIGJlc3RDYXNoID0gMDtcbiAgdG90YWxCb3dsc1NlcnZlZCA9IDA7XG4gIHVwZ3JhZGVzOiBVcGdyYWRlTGV2ZWxzID0geyAuLi5ERUZBVUxUX1VQR1JBREVTIH07XG4gIGhhc0V4aXN0aW5nU2F2ZSA9IGZhbHNlO1xuXG4gIC8vIFBlci1zaGlmdCBzdGF0ZVxuICBzaGlmdFRpbWVTZWMgPSAwO1xuICBzaGlmdER1cmF0aW9uU2VjID0gOTU7XG4gIGRhaWx5VGFyZ2V0ID0gNTUwMDA7XG4gIHNoaWZ0RWFybmluZ3MgPSAwO1xuICBib3dsc1NlcnZlZFRvZGF5ID0gMDtcbiAgY29tYm8gPSAwO1xuICBsaXZlcyA9IDM7IC8vIHBhdGllbmNlIGxvc3NlcyB0cmFja2VkIGdlbnRseSAobmV2ZXIgaW5zdGFudCBmYWlsLCB0YXJnZXQgaXMgbWFpbiBnb2FsKVxuXG4gIC8vIFN0YXRpb25zXG4gIGJvd2xzOiBCb3dsU3RhdGVbXSA9IFtdO1xuICBhY3RpdmVTbG90ID0gMDtcblxuICAvLyBDdXN0b21lcnNcbiAgY3VzdG9tZXJzOiBDdXN0b21lckVudGl0eVtdID0gW107XG4gIHByaXZhdGUgbmV4dEN1c3RvbWVySWQgPSAxO1xuICBwcml2YXRlIHNwYXduVGltZXIgPSAxLjQ7XG5cbiAgLy8gUGVuZ2FtZW4gc3RyZWV0IG11c2ljaWFuIGJ1ZmZcbiAgcGVuZ2FtZW46IFBlbmdhbWVuU3RhdGUgPSB7XG4gICAgYWN0aXZlOiBmYWxzZSxcbiAgICB0aW1lcjogMCxcbiAgICBkdXJhdGlvbjogMTIsXG4gICAgY29vbGRvd246IDIyLFxuICAgIHNpZGU6ICdyaWdodCcsXG4gIH07XG5cbiAgLy8gQW1iaWVudCBib2lsIHNvdW5kIHRpbWVyXG4gIHByaXZhdGUgYm9pbFRpbWVyID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMucmVidWlsZEJvd2xzKCk7XG4gIH1cblxuICBoeWRyYXRlKHNhdmU6IFNhdmVEYXRhLCBoYXNFeGlzdGluZ1NhdmU6IGJvb2xlYW4sIGJlc3RDYXNoOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmRheSA9IHNhdmUuZGF5O1xuICAgIHRoaXMuY2FzaCA9IHNhdmUuY2FzaDtcbiAgICB0aGlzLnRvdGFsQm93bHNTZXJ2ZWQgPSBzYXZlLnRvdGFsQm93bHNTZXJ2ZWQ7XG4gICAgdGhpcy51cGdyYWRlcyA9IHsgLi4uREVGQVVMVF9VUEdSQURFUywgLi4uc2F2ZS51cGdyYWRlcyB9O1xuICAgIHRoaXMuaGFzRXhpc3RpbmdTYXZlID0gaGFzRXhpc3RpbmdTYXZlO1xuICAgIHRoaXMuYmVzdENhc2ggPSBNYXRoLm1heChiZXN0Q2FzaCwgc2F2ZS5jYXNoKTtcbiAgICB0aGlzLnJlYnVpbGRCb3dscygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICB9XG5cbiAgZXhwb3J0U2F2ZSgpOiBTYXZlRGF0YSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgICBkYXk6IHRoaXMuZGF5LFxuICAgICAgY2FzaDogTWF0aC5yb3VuZCh0aGlzLmNhc2gpLFxuICAgICAgdG90YWxCb3dsc1NlcnZlZDogdGhpcy50b3RhbEJvd2xzU2VydmVkLFxuICAgICAgdXBncmFkZXM6IHsgLi4udGhpcy51cGdyYWRlcyB9LFxuICAgIH07XG4gIH1cblxuICBnZXRTbG90Q291bnQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gMSArIHRoaXMudXBncmFkZXMuZXh0cmFTcGFjZTtcbiAgfVxuXG4gIGdldExhZGxlRHVyYXRpb25TZWMoKTogbnVtYmVyIHtcbiAgICAvLyBCYXNlIDEuOHMsIFF1aWNrLUNvb2sgUG90IGhhbHZlcyBpdCBwZXIgbGV2ZWwgKDAuOXMgLT4gMC40NXMpXG4gICAgcmV0dXJuIDEuOCAvIE1hdGgucG93KDIsIHRoaXMudXBncmFkZXMucXVpY2tQb3QpO1xuICB9XG5cbiAgZ2V0UGF0aWVuY2VNdWx0aXBsaWVyKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIDEgKyB0aGlzLnVwZ3JhZGVzLmpvZ2phTGFudGVybnMgKiAwLjI1O1xuICB9XG5cbiAgZ2V0VGlwTXVsdGlwbGllcigpOiBudW1iZXIge1xuICAgIC8vIFByZW1pdW0gc3BpY2VzIGRvdWJsZSB0aXBzIGF0IGx2bCAxLCB0cmlwbGUgYXQgbHZsIDJcbiAgICByZXR1cm4gMSArIHRoaXMudXBncmFkZXMucHJlbWl1bVNwaWNlcztcbiAgfVxuXG4gIGdldENvbWJvTXVsdGlwbGllcigpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLmNvbWJvIDw9IDEpIHJldHVybiAxLjA7XG4gICAgaWYgKHRoaXMuY29tYm8gPT09IDIpIHJldHVybiAxLjI1O1xuICAgIGlmICh0aGlzLmNvbWJvID09PSAzKSByZXR1cm4gMS41O1xuICAgIGlmICh0aGlzLmNvbWJvID09PSA0KSByZXR1cm4gMi4wO1xuICAgIHJldHVybiAyLjU7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUVtcHR5Qm93bChzbG90SW5kZXg6IG51bWJlcik6IEJvd2xTdGF0ZSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNsb3RJbmRleCxcbiAgICAgIGluZ3JlZGllbnRzOiBbXSxcbiAgICAgIGhhc0Jyb3RoOiBmYWxzZSxcbiAgICAgIGxhZGxpbmdQcm9ncmVzczogMCxcbiAgICAgIGlzTGFkbGluZzogZmFsc2UsXG4gICAgICBzcGlsbGVkOiBmYWxzZSxcbiAgICAgIHNwaWxsVGFwc0xlZnQ6IDAsXG4gICAgfTtcbiAgfVxuXG4gIHJlYnVpbGRCb3dscygpOiB2b2lkIHtcbiAgICBjb25zdCBjb3VudCA9IHRoaXMuZ2V0U2xvdENvdW50KCk7XG4gICAgdGhpcy5ib3dscyA9IEFycmF5LmZyb20oeyBsZW5ndGg6IGNvdW50IH0sIChfLCBpKSA9PiB0aGlzLmNyZWF0ZUVtcHR5Qm93bChpKSk7XG4gICAgdGhpcy5hY3RpdmVTbG90ID0gTWF0aC5taW4odGhpcy5hY3RpdmVTbG90LCBjb3VudCAtIDEpO1xuICB9XG5cbiAgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuZGF5ID0gMTtcbiAgICB0aGlzLmNhc2ggPSAwO1xuICAgIHRoaXMudG90YWxCb3dsc1NlcnZlZCA9IDA7XG4gICAgdGhpcy51cGdyYWRlcyA9IHsgLi4uREVGQVVMVF9VUEdSQURFUyB9O1xuICAgIHRoaXMuaGFzRXhpc3RpbmdTYXZlID0gZmFsc2U7XG4gICAgdGhpcy5zdGFydFNoaWZ0KCk7XG4gICAgdGhpcy5lbWl0KCduZXctZ2FtZScpO1xuICB9XG5cbiAgc3RhcnRTaGlmdCgpOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBnZXREYXlDb25maWcodGhpcy5kYXkpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5zaGlmdFRpbWVTZWMgPSAwO1xuICAgIHRoaXMuc2hpZnREdXJhdGlvblNlYyA9IGNmZy5zaGlmdER1cmF0aW9uU2VjO1xuICAgIHRoaXMuZGFpbHlUYXJnZXQgPSBjZmcuZGFpbHlUYXJnZXQ7XG4gICAgdGhpcy5zaGlmdEVhcm5pbmdzID0gMDtcbiAgICB0aGlzLmJvd2xzU2VydmVkVG9kYXkgPSAwO1xuICAgIHRoaXMuY29tYm8gPSAwO1xuICAgIHRoaXMubGl2ZXMgPSAzO1xuICAgIHRoaXMuY3VzdG9tZXJzID0gW107XG4gICAgdGhpcy5zcGF3blRpbWVyID0gMC44O1xuICAgIHRoaXMucGVuZ2FtZW4gPSB7XG4gICAgICBhY3RpdmU6IGZhbHNlLFxuICAgICAgdGltZXI6IDAsXG4gICAgICBkdXJhdGlvbjogMTMsXG4gICAgICBjb29sZG93bjogMTgsXG4gICAgICBzaWRlOiBNYXRoLnJhbmRvbSgpIDwgMC41ID8gJ2xlZnQnIDogJ3JpZ2h0JyxcbiAgICB9O1xuICAgIHRoaXMucmVidWlsZEJvd2xzKCk7XG4gICAgLy8gU3Bhd24gZmlyc3QgY3VzdG9tZXIgcHJvbXB0bHkgc28gdGhlIHBsYXllciBoYXMgaW1tZWRpYXRlIGFjdGlvblxuICAgIHRoaXMuc3Bhd25DdXN0b21lcigpO1xuICAgIHRoaXMuZW1pdCgnc2hpZnQtc3RhcnRlZCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICB9XG5cbiAgcmV0cnlEYXkoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydFNoaWZ0KCk7XG4gIH1cblxuICBuZXh0RGF5KCk6IHZvaWQge1xuICAgIHRoaXMuZGF5ICs9IDE7XG4gICAgdGhpcy5oYXNFeGlzdGluZ1NhdmUgPSB0cnVlO1xuICAgIHRoaXMuc3RhcnRTaGlmdCgpO1xuICAgIHRoaXMuZW1pdCgnc2F2ZS1yZXF1ZXN0ZWQnKTtcbiAgfVxuXG4gIHNlbGVjdFNsb3QoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChpbmRleCA8IDAgfHwgaW5kZXggPj0gdGhpcy5ib3dscy5sZW5ndGgpIHJldHVybjtcbiAgICBjb25zdCBib3dsID0gdGhpcy5ib3dsc1tpbmRleF07XG4gICAgaWYgKGJvd2wuc3BpbGxlZCkge1xuICAgICAgdGhpcy53aXBlU3BpbGwoaW5kZXgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmFjdGl2ZVNsb3QgPSBpbmRleDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICB9XG5cbiAgd2lwZVNwaWxsKHNsb3RJbmRleCA9IHRoaXMuYWN0aXZlU2xvdCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGJvd2wgPSB0aGlzLmJvd2xzW3Nsb3RJbmRleF07XG4gICAgaWYgKCFib3dsIHx8ICFib3dsLnNwaWxsZWQpIHJldHVybiBmYWxzZTtcbiAgICBib3dsLnNwaWxsVGFwc0xlZnQgLT0gMTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3aXBlJyk7XG4gICAgaWYgKGJvd2wuc3BpbGxUYXBzTGVmdCA8PSAwKSB7XG4gICAgICB0aGlzLmJvd2xzW3Nsb3RJbmRleF0gPSB0aGlzLmNyZWF0ZUVtcHR5Qm93bChzbG90SW5kZXgpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHsgdGV4dDogJ1N0YXRpb24gY2xlYW4hJywgY29sb3VyOiAnIzc5ZjI4YicgfSk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgYWRkSW5ncmVkaWVudChpZDogSW5ncmVkaWVudElkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBib3dsID0gdGhpcy5ib3dsc1t0aGlzLmFjdGl2ZVNsb3RdO1xuICAgIGlmICghYm93bCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChib3dsLnNwaWxsZWQpIHtcbiAgICAgIHRoaXMud2lwZVNwaWxsKHRoaXMuYWN0aXZlU2xvdCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIGlmIChib3dsLmlzTGFkbGluZykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgZGVmID0gSU5HUkVESUVOVF9NQVBbaWRdO1xuICAgIGlmICghZGVmKSByZXR1cm4gZmFsc2U7XG5cbiAgICAvLyBGb3IgbWVhdGJhbGxzLCByZXBsYWNlIGFueSBleGlzdGluZyBtZWF0YmFsbCBzbyB0aGUgcGxheWVyIGNhbiBlYXNpbHkgYWRqdXN0XG4gICAgaWYgKGRlZi5jYXRlZ29yeSA9PT0gJ21lYXRiYWxsJykge1xuICAgICAgY29uc3QgZXhpc3RpbmdJZHggPSBib3dsLmluZ3JlZGllbnRzLmZpbmRJbmRleChcbiAgICAgICAgKGluZykgPT4gSU5HUkVESUVOVF9NQVBbaW5nXS5jYXRlZ29yeSA9PT0gJ21lYXRiYWxsJ1xuICAgICAgKTtcbiAgICAgIGlmIChleGlzdGluZ0lkeCA+PSAwKSB7XG4gICAgICAgIGlmIChib3dsLmluZ3JlZGllbnRzW2V4aXN0aW5nSWR4XSA9PT0gaWQpIHtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGluaycpO1xuICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIGJvd2wuaW5ncmVkaWVudHMuc3BsaWNlKGV4aXN0aW5nSWR4LCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoIWJvd2wuaW5ncmVkaWVudHMuaW5jbHVkZXMoaWQpKSB7XG4gICAgICBib3dsLmluZ3JlZGllbnRzLnB1c2goaWQpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpbmsnKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIGxhZGxlQnJvdGgoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBib3dsID0gdGhpcy5ib3dsc1t0aGlzLmFjdGl2ZVNsb3RdO1xuICAgIGlmICghYm93bCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChib3dsLnNwaWxsZWQpIHtcbiAgICAgIHRoaXMud2lwZVNwaWxsKHRoaXMuYWN0aXZlU2xvdCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIGlmIChib3dsLmhhc0Jyb3RoIHx8IGJvd2wuaXNMYWRsaW5nKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKGJvd2wuaW5ncmVkaWVudHMubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyB0ZXh0OiAnQWRkIG5vb2RsZXMgb3IgYmFrc28gZmlyc3QhJywgY29sb3VyOiAnI2ZmZDI2YicgfSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgYm93bC5pc0xhZGxpbmcgPSB0cnVlO1xuICAgIGJvd2wubGFkbGluZ1Byb2dyZXNzID0gMDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdsYWRsZScpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgdHJhc2hBY3RpdmVCb3dsKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgYm93bCA9IHRoaXMuYm93bHNbdGhpcy5hY3RpdmVTbG90XTtcbiAgICBpZiAoIWJvd2wpIHJldHVybjtcbiAgICBpZiAoYm93bC5zcGlsbGVkKSB7XG4gICAgICB0aGlzLndpcGVTcGlsbCh0aGlzLmFjdGl2ZVNsb3QpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoYm93bC5pbmdyZWRpZW50cy5sZW5ndGggPT09IDAgJiYgIWJvd2wuaGFzQnJvdGggJiYgIWJvd2wuaXNMYWRsaW5nKSByZXR1cm47XG4gICAgdGhpcy5ib3dsc1t0aGlzLmFjdGl2ZVNsb3RdID0gdGhpcy5jcmVhdGVFbXB0eUJvd2wodGhpcy5hY3RpdmVTbG90KTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd0cmFzaCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICB9XG5cbiAgZG9lc0Jvd2xNYXRjaE9yZGVyKGJvd2w6IEJvd2xTdGF0ZSwgb3JkZXI6IE9yZGVyU3BlYyk6IGJvb2xlYW4ge1xuICAgIGlmICghYm93bCB8fCBib3dsLnNwaWxsZWQgfHwgYm93bC5pc0xhZGxpbmcgfHwgIWJvd2wuaGFzQnJvdGgpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCByZXF1aXJlZCA9IHRoaXMuZ2V0UmVxdWlyZWRJbmdyZWRpZW50cyhvcmRlcik7XG4gICAgaWYgKGJvd2wuaW5ncmVkaWVudHMubGVuZ3RoICE9PSByZXF1aXJlZC5sZW5ndGgpIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gcmVxdWlyZWQuZXZlcnkoKHJlcSkgPT4gYm93bC5pbmdyZWRpZW50cy5pbmNsdWRlcyhyZXEpKTtcbiAgfVxuXG4gIGdldFJlcXVpcmVkSW5ncmVkaWVudHMob3JkZXI6IE9yZGVyU3BlYyk6IEluZ3JlZGllbnRJZFtdIHtcbiAgICByZXR1cm4gW1xuICAgICAgLi4ub3JkZXIuYmFzZXMsXG4gICAgICBvcmRlci5tZWF0YmFsbCxcbiAgICAgIC4uLm9yZGVyLnNpZGVzLFxuICAgICAgLi4ub3JkZXIudG9wcGluZ3MsXG4gICAgICAuLi5vcmRlci5jb25kaW1lbnRzLFxuICAgIF07XG4gIH1cblxuICBzZXJ2ZUN1c3RvbWVyKGN1c3RvbWVySWQ6IG51bWJlcik6IFNlcnZlUmVzdWx0IHtcbiAgICBjb25zdCBjdXN0b21lciA9IHRoaXMuY3VzdG9tZXJzLmZpbmQoKGMpID0+IGMuaWQgPT09IGN1c3RvbWVySWQgJiYgYy5zdGF0ZSA9PT0gJ3dhaXRpbmcnKTtcbiAgICBpZiAoIWN1c3RvbWVyIHx8IHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHtcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBjdXN0b21lcklkLCBlYXJuZWQ6IDAsIHRpcDogMCwgY29tYm86IHRoaXMuY29tYm8sIHNwaWxsZWQ6IGZhbHNlIH07XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgYWN0aXZlIGJvd2wgZmlyc3Q7IGlmIG5vdCBtYXRjaGluZywgY2hlY2sgaWYgYW5vdGhlciByZWFkeSBib3dsIG1hdGNoZXNcbiAgICBsZXQgY2hvc2VuU2xvdCA9IHRoaXMuYWN0aXZlU2xvdDtcbiAgICBsZXQgYm93bCA9IHRoaXMuYm93bHNbY2hvc2VuU2xvdF07XG5cbiAgICBpZiAoIXRoaXMuZG9lc0Jvd2xNYXRjaE9yZGVyKGJvd2wsIGN1c3RvbWVyLm9yZGVyKSkge1xuICAgICAgY29uc3QgYWx0SW5kZXggPSB0aGlzLmJvd2xzLmZpbmRJbmRleCgoYikgPT4gdGhpcy5kb2VzQm93bE1hdGNoT3JkZXIoYiwgY3VzdG9tZXIub3JkZXIpKTtcbiAgICAgIGlmIChhbHRJbmRleCA+PSAwKSB7XG4gICAgICAgIGNob3NlblNsb3QgPSBhbHRJbmRleDtcbiAgICAgICAgYm93bCA9IHRoaXMuYm93bHNbYWx0SW5kZXhdO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghYm93bCB8fCBib3dsLnNwaWxsZWQpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7IHRleHQ6ICdXaXBlIHRoZSBzcGlsbCBjbGVhbiBmaXJzdCEnLCBjb2xvdXI6ICcjZmY4YTZiJyB9KTtcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBjdXN0b21lcklkLCBlYXJuZWQ6IDAsIHRpcDogMCwgY29tYm86IHRoaXMuY29tYm8sIHNwaWxsZWQ6IGZhbHNlIH07XG4gICAgfVxuXG4gICAgaWYgKGJvd2wuaW5ncmVkaWVudHMubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyB0ZXh0OiAnQnVpbGQgYSBib3dsIGJlZm9yZSBzZXJ2aW5nIScsIGNvbG91cjogJyNmZmQyNmInIH0pO1xuICAgICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGN1c3RvbWVySWQsIGVhcm5lZDogMCwgdGlwOiAwLCBjb21ibzogdGhpcy5jb21ibywgc3BpbGxlZDogZmFsc2UgfTtcbiAgICB9XG5cbiAgICBpZiAoYm93bC5pc0xhZGxpbmcpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7IHRleHQ6ICdLdWFoIGlzIHN0aWxsIHBvdXJpbmcuLi4nLCBjb2xvdXI6ICcjZmZkMjZiJyB9KTtcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBjdXN0b21lcklkLCBlYXJuZWQ6IDAsIHRpcDogMCwgY29tYm86IHRoaXMuY29tYm8sIHNwaWxsZWQ6IGZhbHNlIH07XG4gICAgfVxuXG4gICAgaWYgKCFib3dsLmhhc0Jyb3RoKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyB0ZXh0OiAnRG9uXFwndCBmb3JnZXQgaG90IEt1YWggYnJvdGghJywgY29sb3VyOiAnI2ZmZDI2YicgfSk7XG4gICAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgY3VzdG9tZXJJZCwgZWFybmVkOiAwLCB0aXA6IDAsIGNvbWJvOiB0aGlzLmNvbWJvLCBzcGlsbGVkOiBmYWxzZSB9O1xuICAgIH1cblxuICAgIC8vIENoZWNrIGV4YWN0IG9yZGVyIG1hdGNoXG4gICAgaWYgKCF0aGlzLmRvZXNCb3dsTWF0Y2hPcmRlcihib3dsLCBjdXN0b21lci5vcmRlcikpIHtcbiAgICAgIC8vIE1pc21hdGNoZWQgc2VydmUgZHJvcHMgdGhlIGJvd2wgYW5kIGNyZWF0ZXMgYSBtZXNzeSBzcGlsbCBvbiB0aGUgc3RhdGlvbiFcbiAgICAgIHRoaXMuY29tYm8gPSAwO1xuICAgICAgYm93bC5pbmdyZWRpZW50cyA9IFtdO1xuICAgICAgYm93bC5oYXNCcm90aCA9IGZhbHNlO1xuICAgICAgYm93bC5pc0xhZGxpbmcgPSBmYWxzZTtcbiAgICAgIGJvd2wubGFkbGluZ1Byb2dyZXNzID0gMDtcbiAgICAgIGJvd2wuc3BpbGxlZCA9IHRydWU7XG4gICAgICBib3dsLnNwaWxsVGFwc0xlZnQgPSAyO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3BpbGwnKTtcbiAgICAgIHRoaXMuZW1pdCgnc2VydmUtZmFpbGVkJywgeyBjdXN0b21lcklkLCBzbG90SW5kZXg6IGNob3NlblNsb3QgfSk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyB0ZXh0OiAnV3Jvbmcgb3JkZXIhIERyb3BwZWQgYm93bCBcdTIwMTQgdGFwIHNsb3QgdG8gd2lwZSEnLCBjb2xvdXI6ICcjZmY3YTYzJyB9KTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3VjY2VzczogZmFsc2UsXG4gICAgICAgIGN1c3RvbWVySWQsXG4gICAgICAgIGVhcm5lZDogMCxcbiAgICAgICAgdGlwOiAwLFxuICAgICAgICBjb21ibzogMCxcbiAgICAgICAgc3BpbGxlZDogdHJ1ZSxcbiAgICAgICAgcmVhc29uOiAnbWlzbWF0Y2gnLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBTdWNjZXNzIVxuICAgIHRoaXMuY29tYm8gKz0gMTtcbiAgICBjb25zdCBjb21ib011bHQgPSB0aGlzLmdldENvbWJvTXVsdGlwbGllcigpO1xuICAgIGNvbnN0IGFyY2ggPSBDVVNUT01FUl9BUkNIRVRZUEVTW2N1c3RvbWVyLmFyY2hldHlwZV07XG4gICAgY29uc3QgcGF0aWVuY2VSYXRpbyA9IE1hdGgubWF4KDAsIGN1c3RvbWVyLnBhdGllbmNlIC8gY3VzdG9tZXIubWF4UGF0aWVuY2UpO1xuICAgIGNvbnN0IGJhc2VQYXkgPSBjdXN0b21lci5vcmRlci5iYXNlUHJpY2U7XG4gICAgY29uc3QgcmF3VGlwID0gTWF0aC5yb3VuZChiYXNlUGF5ICogKDAuMTUgKyBwYXRpZW5jZVJhdGlvICogMC4yNSkgKiBhcmNoLnRpcE11bHRpcGxpZXIgKiB0aGlzLmdldFRpcE11bHRpcGxpZXIoKSk7XG4gICAgY29uc3QgY29tYm9Cb251cyA9IE1hdGgucm91bmQoYmFzZVBheSAqIChjb21ib011bHQgLSAxKSk7XG4gICAgY29uc3QgdG90YWxFYXJuZWQgPSBiYXNlUGF5ICsgcmF3VGlwICsgY29tYm9Cb251cztcblxuICAgIHRoaXMuc2hpZnRFYXJuaW5ncyArPSB0b3RhbEVhcm5lZDtcbiAgICB0aGlzLmNhc2ggKz0gdG90YWxFYXJuZWQ7XG4gICAgdGhpcy5iZXN0Q2FzaCA9IE1hdGgubWF4KHRoaXMuYmVzdENhc2gsIHRoaXMuY2FzaCk7XG4gICAgdGhpcy5ib3dsc1NlcnZlZFRvZGF5ICs9IDE7XG4gICAgdGhpcy50b3RhbEJvd2xzU2VydmVkICs9IDE7XG5cbiAgICAvLyBSZXNldCBzZXJ2ZWQgYm93bCBzbG90XG4gICAgdGhpcy5ib3dsc1tjaG9zZW5TbG90XSA9IHRoaXMuY3JlYXRlRW1wdHlCb3dsKGNob3NlblNsb3QpO1xuXG4gICAgLy8gQ3VzdG9tZXIgaGFwcHkgZGVwYXJ0dXJlXG4gICAgY3VzdG9tZXIuc3RhdGUgPSAnaGFwcHknO1xuICAgIGN1c3RvbWVyLnByb2dyZXNzID0gMDtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NvaW4nKTtcbiAgICB0aGlzLmVtaXQoJ29yZGVyLXNlcnZlZCcsIHtcbiAgICAgIGN1c3RvbWVySWQsXG4gICAgICBzbG90SW5kZXg6IGNob3NlblNsb3QsXG4gICAgICBlYXJuZWQ6IHRvdGFsRWFybmVkLFxuICAgICAgdGlwOiByYXdUaXAsXG4gICAgICBjb21ibzogdGhpcy5jb21ibyxcbiAgICAgIHg6IGN1c3RvbWVyLnNjcmVlblgsXG4gICAgICB5OiBjdXN0b21lci5zY3JlZW5ZLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHN1Y2Nlc3M6IHRydWUsXG4gICAgICBjdXN0b21lcklkLFxuICAgICAgZWFybmVkOiB0b3RhbEVhcm5lZCxcbiAgICAgIHRpcDogcmF3VGlwLFxuICAgICAgY29tYm86IHRoaXMuY29tYm8sXG4gICAgICBzcGlsbGVkOiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgYnV5VXBncmFkZShpZDogVXBncmFkZUlkKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZGVmID0gVVBHUkFERVMuZmluZCgodSkgPT4gdS5pZCA9PT0gaWQpO1xuICAgIGlmICghZGVmKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY3VycmVudExldmVsID0gdGhpcy51cGdyYWRlc1tpZF07XG4gICAgaWYgKGN1cnJlbnRMZXZlbCA+PSBkZWYubWF4TGV2ZWwpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gZGVmLmNvc3RzW2N1cnJlbnRMZXZlbF07XG4gICAgaWYgKHRoaXMuY2FzaCA8IGNvc3QpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuY2FzaCAtPSBjb3N0O1xuICAgIHRoaXMudXBncmFkZXNbaWRdID0gY3VycmVudExldmVsICsgMTtcbiAgICB0aGlzLnJlYnVpbGRCb3dscygpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VwZ3JhZGUnKTtcbiAgICB0aGlzLmVtaXQoJ3VwZ3JhZGUtYm91Z2h0JywgeyBpZCwgbGV2ZWw6IHRoaXMudXBncmFkZXNbaWRdIH0pO1xuICAgIHRoaXMuZW1pdCgnc2F2ZS1yZXF1ZXN0ZWQnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgZ2VuZXJhdGVPcmRlcigpOiBPcmRlclNwZWMge1xuICAgIGNvbnN0IGNmZyA9IGdldERheUNvbmZpZyh0aGlzLmRheSk7XG5cbiAgICAvLyBCYXNlOiBNaWUgS3VuaW5nLCBCaWh1biwgb3IgYm90aFxuICAgIGNvbnN0IGJhc2VzOiBJbmdyZWRpZW50SWRbXSA9IFtdO1xuICAgIGNvbnN0IGJhc2VSb2xsID0gTWF0aC5yYW5kb20oKTtcbiAgICBpZiAoY2ZnLmFsbG93Qm90aE5vb2RsZXMgJiYgYmFzZVJvbGwgPCAwLjI4KSB7XG4gICAgICBiYXNlcy5wdXNoKCdtaWVfa3VuaW5nJywgJ2JpaHVuJyk7XG4gICAgfSBlbHNlIGlmIChiYXNlUm9sbCA8IDAuNjUpIHtcbiAgICAgIGJhc2VzLnB1c2goJ21pZV9rdW5pbmcnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYmFzZXMucHVzaCgnYmlodW4nKTtcbiAgICB9XG5cbiAgICAvLyBNZWF0YmFsbFxuICAgIGNvbnN0IG1lYXRiYWxsczogSW5ncmVkaWVudElkW10gPSBbJ2Jha3NvX2hhbHVzJywgJ2Jha3NvX3VyYXQnLCAnYmFrc29fdGVsdXInXTtcbiAgICBjb25zdCBtZWF0YmFsbCA9IG1lYXRiYWxsc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBtZWF0YmFsbHMubGVuZ3RoKV07XG5cbiAgICAvLyBTaWRlcyAoMCB0byBtYXhTaWRlcylcbiAgICBjb25zdCBzaWRlUG9vbDogSW5ncmVkaWVudElkW10gPSBbJ3RhaHUnLCAncGFuZ3NpdCcsICdzYXl1cl9zYXdpJ107XG4gICAgY29uc3Qgc2lkZUNvdW50ID0gTWF0aC5taW4oY2ZnLm1heFNpZGVzLCBNYXRoLnJhbmRvbSgpIDwgMC4zNSA/IDEgOiBjZmcubWF4U2lkZXMpO1xuICAgIGNvbnN0IHNpZGVzID0gdGhpcy5waWNrUmFuZG9tU3Vic2V0KHNpZGVQb29sLCBzaWRlQ291bnQpO1xuXG4gICAgLy8gVG9wcGluZ3MgKGF0IGxlYXN0IDEgb24gRGF5IDErLCBvZnRlbiBib3RoKVxuICAgIGNvbnN0IHRvcHBpbmdQb29sOiBJbmdyZWRpZW50SWRbXSA9IFsnYmF3YW5nX2dvcmVuZycsICdzZWxlZHJpJ107XG4gICAgY29uc3QgdG9wcGluZ0NvdW50ID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IDEgOiAyO1xuICAgIGNvbnN0IHRvcHBpbmdzID0gdGhpcy5waWNrUmFuZG9tU3Vic2V0KHRvcHBpbmdQb29sLCB0b3BwaW5nQ291bnQpO1xuXG4gICAgLy8gT3B0aW9uYWwgY29uZGltZW50c1xuICAgIGNvbnN0IGNvbmRQb29sOiBJbmdyZWRpZW50SWRbXSA9IFsnc2FtYmFsJywgJ2tlY2FwX21hbmlzJywgJ3NhdXMnXTtcbiAgICBjb25zdCBjb25kUm9sbCA9IE1hdGgucmFuZG9tKCk7XG4gICAgY29uc3QgY29uZENvdW50ID0gY29uZFJvbGwgPCAwLjM1ID8gMCA6IE1hdGgubWluKGNmZy5tYXhDb25kaW1lbnRzLCBjb25kUm9sbCA8IDAuNzggPyAxIDogMik7XG4gICAgY29uc3QgY29uZGltZW50cyA9IHRoaXMucGlja1JhbmRvbVN1YnNldChjb25kUG9vbCwgY29uZENvdW50KTtcblxuICAgIGNvbnN0IGFsbCA9IFsuLi5iYXNlcywgbWVhdGJhbGwsIC4uLnNpZGVzLCAuLi50b3BwaW5ncywgLi4uY29uZGltZW50c107XG4gICAgY29uc3Qgc3VtUHJpY2UgPSBhbGwucmVkdWNlKChhY2MsIGlkKSA9PiBhY2MgKyBJTkdSRURJRU5UX01BUFtpZF0ucHJpY2UsIDApO1xuICAgIGNvbnN0IGJhc2VQcmljZSA9IE1hdGgubWF4KDE1MDAwLCBzdW1QcmljZSArIDQwMDApO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGJhc2VzLFxuICAgICAgbWVhdGJhbGwsXG4gICAgICBzaWRlcyxcbiAgICAgIHRvcHBpbmdzLFxuICAgICAgY29uZGltZW50cyxcbiAgICAgIHJlcXVpcmVzQnJvdGg6IHRydWUsXG4gICAgICBiYXNlUHJpY2UsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcGlja1JhbmRvbVN1YnNldDxUPihwb29sOiBUW10sIGNvdW50OiBudW1iZXIpOiBUW10ge1xuICAgIGNvbnN0IGNvcHkgPSBbLi4ucG9vbF07XG4gICAgY29uc3Qgb3V0OiBUW10gPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50ICYmIGNvcHkubGVuZ3RoID4gMDsgaSsrKSB7XG4gICAgICBjb25zdCBpZHggPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBjb3B5Lmxlbmd0aCk7XG4gICAgICBvdXQucHVzaChjb3B5LnNwbGljZShpZHgsIDEpWzBdKTtcbiAgICB9XG4gICAgcmV0dXJuIG91dDtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25DdXN0b21lcigpOiBib29sZWFuIHtcbiAgICBjb25zdCBjZmcgPSBnZXREYXlDb25maWcodGhpcy5kYXkpO1xuICAgIGNvbnN0IGFjdGl2ZUN1c3RvbWVycyA9IHRoaXMuY3VzdG9tZXJzLmZpbHRlcigoYykgPT4gYy5zdGF0ZSA9PT0gJ2VudGVyaW5nJyB8fCBjLnN0YXRlID09PSAnd2FpdGluZycpO1xuICAgIGlmIChhY3RpdmVDdXN0b21lcnMubGVuZ3RoID49IGNmZy5tYXhTaW11bHRhbmVvdXNDdXN0b21lcnMpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IG9jY3VwaWVkID0gbmV3IFNldCh0aGlzLmN1c3RvbWVycy5tYXAoKGMpID0+IGMuc2xvdEluZGV4KSk7XG4gICAgY29uc3Qgb3BlblNsb3RzID0gWzAsIDEsIDJdLmZpbHRlcigocykgPT4gIW9jY3VwaWVkLmhhcyhzKSk7XG4gICAgaWYgKG9wZW5TbG90cy5sZW5ndGggPT09IDApIHJldHVybiBmYWxzZTtcblxuICAgIC8vIFByZWZlciBjZW50cmUgc2xvdCAoMSkgZmlyc3QgaWYgZW1wdHksIGVsc2UgcmFuZG9tIG9wZW4gc2xvdFxuICAgIGNvbnN0IHNsb3RJbmRleCA9IG9wZW5TbG90cy5pbmNsdWRlcygxKSAmJiBhY3RpdmVDdXN0b21lcnMubGVuZ3RoID09PSAwXG4gICAgICA/IDFcbiAgICAgIDogb3BlblNsb3RzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIG9wZW5TbG90cy5sZW5ndGgpXTtcblxuICAgIGNvbnN0IGFyY2hldHlwZVBvb2w6IEN1c3RvbWVyQXJjaGV0eXBlSWRbXSA9IFsnc3R1ZGVudCcsICdiYXRpaycsICd0b3VyaXN0JywgJ3BlbmdhbWVuJ107XG4gICAgY29uc3QgcHJlc2VudEFyY2hldHlwZXMgPSBuZXcgU2V0KGFjdGl2ZUN1c3RvbWVycy5tYXAoKGMpID0+IGMuYXJjaGV0eXBlKSk7XG4gICAgY29uc3QgZGlzdGluY3RQb29sID0gYXJjaGV0eXBlUG9vbC5maWx0ZXIoKGEpID0+ICFwcmVzZW50QXJjaGV0eXBlcy5oYXMoYSkpO1xuICAgIGNvbnN0IGNob2ljZXMgPSBkaXN0aW5jdFBvb2wubGVuZ3RoID4gMCA/IGRpc3RpbmN0UG9vbCA6IGFyY2hldHlwZVBvb2w7XG4gICAgY29uc3QgYXJjaGV0eXBlID0gY2hvaWNlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBjaG9pY2VzLmxlbmd0aCldO1xuICAgIGNvbnN0IGRlZiA9IENVU1RPTUVSX0FSQ0hFVFlQRVNbYXJjaGV0eXBlXTtcbiAgICBjb25zdCBtYXhQYXRpZW5jZSA9IGRlZi5wYXRpZW5jZVNlYyAqIHRoaXMuZ2V0UGF0aWVuY2VNdWx0aXBsaWVyKCk7XG5cbiAgICBjb25zdCBjdXN0b21lcjogQ3VzdG9tZXJFbnRpdHkgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0Q3VzdG9tZXJJZCsrLFxuICAgICAgc2xvdEluZGV4LFxuICAgICAgYXJjaGV0eXBlLFxuICAgICAgbGFiZWw6IGRlZi5sYWJlbCxcbiAgICAgIHNwcml0ZUtleTogZGVmLnNwcml0ZUtleSxcbiAgICAgIG9yZGVyOiB0aGlzLmdlbmVyYXRlT3JkZXIoKSxcbiAgICAgIHBhdGllbmNlOiBtYXhQYXRpZW5jZSxcbiAgICAgIG1heFBhdGllbmNlLFxuICAgICAgc3RhdGU6ICdlbnRlcmluZycsXG4gICAgICBzcGF3blNpZGU6IHNsb3RJbmRleCA9PT0gMCA/ICdsZWZ0JyA6IHNsb3RJbmRleCA9PT0gMiA/ICdyaWdodCcgOiBNYXRoLnJhbmRvbSgpIDwgMC41ID8gJ2xlZnQnIDogJ3JpZ2h0JyxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgc2NyZWVuWDogMCxcbiAgICAgIHNjcmVlblk6IDAsXG4gICAgfTtcblxuICAgIHRoaXMuY3VzdG9tZXJzLnB1c2goY3VzdG9tZXIpO1xuICAgIHRoaXMuZW1pdCgnY3VzdG9tZXItc3Bhd25lZCcsIGN1c3RvbWVyKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgY2xhbXBlZER0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oZHQsIDAuMjUpKTtcblxuICAgIC8vIEFkdmFuY2Ugc2hpZnQgY2xvY2tcbiAgICB0aGlzLnNoaWZ0VGltZVNlYyArPSBjbGFtcGVkRHQ7XG5cbiAgICAvLyBHZW50bGUgYm9pbGluZyBicm90aCBhbWJpZW50IHNvdW5kXG4gICAgdGhpcy5ib2lsVGltZXIgKz0gY2xhbXBlZER0O1xuICAgIGlmICh0aGlzLmJvaWxUaW1lciA+PSAzLjIpIHtcbiAgICAgIHRoaXMuYm9pbFRpbWVyID0gMDtcbiAgICAgIHRoaXMuZW1pdCgnYm9pbC1wdWxzZScpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBicm90aCBsYWRsaW5nIHRpbWVyc1xuICAgIGNvbnN0IGxhZGxlRHVyID0gdGhpcy5nZXRMYWRsZUR1cmF0aW9uU2VjKCk7XG4gICAgbGV0IGNoYW5nZWQgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IGJvd2wgb2YgdGhpcy5ib3dscykge1xuICAgICAgaWYgKGJvd2wuaXNMYWRsaW5nKSB7XG4gICAgICAgIGJvd2wubGFkbGluZ1Byb2dyZXNzICs9IGNsYW1wZWREdCAvIGxhZGxlRHVyO1xuICAgICAgICBpZiAoYm93bC5sYWRsaW5nUHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICAgIGJvd2wubGFkbGluZ1Byb2dyZXNzID0gMTtcbiAgICAgICAgICBib3dsLmlzTGFkbGluZyA9IGZhbHNlO1xuICAgICAgICAgIGJvd2wuaGFzQnJvdGggPSB0cnVlO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaW5rJyk7XG4gICAgICAgIH1cbiAgICAgICAgY2hhbmdlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIFBlbmdhbWVuIHN0cmVldCBtdXNpY2lhbiBwZXJpb2RpYyBwZXJmb3JtYW5jZXNcbiAgICBpZiAodGhpcy5wZW5nYW1lbi5hY3RpdmUpIHtcbiAgICAgIHRoaXMucGVuZ2FtZW4udGltZXIgLT0gY2xhbXBlZER0O1xuICAgICAgaWYgKHRoaXMucGVuZ2FtZW4udGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnBlbmdhbWVuLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLnBlbmdhbWVuLmNvb2xkb3duID0gMjQgKyBNYXRoLnJhbmRvbSgpICogMTI7XG4gICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBlbmdhbWVuLmNvb2xkb3duIC09IGNsYW1wZWREdDtcbiAgICAgIGlmICh0aGlzLnBlbmdhbWVuLmNvb2xkb3duIDw9IDAgJiYgdGhpcy5zaGlmdFRpbWVTZWMgPCB0aGlzLnNoaWZ0RHVyYXRpb25TZWMgLSAxMikge1xuICAgICAgICB0aGlzLnBlbmdhbWVuLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMucGVuZ2FtZW4udGltZXIgPSB0aGlzLnBlbmdhbWVuLmR1cmF0aW9uO1xuICAgICAgICB0aGlzLnBlbmdhbWVuLnNpZGUgPSBNYXRoLnJhbmRvbSgpIDwgMC41ID8gJ2xlZnQnIDogJ3JpZ2h0JztcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3RydW0nKTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHsgdGV4dDogJ1x1MjY2QSBQZW5nYW1lbiBwbGF5aW5nISBQYXRpZW5jZSBib29zdGVkIScsIGNvbG91cjogJyM5YmYyYTcnIH0pO1xuICAgICAgICBjaGFuZ2VkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTcGF3biBjdXN0b21lcnMgd2hpbGUgc2hpZnQgaXMgc3RpbGwgb3BlblxuICAgIGNvbnN0IGNmZyA9IGdldERheUNvbmZpZyh0aGlzLmRheSk7XG4gICAgaWYgKHRoaXMuc2hpZnRUaW1lU2VjIDwgdGhpcy5zaGlmdER1cmF0aW9uU2VjIC0gMTApIHtcbiAgICAgIHRoaXMuc3Bhd25UaW1lciAtPSBjbGFtcGVkRHQ7XG4gICAgICBpZiAodGhpcy5zcGF3blRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5zcGF3bkN1c3RvbWVyKCk7XG4gICAgICAgIHRoaXMuc3Bhd25UaW1lciA9IGNmZy5zcGF3bkludGVydmFsU2VjICogKDAuODUgKyBNYXRoLnJhbmRvbSgpICogMC4zKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgY3VzdG9tZXJzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY3VzdG9tZXJzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jdXN0b21lcnNbaV07XG4gICAgICBpZiAoYy5zdGF0ZSA9PT0gJ2VudGVyaW5nJykge1xuICAgICAgICBjLnByb2dyZXNzICs9IGNsYW1wZWREdCAvIDAuODU7XG4gICAgICAgIGlmIChjLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgICBjLnByb2dyZXNzID0gMTtcbiAgICAgICAgICBjLnN0YXRlID0gJ3dhaXRpbmcnO1xuICAgICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGMuc3RhdGUgPT09ICd3YWl0aW5nJykge1xuICAgICAgICBpZiAodGhpcy5wZW5nYW1lbi5hY3RpdmUpIHtcbiAgICAgICAgICAvLyBTdHJlZXQgbXVzaWNpYW4gYm9vc3RzICYgZ2VudGx5IHJlc3RvcmVzIHBhdGllbmNlIHdoaWxlIHBsYXlpbmchXG4gICAgICAgICAgYy5wYXRpZW5jZSA9IE1hdGgubWluKGMubWF4UGF0aWVuY2UsIGMucGF0aWVuY2UgKyBjbGFtcGVkRHQgKiAxLjQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGMucGF0aWVuY2UgLT0gY2xhbXBlZER0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChjLnBhdGllbmNlIDw9IDApIHtcbiAgICAgICAgICBjLnBhdGllbmNlID0gMDtcbiAgICAgICAgICBjLnN0YXRlID0gJ2xlYXZpbmcnO1xuICAgICAgICAgIGMucHJvZ3Jlc3MgPSAwO1xuICAgICAgICAgIHRoaXMuY29tYm8gPSAwO1xuICAgICAgICAgIHRoaXMubGl2ZXMgPSBNYXRoLm1heCgwLCB0aGlzLmxpdmVzIC0gMSk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndHJhc2gnKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyB0ZXh0OiBgJHtjLmxhYmVsfSBsZWZ0IGltcGF0aWVudGx5IWAsIGNvbG91cjogJyNmZjhhNmInIH0pO1xuICAgICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGMuc3RhdGUgPT09ICdoYXBweScgfHwgYy5zdGF0ZSA9PT0gJ2xlYXZpbmcnKSB7XG4gICAgICAgIGMucHJvZ3Jlc3MgKz0gY2xhbXBlZER0IC8gMC43O1xuICAgICAgICBpZiAoYy5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgICAgdGhpcy5jdXN0b21lcnMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgZW5kIG9mIHNoaWZ0IChNaWRuaWdodCAwMDowMClcbiAgICBpZiAodGhpcy5zaGlmdFRpbWVTZWMgPj0gdGhpcy5zaGlmdER1cmF0aW9uU2VjKSB7XG4gICAgICB0aGlzLmZpbmlzaFNoaWZ0KCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGNoYW5nZWQpIHtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoU2hpZnQoKTogdm9pZCB7XG4gICAgdGhpcy5zaGlmdFRpbWVTZWMgPSB0aGlzLnNoaWZ0RHVyYXRpb25TZWM7XG4gICAgdGhpcy5jdXN0b21lcnMgPSBbXTtcbiAgICB0aGlzLnBlbmdhbWVuLmFjdGl2ZSA9IGZhbHNlO1xuICAgIGlmICh0aGlzLnNoaWZ0RWFybmluZ3MgPj0gdGhpcy5kYWlseVRhcmdldCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnc2hvcCc7XG4gICAgICB0aGlzLmhhc0V4aXN0aW5nU2F2ZSA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd1cGdyYWRlJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NhdmUtcmVxdWVzdGVkJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NwaWxsJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc2hpZnQtZW5kZWQnLCB7IHdvbjogdGhpcy5zY3JlZW4gPT09ICdzaG9wJyB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIGdldFNuYXBzaG90KCk6IEdhbWVTbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogTWF0aC5yb3VuZCh0aGlzLnNoaWZ0RWFybmluZ3MpLFxuICAgICAgbGl2ZXM6IHRoaXMubGl2ZXMsXG4gICAgICBkYXk6IHRoaXMuZGF5LFxuICAgICAgY2FzaDogTWF0aC5yb3VuZCh0aGlzLmNhc2gpLFxuICAgICAgc2hpZnRFYXJuaW5nczogTWF0aC5yb3VuZCh0aGlzLnNoaWZ0RWFybmluZ3MpLFxuICAgICAgZGFpbHlUYXJnZXQ6IHRoaXMuZGFpbHlUYXJnZXQsXG4gICAgICBzaGlmdFRpbWVTZWM6IE1hdGgucm91bmQodGhpcy5zaGlmdFRpbWVTZWMgKiAxMCkgLyAxMCxcbiAgICAgIHNoaWZ0RHVyYXRpb25TZWM6IHRoaXMuc2hpZnREdXJhdGlvblNlYyxcbiAgICAgIGNvbWJvOiB0aGlzLmNvbWJvLFxuICAgICAgYm93bHNTZXJ2ZWRUb2RheTogdGhpcy5ib3dsc1NlcnZlZFRvZGF5LFxuICAgICAgYWN0aXZlU2xvdDogdGhpcy5hY3RpdmVTbG90LFxuICAgICAgY3VzdG9tZXJzQ291bnQ6IHRoaXMuY3VzdG9tZXJzLmZpbHRlcigoYykgPT4gYy5zdGF0ZSA9PT0gJ3dhaXRpbmcnIHx8IGMuc3RhdGUgPT09ICdlbnRlcmluZycpLmxlbmd0aCxcbiAgICAgIHBlbmdhbWVuQWN0aXZlOiB0aGlzLnBlbmdhbWVuLmFjdGl2ZSxcbiAgICAgIHVwZ3JhZGVzOiB7IC4uLnRoaXMudXBncmFkZXMgfSxcbiAgICAgIHBsYXllcjogeyB4OiAwLCB5OiAwIH0sXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IGRlbGV0ZVN0YXRlLCBsb2FkU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgREVGQVVMVF9VUEdSQURFUyB9IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB0eXBlIHsgU2F2ZURhdGEsIFVwZ3JhZGVMZXZlbHMgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgU0FWRV9LRVkgPSAnYmFrc29fam9namFfc2F2ZV92MSc7XG5jb25zdCBCRVNUX0tFWSA9ICdiYWtzb19qb2dqYV9iZXN0X3JwJztcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIGRheTogMSxcbiAgY2FzaDogMCxcbiAgdG90YWxCb3dsc1NlcnZlZDogMCxcbiAgdXBncmFkZXM6IHsgLi4uREVGQVVMVF9VUEdSQURFUyB9LFxufTtcblxuZnVuY3Rpb24gY2xhbXBJbnQodmFsOiB1bmtub3duLCBmYWxsYmFjazogbnVtYmVyLCBtaW4gPSAwLCBtYXggPSA5OTk5OTk5OSk6IG51bWJlciB7XG4gIGNvbnN0IG4gPSB0eXBlb2YgdmFsID09PSAnbnVtYmVyJyA/IHZhbCA6IE51bWJlcih2YWwpO1xuICBpZiAoIU51bWJlci5pc0Zpbml0ZShuKSkgcmV0dXJuIGZhbGxiYWNrO1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGguZmxvb3IobikpKTtcbn1cblxuZnVuY3Rpb24gaHlkcmF0ZVVwZ3JhZGVzKHJhdzogdW5rbm93bik6IFVwZ3JhZGVMZXZlbHMge1xuICBjb25zdCBvYmogPSByYXcgJiYgdHlwZW9mIHJhdyA9PT0gJ29iamVjdCcgPyAocmF3IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSA6IHt9O1xuICByZXR1cm4ge1xuICAgIHF1aWNrUG90OiBjbGFtcEludChvYmoucXVpY2tQb3QsIDAsIDAsIDIpLFxuICAgIGV4dHJhU3BhY2U6IGNsYW1wSW50KG9iai5leHRyYVNwYWNlLCAwLCAwLCAyKSxcbiAgICBwcmVtaXVtU3BpY2VzOiBjbGFtcEludChvYmoucHJlbWl1bVNwaWNlcywgMCwgMCwgMiksXG4gICAgam9namFMYW50ZXJuczogY2xhbXBJbnQob2JqLmpvZ2phTGFudGVybnMsIDAsIDAsIDIpLFxuICB9O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFJ1blNhdmUoKTogUHJvbWlzZTx7IHNhdmU6IFNhdmVEYXRhOyBoYXNFeGlzdGluZ1NhdmU6IGJvb2xlYW47IGJlc3RDYXNoOiBudW1iZXIgfT4ge1xuICBjb25zdCByYXcgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZURhdGEgfCBudWxsPihTQVZFX0tFWSwgbnVsbCk7XG4gIGNvbnN0IGJlc3RSYXcgPSBhd2FpdCBsb2FkU3RhdGU8bnVtYmVyPihCRVNUX0tFWSwgMCk7XG4gIGNvbnN0IGJlc3RDYXNoID0gY2xhbXBJbnQoYmVzdFJhdywgMCk7XG5cbiAgaWYgKCFyYXcgfHwgdHlwZW9mIHJhdyAhPT0gJ29iamVjdCcpIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2F2ZTogeyAuLi5ERUZBVUxUX1NBVkUsIHVwZ3JhZGVzOiB7IC4uLkRFRkFVTFRfVVBHUkFERVMgfSB9LFxuICAgICAgaGFzRXhpc3RpbmdTYXZlOiBmYWxzZSxcbiAgICAgIGJlc3RDYXNoLFxuICAgIH07XG4gIH1cblxuICBjb25zdCBoeWRyYXRlZDogU2F2ZURhdGEgPSB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBkYXk6IGNsYW1wSW50KHJhdy5kYXksIDEsIDEsIDk5OSksXG4gICAgY2FzaDogY2xhbXBJbnQocmF3LmNhc2gsIDAsIDApLFxuICAgIHRvdGFsQm93bHNTZXJ2ZWQ6IGNsYW1wSW50KHJhdy50b3RhbEJvd2xzU2VydmVkLCAwLCAwKSxcbiAgICB1cGdyYWRlczogaHlkcmF0ZVVwZ3JhZGVzKHJhdy51cGdyYWRlcyksXG4gIH07XG5cbiAgcmV0dXJuIHtcbiAgICBzYXZlOiBoeWRyYXRlZCxcbiAgICBoYXNFeGlzdGluZ1NhdmU6IGh5ZHJhdGVkLmRheSA+IDEgfHwgaHlkcmF0ZWQuY2FzaCA+IDAgfHwgaHlkcmF0ZWQudG90YWxCb3dsc1NlcnZlZCA+IDAsXG4gICAgYmVzdENhc2gsXG4gIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlUnVuUHJvZ3Jlc3Moc2F2ZTogU2F2ZURhdGEsIGJlc3RDYXNoOiBudW1iZXIpOiBQcm9taXNlPHZvaWQ+IHtcbiAgYXdhaXQgc2F2ZVN0YXRlKFNBVkVfS0VZLCBzYXZlKTtcbiAgYXdhaXQgc2F2ZVN0YXRlKEJFU1RfS0VZLCBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKGJlc3RDYXNoKSkpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY2xlYXJSdW5TYXZlKCk6IFByb21pc2U8dm9pZD4ge1xuICBhd2FpdCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiaW5kQXV0b1NhdmUoZ2V0U25hcHNob3Q6ICgpID0+IFNhdmVEYXRhKTogKCkgPT4gdm9pZCB7XG4gIHJldHVybiByZWdpc3RlckF1dG9TYXZlKCgpID0+IGdldFNuYXBzaG90KCksIHtcbiAgICBpbnRlcnZhbE1zOiAxMjAwMCxcbiAgICBrZXk6IFNBVkVfS0VZLFxuICB9KTtcbn1cbiIsICJpbXBvcnQge1xuICBJTkdSRURJRU5UUyxcbiAgSU5HUkVESUVOVF9NQVAsXG4gIFVQR1JBREVTLFxuICBmb3JtYXRSdXBpYWgsXG4gIGZvcm1hdFNoaWZ0Q2xvY2ssXG59IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB0eXBlIHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IEdhbWVDb250cm9sbGVyIH0gZnJvbSAnLi9zdGF0ZSc7XG5pbXBvcnQgdHlwZSB7IEJvd2xTdGF0ZSwgQ3VzdG9tZXJFbnRpdHkgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEdhbWVVSSB7XG4gIHByaXZhdGUgY3RybDogR2FtZUNvbnRyb2xsZXI7XG4gIHByaXZhdGUgYXVkaW86IEdhbWVBdWRpbztcblxuICAvLyBUb3AgSFVEXG4gIHByaXZhdGUgaHVkQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1iYXInKSE7XG4gIHByaXZhdGUgaHVkRGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kYXknKSE7XG4gIHByaXZhdGUgaHVkQ2xvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNsb2NrJykhO1xuICBwcml2YXRlIGh1ZFNoaWZ0UnAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNoaWZ0LXJwJykhO1xuICBwcml2YXRlIGh1ZFRhcmdldFJwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10YXJnZXQtcnAnKSE7XG4gIHByaXZhdGUgaHVkVGFyZ2V0QmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10YXJnZXQtYmFyJykhO1xuICBwcml2YXRlIGh1ZFRhcmdldFBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRhcmdldC1waWxsJykhO1xuICBwcml2YXRlIGh1ZENhc2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNhc2gnKSE7XG4gIHByaXZhdGUgY29tYm9CYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb21iby1iYWRnZScpITtcbiAgcHJpdmF0ZSBtdXNpY0JhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ211c2ljLWJhZGdlJykhO1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAvLyBTdGF0aW9uXG4gIHByaXZhdGUgc3RhdGlvblBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXRpb24tcGFuZWwnKSE7XG4gIHByaXZhdGUgYm93bFNsb3RzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm93bC1zbG90cycpITtcbiAgcHJpdmF0ZSBpbmdyZWRpZW50R3JpZEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luZ3JlZGllbnQtZ3JpZCcpITtcbiAgcHJpdmF0ZSBidG5LdWFoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1rdWFoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVHJhc2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRyYXNoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgLy8gQ3VzdG9tZXIgYnViYmxlc1xuICBwcml2YXRlIGJ1YmJsZXNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjdXN0b21lci1idWJibGVzJykhO1xuICBwcml2YXRlIGJ1YmJsZU5vZGVzID0gbmV3IE1hcDxudW1iZXIsIEhUTUxEaXZFbGVtZW50PigpO1xuXG4gIC8vIE92ZXJsYXlzXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ29udGludWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVCZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWJlc3QnKSE7XG5cbiAgcHJpdmF0ZSBzaG9wT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaG9wLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgc2hvcFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Nob3AtdGl0bGUnKSE7XG4gIHByaXZhdGUgc2hvcEVhcm5lZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaG9wLWVhcm5lZCcpITtcbiAgcHJpdmF0ZSBzaG9wQm93bHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2hvcC1ib3dscycpITtcbiAgcHJpdmF0ZSBzaG9wQ2FzaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaG9wLWNhc2gnKSE7XG4gIHByaXZhdGUgc2hvcEdyaWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2hvcC1ncmlkJykhO1xuICBwcml2YXRlIGJ0bk5leHREYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW5leHQtZGF5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBnYW1lT3Zlck92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBnb0RheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1kYXknKSE7XG4gIHByaXZhdGUgZ29FYXJuZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tZWFybmVkJykhO1xuICBwcml2YXRlIGdvVGFyZ2V0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXRhcmdldCcpITtcbiAgcHJpdmF0ZSBidG5SZXRyeURheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0cnktZGF5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTmV3R2FtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbmV3LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRvYXN0RWw6IEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJhZklkID0gMDtcblxuICBjb25zdHJ1Y3RvcihjdHJsOiBHYW1lQ29udHJvbGxlciwgYXVkaW86IEdhbWVBdWRpbykge1xuICAgIHRoaXMuY3RybCA9IGN0cmw7XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgLy8gRmxvYXRpbmcgdG9hc3Qgbm90aWZpY2F0aW9uXG4gICAgdGhpcy50b2FzdEVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgdGhpcy50b2FzdEVsLnN0eWxlLmNzc1RleHQgPVxuICAgICAgJ3Bvc2l0aW9uOmZpeGVkO3RvcDo1OHB4O2xlZnQ6NTAlO3RyYW5zZm9ybTp0cmFuc2xhdGVYKC01MCUpO3otaW5kZXg6NDA7cGFkZGluZzo2cHggMTJweDsnICtcbiAgICAgICdiYWNrZ3JvdW5kOnJnYmEoMjgsMTUsMTAsMC45Mik7Ym9yZGVyOjJweCBzb2xpZCAjZjRjNDQ1O2NvbG9yOiNmZmY2ZTA7Zm9udC1zaXplOjEycHg7JyArXG4gICAgICAnZm9udC1mYW1pbHk6U2lsa3NjcmVlbixtb25vc3BhY2U7cG9pbnRlci1ldmVudHM6bm9uZTtvcGFjaXR5OjA7dHJhbnNpdGlvbjpvcGFjaXR5IDAuMnMgZWFzZTt0ZXh0LWFsaWduOmNlbnRlcjsnO1xuICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQodGhpcy50b2FzdEVsKTtcblxuICAgIHRoaXMuYnVpbGRJbmdyZWRpZW50QnV0dG9ucygpO1xuICAgIHRoaXMuYmluZENvbnRyb2xzKCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgdGhpcy5zdGFydEZyYW1lTG9vcCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEluZ3JlZGllbnRCdXR0b25zKCk6IHZvaWQge1xuICAgIHRoaXMuaW5ncmVkaWVudEdyaWRFbC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGluZyBvZiBJTkdSRURJRU5UUykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGBpbmctYnRuIGNhdC0ke2luZy5jYXRlZ29yeX1gO1xuICAgICAgYnRuLmRhdGFzZXQuaW5nSWQgPSBpbmcuaWQ7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3BhbiBjbGFzcz1cImluZy1zd2F0Y2hcIiBzdHlsZT1cImJhY2tncm91bmQ6JHtpbmcuY29sb3VyfVwiPjwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJpbmctbmFtZVwiPiR7aW5nLm5hbWV9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLmN0cmwuYWRkSW5ncmVkaWVudChpbmcuaWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmluZ3JlZGllbnRHcmlkRWwuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRDb250cm9scygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5jdHJsLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Db250aW51ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuY3RybC5zdGFydFNoaWZ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkt1YWguYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmN0cmwubGFkbGVCcm90aCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UcmFzaC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuY3RybC50cmFzaEFjdGl2ZUJvd2woKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTRlggT0ZGJyA6ICdTRlggT04nO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5OZXh0RGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5jdHJsLm5leHREYXkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmV0cnlEYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmN0cmwucmV0cnlEYXkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTmV3R2FtZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuY3RybC5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmN0cmwub24oJ3N0YXRlLWNoYW5nZWQnLCAoKSA9PiB0aGlzLnN5bmNBbGwoKSk7XG4gICAgdGhpcy5jdHJsLm9uKCd0b2FzdCcsIChwYXlsb2FkOiB7IHRleHQ6IHN0cmluZzsgY29sb3VyPzogc3RyaW5nIH0pID0+IHtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KHBheWxvYWQudGV4dCwgcGF5bG9hZC5jb2xvdXIpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QodGV4dDogc3RyaW5nLCBjb2xvdXIgPSAnI2ZmZjZlMCcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0RWwudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHRoaXMudG9hc3RFbC5zdHlsZS5jb2xvciA9IGNvbG91cjtcbiAgICB0aGlzLnRvYXN0RWwuc3R5bGUub3BhY2l0eSA9ICcxJztcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEVsLnN0eWxlLm9wYWNpdHkgPSAnMCc7XG4gICAgfSwgMjAwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckJvd2xTdmcoYm93bDogQm93bFN0YXRlKTogc3RyaW5nIHtcbiAgICBpZiAoYm93bC5zcGlsbGVkKSB7XG4gICAgICByZXR1cm4gYFxuICAgICAgICA8c3ZnIHZpZXdCb3g9XCIwIDAgMzIgMzJcIiB3aWR0aD1cIjM4XCIgaGVpZ2h0PVwiMzhcIiBzaGFwZS1yZW5kZXJpbmc9XCJjcmlzcEVkZ2VzXCI+XG4gICAgICAgICAgPHJlY3QgeD1cIjRcIiB5PVwiMThcIiB3aWR0aD1cIjI0XCIgaGVpZ2h0PVwiOFwiIGZpbGw9XCIjYzc3OTJiXCIvPlxuICAgICAgICAgIDxyZWN0IHg9XCI4XCIgeT1cIjE1XCIgd2lkdGg9XCIxNlwiIGhlaWdodD1cIjRcIiBmaWxsPVwiI2UwOWEzZVwiLz5cbiAgICAgICAgICA8cmVjdCB4PVwiNlwiIHk9XCIyNFwiIHdpZHRoPVwiNlwiIGhlaWdodD1cIjNcIiBmaWxsPVwiI2IzNjUyMFwiLz5cbiAgICAgICAgICA8cmVjdCB4PVwiMTlcIiB5PVwiMjNcIiB3aWR0aD1cIjhcIiBoZWlnaHQ9XCI0XCIgZmlsbD1cIiNiMzY1MjBcIi8+XG4gICAgICAgICAgPHJlY3QgeD1cIjEyXCIgeT1cIjEyXCIgd2lkdGg9XCI4XCIgaGVpZ2h0PVwiNlwiIGZpbGw9XCIjZmZmN2U0XCIgc3Ryb2tlPVwiIzNiMjIxN1wiIHN0cm9rZS13aWR0aD1cIjFcIi8+XG4gICAgICAgIDwvc3ZnPmA7XG4gICAgfVxuXG4gICAgY29uc3QgaGFzTWllID0gYm93bC5pbmdyZWRpZW50cy5pbmNsdWRlcygnbWllX2t1bmluZycpO1xuICAgIGNvbnN0IGhhc0JpaHVuID0gYm93bC5pbmdyZWRpZW50cy5pbmNsdWRlcygnYmlodW4nKTtcbiAgICBjb25zdCBoYXNIYWx1cyA9IGJvd2wuaW5ncmVkaWVudHMuaW5jbHVkZXMoJ2Jha3NvX2hhbHVzJyk7XG4gICAgY29uc3QgaGFzVXJhdCA9IGJvd2wuaW5ncmVkaWVudHMuaW5jbHVkZXMoJ2Jha3NvX3VyYXQnKTtcbiAgICBjb25zdCBoYXNUZWx1ciA9IGJvd2wuaW5ncmVkaWVudHMuaW5jbHVkZXMoJ2Jha3NvX3RlbHVyJyk7XG4gICAgY29uc3QgaGFzVGFodSA9IGJvd2wuaW5ncmVkaWVudHMuaW5jbHVkZXMoJ3RhaHUnKTtcbiAgICBjb25zdCBoYXNQYW5nc2l0ID0gYm93bC5pbmdyZWRpZW50cy5pbmNsdWRlcygncGFuZ3NpdCcpO1xuICAgIGNvbnN0IGhhc1Nhd2kgPSBib3dsLmluZ3JlZGllbnRzLmluY2x1ZGVzKCdzYXl1cl9zYXdpJyk7XG4gICAgY29uc3QgaGFzQmF3YW5nID0gYm93bC5pbmdyZWRpZW50cy5pbmNsdWRlcygnYmF3YW5nX2dvcmVuZycpO1xuICAgIGNvbnN0IGhhc1NlbGVkcmkgPSBib3dsLmluZ3JlZGllbnRzLmluY2x1ZGVzKCdzZWxlZHJpJyk7XG4gICAgY29uc3QgaGFzU2FtYmFsID0gYm93bC5pbmdyZWRpZW50cy5pbmNsdWRlcygnc2FtYmFsJyk7XG4gICAgY29uc3QgaGFzS2VjYXAgPSBib3dsLmluZ3JlZGllbnRzLmluY2x1ZGVzKCdrZWNhcF9tYW5pcycpO1xuICAgIGNvbnN0IGhhc1NhdXMgPSBib3dsLmluZ3JlZGllbnRzLmluY2x1ZGVzKCdzYXVzJyk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPHN2ZyB2aWV3Qm94PVwiMCAwIDMyIDMyXCIgd2lkdGg9XCIzOFwiIGhlaWdodD1cIjM4XCIgc2hhcGUtcmVuZGVyaW5nPVwiY3Jpc3BFZGdlc1wiPlxuICAgICAgICA8IS0tIENlcmFtaWMgYm93bCAtLT5cbiAgICAgICAgPHJlY3QgeD1cIjRcIiB5PVwiMTZcIiB3aWR0aD1cIjI0XCIgaGVpZ2h0PVwiOFwiIGZpbGw9XCIjZmZmN2U0XCIvPlxuICAgICAgICA8cmVjdCB4PVwiNlwiIHk9XCIyNFwiIHdpZHRoPVwiMjBcIiBoZWlnaHQ9XCI0XCIgZmlsbD1cIiNlOGRjYzBcIi8+XG4gICAgICAgIDxyZWN0IHg9XCIxMFwiIHk9XCIyOFwiIHdpZHRoPVwiMTJcIiBoZWlnaHQ9XCIyXCIgZmlsbD1cIiNjOWJhYTBcIi8+XG4gICAgICAgIDxyZWN0IHg9XCI0XCIgeT1cIjE1XCIgd2lkdGg9XCIyNFwiIGhlaWdodD1cIjJcIiBmaWxsPVwiI2Q5NTczYlwiLz5cbiAgICAgICAgPCEtLSBCcm90aCAtLT5cbiAgICAgICAgJHtib3dsLmhhc0Jyb3RoID8gJzxyZWN0IHg9XCI2XCIgeT1cIjEyXCIgd2lkdGg9XCIyMFwiIGhlaWdodD1cIjRcIiBmaWxsPVwiI2UzOWQzYlwiLz4nIDogJyd9XG4gICAgICAgIDwhLS0gTm9vZGxlcyAtLT5cbiAgICAgICAgJHtoYXNNaWUgPyAnPHJlY3QgeD1cIjdcIiB5PVwiMTNcIiB3aWR0aD1cIjlcIiBoZWlnaHQ9XCIzXCIgZmlsbD1cIiNmNGM0NDVcIi8+JyA6ICcnfVxuICAgICAgICAke2hhc0JpaHVuID8gJzxyZWN0IHg9XCIxNlwiIHk9XCIxM1wiIHdpZHRoPVwiOVwiIGhlaWdodD1cIjNcIiBmaWxsPVwiI2Y3ZjJlM1wiLz4nIDogJyd9XG4gICAgICAgIDwhLS0gU2lkZXMgLS0+XG4gICAgICAgICR7aGFzU2F3aSA/ICc8cmVjdCB4PVwiNlwiIHk9XCIxMFwiIHdpZHRoPVwiNlwiIGhlaWdodD1cIjRcIiBmaWxsPVwiIzU5YjU1Y1wiLz4nIDogJyd9XG4gICAgICAgICR7aGFzVGFodSA/ICc8cmVjdCB4PVwiMjBcIiB5PVwiMTBcIiB3aWR0aD1cIjVcIiBoZWlnaHQ9XCI0XCIgZmlsbD1cIiNlNmJlN2FcIi8+JyA6ICcnfVxuICAgICAgICAke2hhc1BhbmdzaXQgPyAnPHJlY3QgeD1cIjEzXCIgeT1cIjlcIiB3aWR0aD1cIjZcIiBoZWlnaHQ9XCI0XCIgZmlsbD1cIiNlOGEyM2NcIi8+JyA6ICcnfVxuICAgICAgICA8IS0tIE1lYXRiYWxsIC0tPlxuICAgICAgICAke2hhc0hhbHVzID8gJzxyZWN0IHg9XCIxMlwiIHk9XCIxMVwiIHdpZHRoPVwiNlwiIGhlaWdodD1cIjVcIiBmaWxsPVwiI2I4OGM2Y1wiLz4nIDogJyd9XG4gICAgICAgICR7aGFzVXJhdCA/ICc8cmVjdCB4PVwiMTFcIiB5PVwiMTFcIiB3aWR0aD1cIjdcIiBoZWlnaHQ9XCI1XCIgZmlsbD1cIiM5NDYyNDZcIi8+JyA6ICcnfVxuICAgICAgICAke2hhc1RlbHVyID8gJzxyZWN0IHg9XCIxMVwiIHk9XCIxMFwiIHdpZHRoPVwiOFwiIGhlaWdodD1cIjZcIiBmaWxsPVwiI2Q5OWI1MlwiLz48cmVjdCB4PVwiMTRcIiB5PVwiMTJcIiB3aWR0aD1cIjJcIiBoZWlnaHQ9XCIyXCIgZmlsbD1cIiNmZmQ5NjZcIi8+JyA6ICcnfVxuICAgICAgICA8IS0tIFRvcHBpbmdzICYgQ29uZGltZW50cyAtLT5cbiAgICAgICAgJHtoYXNCYXdhbmcgPyAnPHJlY3QgeD1cIjEwXCIgeT1cIjEwXCIgd2lkdGg9XCIzXCIgaGVpZ2h0PVwiMlwiIGZpbGw9XCIjOGY0YzE5XCIvPjxyZWN0IHg9XCIxOFwiIHk9XCIxMVwiIHdpZHRoPVwiM1wiIGhlaWdodD1cIjJcIiBmaWxsPVwiIzhmNGMxOVwiLz4nIDogJyd9XG4gICAgICAgICR7aGFzU2VsZWRyaSA/ICc8cmVjdCB4PVwiMTVcIiB5PVwiMTBcIiB3aWR0aD1cIjNcIiBoZWlnaHQ9XCIyXCIgZmlsbD1cIiM4OWQ0NWRcIi8+JyA6ICcnfVxuICAgICAgICAke2hhc1NhbWJhbCA/ICc8cmVjdCB4PVwiOFwiIHk9XCIxMlwiIHdpZHRoPVwiM1wiIGhlaWdodD1cIjJcIiBmaWxsPVwiI2Q5MzgyOVwiLz4nIDogJyd9XG4gICAgICAgICR7aGFzS2VjYXAgPyAnPHJlY3QgeD1cIjIxXCIgeT1cIjEyXCIgd2lkdGg9XCIzXCIgaGVpZ2h0PVwiMlwiIGZpbGw9XCIjM2QyMjE5XCIvPicgOiAnJ31cbiAgICAgICAgJHtoYXNTYXVzID8gJzxyZWN0IHg9XCIxNVwiIHk9XCIxM1wiIHdpZHRoPVwiM1wiIGhlaWdodD1cIjJcIiBmaWxsPVwiI2U2NTgzNVwiLz4nIDogJyd9XG4gICAgICA8L3N2Zz5gO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCb3dsU2xvdHMoKTogdm9pZCB7XG4gICAgdGhpcy5ib3dsU2xvdHNFbC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGJvd2wgb2YgdGhpcy5jdHJsLmJvd2xzKSB7XG4gICAgICBjb25zdCBzbG90ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBzbG90LmNsYXNzTmFtZSA9IGBib3dsLXNsb3Qke2Jvd2wuc2xvdEluZGV4ID09PSB0aGlzLmN0cmwuYWN0aXZlU2xvdCA/ICcgYWN0aXZlJyA6ICcnfSR7Ym93bC5zcGlsbGVkID8gJyBzcGlsbGVkJyA6ICcnfWA7XG5cbiAgICAgIGxldCBzdGF0dXNIdG1sID0gJyc7XG4gICAgICBpZiAoYm93bC5zcGlsbGVkKSB7XG4gICAgICAgIHN0YXR1c0h0bWwgPSBgPGRpdiBjbGFzcz1cInNwaWxsLWJhbm5lclwiPlNQSUxMISBUQVAgVE8gV0lQRSAoJHtib3dsLnNwaWxsVGFwc0xlZnR9KTwvZGl2PmA7XG4gICAgICB9IGVsc2UgaWYgKGJvd2wuaXNMYWRsaW5nKSB7XG4gICAgICAgIGNvbnN0IHBjdCA9IE1hdGgucm91bmQoYm93bC5sYWRsaW5nUHJvZ3Jlc3MgKiAxMDApO1xuICAgICAgICBzdGF0dXNIdG1sID0gYFxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTBweDtjb2xvcjojZmZkMjZiO1wiPlBvdXJpbmcgS3VhaC4uLjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJsYWRsZS1iYXItYmdcIj48ZGl2IGNsYXNzPVwibGFkbGUtYmFyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7cGN0fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0gZWxzZSBpZiAoYm93bC5pbmdyZWRpZW50cy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgc3RhdHVzSHRtbCA9IGA8ZGl2IGNsYXNzPVwiYm93bC1jb250ZW50c1wiPkVtcHR5IGJvd2wgXHUyMDE0IHRhcCBpbmdyZWRpZW50czwvZGl2PmA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBjaGlwcyA9IGJvd2wuaW5ncmVkaWVudHNcbiAgICAgICAgICAubWFwKChpZCkgPT4gYDxzcGFuIGNsYXNzPVwiYm93bC1jaGlwXCI+JHtJTkdSRURJRU5UX01BUFtpZF0uc2hvcnROYW1lfTwvc3Bhbj5gKVxuICAgICAgICAgIC5qb2luKCcnKTtcbiAgICAgICAgY29uc3QgYnJvdGhDaGlwID0gYm93bC5oYXNCcm90aFxuICAgICAgICAgID8gYDxzcGFuIGNsYXNzPVwiYm93bC1jaGlwXCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiNiODY1MTY7Ym9yZGVyLWNvbG9yOiNmZmQyNmI7XCI+K0t1YWg8L3NwYW4+YFxuICAgICAgICAgIDogYDxzcGFuIGNsYXNzPVwiYm93bC1jaGlwXCIgc3R5bGU9XCJib3JkZXItc3R5bGU6ZGFzaGVkO29wYWNpdHk6MC43O1wiPk5lZWRzIEt1YWg8L3NwYW4+YDtcbiAgICAgICAgc3RhdHVzSHRtbCA9IGA8ZGl2IGNsYXNzPVwiYm93bC1jb250ZW50c1wiPiR7Y2hpcHN9JHticm90aENoaXB9PC9kaXY+YDtcbiAgICAgIH1cblxuICAgICAgc2xvdC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJib3dsLXZpc3VhbFwiPiR7dGhpcy5yZW5kZXJCb3dsU3ZnKGJvd2wpfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYm93bC1pbmZvXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImJvd2wtdGl0bGUtcm93XCI+XG4gICAgICAgICAgICA8c3Bhbj5CT1dMICMke2Jvd2wuc2xvdEluZGV4ICsgMX08L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj4ke2Jvd2wuaGFzQnJvdGggPyAnUkVBRFknIDogJyd9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICR7c3RhdHVzSHRtbH1cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuXG4gICAgICBzbG90LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuY3RybC5zZWxlY3RTbG90KGJvd2wuc2xvdEluZGV4KTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5ib3dsU2xvdHNFbC5hcHBlbmRDaGlsZChzbG90KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNJbmdyZWRpZW50SGlnaGxpZ2h0cygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVCb3dsID0gdGhpcy5jdHJsLmJvd2xzW3RoaXMuY3RybC5hY3RpdmVTbG90XTtcbiAgICBjb25zdCBidXR0b25zID0gdGhpcy5pbmdyZWRpZW50R3JpZEVsLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuaW5nLWJ0bicpO1xuICAgIGJ1dHRvbnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBjb25zdCBpZCA9IGJ0bi5kYXRhc2V0LmluZ0lkIGFzIGFueTtcbiAgICAgIGNvbnN0IGluQm93bCA9IEJvb2xlYW4oYWN0aXZlQm93bCAmJiAhYWN0aXZlQm93bC5zcGlsbGVkICYmIGFjdGl2ZUJvd2wuaW5ncmVkaWVudHMuaW5jbHVkZXMoaWQpKTtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdpbi1ib3dsJywgaW5Cb3dsKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bkt1YWguY2xhc3NMaXN0LnRvZ2dsZSgnbGFkbGluZycsIEJvb2xlYW4oYWN0aXZlQm93bD8uaXNMYWRsaW5nKSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNob3AoKTogdm9pZCB7XG4gICAgdGhpcy5zaG9wVGl0bGUudGV4dENvbnRlbnQgPSBgREFZICR7dGhpcy5jdHJsLmRheX0gQ09NUExFVEUhYDtcbiAgICB0aGlzLnNob3BFYXJuZWQudGV4dENvbnRlbnQgPSBmb3JtYXRSdXBpYWgodGhpcy5jdHJsLnNoaWZ0RWFybmluZ3MpO1xuICAgIHRoaXMuc2hvcEJvd2xzLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuY3RybC5ib3dsc1NlcnZlZFRvZGF5KTtcbiAgICB0aGlzLnNob3BDYXNoLnRleHRDb250ZW50ID0gZm9ybWF0UnVwaWFoKHRoaXMuY3RybC5jYXNoKTtcblxuICAgIHRoaXMuc2hvcEdyaWQuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCB1cCBvZiBVUEdSQURFUykge1xuICAgICAgY29uc3QgbHZsID0gdGhpcy5jdHJsLnVwZ3JhZGVzW3VwLmlkXTtcbiAgICAgIGNvbnN0IG1heGVkID0gbHZsID49IHVwLm1heExldmVsO1xuICAgICAgY29uc3QgY29zdCA9IG1heGVkID8gMCA6IHVwLmNvc3RzW2x2bF07XG4gICAgICBjb25zdCBjYW5BZmZvcmQgPSAhbWF4ZWQgJiYgdGhpcy5jdHJsLmNhc2ggPj0gY29zdDtcblxuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSAnc2hvcC1pdGVtJztcbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzaG9wLWl0ZW0taGVhZFwiPlxuICAgICAgICAgICAgPHNwYW4+JHt1cC5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic2hvcC1sdmxcIj5MdiAke2x2bH0vJHt1cC5tYXhMZXZlbH08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNob3AtZGVzY1wiPiR7dXAuZGVzY3JpcHRpb259PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2hvcC1idXktYnRuXCIgdHlwZT1cImJ1dHRvblwiICR7IWNhbkFmZm9yZCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgJHttYXhlZCA/ICdNQVhFRCBPVVQnIDogYEJVWSAke2Zvcm1hdFJ1cGlhaChjb3N0KX1gfVxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIGA7XG4gICAgICBjb25zdCBidG4gPSBjYXJkLnF1ZXJ5U2VsZWN0b3IoJ2J1dHRvbicpITtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLmN0cmwuYnV5VXBncmFkZSh1cC5pZCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuc2hvcEdyaWQuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuICB9XG5cbiAgc3luY0FsbCgpOiB2b2lkIHtcbiAgICBjb25zdCBzY3JlZW4gPSB0aGlzLmN0cmwuc2NyZWVuO1xuICAgIHRoaXMuaHVkQmFyLmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBzY3JlZW4gPT09ICdwbGF5aW5nJyk7XG4gICAgdGhpcy5zdGF0aW9uUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNjcmVlbiA9PT0gJ3BsYXlpbmcnKTtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc2NyZWVuID09PSAndGl0bGUnKTtcbiAgICB0aGlzLnNob3BPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBzY3JlZW4gPT09ICdzaG9wJyk7XG4gICAgdGhpcy5nYW1lT3Zlck92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNjcmVlbiA9PT0gJ2dhbWVvdmVyJyk7XG5cbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdTRlggT0ZGJyA6ICdTRlggT04nO1xuXG4gICAgaWYgKHNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgaWYgKHRoaXMuY3RybC5oYXNFeGlzdGluZ1NhdmUpIHtcbiAgICAgICAgdGhpcy5idG5Db250aW51ZS5zdHlsZS5kaXNwbGF5ID0gJ2lubGluZS1ibG9jayc7XG4gICAgICAgIHRoaXMuYnRuQ29udGludWUudGV4dENvbnRlbnQgPSBgQ09OVElOVUUgREFZICR7dGhpcy5jdHJsLmRheX1gO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5idG5Db250aW51ZS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgICAgfVxuICAgICAgdGhpcy50aXRsZUJlc3QudGV4dENvbnRlbnQgPVxuICAgICAgICB0aGlzLmN0cmwuYmVzdENhc2ggPiAwID8gYEJlc3QgQ2FzaCBSZXNlcnZlOiAke2Zvcm1hdFJ1cGlhaCh0aGlzLmN0cmwuYmVzdENhc2gpfWAgOiAnJztcbiAgICAgIHRoaXMuY2xlYXJCdWJibGVzKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHNjcmVlbiA9PT0gJ3Nob3AnKSB7XG4gICAgICB0aGlzLnJlbmRlclNob3AoKTtcbiAgICAgIHRoaXMuY2xlYXJCdWJibGVzKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5nb0RheS50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLmN0cmwuZGF5KTtcbiAgICAgIHRoaXMuZ29FYXJuZWQudGV4dENvbnRlbnQgPSBmb3JtYXRSdXBpYWgodGhpcy5jdHJsLnNoaWZ0RWFybmluZ3MpO1xuICAgICAgdGhpcy5nb1RhcmdldC50ZXh0Q29udGVudCA9IGZvcm1hdFJ1cGlhaCh0aGlzLmN0cmwuZGFpbHlUYXJnZXQpO1xuICAgICAgdGhpcy5jbGVhckJ1YmJsZXMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQbGF5aW5nIEhVRFxuICAgIHRoaXMuaHVkRGF5LnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuY3RybC5kYXkpO1xuICAgIHRoaXMuaHVkU2hpZnRScC50ZXh0Q29udGVudCA9IGZvcm1hdFJ1cGlhaCh0aGlzLmN0cmwuc2hpZnRFYXJuaW5ncyk7XG4gICAgdGhpcy5odWRUYXJnZXRScC50ZXh0Q29udGVudCA9IGZvcm1hdFJ1cGlhaCh0aGlzLmN0cmwuZGFpbHlUYXJnZXQpO1xuICAgIHRoaXMuaHVkQ2FzaC50ZXh0Q29udGVudCA9IGZvcm1hdFJ1cGlhaCh0aGlzLmN0cmwuY2FzaCk7XG5cbiAgICBjb25zdCBwY3QgPSBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoKHRoaXMuY3RybC5zaGlmdEVhcm5pbmdzIC8gTWF0aC5tYXgoMSwgdGhpcy5jdHJsLmRhaWx5VGFyZ2V0KSkgKiAxMDApKTtcbiAgICB0aGlzLmh1ZFRhcmdldEJhci5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICB0aGlzLmh1ZFRhcmdldFBpbGwuY2xhc3NMaXN0LnRvZ2dsZSgndGFyZ2V0LW1ldCcsIHRoaXMuY3RybC5zaGlmdEVhcm5pbmdzID49IHRoaXMuY3RybC5kYWlseVRhcmdldCk7XG5cbiAgICB0aGlzLmNvbWJvQmFkZ2UuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHRoaXMuY3RybC5jb21ibyA+PSAyKTtcbiAgICB0aGlzLmNvbWJvQmFkZ2UudGV4dENvbnRlbnQgPSBgQ09NQk8geCR7dGhpcy5jdHJsLmdldENvbWJvTXVsdGlwbGllcigpLnRvRml4ZWQoMikucmVwbGFjZSgvXFwuMDAkLywgJy4wJyl9YDtcblxuICAgIHRoaXMubXVzaWNCYWRnZS5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgdGhpcy5jdHJsLnBlbmdhbWVuLmFjdGl2ZSk7XG5cbiAgICB0aGlzLnJlbmRlckJvd2xTbG90cygpO1xuICAgIHRoaXMuc3luY0luZ3JlZGllbnRIaWdobGlnaHRzKCk7XG4gIH1cblxuICBwcml2YXRlIGNsZWFyQnViYmxlcygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5idWJibGVOb2Rlcy52YWx1ZXMoKSkge1xuICAgICAgbm9kZS5yZW1vdmUoKTtcbiAgICB9XG4gICAgdGhpcy5idWJibGVOb2Rlcy5jbGVhcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQ3VzdG9tZXJCdWJibGVzRnJhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY3RybC5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgaWYgKHRoaXMuYnViYmxlTm9kZXMuc2l6ZSA+IDApIHRoaXMuY2xlYXJCdWJibGVzKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHNoaWZ0IGNsb2NrIHNtb290aGx5XG4gICAgdGhpcy5odWRDbG9jay50ZXh0Q29udGVudCA9IGZvcm1hdFNoaWZ0Q2xvY2sodGhpcy5jdHJsLnNoaWZ0VGltZVNlYywgdGhpcy5jdHJsLnNoaWZ0RHVyYXRpb25TZWMpO1xuXG4gICAgLy8gVXBkYXRlIGxhZGxpbmcgYmFyIHNtb290aGx5IGlmIGFjdGl2ZVxuICAgIGNvbnN0IGFjdGl2ZUxhZGxpbmcgPSB0aGlzLmN0cmwuYm93bHMuc29tZSgoYikgPT4gYi5pc0xhZGxpbmcpO1xuICAgIGlmIChhY3RpdmVMYWRsaW5nKSB7XG4gICAgICBjb25zdCBmaWxscyA9IHRoaXMuYm93bFNsb3RzRWwucXVlcnlTZWxlY3RvckFsbDxIVE1MRGl2RWxlbWVudD4oJy5sYWRsZS1iYXItZmlsbCcpO1xuICAgICAgbGV0IGZpbGxJZHggPSAwO1xuICAgICAgZm9yIChjb25zdCBiIG9mIHRoaXMuY3RybC5ib3dscykge1xuICAgICAgICBpZiAoYi5pc0xhZGxpbmcgJiYgZmlsbHNbZmlsbElkeF0pIHtcbiAgICAgICAgICBmaWxsc1tmaWxsSWR4XS5zdHlsZS53aWR0aCA9IGAke01hdGgucm91bmQoYi5sYWRsaW5nUHJvZ3Jlc3MgKiAxMDApfSVgO1xuICAgICAgICAgIGZpbGxJZHgrKztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHdhaXRpbmcgPSB0aGlzLmN0cmwuY3VzdG9tZXJzLmZpbHRlcigoYykgPT4gYy5zdGF0ZSA9PT0gJ3dhaXRpbmcnKTtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0KHdhaXRpbmcubWFwKChjKSA9PiBjLmlkKSk7XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgbm9kZV0gb2YgdGhpcy5idWJibGVOb2Rlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgbm9kZS5yZW1vdmUoKTtcbiAgICAgICAgdGhpcy5idWJibGVOb2Rlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGFjdGl2ZUJvd2wgPSB0aGlzLmN0cmwuYm93bHNbdGhpcy5jdHJsLmFjdGl2ZVNsb3RdO1xuXG4gICAgZm9yIChjb25zdCBjIG9mIHdhaXRpbmcpIHtcbiAgICAgIGxldCBub2RlID0gdGhpcy5idWJibGVOb2Rlcy5nZXQoYy5pZCk7XG4gICAgICBpZiAoIW5vZGUpIHtcbiAgICAgICAgbm9kZSA9IHRoaXMuY3JlYXRlT3JkZXJCdWJibGUoYyk7XG4gICAgICAgIHRoaXMuYnViYmxlc0VsLmFwcGVuZENoaWxkKG5vZGUpO1xuICAgICAgICB0aGlzLmJ1YmJsZU5vZGVzLnNldChjLmlkLCBub2RlKTtcbiAgICAgIH1cblxuICAgICAgLy8gUG9zaXRpb24gYWJvdmUgY3VzdG9tZXIgc3ByaXRlLCBjbGFtcGVkIHNhZmVseSBpbnNpZGUgdmlld3BvcnQgYW5kIGJlbG93IHRoZSB0b3AgSFVEIGJhclxuICAgICAgY29uc3QgY2xhbXBlZFggPSBNYXRoLm1heCg4OCwgTWF0aC5taW4od2luZG93LmlubmVyV2lkdGggLSA4OCwgYy5zY3JlZW5YKSk7XG4gICAgICBjb25zdCBodWRCb3R0b20gPSB0aGlzLmh1ZEJhci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS5ib3R0b20gfHwgNDg7XG4gICAgICBjb25zdCBidWJibGVIID0gbm9kZS5vZmZzZXRIZWlnaHQgfHwgODg7XG4gICAgICBjb25zdCBtaW5Cb3R0b21ZID0gaHVkQm90dG9tICsgYnViYmxlSCArIDg7XG4gICAgICBjb25zdCBjbGFtcGVkWSA9IE1hdGgubWF4KG1pbkJvdHRvbVksIGMuc2NyZWVuWSk7XG4gICAgICBub2RlLnN0eWxlLmxlZnQgPSBgJHtjbGFtcGVkWH1weGA7XG4gICAgICBub2RlLnN0eWxlLnRvcCA9IGAke2NsYW1wZWRZfXB4YDtcblxuICAgICAgLy8gSGlnaGxpZ2h0IGlmIGFueSBib3dsIG1hdGNoZXMgdGhpcyBvcmRlclxuICAgICAgY29uc3QgcmVhZHlNYXRjaCA9IHRoaXMuY3RybC5ib3dscy5zb21lKChiKSA9PiB0aGlzLmN0cmwuZG9lc0Jvd2xNYXRjaE9yZGVyKGIsIGMub3JkZXIpKTtcbiAgICAgIG5vZGUuY2xhc3NMaXN0LnRvZ2dsZSgnbWF0Y2gtcmVhZHknLCByZWFkeU1hdGNoKTtcblxuICAgICAgLy8gSGlnaGxpZ2h0IGluZGl2aWR1YWwgbWF0Y2hlZCB0YWdzIGFnYWluc3QgYWN0aXZlIGJvd2xcbiAgICAgIGNvbnN0IHRhZ3MgPSBub2RlLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTFNwYW5FbGVtZW50PignLm9iLXRhZycpO1xuICAgICAgdGFncy5mb3JFYWNoKCh0YWcpID0+IHtcbiAgICAgICAgY29uc3QgcmVxSWQgPSB0YWcuZGF0YXNldC5yZXFJZDtcbiAgICAgICAgaWYgKHJlcUlkID09PSAna3VhaCcpIHtcbiAgICAgICAgICB0YWcuY2xhc3NMaXN0LnRvZ2dsZSgnZG9uZScsIEJvb2xlYW4oYWN0aXZlQm93bD8uaGFzQnJvdGgpKTtcbiAgICAgICAgfSBlbHNlIGlmIChyZXFJZCkge1xuICAgICAgICAgIHRhZy5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgQm9vbGVhbihhY3RpdmVCb3dsICYmIGFjdGl2ZUJvd2wuaW5ncmVkaWVudHMuaW5jbHVkZXMocmVxSWQgYXMgYW55KSkpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgLy8gUGF0aWVuY2UgYmFyXG4gICAgICBjb25zdCByYXRpbyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIGMucGF0aWVuY2UgLyBNYXRoLm1heCgxLCBjLm1heFBhdGllbmNlKSkpO1xuICAgICAgY29uc3QgZmlsbCA9IG5vZGUucXVlcnlTZWxlY3RvcjxIVE1MRGl2RWxlbWVudD4oJy5vYi1wYXRpZW5jZS1maWxsJykhO1xuICAgICAgZmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgucm91bmQocmF0aW8gKiAxMDApfSVgO1xuICAgICAgZmlsbC5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgICByYXRpbyA+IDAuNSA/ICcjNGZiMzVkJyA6IHJhdGlvID4gMC4yNSA/ICcjZjRiOTQyJyA6ICcjZDk0ODNiJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZU9yZGVyQnViYmxlKGM6IEN1c3RvbWVyRW50aXR5KTogSFRNTERpdkVsZW1lbnQge1xuICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZWwuY2xhc3NOYW1lID0gJ29yZGVyLWJ1YmJsZSc7XG5cbiAgICBjb25zdCByZXFJZHMgPSB0aGlzLmN0cmwuZ2V0UmVxdWlyZWRJbmdyZWRpZW50cyhjLm9yZGVyKTtcbiAgICBjb25zdCB0YWdzSHRtbCA9IHJlcUlkc1xuICAgICAgLm1hcCgoaWQpID0+IHtcbiAgICAgICAgY29uc3QgZGVmID0gSU5HUkVESUVOVF9NQVBbaWRdO1xuICAgICAgICByZXR1cm4gYDxzcGFuIGNsYXNzPVwib2ItdGFnXCIgZGF0YS1yZXEtaWQ9XCIke2lkfVwiPjxzcGFuIGNsYXNzPVwib2ItZG90XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7ZGVmLmNvbG91cn1cIj48L3NwYW4+JHtkZWYuc2hvcnROYW1lfTwvc3Bhbj5gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIGVsLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJvYi1oZWFkZXJcIj5cbiAgICAgICAgPHNwYW4+JHtjLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJvYi1zZXJ2ZS1oaW50XCI+VEFQIFRPIFNFUlZFPC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwib2ItdGFnc1wiPlxuICAgICAgICAke3RhZ3NIdG1sfVxuICAgICAgICA8c3BhbiBjbGFzcz1cIm9iLXRhZ1wiIGRhdGEtcmVxLWlkPVwia3VhaFwiPjxzcGFuIGNsYXNzPVwib2ItZG90XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiNlMzlkM2JcIj48L3NwYW4+S3VhaDwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cIm9iLXBhdGllbmNlLWJnXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJvYi1wYXRpZW5jZS1maWxsXCIgc3R5bGU9XCJ3aWR0aDoxMDAlXCI+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXYpID0+IHtcbiAgICAgIGV2LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5jdHJsLnNlcnZlQ3VzdG9tZXIoYy5pZCk7XG4gICAgfSk7XG5cbiAgICByZXR1cm4gZWw7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0RnJhbWVMb29wKCk6IHZvaWQge1xuICAgIGNvbnN0IHRpY2sgPSAoKSA9PiB7XG4gICAgICB0aGlzLnN5bmNDdXN0b21lckJ1YmJsZXNGcmFtZSgpO1xuICAgICAgdGhpcy5yYWZJZCA9IHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gICAgfTtcbiAgICB0aGlzLnJhZklkID0gd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgd2luZG93LmNhbmNlbEFuaW1hdGlvbkZyYW1lKHRoaXMucmFmSWQpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFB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
