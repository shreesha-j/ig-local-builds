// Animation constants
const BEAT_DURATION = 3200; // 3.2 seconds per beat
const TOTAL_BEATS = 7;
const TOTAL_DURATION = BEAT_DURATION * TOTAL_BEATS;
const FPS = 12;
const FRAME_INTERVAL = 1000 / FPS;

// Background color palette for each beat
const BEAT_COLORS = [
    '#e9dcc3', // Beat 1: FARM
    '#d9e4cf', // Beat 2: PICK
    '#f1d9b5', // Beat 3: DRY
    '#cfdde6', // Beat 4: SHIP
    '#ead0c3', // Beat 5: ROAST
    '#e4dccb', // Beat 6: GRIND
    '#f0e3cf'  // Beat 7: POUR
];

// DOM elements
const stage = document.getElementById('stage');
const storyboardView = document.getElementById('storyboardView');
const finalView = document.getElementById('finalView');
const playPauseBtn = document.getElementById('playPauseBtn');
const scrubBar = document.getElementById('scrubBar');
const progressBar = document.getElementById('progressBar');
const beatCounter = document.getElementById('beatCounter');
const splitToggleBtn = document.getElementById('splitToggleBtn');
const backgroundSvg = document.querySelector('.background-svg');
const captions = document.getElementById('captions');
const captionElements = [
    document.getElementById('caption1'),
    document.getElementById('caption2'),
    document.getElementById('caption3'),
    document.getElementById('caption4'),
    document.getElementById('caption5'),
    document.getElementById('caption6'),
    document.getElementById('caption7')
];

// Animation state
let isPlaying = false;
let currentBeat = 0;
let animationId = null;
let lastFrameTime = 0;

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    setupBackground();
    createStoryboardElements();
    createFinalElements();
    setupEventListeners();
    updateBeatInfo();
});

// Set up background with procedural textures
function setupBackground() {
    // Add vignette effect
    const vignette = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    vignette.setAttribute('width', '100%');
    vignette.setAttribute('height', '100%');
    vignette.setAttribute('fill', 'url(#vignette)');
    backgroundSvg.appendChild(vignette);

    // Add gradient for paper texture
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

    // Vignette filter
    const vignetteFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    vignetteFilter.setAttribute('id', 'vignette');
    const feFlood = document.createElementNS('http://www.w3.org/2000/svg', 'feFlood');
    feFlood.setAttribute('flood-color', '#ffffff');
    feFlood.setAttribute('flood-opacity', '0.15');
    vignetteFilter.appendChild(feFlood);
    const feComposite = document.createElementNS('http://www.w3.org/2000/svg', 'feComposite');
    feComposite.setAttribute('in', 'SourceGraphic');
    feComposite.setAttribute('in2', 'flood');
    feComposite.setAttribute('operator', 'in');
    vignetteFilter.appendChild(feComposite);
    defs.appendChild(vignetteFilter);

    // Grain filter
    const grainFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    grainFilter.setAttribute('id', 'grain');
    const feTurbulence = document.createElementNS('http://www.w3.org/2000/svg', 'feTurbulence');
    feTurbulence.setAttribute('type', 'fractalNoise');
    feTurbulence.setAttribute('baseFrequency', '0.02');
    feTurbulence.setAttribute('numOctaves', '3');
    feTurbulence.setAttribute('result', 'noise');
    grainFilter.appendChild(feTurbulence);
    const feDisplacementMap = document.createElementNS('http://www.w3.org/2000/svg', 'feDisplacementMap');
    feDisplacementMap.setAttribute('in', 'SourceGraphic');
    feDisplacementMap.setAttribute('in2', 'noise');
    feDisplacementMap.setAttribute('scale', '5');
    feDisplacementMap.setAttribute('xChannelSelector', 'R');
    feDisplacementMap.setAttribute('yChannelSelector', 'G');
    grainFilter.appendChild(feDisplacementMap);
    defs.appendChild(grainFilter);

    // Add to SVG
    backgroundSvg.appendChild(defs);
}

