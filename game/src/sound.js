/** Short brass tones. Nothing is loaded from outside the page. */

export function createSounds() {
  let context = null;
  let muted = false;

  function audio() {
    if (!context) context = new AudioContext();
    if (context.state === 'suspended') void context.resume();
    return context;
  }

  function tone(frequency, duration, type, delay, volume) {
    const ctx = audio();
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  return {
    setMuted(next) {
      muted = Boolean(next);
    },
    play(kind) {
      if (muted) return;
      try {
        if (kind === 'tick') tone(740, 0.04, 'triangle', 0, 0.03);
        if (kind === 'miss') tone(196, 0.16, 'sine', 0, 0.05);
        if (kind === 'open') tone(240, 0.2, 'sine', 0, 0.04);
        if (kind === 'hit') {
          tone(523, 0.12, 'triangle', 0, 0.05);
          tone(784, 0.18, 'triangle', 0.09, 0.05);
        }
        if (kind === 'done') {
          tone(392, 0.12, 'triangle', 0, 0.04);
          tone(523, 0.14, 'triangle', 0.1, 0.045);
          tone(659, 0.22, 'triangle', 0.2, 0.05);
        }
      } catch {
        // A browser can block audio until a gesture. The board still works.
      }
    },
  };
}
