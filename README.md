# THE WORLD ON ONE PAGE — Thursday 3 December 2026

[![competition](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/KembangPasir-dot/news-image-03dec/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/KembangPasir-dot/news-image-03dec/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

One image summing up the world's news of **Thursday 3 December 2026** — **48 dated stories, 13 regions, 20 fields**, every story sourced and status-badged — for the make.fun **Sum up 3 December's world news in one image** bounty.

## The day in three leads

1. **Russian strike hits Kyiv mall** — a missile hits an Obolon shopping mall; 4 killed, 7+ hurt. Ukraine hits back overnight; Moscow claims 918 drones downed.
2. **Storm floods 20,000 Gaza tents** — heavy rain swamps the tents of displaced families; the UN says 1.4m live in tents.
3. **Tanker hit in Hormuz** — an LNG carrier is struck by a projectile; Trump drops the Iran deal bid; Saudi Arabia and Qatar seal a defence pact.

Around them: Kim meets Xi in Beijing, the world tops 2°C for a whole month (November 2.05°C above pre-industrial), Eisenkot nears a deal to oust Netanyahu, New Mexico sues Musk and xAI over Grok, Congress sends the Epstein files bill to Trump, Nathan Lyon is dropped for the New Zealand Tests, and gold nears $3,680 as oil climbs — plus 35 more dated stories, a UTC timeline, a world map with numbered pins, and a DATE CHECK box listing what was left out because it was not 3 December news (Warren Buffett died 1 Dec; the Premier League results were 2 Dec) and what is still unproven.

## How it is made

`main.ts` (Node 22, standard library only) draws the whole front page in code and writes `entry.png` (1024×1024, deterministic — two runs produce identical bytes). No network, no photos: every scene is an original flat drawing, and all text uses a 5×7 bitmap font written for this entry.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — entrypoint: renders the page, writes `entry.png`.
- `src/stories.js` — the 48 dated stories, timeline, stats, DATE CHECK (all verified against their sources on 3 Dec 2026).
- `src/layout.js` — the front page: masthead, giant date, stat bar, region strip, UTC timeline, leads + map, picture grid, ALSO list, DATE CHECK, legend.
- `src/scenes.js` — the 13 drawn scenes (missile strike, flooded tents, tanker, leaders, Sudan, thermometer, parliament, church, tower, gavel, Capitol, cricket, markets chart).
- `src/map.js` — simplified world map with numbered pins.
- `src/canvas.js` — RGB pixel buffer and flat drawing primitives.
- `src/font.js` — 5×7 bitmap font, measure / wrap / draw.
- `src/png.js` — deterministic PNG encoder (zlib + hand-rolled CRC32).

Status badges on every story: **OFFICIAL** (the authority's own word) · **CONFIRMED** (2+ outlets) · **REPORTED** (one outlet or monitor) · **CLAIM** (one side's word, unverified). Times are UTC. Scenes are drawings, not photos.