// Create storyboard elements with proper styling
function createStoryboardElements() {
    const storyboardStickers = [
        { id: 'storyboard-sticker1', src: 'frames/001.jpg', x: 200, y: 150, rotation: 0 },
        { id: 'storyboard-sticker2', src: 'frames/002.jpg', x: 400, y: 200, rotation: 5 },
        { id: 'storyboard-sticker3', src: 'frames/003.jpg', x: 300, y: 100, rotation: -3 },
        { id: 'storyboard-sticker4', src: 'frames/004.jpg', x: 500, y: 250, rotation: 2 },
        { id: 'storyboard-sticker5', src: 'frames/005.jpg', x: 150, y: 300, rotation: -5 },
        { id: 'storyboard-sticker6', src: 'frames/006.jpg', x: 600, y: 180, rotation: 4 },
        { id: 'storyboard-sticker7', src: 'frames/007.jpg', x: 250, y: 220, rotation: -2 }
    ];

    storyboardStickers.forEach(sticker => {
        const stickerElement = document.createElement('img');
        stickerElement.src = sticker.src;
        stickerElement.className = 'sticker';
        stickerElement.id = sticker.id;
        stickerElement.style.left = `${sticker.x}px`;
        stickerElement.style.top = `${sticker.y}px`;
        stickerElement.style.transform = `rotate(${sticker.rotation}deg)`;
        // Add paper border and shadow
        stickerElement.style.border = '6px solid white';
        stickerElement.style.boxShadow = '0 6px 10px rgba(0,0,0,.18)';
        storyboardView.appendChild(stickerElement);
    });
}

// Create final animation elements with proper styling
function createFinalElements() {
    const finalStickers = [
        { id: 'final-sticker1', src: 'frames/001.jpg', x: 200, y: 150, rotation: 0 },
        { id: 'final-sticker2', src: 'frames/002.jpg', x: 400, y: 200, rotation: 5 },
        { id: 'final-sticker3', src: 'frames/003.jpg', x: 300, y: 100, rotation: -3 },
        { id: 'final-sticker4', src: 'frames/004.jpg', x: 500, y: 250, rotation: 2 },
        { id: 'final-sticker5', src: 'frames/005.jpg', x: 150, y: 300, rotation: -5 },
        { id: 'final-sticker6', src: 'frames/006.jpg', x: 600, y: 180, rotation: 4 },
        { id: 'final-sticker7', src: 'frames/007.jpg', x: 250, y: 220, rotation: -2 }
    ];

    finalStickers.forEach(sticker => {
        const stickerElement = document.createElement('img');
        stickerElement.src = sticker.src;
        stickerElement.className = 'sticker';
        stickerElement.id = sticker.id;
        stickerElement.style.left = `${sticker.x}px`;
        stickerElement.style.top = `${sticker.y}px`;
        stickerElement.style.transform = `rotate(${sticker.rotation}deg)`;
        // Add paper border and shadow
        stickerElement.style.border = '6px solid white';
        stickerElement.style.boxShadow = '0 6px 10px rgba(0,0,0,.18)';
        finalView.appendChild(stickerElement);
    });
}

// Set up event listeners
function setupEventListeners() {
    playPauseBtn.addEventListener('click', togglePlayPause);
    scrubBar.addEventListener('click', handleScrub);
    splitToggleBtn.addEventListener('click', toggleSplitView);

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case ' ':
                e.preventDefault();
                togglePlayPause();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                skipBeat(-1);
                break;
            case 'ArrowRight':
                e.preventDefault();
                skipBeat(1);
                break;
            case 's':
            case 'S':
                e.preventDefault();
                toggleSplitView();
                break;
        }
    });
}

// Toggle play/pause
function togglePlayPause() {
    isPlaying = !isPlaying;
    playPauseBtn.textContent = isPlaying ? '❚❚' : '▶';

    if (isPlaying) {
        lastFrameTime = performance.now();
        animate();
    } else {
        cancelAnimationFrame(animationId);
    }
}

// Animation loop
function animate() {
    const currentTime = performance.now();
    const deltaTime = currentTime - lastFrameTime;

    if (deltaTime >= FRAME_INTERVAL) {
        updateAnimation();
        lastFrameTime = currentTime;
    }

    if (isPlaying) {
        animationId = requestAnimationFrame(animate);
    }
}

