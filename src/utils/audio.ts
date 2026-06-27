// Cute romantic chime synthesizer using HTML5 Web Audio API
// This operates locally without network requests to ensure maximum safety and speed.

let audioCtx: AudioContext | null = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playSweetChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // We synthesize a lovely layered crystal bell chime
    const playNote = (freq: number, startDelay: number, duration: number, vol: number) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + startDelay);

      // Cute organic vibrato
      if (freq > 400) {
        osc.frequency.exponentialRampToValueAtTime(freq * 1.01, now + startDelay + duration);
      }

      gainNode.gain.setValueAtTime(0, now + startDelay);
      gainNode.gain.linearRampToValueAtTime(vol, now + startDelay + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + startDelay + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now + startDelay);
      osc.stop(now + startDelay + duration);
    };

    // An elegant romantic major 7th chime arpeggio: C6 -> E6 -> G6 -> B6
    playNote(1046.50, 0, 0.4, 0.15);     // C6
    playNote(1318.51, 0.08, 0.45, 0.12);  // E6
    playNote(1567.98, 0.16, 0.5, 0.10);   // G6
    playNote(1975.53, 0.24, 0.6, 0.08);   // B6
  } catch (e) {
    console.warn("Audio context not supported yet or gesture required.", e);
  }
}

export function playLoveSparkle() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Sparkling warm chime arpeggio descending: F6 -> C6 -> A5 -> F5
    const playNote = (freq: number, startDelay: number, duration: number, vol: number) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "triangle"; // softer and warmer
      osc.frequency.setValueAtTime(freq, now + startDelay);

      gainNode.gain.setValueAtTime(0, now + startDelay);
      gainNode.gain.linearRampToValueAtTime(vol, now + startDelay + 0.03);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + startDelay + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now + startDelay);
      osc.stop(now + startDelay + duration);
    };

    playNote(1396.91, 0, 0.3, 0.12);   // F6
    playNote(1046.50, 0.06, 0.3, 0.10); // C6
    playNote(880.00, 0.12, 0.35, 0.08); // A5
    playNote(698.46, 0.18, 0.4, 0.06);  // F5
  } catch (e) {
    console.warn("Audio context error.", e);
  }
}

// Sparkle sound for clicks
export function playCuteSuccess() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "sine";
    // Slide up quickly
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.15); // C6

    gainNode.gain.setValueAtTime(0.12, now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  } catch (e) {}
}
