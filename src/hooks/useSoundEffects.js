import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'ny2027_sfx_muted';

/**
 * Lightweight Web Audio API sound effects for funny anime-style UI interactions.
 * Separate from the MP3 music player — always respects user interaction and mute toggle.
 */
export function useSoundEffects() {
  const ctxRef = useRef(null);
  const [sfxMuted, setSfxMuted] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(sfxMuted));
    } catch {
      // Ignore storage failures in private browsing
    }
  }, [sfxMuted]);

  const getCtx = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playTone = useCallback(
    (type, startFreq, endFreq, duration, volume = 0.1, delay = 0) => {
      if (sfxMuted) return;
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(startFreq, now);
      if (endFreq !== startFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    [getCtx, sfxMuted]
  );

  const playSfx = useCallback(
    (kind = 'pop') => {
      if (sfxMuted) return;
      switch (kind) {
        case 'pop':
          playTone('sine', 280, 620, 0.12, 0.12);
          playTone('triangle', 680, 960, 0.09, 0.07, 0.05);
          break;
        case 'boing':
          playTone('sine', 190, 560, 0.16, 0.11);
          playTone('sine', 560, 290, 0.18, 0.09, 0.12);
          playTone('sine', 290, 440, 0.14, 0.07, 0.24);
          break;
        case 'sparkle':
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
            playTone('triangle', freq, freq * 1.03, 0.18, 0.065, i * 0.045);
          });
          break;
        case 'drama':
          playTone('sawtooth', 196, 190, 0.22, 0.05, 0);
          playTone('sawtooth', 196, 190, 0.22, 0.05, 0.2);
          playTone('sawtooth', 146.83, 130, 0.65, 0.065, 0.42);
          break;
        case 'gift':
          [392, 523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            playTone('triangle', freq, freq, 0.28, 0.09, i * 0.07);
          });
          playTone('sine', 1046.5, 1567.98, 0.45, 0.06, 0.36);
          break;
        case 'glitch':
          [660, 880, 550, 1100, 740].forEach((freq, i) => {
            playTone('square', freq, freq * 0.88, 0.055, 0.035, i * 0.038);
          });
          break;
        case 'sleepy':
          playTone('sine', 420, 260, 0.36, 0.07, 0);
          playTone('sine', 300, 180, 0.42, 0.06, 0.22);
          break;
        case 'levelup':
          [440, 554.37, 659.25, 880].forEach((freq, i) => {
            playTone('square', freq, freq, 0.1, 0.035, i * 0.075);
          });
          playTone('triangle', 880, 1174.66, 0.35, 0.08, 0.3);
          break;
        default:
          playTone('sine', 420, 680, 0.12, 0.08);
      }
    },
    [playTone, sfxMuted]
  );

  const toggleSfxMute = useCallback(() => {
    setSfxMuted((prev) => !prev);
  }, []);

  return { sfxMuted, toggleSfxMute, playSfx };
}
