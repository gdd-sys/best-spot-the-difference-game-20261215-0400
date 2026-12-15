// Twinlight Atelier main loop: state, input, HUD, markers and overlays.
// Click either twin where they disagree; find them all before time runs out.

import { LEVELS, PANEL, SCORE, VIEW } from "./config.js";
import { paintScene } from "./scenes.js";
import { sfx, setMuted, isMuted } from "./audio.js";
import { shotFromQuery } from "./shots.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const state = {
  level: 0, found: new Set(), score: 0, streak: 0, bestStreak: 0,
  secondsLeft: 0, hintsLeft: 0, mode: "playing", message: "",
  messageUntil: 0, hintId: null, hintUntil: 0, misses: [],
  particles: [], shakeUntil: 0, cursor: { panel: 0, x: .5, y: .5, shown: false },
  hover: null, lastTickSecond: -1, startedAt: performance.now(),
};
let buttons = [];

const level = () => LEVELS[state.level];
const remaining = () => level().diffs.length - state.found.size;
const now = () => performance.now();

function startLevel(index, keepScore = true) {
  state.level = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.found = new Set();
  state.streak = 0;
  state.secondsLeft = level().seconds;
  state.hintsLeft = level().hints;
  state.mode = "playing";
  state.hintId = null;
  state.misses = [];
  state.particles = [];
  if (!keepScore) state.score = 0;
  say(level().mood, 4200);
}

function say(text, ms = 2600) { state.message = text; state.messageUntil = now() + ms; }

function applyShot(shot) {
  startLevel(shot.level, false);
  state.found = new Set(shot.found);
  state.secondsLeft = shot.secondsLeft;
  state.score = shot.score;
  state.streak = shot.streak;
  state.hintId = shot.hint ?? null;
  state.hintUntil = shot.hint ? now() + 60000 : 0;
  say(shot.message, 60000);
}

function burst(panelX, x, y) {
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130;
    state.particles.push({
      x: panelX + x * PANEL.w, y: PANEL.y + y * PANEL.h,
      vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50,
      born: now(), life: 650 + Math.random() * 450,
      col: ["#ffd166", "#7bf1c8", "#f28ba8", "#fff3c4"][i % 4],
    });
  }
}

function guess(panel, x, y) {
  if (state.mode !== "playing") return;
  const hit = level().diffs.find((d) => !state.found.has(d.id)
    && Math.hypot((x - d.x) * PANEL.w, (y - d.y) * PANEL.h) <= d.r * PANEL.w);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = SCORE.find + (state.streak - 1) * SCORE.streakBonus;
    state.score += gained;
    if (state.hintId === hit.id) state.hintId = null;
    burst(PANEL.leftX, hit.x, hit.y);
    burst(PANEL.rightX, hit.x, hit.y);
    sfx.find(state.streak);
    say(`Found +${gained}: ${hit.label} — ${remaining()} to go`);
    if (remaining() === 0) {
      const bonus = Math.ceil(state.secondsLeft) * 5;
      state.score += bonus;
      state.mode = "won";
      sfx.win();
      say(`Scene complete! Time bonus +${bonus}`, 60000);
    }
  } else {
    state.streak = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - SCORE.wrongSeconds);
    state.misses.push({ panel, x, y, until: now() + 900 });
    state.shakeUntil = now() + 260;
    sfx.miss();
    say(`Not there — ${SCORE.wrongSeconds} seconds gone. ${remaining()} still hiding.`);
  }
}

function useHint() {
  if (state.mode !== "playing" || state.hintsLeft <= 0) { say("No hints left in this scene."); return; }
  const pool = level().diffs.filter((d) => !state.found.has(d.id));
  if (!pool.length) return;
  state.hintId = pool[Math.floor(Math.random() * pool.length)].id;
  state.hintUntil = now() + 3200;
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - SCORE.hintCost);
  sfx.hint();
  say(`The atelier lamp leans toward one of the ${remaining()}… (−${SCORE.hintCost})`);
}

