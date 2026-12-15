# Twinlight Atelier — spot the difference

[![best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gdd-sys/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gdd-sys/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

Two pictures hang side by side in the atelier, painted by the same hand —
almost. Somewhere between the original and its twin, small things have
changed their minds: a flag, a cat's tail, a clock's hour. Find every
disagreement before the lamp goes out.

## How to play

- **Click either picture** where the twins disagree. A find rings both
  panels in gold, bursts into sparks, and names what changed; the counter
  up top always says how many differences remain.
- **Wrong clicks cost 5 seconds** and break your streak. Streaks pay
  +25 a find, and finishing early pays 5 points a second left.
- **Four scenes, rising counts:** Harbor Dawn (7), Clockwork Garden (9),
  Lantern Market (11), The Observatory (13) — each painted entirely from
  code, each difference hidden by design: colours swapped, objects gone,
  a telescope lowered, an owl that blinked.
- **Hint (H)** leans a dashed lamp-ring toward one hiding difference,
  for 40 points and one of your few hints. **Arrows + Enter** aim a
  magnifier by keyboard; **R** restarts, **1–4** change scene, **M**
  mutes the synthesised chimes.

## Run it

Static files, no build step, no network requests — open `game/index.html`
in desktop Chrome, or serve the folder:

```sh
node serve.ts            # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in + dossier
```

## Layout

- `game/index.html` + `game/style.css` — the page shell
- `game/src/config.js` — the four scenes and every difference's hiding place
- `game/src/scenes.js` — the painter: both twins of every picture, from code
- `game/src/main.js` — hunt state, markers, counter, timer, hint, overlays
- `game/src/audio.js`, `shots.js` — synthesised sound, screenshot scenes
- `main.ts` — copies `game/` + `screenshots/` out and writes `dossier.json`
  via the kit's `vendor/makefun-game.ts` (unchanged)
- `screenshots/` — four real renders (`?shot=cover|garden|market|observatory`)

All names, art and sounds are original; every scene is drawn on canvas and
every sound is synthesised with WebAudio. MIT licensed.
Trust the counter — and check the cat twice.
