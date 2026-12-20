# BRIEF: fivetools (post `posts/instagram_Dg-_O-mCUu8`)

**What the post shows:** a promo reel, "5 free AI tools for 3D animation", with "PLUGIN X OF 5" cards for each tool and a person talking underneath.

**What you build:** a crisp, scroll-driven showcase page in that style, with **no person**. Each tool gets a full-screen section with its own **live three.js mini-scene** that demonstrates what the tool does.

## Sections: a 100vh hero, then 5 × 100vh tool sections (sticky stage with scroll progress)
The hero reads "Five free tools / for 3D animation" in `Geist` 500 at `--t-xxl`, two lines, with "free" in `Instrument Serif` italic, `--accent`. Under it: "Scroll" in mono.

The five tools: show the real project names as plain text (no logos), each with a one-line description written by you.
1. **MapAnything:** a photo becomes a 3D world.
   - Scene: a generated photo of a stone courtyard with its depth map (`local.py depth`) turned into a **point cloud** (one point per pixel, every 4th pixel).
   - Scroll morphs it from a flat photo to a 3D cloud that slowly orbits.
2. **Blender MCP:** talk to Blender.
   - Scene: a left panel "terminal" types prompts (mono, character by character):
     - `> add a low-poly island`
     - `> add three palm trees`
     - `> golden hour lighting`
   - After each, objects pop into a 3D viewport on the right (island, palms and lighting change, all built from primitives), with a grid floor and viewport gizmo styling.
3. **Hunyuan 3D:** one image becomes a 3D model.
   - Scene: a generated product photo of a ceramic vase on a plain background, cut out.
   - The image tilts and **extrudes into a displaced 3D relief** (plane geometry with displacement from its depth map), then turns 30°.
4. **UniRig:** auto-rigging.
   - Scene: a stylised low-poly humanoid (capsules and boxes).
   - A skeleton draws itself bone by bone (lines and joint spheres in `--accent`), then the figure waves (a simple bone animation).
5. **Poly Haven:** free HDRIs, textures and models.
   - Scene: three spheres (chrome, rough clay, brushed metal) on a plinth, lit by a procedural gradient environment.
   - A row of "asset cards" (swatches) underneath. Hovering a card swaps that sphere's material.

## Layout per section
- **Left, 5 of 12 columns:**
  - `TOOL 0X / 05` in mono;
  - the name in `Geist` 500 at `--t-xl`;
  - the one-line description;
  - 3 bullet facts you write;
  - a pill link "Project page ↗". Use these URLs: `https://github.com/facebookresearch/map-anything`, `https://github.com/ahujasid/blender-mcp`, `https://github.com/Tencent-Hunyuan/Hunyuan3D-2`, `https://github.com/VAST-AI-Research/UniRig`, `https://polyhaven.com`.
- **Right, 7 of 12 columns:** the three.js scene in a 12 px rounded frame with a hairline border, label chips in the corners ("INPUT", "OUTPUT").
- A fixed right-edge **progress rail**: 5 dots, the current one filled `--accent`, clickable.
- Text enters per section: the number, then the name, then the line, staggered 60 ms (`--ease-out`, translate 16 px plus fade).

## Look
Dark: `--bg:#0b0b0c`, `--accent:#7c5cff` (electric violet). Use one WebGLRenderer with scissor viewports, or one canvas per section that only renders while visible (IntersectionObserver). Pixel ratio min(2, dpr).

## Assets (local image model)
- Courtyard photo: 1344×768, photoreal, plain daylight.
- Vase product photo: 768×1024, plain light-grey backdrop, then `cut`.
- Depth maps for both.

## Done when
- Every section's scene is clearly animated and readable, and scroll drives the morphs.
- The rail, links and hover swaps work.
- `ERRORS: []`.
- The phone view stacks text above the scene (scene 60vh).