// Update animation based on current time
function updateAnimation() {
    const currentTime = performance.now();

    // Quantize to 12 fps as required
    const quantizedTime = Math.floor(currentTime * FPS) / FPS;
    const progress = (quantizedTime % TOTAL_DURATION) / TOTAL_DURATION;
    const beat = Math.floor(progress * TOTAL_BEATS);

    // Only update if beat changed
    if (beat !== currentBeat) {
        currentBeat = beat;
        updateBeatInfo();
        updateView(currentBeat);
    }
}

// Update beat information display
function updateBeatInfo() {
    const minutes = Math.floor(currentBeat * BEAT_DURATION / 60000);
    const seconds = Math.floor((currentBeat * BEAT_DURATION % 60000) / 1000);
    const milliseconds = Math.floor((currentBeat * BEAT_DURATION % 1000) / 10);

    beatCounter.textContent = `BEAT ${String(currentBeat + 1).padStart(2, '0')}/${TOTAL_BEATS}   ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(2, '0')} / 00:22.40`;

    // Update progress bar
    const progress = (currentBeat / TOTAL_BEATS) * 100;
    progressBar.style.width = `${progress}%`;

    // Update background color for current beat
    document.documentElement.style.setProperty('--bg-color', BEAT_COLORS[currentBeat]);
}

// Update view based on beat with proper animation effects
function updateView(beat) {
    // In a real implementation, this would animate elements based on the beat
    // For now, we'll just show which beat is active

    const storyboardStickers = storyboardView.querySelectorAll('.sticker');
    const finalStickers = finalView.querySelectorAll('.sticker');

    // Reset all stickers
    storyboardStickers.forEach(sticker => {
        sticker.style.opacity = '0.5';
        sticker.style.transform = `rotate(0deg) scale(1)`;
    });

    finalStickers.forEach(sticker => {
        sticker.style.opacity = '0.5';
        sticker.style.transform = `rotate(0deg) scale(1)`;
    });

    // Reset all captions
    captionElements.forEach(caption => {
        caption.classList.remove('active');
    });

    // Highlight current beat with animation effects
    if (beat < storyboardStickers.length) {
        // Apply animation effects to storyboard
        storyboardStickers[beat].style.opacity = '1';
        storyboardStickers[beat].style.transform = `rotate(${Math.random() * 10 - 5}deg) scale(1.1)`;

        // Apply animation effects to final view
        finalStickers[beat].style.opacity = '1';
        finalStickers[beat].style.transform = `rotate(${Math.random() * 10 - 5}deg) scale(1.1)`;

        // Show caption for current beat
        if (beat < captionElements.length) {
            captionElements[beat].classList.add('active');
        }
    }
}

// Handle scrubbing
function handleScrub(event) {
    const rect = scrubBar.getBoundingClientRect();
    const pos = (event.clientX - rect.left) / rect.width;
    const beat = Math.floor(pos * TOTAL_BEATS);

    if (beat >= 0 && beat < TOTAL_BEATS) {
        currentBeat = beat;
        updateBeatInfo();
        updateView(currentBeat);

        // If we were playing, pause
        if (isPlaying) {
            isPlaying = false;
            playPauseBtn.textContent = '▶';
            cancelAnimationFrame(animationId);
        }
    }
}

// Toggle split view
function toggleSplitView() {
    stage.classList.toggle('split-view');

    // Update button text
    if (stage.classList.contains('split-view')) {
        splitToggleBtn.textContent = 'F';
    } else {
        splitToggleBtn.textContent = 'S';
    }
}

// Skip to a specific beat
function skipBeat(direction) {
    currentBeat += direction;

    if (currentBeat < 0) {
        currentBeat = TOTAL_BEATS - 1;
    } else if (currentBeat >= TOTAL_BEATS) {
        currentBeat = 0;
    }

    updateBeatInfo();
    updateView(currentBeat);

    // If we were playing, pause
    if (isPlaying) {
        isPlaying = false;
        playPauseBtn.textContent = '▶';
        cancelAnimationFrame(animationId);
    }
}

// Initialize beat markers
function initBeatMarkers() {
    const beatMarkers = document.querySelector('.beat-markers');

    for (let i = 0; i < TOTAL_BEATS; i++) {
        const marker = document.createElement('div');
        marker.className = 'beat-marker';
        beatMarkers.appendChild(marker);
    }
}

// Initialize beat markers when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initBeatMarkers();

    // Hide all captions initially
    captionElements.forEach(caption => {
        caption.classList.remove('active');
    });
});