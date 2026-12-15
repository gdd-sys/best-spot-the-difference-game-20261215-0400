// Twinlight Atelier scene painter: every picture is drawn from code, twice.
// paintScene(ctx, levelId, twin) draws the left original (twin=false) or the
// right twin (twin=true); only the listed differences change between them.

const W = 586, H = 500;
const circ = (c, x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const ell = (c, x, y, rx, ry, fill, rot = 0) => { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); };
const rect = (c, x, y, w, h, fill) => { c.fillStyle = fill; c.fillRect(x, y, w, h); };
const rr = (c, x, y, w, h, r, fill) => { c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const tri = (c, x1, y1, x2, y2, x3, y3, fill) => { c.fillStyle = fill; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill(); };
const line = (c, x1, y1, x2, y2, stroke, w = 3) => { c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
const sky = (c, top, mid, low) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(.55, mid); g.addColorStop(1, low); rect(c, 0, 0, W, H, g); };
const star = (c, x, y, r, fill = "#fff3c4") => { c.fillStyle = fill; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r; c[i ? "lineTo" : "moveTo"](x + Math.cos(a) * rad, y + Math.sin(a) * rad); } c.closePath(); c.fill(); };
const cloud = (c, x, y, s, fill) => { ell(c, x, y, 42 * s, 16 * s, fill); ell(c, x - 28 * s, y + 5 * s, 28 * s, 12 * s, fill); ell(c, x + 30 * s, y + 5 * s, 30 * s, 13 * s, fill); ell(c, x + 2 * s, y - 10 * s, 26 * s, 14 * s, fill); };
const bird = (c, x, y, s, col = "#33415e") => { c.strokeStyle = col; c.lineWidth = 3; c.lineCap = "round"; c.beginPath(); c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke(); c.beginPath(); c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke(); };
const tree = (c, x, y, s, leaf = "#2e7d5b", dark = "#1f5c40") => { rect(c, x - 5 * s, y - 34 * s, 10 * s, 36 * s, "#6b4530"); circ(c, x, y - 58 * s, 30 * s, leaf); circ(c, x - 24 * s, y - 40 * s, 21 * s, dark); circ(c, x + 24 * s, y - 40 * s, 21 * s, leaf); circ(c, x - 8 * s, y - 66 * s, 5 * s, "#ffd166"); circ(c, x + 14 * s, y - 48 * s, 5 * s, "#ef6f6c"); };
const lampPost = (c, x, y, glow) => { line(c, x, y, x, y - 74, "#26324a", 6); line(c, x, y - 74, x + 16, y - 74, "#26324a", 5); if (glow) { const g = c.createRadialGradient(x + 20, y - 64, 2, x + 20, y - 64, 42); g.addColorStop(0, "rgba(255,214,120,.85)"); g.addColorStop(1, "rgba(255,214,120,0)"); circ(c, x + 20, y - 64, 42, g); } rr(c, x + 10, y - 76, 20, 26, 5, glow ? "#ffd166" : "#5a6478"); rect(c, x + 8, y - 80, 24, 6, "#26324a"); };
const cat = (c, x, y, s, body, tailUp, eyesOpen = true) => {
  ell(c, x, y, 26 * s, 16 * s, body); circ(c, x + 24 * s, y - 12 * s, 14 * s, body);
  tri(c, x + 14 * s, y - 22 * s, x + 18 * s, y - 34 * s, x + 24 * s, y - 22 * s, body);
  tri(c, x + 26 * s, y - 22 * s, x + 32 * s, y - 34 * s, x + 36 * s, y - 20 * s, body);
  c.strokeStyle = body; c.lineWidth = 7 * s; c.lineCap = "round"; c.beginPath();
  c.moveTo(x - 24 * s, y - 4 * s);
  if (tailUp) c.quadraticCurveTo(x - 44 * s, y - 30 * s, x - 34 * s, y - 48 * s);
  else c.quadraticCurveTo(x - 48 * s, y + 8 * s, x - 58 * s, y - 2 * s);
  c.stroke();
  if (eyesOpen) { circ(c, x + 20 * s, y - 14 * s, 2.4 * s, "#1c1230"); circ(c, x + 30 * s, y - 14 * s, 2.4 * s, "#1c1230"); }
  else { line(c, x + 16 * s, y - 14 * s, x + 23 * s, y - 14 * s, "#1c1230", 2); line(c, x + 27 * s, y - 14 * s, x + 34 * s, y - 14 * s, "#1c1230", 2); }
};
const house = (c, x, y, w, h, wall, roof) => { rect(c, x, y, w, h, wall); tri(c, x - 8, y, x + w / 2, y - h * .55, x + w + 8, y, roof); rr(c, x + w * .42, y + h * .45, w * .18, h * .55, 4, "#5b3a2a"); };

