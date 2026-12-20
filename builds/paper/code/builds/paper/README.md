# Paper Explainer

This is a web page that plays a 7-beat paper-collage explainer video based on an Instagram post. It features a split screen view with hand-drawn storyboards on the left and final paper-collage animations on the right.

## Features

- **7-beat animation loop** (22.4 seconds total, ~3.2 seconds per beat)
- **Split screen view** with storyboard on left and final animation on right
- **Procedural background textures** with SVG grain and vignette effects
- **Paper sticker effects** with 6px white borders, drop shadows, and slight rotation
- **Beat-based color changes** in background using specified palette
- **Responsive design** that stacks views vertically on mobile devices
- **Full keyboard controls** (Space for play/pause, arrow keys for navigation, S key for split toggle)
- **Scrub bar with 7 beat markers** for jumping to specific beats
- **Captions** with Instrument Serif italic font and torn-paper label effect

## Files

- `code/index.html` - Main HTML structure
- `code/styles.css` - CSS styling
- `code/script.js` - JavaScript animation logic
- `raw/frames/` - 7 frame images (001.jpg through 007.jpg) for the animation sequence

## Controls

- **Space** - Play/pause
- **←/→ Arrow keys** - Go to previous or next beat
- **S key** - Toggle between split view and final view
- **Mouse click on scrub bar** - Jump to specific beat