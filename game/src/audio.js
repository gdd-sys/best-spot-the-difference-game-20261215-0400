// Twinlight Atelier sound: tiny WebAudio chimes, no audio files.
// A find rings a rising fifth, a miss thuds softly, a hint sparkles.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, at, dur, type = "sine", gain = 0.12) {
  if (muted) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch { /* sound is decoration; never break the hunt */ }
}

export const sfx = {
  find(streak = 0) { const base = 660 + Math.min(streak, 6) * 55; tone(base, 0, .22); tone(base * 1.5, .09, .3); },
  miss() { tone(160, 0, .18, "triangle", .1); tone(120, .05, .22, "triangle", .08); },
  hint() { tone(1180, 0, .16); tone(1560, .08, .2); tone(2090, .16, .26); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * .13, .42)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * .17, .4, "triangle", .1)); },
  tick() { tone(980, 0, .06, "square", .035); },
};
