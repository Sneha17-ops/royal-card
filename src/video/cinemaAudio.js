/**
 * Rock-Solid Video Audio Engine using a real HTMLAudioElement for instant playback
 * synced cleanly to "Din Shagna Da" main chorus lines (~38s mark)!
 * Simultaneously feeds live speakers + MediaStreamAudioDestinationNode for MP4/WebM export.
 */

export const CINEMA_DURATION = 98; // seconds — calm, smooth 7-scene royal wedding film
export const DIN_SHAGNA_DA_URL = '/audio/din-shagna-da.mp3';
export const DIN_SHAGNA_DA_MAIN_START = 38.0; // "Din shagna da chadheya, aao sakhiyon ni vehra sajeya..."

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
    const el = new Audio(DIN_SHAGNA_DA_URL);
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
        // Fallback if element already connected
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  async preload() {
    const el = this._ensureElement();
    if (el.readyState >= 1) return;
    await new Promise((resolve) => {
      const done = () => resolve();
      el.addEventListener('canplaythrough', done, { once: true });
      el.addEventListener('loadedmetadata', done, { once: true });
      el.addEventListener('error', done, { once: true });
      el.load();
      setTimeout(done, 1500);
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
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  /** Call SYNCHRONOUSLY inside click handler so browser autoplay never blocks audio! */
  playFrom(offsetSec = 0) {
    const el = this._ensureElement();
    this._ensureGraph();

    const seekAndStart = () => {
      const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : 180;
      const target = (DIN_SHAGNA_DA_MAIN_START + Math.max(0, offsetSec)) % dur;
      try {
        el.currentTime = target;
      } catch {
        // ignore seek edge cases
      }

      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(0.05, now);
        this.masterGain.gain.linearRampToValueAtTime(0.96, now + 1.4);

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
}
