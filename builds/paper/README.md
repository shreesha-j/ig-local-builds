# Paper Explainer Web Page

This is a web page that plays a 7-beat paper-collage explainer video based on Instagram post `posts/instagram_DhELXmcBvvD`.

## Features Implemented

- **Split Screen View**: Shows hand-drawn storyboard on the left and final paper-collage animation on the right
- **7-Beat Animation**: Each beat lasts approximately 3.2 seconds (22.4 seconds total)
- **Procedural Background Textures**: SVG-based grain and vignette effects with color changes per beat
- **Paper Sticker Effects**: 
  - White paper border (6px)
  - Soft drop shadow (0 6px 10px rgba(0,0,0,.18))
  - Slight random rotation
- **Responsive Design**: Adapts to mobile view with vertical stacking
- **Controls**:
  - Play/pause button (Space key)
  - Scrub bar with beat markers (click to jump to beat)
  - Previous/next beat navigation (Arrow keys)
  - Split view toggle (S key)

## File Structure

```
builds/paper/
├── code/
│   ├── index.html          # Main HTML structure
│   ├── styles.css          # CSS styling
│   └── script.js           # JavaScript animation logic
├── raw/                    # Raw assets and data
│   ├── post.md             # Instagram post information
│   ├── info.json           # Post metadata
│   └── frames/             # Animation frames (16 images)
└── README.md               # This file
```

## Technical Details

- **Animation Timing**: Quantized to 12 fps as required
- **Visual Styles**: 
  - Stage background: warm off-white (#efe9df) with procedural texture
  - Beat-specific background colors from palette: #e9dcc3, #d9e4cf, #f1d9b5, #cfdde6, #ead0c3, #e4dccb, #f0e3cf
  - Stickers with paper border and drop shadow effects
- **Responsive Design**: 
  - Desktop: Side-by-side split view
  - Mobile: Vertical stacking of views
- **Controls**:
  - Space key for play/pause
  - Arrow keys for beat navigation
  - S key to toggle between split and final view

## Usage

1. Open `index.html` in a web browser
2. Use controls to play/pause, scrub, or navigate beats
3. Toggle between storyboard and final views using the 'S' button
4. The animation loops automatically

## Requirements

- Modern web browser with SVG support
- All assets in the `frames/` directory (16 images total)