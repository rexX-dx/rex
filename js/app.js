/**
 * Lumora / Data Science Portfolio - Application Entry Point
 * Orchestrates all modular components with non-blocking initialization
 */
import { initAdaptiveGrid } from './adaptive-grid.js';
import { initScroll } from './scroll.js';
import { initLoader } from './loader.js';
import { initAnimations } from './animations.js';
import { initLiquidReveal } from './liquid-reveal.js';
import { initCarousel } from './carousel.js';
import { initClock } from './clock.js';
import { initModals } from './modals.js';
import { initLivePreviews } from './live-previews.js';

function bootstrap() {
  // 1. Initialize layout & UI immediately without blocking
  initAdaptiveGrid();
  initAnimations();
  initLoader();       // Starts counter immediately at 000
  initLiquidReveal(); // Loads images in parallel
  initCarousel();
  initClock();
  initModals();
  initLivePreviews();

  // 2. Load Lenis smooth scroll in parallel in the background (non-blocking)
  initScroll().catch(err => {
    console.warn('Scroll initialization non-blocking notice:', err);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
