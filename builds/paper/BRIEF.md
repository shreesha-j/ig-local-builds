# BRIEF: paper (post `posts/instagram_DhELXmcBvvD`)

**What the post shows:** a "paper explainer" video. AI-made pictures are cut out like stickers and animated with code over **7 beats** ("BEAT 1/07"). It is shown as a split screen with a hand-drawn storyboard on the left and the paper-collage final on the right.

**What you build:** a web page that **plays a 7-beat paper-collage explainer**. It has a toggle between the storyboard and final views (side by side or final only).

## Story (original; use this copy)
"How a cup of coffee travels". The beats, at about 3.2 s each (22.4 s total, looping):
1. FARM: "It starts on a hillside." A coffee plant and a sun.
2. PICK: "Picked by hand, cherry by cherry." A hand, a basket and red cherries.
3. DRY: "Dried in the sun for weeks." Beans spread on a rack, the sun moving.
4. SHIP: "Across the ocean in sacks." A cargo ship on paper waves, sacks.
5. ROAST: "Roasted until it cracks." A roaster drum and beans turning brown.
6. GRIND: "Ground just before brewing." A grinder and falling grounds.
7. POUR: "And finally, your cup." A pour-over with steam rising.

## Look (crisp, warm)
- **Stage:** a 16:9 canvas or DOM stage, centred, with a max width of 1280 px and a 12 px radius. Around it: `--bg:#efe9df`, a warm off-white.
- **Stage background:** a kraft or construction-paper texture made procedurally (SVG `feTurbulence` grain plus a soft vignette). Change the background colour per beat from this palette: `#e9dcc3 #d9e4cf #f1d9b5 #cfdde6 #ead0c3 #e4dccb #f0e3cf`.
- **Stickers:** realistic paper-collage cut-outs. Each has a 6 px white paper border (dilate the alpha in PIL), a soft drop shadow (`0 6px 10px rgba(0,0,0,.18)`), and a slight random rotation.
- **Type:**
  - captions in `Instrument Serif` italic at `--t-xl`, on a torn-paper label strip;
  - beat counter and timecode in `Geist Mono` 12 px uppercase, like `BEAT 03/07   00:07.04 / 00:22.40`.
- **Storyboard view:** the same scene as pencil line art on white paper. Make it from each sticker with PIL: grey, edge detection (`ImageFilter.FIND_EDGES`), threshold, darken, with 2 px offset jitter for a sketchy double line. Add a hand-drawn frame border and a beat number in a circle.

## Motion (stop-motion feel)
- Quantise all sticker motion to **12 fps** (step the time: `t = Math.floor(t*12)/12`).
- Each sticker enters with an overshoot slide or pop (`--ease-out`, 0.5 s) and keeps a tiny idle wobble: rotation ±1.2° and 2 px, changing every 1/6 s.
- Between beats, a **paper-tear transition**: the next beat's paper slides in behind a jagged torn edge (an SVG path mask with a random zig-zag edge), taking 0.45 s.
- The steam, sun, waves and falling grounds animate as layered cut-outs, not as particles of light.

## Controls
- Play or pause (Space), and a scrub bar with 7 beat markers (clicking one jumps to that beat).
- ←/→ go to the previous or next beat, and `S` toggles the storyboard/final split.
- Autoplay, muted. There is no audio.

## Assets: generate with the local image model
For each beat, 2–3 sticker subjects (14–18 assets). Use this prompt pattern:
`"paper cut-out collage sticker of <subject>, handmade construction paper, visible paper fibres, layered cut paper shapes, slightly imperfect scissor-cut edges, flat lay photographed from above, soft even light, isolated on a plain flat green background, no text"`
Use size 768×768, then `cut`, then add the white border, then save as webp at 512 px or less.

## Done when
- All 7 beats play smoothly in a loop, and scrub, keys and the split toggle work.
- Every caption is readable, with no overlap.
- `ERRORS: []`.
- The phone view stacks the split vertically.
