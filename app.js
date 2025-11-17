// Presentation State
let currentSlide = 1;
const totalSlides = 12;

// DOM Elements
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideCounter = document.getElementById('slideCounter');

// Initialize presentation
function init() {
  updateSlide();
  setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
  // Button clicks
  prevBtn.addEventListener('click', goToPrevSlide);
  nextBtn.addEventListener('click', goToNextSlide);
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyPress);
}

// Handle keyboard navigation
function handleKeyPress(e) {
  if (e.key === 'ArrowLeft') {
    goToPrevSlide();
  } else if (e.key === 'ArrowRight') {
    goToNextSlide();
  }
}

// Go to previous slide
function goToPrevSlide() {
  if (currentSlide > 1) {
    currentSlide--;
    updateSlide();
  }
}

// Go to next slide
function goToNextSlide() {
  if (currentSlide < totalSlides) {
    currentSlide++;
    updateSlide();
  }
}

// Update slide display
function updateSlide() {
  // Remove all active and prev classes
  slides.forEach(slide => {
    slide.classList.remove('active', 'prev');
  });
  
  // Find and activate current slide
  const currentSlideElement = document.querySelector(`[data-slide="${currentSlide}"]`);
  if (currentSlideElement) {
    currentSlideElement.classList.add('active');
  }
  
  // Add prev class to previous slides
  slides.forEach((slide, index) => {
    const slideNum = parseInt(slide.getAttribute('data-slide'));
    if (slideNum < currentSlide) {
      slide.classList.add('prev');
    }
  });
  
  // Update counter
  slideCounter.textContent = `${currentSlide} / ${totalSlides}`;
  
  // Update button states
  prevBtn.disabled = currentSlide === 1;
  nextBtn.disabled = currentSlide === totalSlides;
  
  // Trigger animations for specific slides
  triggerSlideAnimations();
}

// Trigger animations when slides become active
function triggerSlideAnimations() {
  const activeSlide = document.querySelector('.slide.active');
  if (!activeSlide) return;
  
  // Reset and trigger bar animations
  const bars = activeSlide.querySelectorAll('.bar-fill, .category-progress-fill, .model-bar-fill');
  bars.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.width = width;
    }, 100);
  });
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}