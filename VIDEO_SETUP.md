# Video setup

The video assets required by the current site are already present in `public/videos/`. This document explains what is active, how playback behaves, and how to replace or optimize media without changing application code.

## Active files

| File | Used by | Dimensions | Duration | Approximate size |
|---|---|---|---:|---:|
| `public/videos/homepage.mp4` | `HeroVideo` world backdrop | 1920x1080 | 8 s | 1.1 MiB |
| `public/videos/sunrise.mp4` | `CinematicIntro` opening stage | 1920x1080 | 10 s | 1.4 MiB |
| `public/videos/sunset.mp4` | `CinematicIntro` closing transition | 1920x1080 | 12 s | 1.9 MiB |

The committed primary files total roughly 4.5 MiB. Older references to a 9.7 MB set are stale. `public/videos/optimized/` contains derivative/alternate encodes and is not the primary path referenced by the active components.

Poster/fallback imagery includes `public/images/hero-world-poster.jpg` and gradient/CSS fallbacks in the components.

## Current playback behavior

### Homepage world backdrop

`HeroVideo` uses `/videos/homepage.mp4`:

- muted, looping background video
- starts only after the cinematic intro is complete or skipped
- exposes a pause/play control
- pauses when offscreen, when the document is hidden, when the video errors, or when reduced-motion behavior requires it
- falls back to poster/gradient presentation when video cannot play

### Cinematic intro

`CinematicIntro` uses `/videos/sunrise.mp4` and `/videos/sunrise`/`sunset` imagery in a five-second crimson intro sequence. It is skipped for reduced-motion users, fragment navigation, same-session visitors, and repeat visits within five minutes.

### Non-active legacy components

`VideoSunriseSunset.tsx` and `SequentialIntro.tsx` remain in the component tree but are not part of the active homepage composition. Documentation and replacement work should target `CinematicIntro` and `HeroVideo`, not those legacy components.

## Replacing a video

1. Export or encode H.264 MP4 with yuv420p pixel format for broad browser support.
2. Keep the asset visually dark enough for white/crimson overlay text.
3. Use the same dimensions unless there is a design reason to change them; 1920x1080 is the current baseline.
4. Keep homepage background footage short and seamless when looped.
5. Replace the file in `public/videos/` using the existing filename, or update the component reference in a separate application-code change.
6. Run `npm run build` and manually test first visit, repeat visit, reduced motion, mobile viewport, and pause/play behavior.

A video replacement is a doc/asset change only when it uses the same path and does not alter component behavior.

## Optional optimization commands

The repository contains helper scripts in `scripts/` for ffmpeg-based optimization. They are operator utilities rather than part of the application build. Some still contain legacy local paths such as `/home/paradigm/red-team-portfolio`; inspect and adjust paths for the machine where they are run before using them.

A typical direct ffmpeg encode is:

```bash
ffmpeg -i input.mov \
  -c:v libx264 -preset slow -crf 26 \
  -pix_fmt yuv420p -movflags +faststart \
  -an output.mp4
```

Use `-vf scale=1920:1080` when resizing is needed. Measure quality visually; do not assume a lower CRF/bitrate is acceptable for atmospheric footage.

## Verification checklist

After replacing media:

- file loads directly at `/videos/<name>.mp4` in the running site
- first intro visit does not expose missing/poster flashes beyond intentional fallback behavior
- intro completion enables the homepage video instead of competing with it
- repeat visit within five minutes skips intro
- reduced-motion emulation does not force animated playback
- video file size remains reasonable for a portfolio homepage
- README screenshots and documentation still match the visual design

## Archival note

`public/videos/README.md` and `public/videos/optimized/OPTIMIZATION-REPORT.md` contain older setup instructions written before the current assets were committed. Treat them as historical implementation notes unless they are updated alongside a future media replacement.