// ---------- drawing ----------

function rr(x, y, w, h, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); }
function text(str, x, y, size, fill = "#f3e9d2", align = "left", weight = "") {
  ctx.fillStyle = fill; ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillText(str, x, y);
}

function drawPanel(panelX, twin) {
  const shake = now() < state.shakeUntil ? Math.sin(now() / 18) * 4 : 0;
  ctx.save();
  ctx.translate(panelX + shake, PANEL.y);
  ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  rr(-6, -6, PANEL.w + 12, PANEL.h + 12, 22, "#f3e9d2");
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  paintScene(ctx, level().id, twin);
  // found markers: gold rings on both twins, with a tick
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    const x = d.x * PANEL.w, y = d.y * PANEL.h, r = Math.max(26, d.r * PANEL.w * .82);
    ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = "rgba(28,18,48,.65)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r + 4, 0, 7); ctx.stroke();
    circBadge(x + r * .72, y - r * .72);
  }
  // hint pulse: a wide breathing ring, never the exact centre
  if (state.hintId && now() < state.hintUntil) {
    const d = level().diffs.find((v) => v.id === state.hintId);
    if (d && !state.found.has(d.id)) {
      const pulse = 62 + Math.sin(now() / 180) * 14;
      ctx.strokeStyle = "rgba(123,241,200,.95)"; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.arc(d.x * PANEL.w, d.y * PANEL.h, pulse, 0, 7); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // recent misses
  for (const m of state.misses) {
    if (m.until < now()) continue;
    const x = m.x * PANEL.w, y = m.y * PANEL.h;
    ctx.strokeStyle = "#ef476f"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13); ctx.stroke();
  }
  ctx.restore();
  text(twin ? "THE TWIN" : "THE ORIGINAL", panelX + PANEL.w / 2, PANEL.y - 20, 15, "#cbb8e8", "center", "bold");
}

function circBadge(x, y) {
  ctx.fillStyle = "#2a9d8f"; ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fill();
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 1.5, y + 5); ctx.lineTo(x + 7, y - 5); ctx.stroke();
}

function button(x, y, w, h, label, action, accent = false) {
  rr(x, y, w, h, 12, accent ? "#e9b44c" : "rgba(243,233,210,.13)");
  ctx.strokeStyle = accent ? "#f6d488" : "rgba(243,233,210,.4)"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.stroke();
  text(label, x + w / 2, y + h / 2 + 1, 17, accent ? "#2a1a08" : "#f3e9d2", "center", "bold");
  buttons.push({ x, y, w, h, action });
}

function drawHud() {
  text("Twinlight Atelier", 34, 40, 34, "#ffd166", "left", "bold");
  text(level().name, 36, 76, 20, "#e8dcff");
  // the counter the whole game turns on
  const total = level().diffs.length;
  rr(430, 14, 420, 86, 18, "rgba(16,10,30,.72)");
  ctx.strokeStyle = "rgba(255,209,102,.55)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(430, 14, 420, 86, 18); ctx.stroke();
  text(`${state.found.size} found`, 640, 42, 30, "#7bf1c8", "center", "bold");
  text(`${remaining()} of ${total} differences remain`, 640, 74, 20, "#f3e9d2", "center");
  for (let i = 0; i < total; i++) {
    ctx.fillStyle = i < state.found.size ? "#ffd166" : "rgba(243,233,210,.28)";
    ctx.beginPath(); ctx.arc(640 + (i - (total - 1) / 2) * 24, 92, 6, 0, 7); ctx.fill();
  }
  // score, streak, timer
  text(`Score ${state.score}`, 1246, 34, 24, "#ffd166", "right", "bold");
  text(state.streak > 1 ? `Streak ×${state.streak}` : "Spot the difference", 1246, 64, 17, "#cbb8e8", "right");
  const secs = Math.max(0, Math.ceil(state.secondsLeft));
  const mm = String(Math.floor(secs / 60)), ss = String(secs % 60).padStart(2, "0");
  text(`${mm}:${ss}`, 1246, 96, 26, secs <= 15 && state.mode === "playing" ? "#ef476f" : "#f3e9d2", "right", "bold");
  rr(1026, 116, 220, 10, 5, "rgba(243,233,210,.18)");
  const frac = Math.max(0, Math.min(1, state.secondsLeft / level().seconds));
  rr(1026, 116, 220 * frac, 10, 5, secs <= 15 ? "#ef476f" : "#2a9d8f");
  if (now() < state.messageUntil && state.message) {
    ctx.font = "italic 20px Georgia, serif";
    const w = Math.min(900, ctx.measureText(state.message).width + 44);
    rr(640 - w / 2, 108, w, 34, 17, "rgba(16,10,30,.78)");
    text(state.message, 640, 126, 20, "#ffe9a8", "center", "italic");
  }
}

