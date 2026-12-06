# AFTERMILES — The Road North (original soundtrack)

Ten original pieces and a full sound-effect set, written for this project.
Everything is synthesised from oscillators, filtered noise and convolution
reverb. There are **no samples** and **no third-party recordings**.

- Listen in the browser: <http://127.0.0.1:5173/soundtrack.html>
- Download everything: `public/downloads/aftermiles-soundtrack.zip` (≈18 MB)

## Tracklist

| # | Title | Length | File |
|---|-------|--------|------|
| 01 | The Road North | 1:12 | `01_the_road_north.mp3` |
| 02 | Harlow, Empty | 1:06 | `02_harlow_empty.mp3` |
| 03 | The Garage at Dusk | 1:00 | `03_harlow_garage.mp3` |
| 04 | MILO's Little Face | 0:55 | `04_milos_face.mp3` |
| 05 | Last Good Summer | 1:10 | `05_last_good_summer.mp3` |
| 06 | Rain on the Roof | 1:22 | `06_rain_on_the_roof.mp3` |
| 07 | Toll Road | 1:04 | `07_toll_road.mp3` |
| 08 | Something We Carry | 1:14 | `08_something_we_carry.mp3` |
| 09 | Night Drive | 1:10 | `09_night_drive.mp3` |
| 10 | Eden, Maybe | 1:16 | `10_eden_maybe.mp3` |

Total runtime ≈ 11:09.

## Sound effects

`public/audio/sfx/`

- `footstep_grass.wav`, `footstep_asphalt.wav`
- `pickup_metal.wav`, `paper.wav`
- `radio_static_loop.wav`, `campfire_loop.wav`
- `wind_loop.wav`, `rain_loop.wav`
- `engine_idle_loop.wav`, `milo_beep.wav`
- `car_horn.wav`, `gear_shift.wav`, `brake_squeal.wav`
- `thunder_far.wav`, `owl_night.wav`, `crickets_loop.wav`
- `crow_call.wav`, `wind_gust.wav`, `door_creak.wav`
- `metal_creak.wav`, `radio_tune_short.wav`, `gravel_scuff.wav`

## Regenerating

```powershell
python tools/generate_soundtrack.py
```

The script writes MP3s, the SFX WAVs, the cover, `tracklist.json` and the
downloadable zip. It reuses existing MP3s, so it is safe to re-run after adding
or editing a track definition.

## About the Spotify link

The track shared during development was a **mood reference only**. It is not
streamed, sampled, downloaded or redistributed, because that would require a
licence from the rights holders. These ten pieces are an original alternative
with a similar slow, lonely, road-at-dusk feeling.

Licence for all generated audio and art: **CC0 1.0**.
