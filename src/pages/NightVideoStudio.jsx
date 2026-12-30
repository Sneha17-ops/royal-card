import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  RotateCcw,
  Download,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FILM_DURATION, loadFilmAssets, renderFilmFrame } from '../video/royalFilmResponsive';
import { CinemaAudioEngine } from '../video/cinemaAudio';
import '../styles/video-studio.css';

function getViewportCanvasSize() {
  const isLandscape = window.innerWidth >= window.innerHeight * 1.08;
  return isLandscape ? { w: 1920, h: 1080 } : { w: 1080, h: 1920 };
}

function pickRecorderMime() {
  const candidates = [
    { mime: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mime: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mime: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
    { mime: 'video/mp4', ext: 'mp4' },
    { mime: 'video/webm', ext: 'webm' },
  ];
  if (typeof MediaRecorder === 'undefined') return null;
  for (const c of candidates) {
    if (MediaRecorder.isTypeSupported(c.mime)) return c;
  }
  return { mime: '', ext: 'webm' };
}

function formatMMSS(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function NightVideoStudio({ onBack, autoPlay = false }) {
  const shellRef = useRef(null);
  const canvasRef = useRef(null);
  const assetsRef = useRef(null);
  const audioRef = useRef(null);
  const rafRef = useRef(null);
  const playTimeRef = useRef(0);
  const lastFrameWallRef = useRef(0);
  const recStartWallRef = useRef(0);
  const recStoppingRef = useRef(false);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const isRecordingRef = useRef(false);

  const [dims, setDims] = useState(getViewportCanvasSize);
  const dimsRef = useRef(dims);
  dimsRef.current = dims;

  const [ready, setReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recPct, setRecPct] = useState(0);
  const [recPrep, setRecPrep] = useState(false);
  const [notice, setNotice] = useState('');

  isRecordingRef.current = isRecording;

  useEffect(() => {
    let cancelled = false;
    audioRef.current = new CinemaAudioEngine();

    async function boot() {
      const fontWarmup = document.fonts
        ? Promise.allSettled([
            document.fonts.load('400 138px "Great Vibes"'),
            document.fonts.load('700 72px "Cinzel Decorative"'),
            document.fonts.load('600 42px "Cinzel"'),
            document.fonts.load('italic 600 42px "Cormorant Garamond"'),
            document.fonts.load('600 48px "Noto Serif Devanagari"'),
            document.fonts.ready,
          ])
        : Promise.resolve();

      const [assets] = await Promise.all([
        loadFilmAssets(),
        fontWarmup,
        audioRef.current.preload(12000).catch(() => {}),
      ]);
      if (cancelled) return;
      assetsRef.current = assets;

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        const { w, h } = dimsRef.current;
        renderFilmFrame(ctx, 0.4, assets, w, h);
        playTimeRef.current = 0;
      }
      setReady(true);
      if (autoPlay) {
        setHasStarted(true);
        setEnded(false);
        setIsPlaying(true);
        audioRef.current?.playFrom(0);
      }
    }

    boot();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try {
          recorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      audioRef.current?.stop();
    };
  }, []);

  // Warn user if they try to close tab mid-export
  useEffect(() => {
    if (!isRecording) return;
    const onBeforeUnload = (ev) => {
      ev.preventDefault();
      ev.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isRecording]);

  // Auto-adapt between 16:9 Laptop & 9:16 Phone on resize/rotate (locked during export!)
  useEffect(() => {
    const onResize = () => {
      if (isRecordingRef.current) return;
      const next = getViewportCanvasSize();
      setDims((prev) => (prev.w === next.w && prev.h === next.h ? prev : next));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const drawAt = useCallback((t) => {
    const canvas = canvasRef.current;
    const assets = assetsRef.current;
    if (!canvas || !assets) return;
    const ctx = canvas.getContext('2d');
    const { w, h } = dimsRef.current;
    renderFilmFrame(ctx, t, assets, w, h);
  }, []);

  useEffect(() => {
    if (ready) drawAt(playTimeRef.current);
  }, [dims, ready, drawAt]);

  const finishRecordingCleanly = useCallback(() => {
    if (recStoppingRef.current) return;
    recStoppingRef.current = true;
    const rec = recorderRef.current;
    setRecPct(100);
    // Flush the final tail chunk & wait 450ms so Scene 7 fade-out is 100% encoded!
    try {
      if (rec && rec.state === 'recording' && typeof rec.requestData === 'function') {
        rec.requestData();
      }
    } catch {
      // ignore
    }
    setTimeout(() => {
      audioRef.current?.stop();
      try {
        if (rec && rec.state === 'recording') {
          rec.stop();
        }
      } catch {
        setIsRecording(false);
        setIsPlaying(false);
      }
    }, 450);
  }, []);

  // Playback & Wall-Clock Locked Loop — ALWAYS advances strictly on real time (zero stuck slides!)
  useEffect(() => {
    if (!ready || !isPlaying) return;
    const baseTime = playTimeRef.current;
    const startWall = performance.now();
    lastFrameWallRef.current = startWall;

    const tick = (now) => {
      if (isRecordingRef.current) {
        // Real wall-clock lock ensures 100.0s video === 100.0s audio with zero truncation!
        const elapsed = Math.max(0, (now - recStartWallRef.current) / 1000);
        playTimeRef.current = Math.min(FILM_DURATION, elapsed);

        drawAt(playTimeRef.current);
        setRecPct(Math.min(99, Math.round((playTimeRef.current / FILM_DURATION) * 100)));

        if (elapsed >= FILM_DURATION + 0.15) {
          playTimeRef.current = FILM_DURATION;
          drawAt(FILM_DURATION);
          setIsPlaying(false);
          setEnded(true);
          finishRecordingCleanly();
          return;
        }
      } else {
        // Real wall-clock lock for normal playback too — slides NEVER stall or lag behind the song!
        const nextTime = baseTime + Math.max(0, (now - startWall) / 1000);
        playTimeRef.current = Math.min(FILM_DURATION, nextTime);

        if (nextTime >= FILM_DURATION) {
          playTimeRef.current = FILM_DURATION;
          drawAt(FILM_DURATION);
          setIsPlaying(false);
          setEnded(true);
          audioRef.current?.stop();
          return;
        }
        drawAt(playTimeRef.current);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [ready, isPlaying, drawAt, finishRecordingCleanly]);

  const tryEnterFullscreen = () => {
    try {
      const el = shellRef.current;
      if (el && el.requestFullscreen && !document.fullscreenElement) {
        el.requestFullscreen().catch(() => {});
      }
    } catch {
      // ignore if blocked
    }
  };

  const handleStartPlay = () => {
    if (!ready || isRecording || recPrep) return;
    setNotice('');

    const startAt = ended || playTimeRef.current >= FILM_DURATION - 0.1 ? 0 : playTimeRef.current;
    playTimeRef.current = startAt;
    setEnded(false);
    setHasStarted(true);
    setIsPlaying(true);
    audioRef.current?.playFrom(startAt);
    tryEnterFullscreen();
  };

  const handleCanvasTap = () => {
    if (!ready || isRecording || recPrep || !hasStarted || ended) return;
    if (isPlaying) {
      setIsPlaying(false);
      audioRef.current?.stop();
    } else {
      setIsPlaying(true);
      audioRef.current?.playFrom(playTimeRef.current);
    }
  };

  const handleReplay = () => {
    if (!ready || isRecording || recPrep) return;
    setNotice('');
    playTimeRef.current = 0;
    setEnded(false);
    setHasStarted(true);
    drawAt(0);
    setIsPlaying(true);
    audioRef.current?.playFrom(0);
    tryEnterFullscreen();
  };

  const handleToggleMute = (e) => {
    e.stopPropagation();
    const next = !isMuted;
    setIsMuted(next);
    audioRef.current?.setMuted(next);
  };

  const handleDownloadVideo = async (e) => {
    e?.stopPropagation();
    if (!ready || isRecording || recPrep) return;
    setNotice('');

    const canvas = canvasRef.current;
    if (!canvas || typeof canvas.captureStream !== 'function') {
      setNotice('Please open in Chrome or Edge to download video.');
      return;
    }

    const chosen = pickRecorderMime();
    if (!chosen) {
      setNotice('Video export unavailable in this browser.');
      return;
    }

    try {
      setRecPrep(true);
      setNotice('');
      // Wait for full audio buffer (up to 20s) so 19MB WAV NEVER drops or starts late!
      await audioRef.current.startForExport();

      const videoStream = canvas.captureStream(30);
      const audioStream = audioRef.current.getAudioStream();
      const combined = new MediaStream([
        ...videoStream.getVideoTracks(),
        ...audioStream.getAudioTracks(),
      ]);

      chunksRef.current = [];
      recStoppingRef.current = false;
      // 4 Mbps gives crisp 1080p wedding graphics (~45–50 MB for 1:40) & avoids RAM truncation!
      const opts = { videoBitsPerSecond: 4_000_000, audioBitsPerSecond: 160_000 };
      if (chosen.mime) opts.mimeType = chosen.mime;

      const recorder = new MediaRecorder(combined, opts);
      recorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        isRecordingRef.current = false;
        setIsRecording(false);
        setRecPrep(false);
        setRecPct(0);
        const blob = new Blob(chunksRef.current, { type: chosen.mime || 'video/webm' });
        const sizeMB = (blob.size / (1024 * 1024)).toFixed(1);
        const filename = `Anjali-weds-Suyasha-Royal-Wedding.${chosen.ext}`;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 12000);
        setNotice(`Saved ${formatMMSS(FILM_DURATION)} • ${sizeMB} MB (${chosen.ext.toUpperCase()})`);
        recorderRef.current = null;
      };
      recorder.onerror = () => {
        isRecordingRef.current = false;
        setIsRecording(false);
        setRecPrep(false);
        setIsPlaying(false);
        audioRef.current?.stop();
        setNotice('Recording interrupted. Please keep tab open & try again.');
        recorderRef.current = null;
      };

      playTimeRef.current = 0;
      recStartWallRef.current = performance.now();
      isRecordingRef.current = true;
      setEnded(false);
      setHasStarted(true);
      setRecPct(0);
      setRecPrep(false);
      drawAt(0);
      setIsRecording(true);
      recorder.start(1000); // 1s chunks for rock-solid full 100s export
      setIsPlaying(true);
    } catch {
      isRecordingRef.current = false;
      setRecPrep(false);
      setIsRecording(false);
      setIsPlaying(false);
      setNotice('Could not start recording. Tap Play once, then retry Download.');
    }
  };

  // Controls vanish 100% completely while video is playing so ONLY pure full-screen cinema shows!
  const showChrome = !isPlaying && !isRecording && !recPrep;

  return (
    <div ref={shellRef} className="pure-video-shell">
      <div className="pv-ambient-glow" aria-hidden="true" />

      {/* Minimal Corner Chrome — ONLY visible when NOT playing! */}
      {showChrome && (
        <header className="pv-topbar">
          {onBack ? (
            <button
              type="button"
              className="pv-icon-pill"
              onClick={onBack}
              aria-label="Back to wedding card"
            >
              <ArrowLeft size={16} />
              <span>Card</span>
            </button>
          ) : (
            <div />
          )}

          <div className="pv-top-right">
            <button
              type="button"
              className="pv-icon-pill"
              onClick={handleDownloadVideo}
              disabled={!ready}
              aria-label="Download full wedding video"
              title="Download Video (1:40)"
            >
              <Download size={15} />
              <span>Download</span>
            </button>
            <button
              type="button"
              className="pv-icon-btn"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        </header>
      )}

      {/* Subtle status indicator while preparing audio or recording */}
      {recPrep && (
        <div className="pv-rec-pill" role="status">
          <Loader2 size={13} className="pv-spin" />
          <span>Preparing audio for full export…</span>
        </div>
      )}

      {isRecording && (
        <div className="pv-rec-pill" role="status">
          <span className="pv-rec-dot" />
          <span>Saving Full Video • {recPct}% (Keep tab open)</span>
        </div>
      )}

      {/* PURE FULL-SCREEN CINEMA STAGE */}
      <canvas
        ref={canvasRef}
        width={dims.w}
        height={dims.h}
        className={`pv-fullscreen-canvas ${dims.w > dims.h ? 'is-landscape' : 'is-portrait'}`}
        onClick={handleCanvasTap}
        aria-label="Anjali weds Suyasha Royal Wedding Film"
      />

      {!ready && (
        <div className="pv-overlay-center">
          <Loader2 size={32} className="pv-spin" />
        </div>
      )}

      {/* Single elegant Play seal before video starts */}
      {ready && !hasStarted && !isPlaying && !isRecording && !recPrep && (
        <button
          type="button"
          className="pv-play-seal"
          onClick={handleStartPlay}
          aria-label="Play full-screen royal wedding video"
        >
          <span className="pv-play-ring" aria-hidden="true" />
          <Play size={34} fill="currentColor" />
          <span>PLAY</span>
        </button>
      )}

      {/* Minimal Replay pill ONLY after the full 1:40 video finishes */}
      {ready && ended && !isPlaying && !isRecording && !recPrep && (
        <div className="pv-ended-bar">
          <button type="button" className="pv-action-btn" onClick={handleReplay}>
            <RotateCcw size={17} />
            <span>Replay</span>
          </button>
          <button type="button" className="pv-action-btn pv-action-secondary" onClick={handleDownloadVideo}>
            <Download size={17} />
            <span>Save Video</span>
          </button>
        </div>
      )}

      {/* Subtle status toast only when download completes or errors */}
      {notice && showChrome && (
        <div className="pv-toast" role="status">
          <CheckCircle2 size={15} />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