function paintHarbor(c, twin) {
  sky(c, "#7ec8e3", "#f7c8a0", "#ffe3b3");
  // sun with a face (difference: sun)
  circ(c, 463, 100, 54, "rgba(255,209,102,.35)"); circ(c, 463, 100, 38, twin ? "#ffb703" : "#ffd166");
  circ(c, 450, 92, 4, "#7a4a12"); circ(c, 476, 92, 4, "#7a4a12");
  c.strokeStyle = "#7a4a12"; c.lineWidth = 3; c.beginPath();
  if (twin) c.arc(463, 116, 13, Math.PI * 1.15, Math.PI * 1.85); else c.arc(463, 104, 13, Math.PI * .15, Math.PI * .85);
  c.stroke(); ell(c, 440, 108, 7, 4, "rgba(239,111,108,.7)"); ell(c, 486, 108, 7, 4, "rgba(239,111,108,.7)");
  cloud(c, 110, 66, 1, "rgba(255,255,255,.92)"); cloud(c, 300, 44, .75, "rgba(255,255,255,.8)"); cloud(c, 520, 170, .65, "rgba(255,255,255,.75)");
  bird(c, 250, 92, 1); bird(c, 380, 130, .8); if (!twin) bird(c, 328, 80, 1.1); bird(c, 90, 140, .7);
  // headland and lighthouse; flag colour differs
  ell(c, 60, 330, 210, 90, "#4a7c59"); ell(c, 540, 340, 180, 80, "#3d6b4f");
  rect(c, 158, 170, 36, 150, "#f4f1de"); rect(c, 158, 205, 36, 26, "#e63946"); rect(c, 158, 258, 36, 26, "#e63946");
  rr(c, 150, 146, 52, 26, 4, "#33415e"); circ(c, 176, 159, 9, "#ffd166"); tri(c, 146, 146, 176, 124, 206, 146, "#26324a");
  line(c, 176, 124, 176, 96, "#26324a", 4); tri(c, 176, 96, 176, 122, 214, 109, twin ? "#2a9d8f" : "#e63946");
  circ(c, 176, 238, 7, "#33415e");
  // cottages; one window dark in twin
  house(c, 36, 268, 92, 76, "#ffe8c2", "#b5542d"); house(c, 222, 282, 84, 64, "#dbeafe", "#475569"); house(c, 452, 262, 96, 78, "#fde2e4", "#7f5539");
  rr(c, 56, 292, 20, 24, 3, "#ffd166"); rr(c, 88, 292, 20, 24, 3, twin ? "#33415e" : "#ffd166");
  rr(c, 240, 300, 18, 22, 3, "#ffd166"); rr(c, 472, 284, 20, 24, 3, "#ffd166"); rr(c, 508, 284, 20, 24, 3, "#ffe9a8");
  tree(c, 140, 350, .9); tree(c, 430, 352, .8); tree(c, 330, 356, .65);
  // sea
  const g = c.createLinearGradient(0, 348, 0, 500); g.addColorStop(0, "#2a9d8f"); g.addColorStop(1, "#16697a"); rect(c, 0, 348, W, 152, g);
  c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 3; c.lineCap = "round";
  for (let i = 0; i < 9; i++) { const y = 366 + i * 15, x = (i * 67) % 500; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 22, y - 6, x + 44, y); c.stroke(); }
  ell(c, 463, 392, 46, 8, "rgba(255,209,102,.5)"); ell(c, 463, 420, 34, 6, "rgba(255,209,102,.4)");
  // boat; stripe missing in twin
  line(c, 398, 392, 398, 318, "#5b3a2a", 5); tri(c, 402, 322, 402, 384, 448, 384, "#fff7e0"); tri(c, 394, 330, 394, 384, 362, 384, "#f4a261");
  c.fillStyle = "#8d4e2f"; c.beginPath(); c.moveTo(344, 392); c.lineTo(456, 392); c.lineTo(434, 422); c.lineTo(364, 422); c.closePath(); c.fill();
  if (!twin) rect(c, 352, 398, 96, 8, "#ffd166");
  circ(c, 398, 316, 6, "#e63946");
  // pier, cat, lamp
  rect(c, 0, 438, 330, 16, "#8d6e63"); for (let x = 18; x < 330; x += 52) rect(c, x, 454, 12, 40, "#6d4c41");
  for (let x = 0; x < 330; x += 42) line(c, x, 438, x, 454, "#6d4c41", 3);
  cat(c, 252, 420, 1, "#3a3348", !twin);
  rr(c, 60, 404, 34, 34, 5, "#a9744f"); line(c, 60, 416, 94, 416, "#7c4a2d", 4); line(c, 60, 428, 94, 428, "#7c4a2d", 4);
  ell(c, 130, 430, 30, 9, "#c9a227"); ell(c, 130, 424, 24, 8, "#e0b93c");
  lampPost(c, 507, 364, !twin); lampPost(c, 24, 372, true);
}

