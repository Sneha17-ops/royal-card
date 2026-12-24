/**
 * Royal Wedding Card Audio Engine.
 * Plays ONLY Vakratunda Mahakaya (Lord Ganesha song) — Aaj Sajeya & Shehnai completely removed!
 * Notifies subscribers when the Ganesha track ends so the Wedding Video option unlocks right after.
 */

const TRACK_GANESHA = '/audio/vakratunda-mahakaya.mp3';

class GaneshaAudioEngine {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.ended = false;
    this.listeners = new Set();
    this.endedListeners = new Set();
  }

  _ensureAudio() {
    if (this.audio) return this.audio;
    const el = new Audio(TRACK_GANESHA);
    el.preload = 'auto';
    el.loop = false;
    el.volume = 0.92;

    el.addEventListener('play', () => {
      this.isPlaying = true;
      this.ended = false;
      this.notify();
    });

    el.addEventListener('pause', () => {
      if (el.ended) return;
      this.isPlaying = false;
      this.notify();
    });

    el.addEventListener('ended', () => {
      this.isPlaying = false;
      this.ended = true;
      this.notify();
      for (const fn of this.endedListeners) fn();
    });

    this.audio = el;
    return el;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  subscribeEnded(fn) {
    this.endedListeners.add(fn);
    return () => this.endedListeners.delete(fn);
  }

  notify() {
    for (const fn of this.listeners) fn(this.isPlaying);
  }

  play() {
    const el = this._ensureAudio();
    this.isPlaying = true;
    el.play().catch(() => {
      this.isPlaying = false;
      this.notify();
    });
    this.notify();
  }

  playFromStart() {
    const el = this._ensureAudio();
    this.ended = false;
    try {
      el.currentTime = 0;
    } catch {
      // ignore seek edge cases
    }
    this.isPlaying = true;
    el.play().catch(() => {
      this.isPlaying = false;
      this.notify();
    });
    this.notify();
  }

  pause() {
    this.isPlaying = false;
    if (this.audio) this.audio.pause();
    this.notify();
  }

  toggle() {
    if (this.isPlaying) this.pause();
    else this.play();
    return this.isPlaying;
  }

  getCurrentTitle() {
    return '';
  }

  playPageTurn() {}
  playCelebrationFlourish() {}
  playTempleBell() {}
}

export const shehnaiEngine = new GaneshaAudioEngine();