function drawFooter() {
  text("Click either picture where the twins disagree · Arrows + Enter aim by keyboard · H hint · R restart · M mute · 1–4 scenes",
    640, 712, 14, "#b7a6d9", "center");
  button(34, 662, 190, 34, `Hint (H) · ${state.hintsLeft} left`, useHint);
  button(238, 662, 150, 34, "Restart (R)", () => startLevel(state.level));
  LEVELS.forEach((lv, i) => button(880 + i * 94, 662, 84, 34, `Scene ${i + 1}`, () => startLevel(i), i === state.level));
}

function drawOverlay() {
  if (state.mode === "playing") return;
  rr(0, 0, VIEW.w, VIEW.h, 0, "rgba(12,7,24,.62)");
  rr(390, 210, 500, 300, 24, "#241640");
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(390, 210, 500, 300, 24); ctx.stroke();
  if (state.mode === "won") {
    text("✦ Scene complete ✦", 640, 268, 38, "#ffd166", "center", "bold");
    text(`All ${level().diffs.length} differences found`, 640, 314, 22, "#f3e9d2", "center");
    text(`Score ${state.score} · best streak ×${Math.max(state.bestStreak, state.streak)}`, 640, 350, 20, "#cbb8e8", "center");
    if (state.level < LEVELS.length - 1) button(520, 392, 240, 52, "Next scene →", () => startLevel(state.level + 1), true);
    else { text("Every twin in the atelier agrees with you.", 640, 402, 20, "#7bf1c8", "center", "italic"); button(520, 430, 240, 52, "Play again", () => startLevel(0, false), true); }
  } else {
    text("The lamp goes out…", 640, 268, 38, "#ef476f", "center", "bold");
    text(`${remaining()} differences stayed hidden`, 640, 314, 22, "#f3e9d2", "center");
    text(`Score ${state.score} · ${state.found.size} of ${level().diffs.length} found`, 640, 350, 20, "#cbb8e8", "center");
    button(520, 392, 240, 52, "Try again (R)", () => startLevel(state.level), true);
  }
}

