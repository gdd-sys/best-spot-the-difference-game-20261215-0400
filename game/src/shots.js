// Screenshot scenes (?shot=cover|garden|market|observatory): honest mid-hunt
// states of the real game — some differences ringed, several still unfound,
// the remaining counter on show. Used only to take the entry screenshots.

export const SHOTS = {
  cover: { level: 0, found: ["sun", "flag", "boat"], secondsLeft: 96, score: 375, streak: 3, message: "Found: the little boat lost its stripe" },
  garden: { level: 1, found: ["gear", "clock", "rose", "key"], secondsLeft: 118, score: 825, streak: 2, message: "Found: the winding key points elsewhere", hint: "butterfly" },
  market: { level: 2, found: ["lantern", "awning", "sign", "kite", "bunting"], secondsLeft: 104, score: 1450, streak: 4, message: "Found: one bunting flag is missing" },
  observatory: { level: 3, found: ["planet", "comet", "dome", "telescope", "owl", "globe"], secondsLeft: 131, score: 2200, streak: 3, message: "Found: the little globe turned" },
};

export function shotFromQuery(search) {
  const name = new URLSearchParams(search).get("shot");
  return name && SHOTS[name] ? { name, ...SHOTS[name] } : null;
}
