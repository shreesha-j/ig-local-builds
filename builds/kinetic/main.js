// Scene transition logic for kinetic animation

document.addEventListener('DOMContentLoaded', function() {
  // Get all scenes
  const scenes = document.querySelectorAll('.scene');
  let currentScene = 0;

  // Initialize first scene
  scenes[currentScene].classList.add('active');

  // Function to transition to next scene
  function nextScene() {
    // Hide current scene
    scenes[currentScene].classList.remove('active');

    // Move to next scene
    currentScene = (currentScene + 1) % scenes.length;

    // Show next scene
    scenes[currentScene].classList.add('active');
  }

  // Auto-advance scenes every 4 seconds
  setInterval(nextScene, 4000);

  // Add hover effects to interactive elements
  const youText = document.getElementById('youText');
  const menuItem = document.querySelector('.menu-item');

  if (youText) {
    youText.addEventListener('mouseenter', function() {
      this.style.textShadow = '0 0 10px rgba(255, 107, 53, 0.8)';
    });

    youText.addEventListener('mouseleave', function() {
      this.style.textShadow = 'none';
    });
  }

  if (menuItem) {
    menuItem.addEventListener('mouseenter', function() {
      this.style.textShadow = '0 0 10px rgba(255, 107, 53, 0.8)';
    });

    menuItem.addEventListener('mouseleave', function() {
      this.style.textShadow = 'none';
    });
  }

  // Add keyboard navigation
  document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight') {
      // Skip to next scene
      scenes[currentScene].classList.remove('active');
      currentScene = (currentScene + 1) % scenes.length;
      scenes[currentScene].classList.add('active');
    } else if (event.key === 'ArrowLeft') {
      // Go to previous scene
      scenes[currentScene].classList.remove('active');
      currentScene = (currentScene - 1 + scenes.length) % scenes.length;
      scenes[currentScene].classList.add('active');
    }
  });

  // Add click interaction for scenes
  scenes.forEach(scene => {
    scene.addEventListener('click', function() {
      // Skip to next scene on click
      scenes[currentScene].classList.remove('active');
      currentScene = (currentScene + 1) % scenes.length;
      scenes[currentScene].classList.add('active');
    });
  });
});