function paintGarden(c, twin) {
  sky(c, "#2b2d5c", "#5b4b8a", "#c77d5a");
  for (let i = 0; i < 42; i++) star(c, (i * 137) % 580 + 4, (i * 53) % 190 + 8, i % 5 ? 3 : 5, "rgba(255,243,196,.85)");
  // crescent moon; twin flips it
  circ(c, 82, 75, 34, "#f6e7b8"); circ(c, twin ? 62 : 102, 66, 30, "#343266");
  cloud(c, 430, 60, .8, "rgba(70,60,120,.85)"); cloud(c, 180, 120, .6, "rgba(70,60,120,.7)");
  // great gear; twin loses a tooth
  c.save(); c.translate(293, 120); c.fillStyle = "#c9973f";
  for (let i = 0; i < 12; i++) { if (twin && i === 2) continue; c.save(); c.rotate(i * Math.PI / 6); rr(c, -11, -72, 22, 30, 5, "#c9973f"); c.restore(); }
  circ(c, 0, 0, 52, "#d9a94a"); circ(c, 0, 0, 34, "#5b4b8a"); circ(c, 0, 0, 12, "#8a6420");
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; circ(c, Math.cos(a) * 43, Math.sin(a) * 43, 6, "#8a6420"); }
  c.restore();
  ell(c, 293, 520, 420, 150, "#24513c"); ell(c, 40, 500, 220, 110, "#1d4433"); ell(c, 560, 505, 220, 115, "#1d4433");
  // arch and clock; clock hour differs
  c.strokeStyle = "#7c4a2d"; c.lineWidth = 12; c.beginPath(); c.arc(293, 330, 128, Math.PI, 0); c.stroke();
  line(c, 165, 330, 165, 452, "#7c4a2d", 12); line(c, 421, 330, 421, 452, "#7c4a2d", 12);
  for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; circ(c, 293 + Math.cos(a) * 128, 330 + Math.sin(a) * 128, 13, i % 2 ? "#e56b8c" : "#f2a7bb"); circ(c, 293 + Math.cos(a) * 128, 330 + Math.sin(a) * 128, 5, "#ffd166"); }
  circ(c, 293, 260, 40, "#f4f1de"); circ(c, 293, 260, 40, "rgba(0,0,0,0)"); c.strokeStyle = "#8a6420"; c.lineWidth = 6; c.beginPath(); c.arc(293, 260, 40, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, 293 + Math.cos(a) * 31, 260 + Math.sin(a) * 31, 293 + Math.cos(a) * 36, 260 + Math.sin(a) * 36, "#33415e", 3); }
  line(c, 293, 260, 293, 234, "#26324a", 5); line(c, 293, 260, twin ? 272 : 316, twin ? 274 : 248, "#26324a", 5); circ(c, 293, 260, 5, "#e63946");
  // fence; one picket gone in twin
  for (let i = 0; i < 5; i++) { if (twin && i === 1) continue; const x = 18 + i * 24; rect(c, x, 262, 13, 58, "#d8cfc0"); tri(c, x, 262, x + 6.5, 248, x + 13, 262, "#d8cfc0"); }
  rect(c, 12, 282, 118, 8, "#bfb4a2"); rect(c, 12, 304, 118, 8, "#bfb4a2");
  // bee, butterfly, key
  if (!twin) { ell(c, 410, 190, 16, 11, "#ffd166"); rect(c, 404, 180, 6, 20, "#26324a"); rect(c, 414, 180, 6, 20, "#26324a"); ell(c, 406, 172, 13, 7, "rgba(255,255,255,.85)", -.5); }
  ell(c, 352, 322, 20, 13, twin ? "#7b6fd6" : "#ef6f6c", -.6); ell(c, 378, 322, 20, 13, twin ? "#ef6f6c" : "#7b6fd6", .6);
  ell(c, 365, 332, 5, 16, "#26324a"); circ(c, 365, 314, 6, "#26324a");
  c.save(); c.translate(492, 310); c.rotate(twin ? .9 : -.35); circ(c, 0, -22, 17, "rgba(0,0,0,0)"); c.strokeStyle = "#d9a94a"; c.lineWidth = 8; c.beginPath(); c.arc(0, -22, 16, 0, 7); c.stroke(); line(c, 0, -6, 0, 42, "#d9a94a", 8); line(c, 0, 28, 18, 28, "#d9a94a", 8); line(c, 0, 42, 14, 42, "#d9a94a", 8); c.restore();
  // path, hedges, roses, mushroom
  tri(c, 258, 500, 328, 500, 306, 356, "#d8c3a5"); tri(c, 258, 500, 306, 356, 280, 356, "#e4d2b2");
  ell(c, 110, 430, 105, 52, "#2e7d5b"); ell(c, 480, 438, 105, 50, "#2e7d5b"); ell(c, 110, 414, 80, 38, "#37936b"); ell(c, 480, 422, 80, 36, "#37936b");
  const roses = [[70, 398], [112, 382], [150, 404], [92, 430], [140, 360]];
  roses.forEach(([x, y], i) => { circ(c, x, y, 13, i === 1 && twin ? "#7b6fd6" : "#e6395c"); circ(c, x, y, 6, i === 1 && twin ? "#b8b0ee" : "#f28ba8"); });
  // the named rose sits at the config point
  circ(c, 141, 360, 15, twin ? "#7b6fd6" : "#e6395c"); circ(c, 141, 360, 7, twin ? "#b8b0ee" : "#f28ba8");
  for (let i = 0; i < 16; i++) { const x = 30 + (i * 71) % 530, y = 452 + (i * 29) % 38; circ(c, x, y, 6, ["#ffd166", "#f2a7bb", "#b8b0ee"][i % 3]); line(c, x, y + 6, x, y + 18, "#2e7d5b", 3); }
  rect(c, 214, 432, 18, 26, "#f4f1de"); c.fillStyle = "#e63946"; c.beginPath(); c.arc(223, 432, 34, Math.PI, 0); c.fill();
  if (!twin) { circ(c, 208, 416, 6, "#fff"); circ(c, 232, 408, 7, "#fff"); circ(c, 244, 424, 5, "#fff"); }
  tree(c, 520, 300, .85, "#2e7d5b", "#1f5c40"); tree(c, 66, 250, .7, "#37936b", "#24513c");
  for (let i = 0; i < 14; i++) circ(c, 40 + (i * 83) % 510, 210 + (i * 47) % 220, 3, "rgba(255,230,150,.9)");
}

