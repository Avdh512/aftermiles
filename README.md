> **Branch: `first-prototype` - early browser prototype**
>
> **Play this prototype online:** <https://aftermiles-old-avdh.surge.sh>
>
> This branch intentionally preserves the first standalone browser road-trip prototype. It is kept for history and reference.
>
> The actively maintained, latest version lives on the **`main`** branch: <https://github.com/Avdh512/aftermiles/tree/main>
>
> If you are looking for the current AFTERMILES release, use `main`.

# AFTERMILES

A quiet, browser-playable road trip through an abandoned countryside. Drive an old pickup, keep the radio on, watch the light change, and carry a small broken handheld toy named MILO.

Built with **Three.js**, **WebAudio** and **Vite**. Runs in Chrome (or any modern WebGL browser).

![AFTERMILES](docs-banner.jpg)

## Play it

### The easy way (Windows)

1. Download or clone this branch.
2. If you want the included build, double-click **`PLAY_AFTERMILES.bat`**.
3. Chrome (or your default browser) opens at `http://127.0.0.1:5175`.

This branch contains a built version in `dist/`, so Node dependencies are **not** required to play. Node.js is only used to run the tiny local web server.

### If the .bat does not work

Open a terminal in this folder and run:

```bash
node server.cjs
```

Then open <http://127.0.0.1:5175>.

### Development

```bash
npm install
npm run dev
```

The Vite dev server opens at <http://127.0.0.1:5173>.

```bash
npm run build
npm run preview
```

## Controls

| Key | Action |
| --- | --- |
| `W` / `â†‘` | Accelerate |
| `S` / `â†“` | Brake / reverse |
| `A` / `â†` | Steer left |
| `D` / `â†’` | Steer right |
| `Space` | Handbrake |
| `C` | Cockpit / chase camera |
| `E` | Inspect MILO when stopped |
| `M` | Open / close the radio |
| `Esc` | Pause or close the current panel |
| `Enter` | Start journey from the menu |

## The journey

1. **Forgotten Countryside** â€” a campsite at the edge of the pines.
2. **Old Village** â€” empty houses, an abandoned HARLOW petrol station, telephone wires.
3. **Mountain Pass** â€” guardrails, snow, a long tunnel and a view over the valley.
4. **Lakeside** â€” a rest stop, dock, rowboat, reeds and low mist.
5. **Eden** â€” a functioning settlement with warm windows, gardens and a greenhouse.

There are no missions, enemies or survival meters. Drive, listen, arrive, continue.

## Features

- A continuous 5.6 km procedural route with five distinct destinations.
- Detailed procedural pickup with a fully modelled first-person cab: dashboard, gauges, steering wheel, mirrors, radio, headlights and MILO on the dash.
- Heavy, smooth acceleration/braking, steering, suspension bob, body roll, wheel rotation, handbrake and prop collisions.
- MILO inspection screen: drag to turn the toy, press its three buttons, watch the cracked LCD pixel friend react, then put it back.
- Retro dashboard radio with **15 original tracks** synthesised in real time with WebAudio, shuffle, playlist, prev/next, seek-time readout, album art and volume.
- User tape deck: add local audio files to the in-game playlist.
- Official Spotify embed / external link for the reference track **â€œShutting Downâ€ by blazed**.
- Golden hour â†’ dusk â†’ night lighting, stars, moon, headlights, street lamps and warm windows.
- Changing weather (clear, mist, rain), wet asphalt, rain particles, low fog, wind-blown vegetation, birds and drifting dust.
- Free CC0 environment models and textures from Poly Haven and Quaternius.
- Minimal cinematic HUD, arrival moments, pause, settings and radio panels.

## Music / Spotify

The 15 built-in tracks are **original compositions generated procedurally in the browser**. No Spotify stream, copyrighted audio, or extracted song data is included or redistributed.

The requested reference track is available through Spotify's official embed and an official Spotify link inside the radio. That lets you listen to the real track through Spotify without the game shipping a copy of it.

## Tech notes

- `three` for WebGL, terrain, instanced forests and post-processing.
- Post-processing: bloom + output pass; performance can be adjusted in Settings.
- All audio (music, engine, wind, birds, rain, UI, MILO beeps) is synthesised with WebAudio.
- Assets live in `public/assets` and are packed into `dist/assets` on build.
- The game exposes `window.aftermiles` for debugging and development.

## Folder map

```
AFTERMILES/
  dist/                 built, runnable game
  public/assets/        models, textures, HDR, fonts
  src/
    main.js             game loop, journey, state, input
    world.js            route, terrain, road, landmarks, sky, weather
    truck.js            pickup model, cockpit, physics, camera
    audio.js            original synth soundtrack + engine/ambience/SFX
    milo.js             MILO model and pixel screen
    milo-inspector.js   interactive 3D inspection scene
    materials.js        CC0 texture loading and PBR materials
    models.js           glTF loading and instanced vegetation
    ui.js               HUD, menu, radio, settings, arrival UI
    style.css
  index.html
  server.cjs
  PLAY_AFTERMILES.bat
```

## Credits

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md). All bundled environment assets are CC0 or SIL OFL. The Spotify reference track remains the property of its rights holders and is only played through Spotify's official player.

---

*The road is long. The radio remembers.*