function drawCursor() {
  const { panel, x, y, shown } = state.cursor;
  if (!shown || state.mode !== "playing") return;
  const px = (panel ? PANEL.rightX : PANEL.leftX) + x * PANEL.w;
  const py = PANEL.y + y * PANEL.h;
  ctx.strokeStyle = "#7bf1c8"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(px, py, 30, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(px - 42, py); ctx.lineTo(px - 16, py);
  ctx.moveTo(px + 16, py); ctx.lineTo(px + 42, py);
  ctx.moveTo(px, py - 42); ctx.lineTo(px, py - 16);
  ctx.moveTo(px, py + 16); ctx.lineTo(px, py + 42); ctx.stroke();
  circBadge(px + 24, py + 24);
}

let lastFrame = now();
function frame() {
  const t = now(), dt = Math.min(0.1, (t - lastFrame) / 1000);
  lastFrame = t;
  if (state.mode === "playing" && !shotMode) {
    state.secondsLeft -= dt;
    const secs = Math.ceil(state.secondsLeft);
    if (secs <= 10 && secs > 0 && secs !== state.lastTickSecond) { state.lastTickSecond = secs; sfx.tick(); }
    if (state.secondsLeft <= 0) { state.secondsLeft = 0; state.mode = "lost"; sfx.lose(); say("Time.", 60000); }
  }
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  g.addColorStop(0, "#2c1b4d"); g.addColorStop(1, "#170f2e");
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  buttons = [];
  drawHud();
  drawPanel(PANEL.leftX, false);
  drawPanel(PANEL.rightX, true);
  // particles
  state.particles = state.particles.filter((p) => t - p.born < p.life);
  for (const p of state.particles) {
    const age = (t - p.born) / 1000, alpha = 1 - (t - p.born) / p.life;
    ctx.globalAlpha = alpha; ctx.fillStyle = p.col;
    ctx.beginPath(); ctx.arc(p.x + p.vx * age, p.y + p.vy * age + 130 * age * age, 4.5, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  drawCursor();
  drawFooter();
  drawOverlay();
  requestAnimationFrame(frame);
}

// ---------- input ----------

function toGame(event) {
  const r = canvas.getBoundingClientRect();
  return { x: (event.clientX - r.left) * VIEW.w / r.width, y: (event.clientY - r.top) * VIEW.h / r.height };
}

canvas.addEventListener("pointerdown", (event) => {
  const p = toGame(event);
  const btn = buttons.find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (btn) { btn.action(); return; }
  for (const [panel, px] of [[0, PANEL.leftX], [1, PANEL.rightX]]) {
    if (p.x >= px && p.x <= px + PANEL.w && p.y >= PANEL.y && p.y <= PANEL.y + PANEL.h) {
      state.cursor = { panel, x: (p.x - px) / PANEL.w, y: (p.y - PANEL.y) / PANEL.h, shown: false };
      guess(panel, state.cursor.x, state.cursor.y);
      return;
    }
  }
});

window.addEventListener("keydown", (event) => {
  const k = event.key.toLowerCase();
  const step = event.shiftKey ? .09 : .028;
  if (k.startsWith("arrow")) {
    state.cursor.shown = true;
    if (k === "arrowleft") state.cursor.x -= step;
    if (k === "arrowright") state.cursor.x += step;
    if (k === "arrowup") state.cursor.y -= step;
    if (k === "arrowdown") state.cursor.y += step;
    if (state.cursor.x < 0 && state.cursor.panel === 1) { state.cursor.panel = 0; state.cursor.x += 1; }
    if (state.cursor.x > 1 && state.cursor.panel === 0) { state.cursor.panel = 1; state.cursor.x -= 1; }
    state.cursor.x = Math.max(0, Math.min(1, state.cursor.x));
    state.cursor.y = Math.max(0, Math.min(1, state.cursor.y));
    event.preventDefault();
  } else if (k === "enter" || k === " ") {
    if (state.mode !== "playing") { startLevel(state.mode === "won" ? Math.min(state.level + 1, LEVELS.length - 1) : state.level); }
    else guess(state.cursor.panel, state.cursor.x, state.cursor.y);
    event.preventDefault();
  } else if (k === "h") useHint();
  else if (k === "r") startLevel(state.level);
  else if (k === "m") { setMuted(!isMuted()); say(isMuted() ? "Sound off." : "Sound on."); }
  else if (["1", "2", "3", "4"].includes(k)) startLevel(Number(k) - 1);
  else if (k === "n" && state.mode === "won") startLevel(Math.min(state.level + 1, LEVELS.length - 1));
});

const shotMode = shotFromQuery(location.search);
if (shotMode) applyShot(shotMode); else startLevel(0, false);
requestAnimationFrame(frame);