function paintMarket(c, twin) {
  sky(c, "#1d2440", "#3c3464", "#7a4a63");
  circ(c, 539, 60, 26, "#f6e7b8"); circ(c, 552, 52, 22, "#232a4a");
  star(c, 492, 44, 6); if (!twin) star(c, 532, 96, 8); star(c, 70, 50, 5); star(c, 250, 36, 4); star(c, 420, 70, 4);
  // buildings
  rect(c, 0, 130, 120, 250, "#4a3560"); rect(c, 120, 100, 130, 280, "#5b4066"); rect(c, 360, 110, 120, 270, "#46345e"); rect(c, 480, 140, 106, 240, "#54395f");
  for (let i = 0; i < 18; i++) { const x = 16 + (i % 6) * 92, y = 150 + Math.floor(i / 6) * 64; rr(c, x, y, 26, 34, 8, i % 3 ? "#ffd166" : "#8ecae6"); }
  // bunting; one flag missing in twin
  c.strokeStyle = "#f3e9d2"; c.lineWidth = 3; c.beginPath(); c.moveTo(20, 84); c.quadraticCurveTo(293, 140, 566, 78); c.stroke();
  const cols = ["#e63946", "#ffd166", "#2a9d8f", "#f28ba8", "#8ecae6"];
  for (let i = 0; i < 11; i++) { if (twin && i === 5) continue; const t = i / 10, x = 30 + t * 526, y = 88 + Math.sin(t * Math.PI) * 34; tri(c, x - 13, y, x + 13, y, x, y + 28, cols[i % 5]); }
  // kite; tail bow missing in twin
  tri(c, 375, 38, 405, 78, 375, 118, "#e63946"); tri(c, 375, 38, 345, 78, 375, 118, "#f4a261");
  c.strokeStyle = "#f3e9d2"; c.lineWidth = 2; c.beginPath(); c.moveTo(375, 118); c.quadraticCurveTo(360, 150, 382, 176); c.stroke();
  tri(c, 366, 140, 382, 140, 374, 152, "#ffd166"); if (!twin) tri(c, 372, 162, 390, 162, 381, 176, "#2a9d8f");
  // lanterns; named one changes colour
  const lantern = (x, y, col) => { line(c, x, y - 44, x, y - 20, "#f3e9d2", 2); ell(c, x, y, 22, 27, col); ell(c, x, y, 12, 27, "rgba(255,255,255,.25)"); rect(c, x - 10, y - 30, 20, 6, "#8a6420"); rect(c, x - 10, y + 24, 20, 6, "#8a6420"); line(c, x, y + 30, x, y + 46, "#e63946", 3); };
  lantern(117, 110, twin ? "#2a9d8f" : "#e63946"); lantern(210, 92, "#ffd166"); lantern(470, 96, "#f28ba8"); lantern(300, 120, "#f4a261");
  // stalls and awning; stripe missing in twin
  rect(c, 30, 300, 210, 130, "#6d4c41"); rect(c, 330, 300, 226, 130, "#5d4037");
  for (let i = 0; i < 7; i++) { if (twin && i === 3) { rect(c, 196 + i * 28, 150, 28, 58, "#f4f1de"); continue; } rect(c, 196 + i * 28, 150, 28, 58, i % 2 ? "#f4f1de" : "#e63946"); }
  c.beginPath(); c.moveTo(186, 208); for (let i = 0; i <= 7; i++) c.arc(210 + i * 28, 208, 14, Math.PI, 0, true); c.fillStyle = "#e63946"; c.fill();
  tri(c, 20, 300, 135, 238, 250, 300, "#2a9d8f"); tri(c, 320, 300, 443, 238, 566, 300, "#7b6fd6");
  // fish sign; flips in twin
  rr(c, 420, 112, 74, 44, 8, "#f4f1de"); c.save(); c.translate(457, 134); if (twin) c.scale(-1, 1);
  ell(c, -4, 0, 24, 12, "#2a9d8f"); tri(c, 16, 0, 32, -13, 32, 13, "#21867a"); circ(c, -16, -3, 3.5, "#fff"); c.restore();
  // jars; one fill changes
  const jar = (x, y, col) => { rr(c, x - 17, y - 24, 34, 48, 9, "rgba(220,240,255,.55)"); rr(c, x - 14, y - 4, 28, 25, 6, col); rect(c, x - 18, y - 30, 36, 8, "#8a6420"); };
  jar(120, 330, "#e63946"); jar(176, 330, "#f4a261"); jar(232, 330, "#ffd166"); jar(392, 336, "#2a9d8f"); jar(448, 336, "#e56b8c");
  // named jar at config point
  jar(176, 290, twin ? "#7b6fd6" : "#f4a261");
  lampPost(c, 390, 350, !twin);
  // street, crates, melons, basket, cat
  rect(c, 0, 430, W, 70, "#3a2c4a"); for (let x = 10; x < W; x += 64) ell(c, x, 462, 26, 8, "#4a3a5e");
  rr(c, 36, 386, 92, 48, 6, "#a9744f"); line(c, 36, 402, 128, 402, "#7c4a2d", 4); line(c, 36, 418, 128, 418, "#7c4a2d", 4);
  const melon = (x, y, striped) => { ell(c, x, y, 30, 22, "#2e7d5b"); if (striped) { c.strokeStyle = "#17452f"; c.lineWidth = 4; [-16, 0, 16].forEach((o) => { c.beginPath(); c.ellipse(x + o, y, 8, 20, 0, 0, 7); c.stroke(); }); } };
  melon(82, 400, !twin); melon(140, 412, true); melon(500, 414, true);
  c.fillStyle = "#b07d4f"; c.beginPath(); c.moveTo(196, 404); c.lineTo(272, 404); c.lineTo(256, 448); c.lineTo(212, 448); c.closePath(); c.fill();
  circ(c, 216, 398, 15, "#f4a261"); circ(c, 242, 394, 15, "#fb8500"); if (!twin) circ(c, 230, 380, 15, "#f4a261"); circ(c, 258, 400, 13, "#fb8500");
  cat(c, 516, 398, .95, "#e8dcc8", true, twin);
  rr(c, 300, 398, 58, 40, 6, "#8d6e63"); circ(c, 316, 392, 12, "#e6395c"); circ(c, 340, 390, 12, "#ffd166");
}

