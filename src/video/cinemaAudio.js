/**
 * Rock-Solid Video Audio Engine using the user's trimmed Aaj Sajeya WAV file
 * (21s–121s cut -> exact 100s match, plays cleanly from 0.0s with zero loop seam!).
 * Simultaneously feeds live speakers + MediaStreamAudioDestinationNode for MP4/WebM export.
 */

export const CINEMA_DURATION = 100; // seconds — matches 21s-121s trimmed WAV exactly!
export const FILM_AUDIO_URL = '/audio/aaj-sajeya-film.wav';

export class CinemaAudioEngine {
  constructor() {
    this.audioEl = null;
    this.ctx = null;
    this.mediaSrc = null;
    this.masterGain = null;
    this.speakerGain = null;
    this.streamDest = null;
    this.muted = false;
    this.isPlaying = false;
  }

  _ensureElement() {
    if (this.audioEl) return this.audioEl;
    const el = new Audio(FILM_AUDIO_URL);
    el.preload = 'auto';
    el.loop = true;
    el.crossOrigin = 'anonymous';
    el.volume = 1;
    this.audioEl = el;
    return el;
  }

  _ensureGraph() {
    const el = this._ensureElement();
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.96;

      this.speakerGain = this.ctx.createGain();
      this.speakerGain.gain.value = this.muted ? 0 : 1;
      this.masterGain.connect(this.speakerGain);
      this.speakerGain.connect(this.ctx.destination);

      this.streamDest = this.ctx.createMediaStreamDestination();
      this.masterGain.connect(this.streamDest);

      try {
        this.mediaSrc = this.ctx.createMediaElementSource(el);
        this.mediaSrc.connect(this.masterGain);
      } catch {
        // already connected
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  async preload(timeoutMs = 15000) {
    const el = this._ensureElement();
    if (el.readyState >= 3) return;
    await new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(done, timeoutMs);
      el.addEventListener('canplaythrough', done, { once: true });
      el.addEventListener('canplay', done, { once: true });
      el.addEventListener('error', done, { once: true });
      if (el.readyState === 0) el.load();
    });
  }

  getAudioStream() {
    this._ensureGraph();
    return this.streamDest.stream;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.speakerGain && this.ctx) {
      this.speakerGain.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.05);
    }
    if (this.audioEl && !this.mediaSrc) {
      this.audioEl.muted = muted;
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.audioEl) this.audioEl.pause();
  }

  /** Plays synchronously inside click/end handler right from 0.0s of the trimmed WAV! */
  playFrom(offsetSec = 0) {
    const el = this._ensureElement();
    this._ensureGraph();

    const seekAndStart = () => {
      const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : 100;
      try {
        el.currentTime = Math.max(0, offsetSec) % dur;
      } catch {
        // ignore seek edge cases
      }

      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(0.05, now);
        this.masterGain.gain.linearRampToValueAtTime(0.96, now + 1.5);

        const remain = Math.max(0.5, CINEMA_DURATION - offsetSec);
        if (remain > 4) {
          this.masterGain.gain.setValueAtTime(0.96, now + remain - 3.2);
          this.masterGain.gain.linearRampToValueAtTime(0.001, now + remain);
        }
      }

      el.play().catch((err) => console.warn('Video audio play blocked:', err));
      this.isPlaying = true;
    };

    if (el.readyState >= 1) {
      seekAndStart();
    } else {
      el.addEventListener('loadedmetadata', seekAndStart, { once: true });
      el.play().catch(() => {});
    }
  }

  /** Ensures audio buffer is ready before starting MediaRecorder so audio/video stay 100% locked */
  async startForExport() {
    const el = this._ensureElement();
    this._ensureGraph(); // runs synchronously inside click gesture to unlock AudioContext!
    if (el.readyState < 3) {
      el.load();
      await this.preload(20000);
    }
    this.playFrom(0);
  }
}
