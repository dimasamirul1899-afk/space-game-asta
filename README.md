# Lumen Wake

A small ship. An ancient sky. Explore the Quiet Reach, recover three lost voices, and carry their song home before the star-road closes.

[![make.fun competition](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/c/best-space-exploration-game-20261204-1200)
[![Rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/dimasamirul1899-afk/space-game-asta/rank.svg)](https://make.fun/c/best-space-exploration-game-20261204-1200)
[![Reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/dimasamirul1899-afk/space-game-asta/reward.svg)](https://make.fun/c/best-space-exploration-game-20261204-1200)

## Play

Run `node serve.ts`, then open http://localhost:8080. The game needs no install, build, external assets, or network connection. A current desktop Chrome browser is recommended.

- WASD or arrow keys: thrust. Release to drift; Space brakes.
- Click a planet or a site on the minimap: autopilot into orbit.
- Hold E at low speed in orbit: scan. Choose how to use each discovery.
- M: expand the sector chart. Click a world to plot a course.
- Recover echoes at Vesper Glass, Choir of Salt, and The Last Bloom; hold E at the Lantern to win.
- The Pale Garden and Drifting Archive offer fuel, repairs, or upgrades. Travel around the amber ion storm or recover shielding first.

Fuel powers thrust, including autopilot corrections. Drifting conserves propellant. Discovery choices pause flight and the countdown while you read. The expedition ends if the 4-minute wake closes, the hull fails, or the ship runs out of fuel and stops away from a world. Survey score rewards discoveries, remaining time, and hull integrity.

## Export

`MAKEFUN_OUTPUT_DIR=/tmp/lumen-output node main.ts`

The entrypoint uses only Node's standard library and the unchanged kit dossier library. It resolves source folders relative to itself, copies the committed game and screenshots, and builds the canonical dossier. It never launches a browser or reaches the network. Screenshots are actual Chromium renders captured during development.

## Source

`sector.js` defines the fixed expedition; `expedition.js` owns flight, resources, discoveries and endings; `render.js` draws procedural planets, ship, storm and charts; `audio.js` synthesizes original sound cues; `main.js` connects controls and telemetry. All names, artwork, writing and game code are original. MIT licensed; the dossier library is provided by the competition kit.
