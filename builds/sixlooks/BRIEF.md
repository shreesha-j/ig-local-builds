# BRIEF: sixlooks (post `posts/instagram_Dgm_wQBm9eR`, a carousel of 8 videos)

**What the post shows:** six AI "video looks" applied to footage: **Thermal, Glass Distortion, Super 8, Mixed Media, Night Vision, Datamosh**.

**What you build:** a **real-time WebGL2 effects lab** that applies those six looks live to moving footage, with a crisp viewer UI.

## Source footage (no video files needed)
- Generate 3 photoreal stills with the local image model, at 1344×768 (16:9):
  - a beach at golden hour with people walking far away;
  - a rainy neon city street at night;
  - a woman in a sunflower field, three-quarter view.
- Also make a depth map for each (`local.py depth`).
- Animate each still as footage in the shader: a slow push-in (Ken Burns), depth parallax from a sine camera drift, and a subtle per-pixel shimmer, so the effects have real motion and frame-to-frame change to work on.
- Optional: a "Use my camera" button (getUserMedia, on click only) as a 4th source.

## The six effects (fragment shaders on a full-screen quad; render the source to a texture first)
1. **Thermal:** luminance (plus a little blur) mapped through an ironbow gradient `#000010 → #2b0a6b → #b0126a → #f05a00 → #ffd200 → #ffffff`. Add sensor noise, a slight 2-frame lag, and a HUD crosshair with a "36.8°C" readout that follows the brightest spot.
2. **Glass distortion:** refraction through animated fluted (ribbed) glass. Use vertical ribs 28 px wide with a normal-based UV offset and chromatic dispersion (R/G/B offset differently), a highlight streak per rib, and slow drift.
3. **Super 8:** 18 fps time stepping; gate weave (±2 px jitter); heavy grain; warm Kodachrome grade (lift the shadows to teal, warm the highlights); a vignette; a light leak (orange radial gradient) pulsing every ~4 s; dust specks and scratches; rounded frame corners with a sprocket-hole strip at the left edge.
4. **Mixed media:**
   - posterise to 5 tones;
   - a halftone dot screen on the shadows;
   - a paper texture;
   - hand-drawn scribble outlines from Sobel edges (offset by noise);
   - one random "cut-out" rectangle shown in colour while the rest is duotone.
5. **Night vision:** green phosphor (`#7dff6a`), bloom on the highlights, scanlines, noise, a circular vignette (a binocular mask, optional toggle), and a "NV-2 · REC ●" HUD in mono.
6. **Datamosh:** a ping-pong feedback buffer. Every frame, displace the PREVIOUS output by a block motion field (16 px blocks, vectors from the frame difference plus noise). Every 3 s, simulate an I-frame drop so the smear holds and melts, then snap back to clean every 6 s. Keep it colourful, with pixel blocks visible.

## UI (crisp)
- A big viewer (16:9, 12 px radius) at the top, then 6 effect tiles under it: each a live mini preview with its name in mono and a number 1–6.
- A source switcher (3 chips plus camera).
- An "Intensity" slider (0–1, mixes the effect with the original).
- A **compare slider**: drag a vertical divider on the viewer to see original vs effect.
- Keys: 1–6 effect, ←/→ source, `C` compare.
- Dark UI: `--bg:#0b0b0c`, hairlines `--line`, labels in `Geist Mono` 12 px uppercase. The title "Six Looks" in `Geist` 500 at `--t-xl`.

## Done when
- All six effects are clearly distinct, animated and good-looking, at 60 fps at 1440×900.
- The compare slider and keys work.
- `ERRORS: []`.
- The phone view shows the viewer plus a horizontal tile strip.
