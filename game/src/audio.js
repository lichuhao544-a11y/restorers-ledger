/**
 * THE RESTORER'S LEDGER — Zero-Dependency Web Audio Museum Foley Synthesizer
 * Synthesizes crisp ink-stamp chimes, streak arpeggios, UV lamp hum, erasure alarm, and verdict fanfare.
 */

export function createAudioEngine() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx && typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      ctx = new Ctor();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur, type = 'triangle', gainPeak = 0.08, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      return muted;
    },
    playFind(streak = 1) {
      const base = 440 * Math.pow(1.06, Math.min(streak, 10));
      tone(base, 0.14, 'triangle', 0.09, 0);
      tone(base * 1.25, 0.18, 'sine', 0.07, 0.06);
      tone(base * 1.5, 0.24, 'triangle', 0.06, 0.12);
    },
    playMiss() {
      tone(175, 0.16, 'sawtooth', 0.06, 0);
      tone(132, 0.22, 'sawtooth', 0.05, 0.08);
    },
    playEraseWarning() {
      tone(620, 0.07, 'square', 0.03, 0);
    },
    playErased() {
      tone(340, 0.16, 'sawtooth', 0.08, 0);
      tone(240, 0.22, 'sawtooth', 0.08, 0.1);
      tone(160, 0.3, 'triangle', 0.09, 0.2);
    },
    playTool(active) {
      tone(active ? 540 : 380, 0.08, 'sine', 0.05, 0);
    },
    playVerdict(correct) {
      if (correct) {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => tone(f, 0.26, 'triangle', 0.09, idx * 0.08));
      } else {
        [330, 293.66, 246.94].forEach((f, idx) => tone(f, 0.24, 'sawtooth', 0.06, idx * 0.1));
      }
    },
  };
}
