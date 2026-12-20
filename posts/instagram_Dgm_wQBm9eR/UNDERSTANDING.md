# What it is  
An Instagram Reel showcasing six AI-generated video effects created by Artlist.io’s platform. The post features static frames from each effect (Thermal, Glass Distortion, Super 8, Mix Media, Night Vision, Datamosh) with consistent UI overlays promoting the tool. Creator John offers "prompts" via comments for users to replicate these effects.  

# The thing to rebuild  
- 8 static frame images (`contact.jpg`, `f00_*.jpg`–`f15_*.jpg`) showing effect previews  
- Text overlays: Effect names, creator credits, and stylized "No [effect]..." phrases  
- Background visuals: Thermal beach, glass-distorted gradients, Super 8 film grain, etc.  

# Timeline  
| Time | On-screen content |  
|------|-------------------|  
| 0.1s–2.5s | Contact sheet (frame `contact.jpg`) showing all effects in a grid |  
| 0.7s–1.9s | Effect 5: Thermal – Dusk beach with glowing figures, "No Thermal lens." text |  
| 1.2s–3.8s | Effect 2: Super 8 – Silhouetted person against sunset, "No film," text |  
| 0.9s–2.3s | Effect 3: Mix Media – Glitchy urban scene with Japanese signage |  
| 1.5s–3.8s | Effect 4: Night Vision – Green-tinted vehicle footage |  
| 1.7s–3.8s | Effect 6: Datamosh – Pixelated glitch art with "No broken files." text |  
| 0.7s–1.8s | Call-to-action frame: Red background, "comment 'AGENT'" prompt |  

# Visual spec  
- **Layout**: Grid of effect previews (contact sheet) + single-effect frames with top-left/right labels and centered text.  
- **Colors**:  
  - Thermal: `#FFC107` (yellow), `#2E5E3A` (dark blue)  
  - Glass Distortion: `#8000FF` (purple), `#FFD700` (gold)  
  - Super 8: `#FFA04D` (orange), `#FFFF00` (yellow)  
  - Night Vision: `#2E5E3A` (green), `#FFD700` (yellow)  
- **Typography**: Bold sans-serif for effect names; handwritten-style for "No" text; distressed font for "filter" in Glass Distortion.  
- **Objects**: Glowing human silhouettes, ribbed glass distortion lines, Super 8 film grain, pixelated Datamosh smears.  

# Motion and interactions  
- **Implied motion**: Text like "bends into strips" (Glass Distortion) suggests dynamic distortion; "pixels smear with movement" (Datamosh) implies motion-triggered effects.  
- **UI behavior**: Static app interface elements (e.g., "Manual" dropdown, microphone icon) appear as overlays but show no cursor/hover interaction in stills.  
- **Transitions**: None visible in frames—each effect is presented as a static screenshot within the Reel.  

# Likely tech  
- **CSS/HTML**: Static layout for frame grids and text (no animation needed).  
- **Local image model**: Generate textures from frame data (`f00_*.jpg`–`f15_*.jpg`) via Stable Diffusion to match exact color palettes.  
- **No shaders/GSAP**: Motion is implied but not present in stills; rebuild focuses on static artifacts only.  

# Ditto build plan  
1. **HTML structure**: Create a grid container with 8 `<div>` elements for frames (using `contact.jpg` as header).  
2. **CSS styling**:  
   - Set background colors per effect (`#FFC107` for Thermal, etc.) using hex codes from visual spec.  
   - Apply bold sans-serif font to labels; handwritten-style font for "No" text via `font-family: 'Courier New'`.  
3. **Image generation**:  
   - Use local image model (e.g., Stable Diffusion) on frame data (`f00_*.jpg`–`f15_*.jpg`) to recreate exact color palettes and text overlays.  
   - Generate missing textures (e.g., glass distortion stripes) via procedural noise in CSS `background-image`.  
4. **Procedural elements**:  
   - Render "No [effect]..." phrases with colored text using CSS variables (`--thermal-yellow: #FFC107`).  
   - Add pixelated Datamosh effects via `background-blend-mode` on glitch textures.  

# Unknowns  
- Exact video transitions between effects (not visible in still frames).  
- Whether the glowing figures are foreground subjects or background elements (inferred as silhouettes from frame notes).  
- Timing of UI interactions (e.g., when "Manual" dropdown appears—only shown statically).  
- Audio context (no speech/transcript provided; "whisper failed" confirms no audio data exists).