function paintObservatory(c, twin) {
  sky(c, "#101736", "#27356b", "#4a4a7a");
  for (let i = 0; i < 70; i++) star(c, (i * 89) % 580 + 3, (i * 41) % 260 + 6, i % 7 ? 2.5 : 4.5, "rgba(255,243,196,.9)");
  if (!twin) star(c, 234, 70, 9);
  // ringed planet; ring tilt differs
  circ(c, 105, 100, 34, "#c9a0dc"); ell(c, 94, 88, 20, 10, "#e3c6f2", -.4); ell(c, 118, 114, 16, 8, "#a87fc4", -.4);
  c.save(); c.translate(105, 100); c.rotate(twin ? .12 : -.38); c.strokeStyle = "#ffd166"; c.lineWidth = 7; c.beginPath(); c.ellipse(0, 0, 58, 15, 0, 0, 7); c.stroke(); c.restore();
  // comet; tail shorter in twin
  circ(c, 363, 80, 13, "#e0fbfc"); const tail = twin ? 52 : 104;
  tri(c, 356, 72, 363 - tail, 34, 370, 88, "rgba(142,202,230,.75)"); tri(c, 358, 84, 363 - tail * .8, 58, 372, 90, "rgba(255,255,255,.55)");
  circ(c, 500, 66, 22, "#f6e7b8"); circ(c, 512, 58, 19, "#18224e");
  ell(c, 293, 540, 430, 150, "#232a52"); ell(c, 40, 510, 220, 110, "#1b2145"); ell(c, 560, 512, 220, 112, "#1b2145");
  // tower and dome; slit moves in twin
  rect(c, 218, 262, 150, 190, "#5b4b8a"); rect(c, 218, 262, 150, 18, "#463a6e");
  for (let x = 232; x < 360; x += 30) line(c, x, 280, x, 452, "rgba(0,0,0,.18)", 3);
  c.fillStyle = "#8ecae6"; c.beginPath(); c.arc(293, 262, 92, Math.PI, 0); c.fill();
  c.fillStyle = "#6fb3d9"; c.beginPath(); c.arc(293, 262, 92, Math.PI, Math.PI * 1.5); c.lineTo(293, 262); c.fill();
  const slitX = twin ? 330 : 282;
  c.save(); c.beginPath(); c.arc(293, 262, 92, Math.PI, 0); c.clip(); rect(c, slitX, 158, 26, 110, "#101736"); rect(c, slitX + 4, 158, 5, 110, "#ffd166"); c.restore();
  circ(c, 293, 166, 8, "#ffd166"); line(c, 293, 166, 293, 140, "#ffd166", 4); star(c, 293, 132, 9);
  // round window colour, candle window
  circ(c, 199, 330, 24, "#f4f1de"); circ(c, 199, 330, 18, twin ? "#7b6fd6" : "#ffd166"); line(c, 199, 312, 199, 348, "#f4f1de", 4); line(c, 181, 330, 217, 330, "#f4f1de", 4);
  rr(c, 148, 226, 34, 48, 14, "#33415e"); rect(c, 160, 252, 10, 16, "#f4f1de"); if (!twin) ell(c, 165, 242, 6, 11, "#ffb703");
  rr(c, 318, 330, 30, 42, 6, "#ffd166"); line(c, 333, 330, 333, 372, "#8a6420", 4);
  rr(c, 262, 386, 62, 66, 26, "#3a2c4a"); circ(c, 312, 420, 4, "#ffd166");
  // telescope; points lower in twin
  c.save(); c.translate(434, 300); c.rotate(twin ? -.18 : -.62);
  rr(c, -14, -16, 118, 30, 14, "#c9973f"); rr(c, 88, -19, 26, 36, 8, "#8a6420"); rr(c, -34, -10, 24, 18, 6, "#33415e"); circ(c, 104, 0, 11, "#8ecae6");
  c.restore();
  line(c, 434, 312, 404, 404, "#5b3a2a", 8); line(c, 434, 312, 466, 404, "#5b3a2a", 8); line(c, 434, 312, 434, 398, "#7c4a2d", 8); circ(c, 434, 310, 12, "#33415e");
  // wall chart; constellation missing in twin
  rr(c, 486, 140, 62, 76, 6, "#f4f1de"); rect(c, 494, 150, 46, 8, "#8ecae6");
  const pts = [[500, 196], [514, 180], [528, 190], [540, 168]];
  if (!twin) { c.strokeStyle = "#7b6fd6"; c.lineWidth = 2; c.beginPath(); pts.forEach(([x, y], i) => c[i ? "lineTo" : "moveTo"](x, y)); c.stroke(); pts.forEach(([x, y]) => star(c, x, y, 5, "#7b6fd6")); }
  star(c, 504, 168, 4, "#c9973f");
  // fern; frond missing in twin
  rr(c, 28, 330, 38, 34, 5, "#b5542d");
  c.strokeStyle = "#2e9e6b"; c.lineWidth = 5; c.lineCap = "round";
  const fronds = twin ? 5 : 6;
  for (let i = 0; i < fronds; i++) { const a = -Math.PI / 2 + (i - 2.5) * .42; c.beginPath(); c.moveTo(47, 332); c.quadraticCurveTo(47 + Math.cos(a) * 34, 332 + Math.sin(a) * 34, 47 + Math.cos(a) * 52, 332 + Math.sin(a) * 52 + 14); c.stroke(); }
  // desk: book, globe, clock, owl
  rect(c, 70, 448, 450, 18, "#6d4c41"); rect(c, 92, 466, 16, 34, "#5d4037"); rect(c, 478, 466, 16, 34, "#5d4037");
  c.save(); c.translate(126, 418); c.rotate(-.08); rr(c, -34, -24, 68, 48, 5, twin ? "#2a9d8f" : "#7b2d8b"); rr(c, -26, -16, 52, 32, 4, "#f4f1de"); star(c, 0, 0, 11, "#c9973f"); c.restore();
  circ(c, 340, 400, 34, "#2a9d8f"); ell(c, twin ? 352 : 326, 388, 16, 10, "#7fc96b", .4); ell(c, twin ? 322 : 356, 414, 14, 9, "#7fc96b", -.3);
  c.strokeStyle = "#c9973f"; c.lineWidth = 5; c.beginPath(); c.arc(340, 400, 40, Math.PI * .15, Math.PI * 1.15); c.stroke(); line(c, 340, 438, 340, 448, "#8a6420", 6);
  circ(c, 387, 430, 24, "#f4f1de"); c.strokeStyle = "#8a6420"; c.lineWidth = 5; c.beginPath(); c.arc(387, 430, 24, 0, 7); c.stroke();
  line(c, 387, 430, 387, 414, "#26324a", 4); line(c, 387, 430, twin ? 374 : 402, twin ? 440 : 424, "#26324a", 4);
  // owl on a perch; blinks in twin
  line(c, 470, 402, 552, 402, "#5b3a2a", 8);
  ell(c, 504, 362, 30, 38, "#8d6e63"); ell(c, 504, 372, 19, 26, "#d7ccc8");
  circ(c, 492, 342, 11, "#f4f1de"); circ(c, 516, 342, 11, "#f4f1de");
  if (twin) { line(c, 484, 342, 500, 342, "#26324a", 3); line(c, 508, 342, 524, 342, "#26324a", 3); }
  else { circ(c, 492, 342, 5, "#26324a"); circ(c, 516, 342, 5, "#26324a"); }
  tri(c, 498, 352, 510, 352, 504, 362, "#f4a261");
  tri(c, 480, 330, 488, 312, 496, 330, "#6d4c41"); tri(c, 512, 330, 520, 312, 528, 330, "#6d4c41");
  tree(c, 90, 452, .75, "#24513c", "#1d4433"); tree(c, 540, 458, .65, "#24513c", "#1d4433");
  for (let i = 0; i < 12; i++) circ(c, 30 + (i * 97) % 530, 462 + (i * 23) % 28, 3.5, "rgba(255,230,150,.85)");
}

const PAINTERS = { harbor: paintHarbor, garden: paintGarden, market: paintMarket, observatory: paintObservatory };

export function paintScene(ctx, levelId, twin) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(0, 0, W, H, 18); ctx.clip();
  PAINTERS[levelId](ctx, twin);
  ctx.restore();
}
