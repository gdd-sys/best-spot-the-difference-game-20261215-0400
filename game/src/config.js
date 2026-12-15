// Twinlight Atelier level book: four hand-drawn twin scenes, rising counts.
// Each difference is a point in panel space (0..1 across, 0..1 down) with a
// fair click radius; scenes.js reads the same ids to paint the right twin.

export const PANEL = { w: 586, h: 500, y: 150, leftX: 34, rightX: 660 };
export const VIEW = { w: 1280, h: 720 };

const d = (id, x, y, r, label) => ({ id, x, y, r, label });

export const LEVELS = [
  {
    id: "harbor",
    name: "1 · Harbor Dawn",
    mood: "Seven disagreements before the boats wake.",
    seconds: 150,
    hints: 3,
    diffs: [
      d("sun", 0.79, 0.20, 0.085, "the sun wears a different face"),
      d("flag", 0.324, 0.22, 0.070, "the tower flag changed colour"),
      d("bird", 0.56, 0.16, 0.065, "a gull slipped away"),
      d("window", 0.17, 0.56, 0.060, "one cottage window went dark"),
      d("boat", 0.68, 0.76, 0.085, "the little boat lost its stripe"),
      d("cat", 0.43, 0.84, 0.070, "the pier cat changed its tail"),
      d("lamp", 0.90, 0.60, 0.065, "a harbour lamp is missing its glow"),
    ],
  },
  {
    id: "garden",
    name: "2 · Clockwork Garden",
    mood: "Nine, and the gears are counting with you.",
    seconds: 170,
    hints: 3,
    diffs: [
      d("moon", 0.14, 0.15, 0.075, "the crescent turned around"),
      d("gear", 0.50, 0.24, 0.10, "the great gear lost a tooth"),
      d("rose", 0.24, 0.72, 0.065, "a rose changed its colour"),
      d("bee", 0.70, 0.38, 0.060, "a bee vanished from the arch"),
      d("key", 0.84, 0.62, 0.065, "the winding key points elsewhere"),
      d("mushroom", 0.38, 0.86, 0.065, "a mushroom lost its spots"),
      d("butterfly", 0.62, 0.66, 0.060, "the butterfly swapped wings"),
      d("clock", 0.50, 0.52, 0.070, "the garden clock tells another hour"),
      d("fence", 0.08, 0.56, 0.060, "a fence picket is gone"),
    ],
  },
  {
    id: "market",
    name: "3 · Lantern Market",
    mood: "Eleven small lies among the stalls.",
    seconds: 190,
    hints: 2,
    diffs: [
      d("lantern", 0.20, 0.22, 0.065, "a lantern changed colour"),
      d("awning", 0.46, 0.34, 0.075, "the striped awning lost a stripe"),
      d("sign", 0.78, 0.28, 0.065, "the fish sign faces the other way"),
      d("jar", 0.30, 0.58, 0.060, "a spice jar changed its fill"),
      d("kite", 0.65, 0.32, 0.070, "the kite lost its tail bow"),
      d("cat", 0.88, 0.78, 0.065, "the market cat opened its eyes"),
      d("bunting", 0.50, 0.24, 0.065, "one bunting flag is missing"),
      d("melon", 0.14, 0.80, 0.065, "a melon lost its stripes"),
      d("lamp2", 0.70, 0.56, 0.060, "a stall lamp went out"),
      d("basket", 0.40, 0.82, 0.065, "the basket holds fewer oranges"),
      d("moon2", 0.915, 0.17, 0.060, "a star beside the moon is gone"),
    ],
  },
  {
    id: "observatory",
    name: "4 · The Observatory",
    mood: "Thirteen. The astronomer is watching, kindly.",
    seconds: 210,
    hints: 2,
    diffs: [
      d("planet", 0.18, 0.20, 0.080, "the ringed planet lost its ring tilt"),
      d("comet", 0.62, 0.16, 0.070, "the comet tail is shorter"),
      d("dome", 0.532, 0.42, 0.090, "the dome slit moved"),
      d("telescope", 0.74, 0.52, 0.090, "the telescope points lower"),
      d("window", 0.34, 0.66, 0.060, "a round window changed colour"),
      d("owl", 0.86, 0.72, 0.065, "the owl blinked"),
      d("star", 0.40, 0.14, 0.055, "one bright star is missing"),
      d("book", 0.215, 0.836, 0.065, "the star atlas changed its cover"),
      d("globe", 0.58, 0.80, 0.070, "the little globe turned"),
      d("candle", 0.28, 0.50, 0.055, "a candle flame went out"),
      d("chart", 0.88, 0.34, 0.065, "the wall chart lost a constellation"),
      d("plant", 0.08, 0.62, 0.060, "the fern lost a frond"),
      d("clock", 0.66, 0.86, 0.060, "the desk clock hands moved"),
    ],
  },
];

export const SCORE = { find: 100, streakBonus: 25, wrongSeconds: 5, hintCost: 40 };
