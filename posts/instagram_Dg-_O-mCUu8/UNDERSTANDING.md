# What it is
This Instagram reel promotes five free AI plugins that supposedly simplify 3D animation creation, claiming they "killed" traditional workflows. Created by tiarnan.ai (Tiarnan | AI Automation), the post offers viewers a downloadable package by commenting "ANIMATE." The creator positions these tools as revolutionary for generating full 3D worlds and animations without manual work.

# The thing to rebuild
A static split-screen web page showing sequential plugin UI mockups (MapAnything, Blender MCP, Hunyuan 3D, UniRig, Poly Haven) in the top panel while a speaker appears in the bottom panel. Each frame displays a distinct plugin interface with numbered navigation ("PLUGIN X OF 5") and corresponding visual elements like 3D renders or app windows.

# Timeline
- **001.1s**: Top panel shows "Claude just killed 3D" text over crumbling sand figure; bottom panel features speaker against festive backdrop  
- **003.2s**: Top panel displays "5 free plugins" banner with forest scene; bottom panel shows navigation buttons ("1", "2")  
- **005.3s–007.5s**: Sequential plugin UI for MapAnything (photo upload window, 3D world preview)  
- **009.6s–013.9s**: Blender MCP interface showing TV screen with "Claude connected ✓" and block characters  
- **016.0s–020.3s**: Hunyuan 3D plugin UI with grayscale character model and navigation buttons  
- **022.5s–024.6s**: UniRig interface showing skeleton rigging options in Blender workspace  
- **026.7s–031.0s**: Poly Haven UI displaying Chanel perfume bottle 3D render with "100% free" badge  
- **033.1s**: Split-screen comment prompt ("ANIMATE") over forest scene + speaker  

# Visual spec
**Layout**: Vertical split screen (65%/35%) - top panel = plugin UI, bottom panel = speaker against warm-toned background with Christmas tree/plants.  
**Colors**:  
- Top panel: Red (#E74C3C) banners, yellow (#FFD700) text boxes, brown (#A0522D) accents for macOS windows  
- Bottom panel: Warm orange/yellow gradients (255,180,100), green (#2ECC71) "Sent!" badge  
**Typography**: Bold sans-serif headers (e.g., "PLUGIN 3 OF 5"), regular font for labels ("★15.9K")  
**Objects**:  
- Top panel: macOS-style windows with red/yellow/green dots, dashed upload boxes, 3D renders (sand figure, forest, Chanel bottle)  
- Bottom panel: Static speaker image, string lights, potted plant  

# Motion and interactions
- **Text transitions**: "PLUGIN X OF 5" banners fade in/out at each timestamp (001.1s → 033.1s)  
- **UI navigation**: Green checkmarks highlight selected plugins; red circles indicate active step ("4 UniRig")  
- **Implied motion**: Glowing wire connecting "Claude" character to TV screen (011.8s), radiating red lines on perfume bottle (028.9s)  
- **No actual interaction**: All frames are static screenshots; no cursor/hover states visible  

# Likely tech
- **Three.js / WebGL shaders**: For 3D renders (sand figure, Chanel bottle) using `THREE.MeshStandardMaterial` with custom lighting  
- **CSS animations**: Text fade-ins ("PLUGIN X OF 5") via `@keyframes` and opacity transitions  
- **Static image generation**: Plugin UI mockups rendered as SVGs or canvas elements (no video)  
- **Reasoning**: Source frames show static screenshots; no motion cues beyond implied effects. The reel's "rebuild" must be purely visual, not interactive.  

# Ditto build plan
1. Create HTML structure with `<div class="split-screen">` containing top/bottom panels  
2. Generate textures via local model:  
   - Sand texture (crumbling figure) using `three.js` + `SimplexNoise`  
   - Chanel perfume bottle render via `Three.js` with `MeshStandardMaterial` and custom UV mapping  
3. Implement plugin UI as static SVGs:  
   - macOS window frames (`<path>` for red/yellow/green dots)  
   - Navigation buttons (red circles, green checkmarks) using CSS pseudo-elements  
4. Add CSS animations:  
   - `@keyframes fadeIn` for "PLUGIN X OF 5" banners at each timestamp  
   - `transition: opacity 0.3s ease` for text elements  
5. Embed static images for speaker background (Christmas tree, string lights) and plugin visuals  

# Unknowns
- **Speaker's actual video**: Only static frames provided; no audio/video source exists in source material  
- **Exact transition timing**: Frames show static UI but not animation speed between plugins  
- **"Comment ANIMATE" interaction**: How the comment prompt triggers download isn't shown (only final frame shows "Sent!" badge)  
- **3D model details**: Sand texture's granularity, perfume bottle's reflection quality must be guessed from visual cues
