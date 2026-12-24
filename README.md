[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Lethang03/open-world-game-makefun/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Lethang03/open-world-game-makefun/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

# Lantern Vale — Open World Courier

One valley, seven districts, three bridges and a buggy with your name on it.
You are the courier of Lantern Vale: run a six-quest delivery chain that
crosses the whole 3400×2600 world — Old Town Market, Gullhaven Harbour, the
Lantern Lighthouse, snowbound Frostpeak Shrine, Pinewood Forest, the Sunfield
farm fields and Ember Quarry — on foot and by buggy, and light the festival
lantern.

Everything is procedural canvas art and synthesized WebAudio in a single
static `game/index.html`. No assets, no libraries, no network requests.

## Play

Open `game/index.html` in a desktop browser, or serve it:

```sh
cd game && python3 -m http.server 8080   # then http://localhost:8080
```

## What's in the world

- **A real road network** joining every landmark, a river with three plank
  bridges, a working harbour with pier, crane and sailboats, a rotating
  lighthouse beam, a turning windmill and a shrine bell.
- **Travel two ways**: walk/sprint/hop anywhere, or hop into one of three
  buggies (market, harbour, farm) and drive — throttle, steering, dust,
  headlights after dark, slick roads in the rain.
- **A six-quest courier chain** with a quest tracker, gold route line on the
  minimap and full map, distance readout, compass marker and collect steps
  (glow-shells on the beach, pine resin in the forest).
- **Twelve named neighbours** who wander their districts, turn to face you
  and talk; the current quest contact carries a gold `!` beam.
- **Systems**: health/stamina, coins, a market shop (tonic, swift boots,
  grand lantern), 24 hidden golden acorns, click-to-set waypoints, a full
  map with quest log, a day/night cycle with lit windows and lamps, rain
  showers, drifting cloud shadows, pause/help and a festival win screen
  with free-roam afterwards.

## Controls

| Key | Action |
|---|---|
| WASD / arrows | Move |
| SHIFT | Sprint |
| SPACE | Hop |
| E | Enter / exit buggy |
| F | Talk / hand in quest |
| B | Shop (Old Town Market) |
| M | Full map + quest log |
| H | Help |
| P / ESC | Pause |
| U | Sound on/off |
| R | Restart |
| Mouse click | Set waypoint |

## Entry program

`main.ts` (Node 22+, standard library only) copies `game/` and
`screenshots/` into `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes
`dossier.json` with the vendored make.fun library in `vendor/`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
