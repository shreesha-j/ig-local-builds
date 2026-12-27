# BRIEF: kinetic (post `posts/instagram_Deb92wnISDm`)

**What the post shows:** an AI agent producing motion-graphics text animations with sound design inside a video editor.

**What you build:** the motion graphics themselves. This is a **kinetic-typography reel** in the browser with **synthesised sound effects** in sync. Do not build an editor UI, and do not use any product names.

## Reel (original copy): 6 scenes, about 4 s each, 24 s loop, 16:9 stage centred on a black page
1. "MAKE IT MOVE": letters rise one by one from a mask, 40 ms stagger, with a "tick" per letter.
2. "type / that / talks": three words swap in place with a vertical roll (like a slot machine), each with a "whoosh".
3. "BIG." scale-punches from 300% to 100% with a 6-frame motion-blur smear (stacked copies at low opacity), with a "boom".
4. "Every frame, on purpose." is split by a horizontal line: the top half slides left, the bottom half slides right, then they rejoin; with a "swish".
5. A counter from "0" to "1,000,000" (ease-out over 1.6 s) in `Geist Mono` with tabular figures, then "views." appears in `Instrument Serif` italic. A "riser", then a "pop".
6. "Your Studio" traced as an outline (SVG stroke-dashoffset), then filled with `--accent`, then the end card "Start a project →". With a "chime".

## Look
- Black `#0b0b0c`, off-white `#f2f0ea`, and one accent `#ff4d00`.
- Type: `Inter Tight` 900 for the punches, `Geist` 500 for the body, `Instrument Serif` italic for the soft words, and `Geist Mono` for the labels.
- Keep the composition on a 12-column grid with generous negative space. Every scene's text is optically centred or deliberately left-aligned to the grid, never random.
- A thin progress bar under the stage with 6 scene ticks, and a label `SCENE 03/06` (mono).

## Sound (Web Audio, synthesised; no audio files)
- **tick:** an 8 ms square-wave click, 2.4 kHz.
- **whoosh:** filtered white noise with a bandpass sweeping 400 Hz to 4 kHz over 0.35 s.
- **boom:** a sine at 90 Hz falling to 40 Hz over 0.5 s, plus a noise burst.
- **swish:** a short noise with a highpass sweep.
- **riser:** a saw sweeping 200 Hz to 1.2 kHz over 1.6 s, with a lowpass opening.
- **pop:** a sine at 900 Hz falling to 300 Hz over 60 ms.
- **chime:** two sines (a fifth apart) with 1.2 s decays.

The audio starts only after a click on a big centred "▶ Play with sound" button (autoplay rules), and there is a mute toggle (`M`). Schedule the sounds on `AudioContext.currentTime` so they are frame-accurate with the animation.

## Controls
Space play or pause, ←/→ scene, scene chips under the bar, `M` mute, and `R` restart.

## Done when
- All 6 scenes play in sync with sound, and the timing feels snappy.
- No text overflows at 390 px (scale the type with `clamp`).
- `ERRORS: []`.
- Reduced motion shows each scene's final frame with fades only.
