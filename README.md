[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/tribunshitpost/becak-rush/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/tribunshitpost/becak-rush/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
# BECAK RUSH — Satu prompt. Satu becak. Macet Jakarta.

A tiny browser game built from one prompt: *"Build a tiny browser game where you ride a becak through Jakarta traffic, dodging cars and buses while collecting rupiah coins."*

Ride a becak through sunset Jakarta — Monas on the skyline, angkot and bajaj weaving past, potholes everywhere. Dodge traffic across 3 lanes, collect rupiah coins, chase your best score. **First to 200 points hits the target — who gets there first wins.** No assets, no network: one `index.html`, canvas 2D, WebAudio synth for coin chimes, crash thuds and engine hum.

Controls: Arrow keys / W A S D (up/down lanes, left/right speed nudge), P pause, R ride again. Touch buttons on mobile. Deterministic demo autopilot: open `index.html?demo=1` and the becak rides itself.

## Run it

```sh
node main.ts        # validates POST.json and copies it to ./out (or $MAKEFUN_OUTPUT_DIR)
```

Then open `index.html` in any browser. No build step, no dependencies.

## Files

- `index.html` — the whole game
- `main.ts` — Node 22 stdlib-only POST.json validator/copier
- `POST.json` — the X post URL for this entry (placeholder until the real post is live)
- `LICENSE` — MIT
