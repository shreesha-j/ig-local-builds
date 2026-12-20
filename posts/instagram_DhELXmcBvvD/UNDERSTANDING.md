# What it is  
A split-screen Instagram Reel comparison showing hand-drawn storyboards versus final paper collage animations for a "paper explainer" video. Ryan Simpson (ryanprompts) created it to demonstrate how AI-generated visuals are cut into sticker-like elements and animated with code, claiming the technique defies traditional editing limits. The creator offers a skill-sharing CTA via comments ("Comment PAPER").  

# The thing to rebuild  
A static split-screen UI comparison artifact:  
- Instagram Reel screenshot interface showing left (hand-drawn storyboard) vs right (paper collage video frame)  
- Fixed timecode bars with "BEAT X/07" labels and timestamps (e.g., `00:02.16 / 00:23.62`)  
- Static text overlays including "From storyboard to final", "STORYBOARD/FINAL" labels, and CTA ("Comment PAPER...")  

# Timeline  
000.7s → Instagram UI showing notebook-style storyboard vs video frame with clock tower  
002.2s → Storyboard sketch labeled "PAPER EXPLAINER 02 / YEAR WIPES" vs green screen final  
003.7s → Notebook page "03 / STICKER CUTOUT" vs blank beige rectangle (no motion)  
005.2s → Hand-drawn storyboard with film projector notes vs green screen video frame  
006.7s → Storyboard sketch ("04 / CODE RIG") vs vintage film equipment collage  
008.1s → Notebook page "05 / SKYSCRAPER" vs blue sky paper collage  
009.6s → Storyboard with parallax notes vs solid blue rectangle (final frame)  
011.1s → Storyboard sketch ("05 / SKYSCRAPER") vs skyscraper collage with speech bubble  
012.6s → Notebook page "05 / SKYSCRAPER" vs blue sky paper collage  
014.1s → Storyboard notes ("Fly up to t...") vs blue sky video frame  
015.6s → Typewriter storyboard ("AI CAN'T ED") vs vintage typewriter collage  
017.0s → Notebook page "07 / LAPTOP -- TV" vs laptop/TV paper collage  
018.5s → Storyboard with "Claude+ Finished 100%" vs grayscale video frame  
020.0s → Notebook page "07 / LAPTOP → TV" vs wooden TV collage  
021.5s → Storyboard notes ("animated with CLAUDE") vs laptop/TV paper collage  
023.0s → Final split-screen showing laptop inside TV vs sticker CTA  

# Visual spec  
- **Layout**: Vertical split-screen (left = storyboard, right = final video frame) on black background; fixed timecode bar at bottom  
- **Colors**:  
  - Storyboard: Off-white/cream paper with black ink, orange text highlights ("final", "PAPER")  
  - Final frames: Blue sky (#0078D7), beige buildings, green trees, vintage brown TV  
  - UI elements: White/sans-serif text; orange accents for key terms; red dot on "FINAL" label  
- **Typography**: Bold sans-serif headers ("From storyboard to final"), smaller handwritten-style notes on storyboards  
- **Objects**: Spiral notebook pages with hand-drawn sketches (clock towers, film projectors), torn paper collage elements (clouds, skyscrapers), vintage TV/typewriter illustrations  

# Motion and interactions  
- **Frame-by-frame progression**: Reel plays sequentially as implied by timecodes (`00:02.16` → `00:03.63` etc.), but frames are static screenshots showing *only* the comparison UI (no actual video playback visible)  
- **No user interaction**: Zero cursor/hover states shown; all elements are static per frame notes ("static frame," "no motion/interaction")  
- **Timecode bar behavior**: Orange progress bar shows `01–07` beats advancing linearly (e.g., `00:02.16 / 00:23.62` → `00:03.63 / 00:23.62`)  

# Likely tech  
- **CSS/HTML**: Static layout for split-screen UI with fixed timecode bars (no animation needed)  
- **SVG/PNG assets**: Hand-drawn storyboard sketches and paper collage frames as static images (e.g., `contact.jpg`, frame-specific JPGs)  
- **No complex libraries**: No WebGL/GSAP required—this is purely a flat design comparison. Reason: All motion is implied via timecodes, not actual animation in the UI  

# Ditto build plan  
1. Create HTML/CSS structure with black background and vertical split-screen layout (`<div class="split">` with `left`/`right` columns)  
2. Add fixed timecode bar at bottom using CSS pseudo-elements (e.g., `::after` for orange progress bar showing `07/07`)  
3. Insert static images:  
   - `contact.jpg` as header background  
   - Frame-specific JPGs (`f00_000.7s.jpg`, etc.) as `<img>` elements in respective columns (no scaling)  
4. Generate procedural elements:  
   - Timecode text using CSS counters for `BEAT X/07` labels (e.g., `counter-increment: beat;`)  
   - Orange "final" label via pseudo-element on right column (`right-column::before { content: 'FINAL'; color: orange }`)  
5. Add static text overlays with white/sans-serif font for headers ("From storyboard to final") and CTA ("Comment PAPER...")  

# Unknowns  
- **Video playback mechanics**: How the Reel actually plays (e.g., frame transitions) isn't shown—only static screenshots of its UI  
- **"PAPER" button behavior**: The CTA's implementation is implied but not visible (e.g., whether it triggers a download or link)  
- **Animation workflow**: Exact steps for "cutting out stickers in code" aren't depicted—only the final result  
- **Reel timeline**: Actual video duration vs. frame timestamps (`00:23.62` is likely total length, not beat timing)
