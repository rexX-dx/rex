/**
 * Page Loader: 000 -> 100 animation & intro reveal orchestrator
 * Optimized for fast, responsive startup
 */
import { stopScroll, startScroll } from './scroll.js';
import { triggerHeroReveals } from './animations.js';

export function initLoader() {
  stopScroll();

  let ready = false;
  const loaderEl = document.getElementById('page-loader');
  if (!loaderEl) return;
  const loaderFill = document.getElementById('loader-fill-bar');
  const loaderNum = document.getElementById('loader-number');
  const loaderCenter = loaderEl.querySelector('.loader-center');

  // Fast progress animation (250ms)
  const FILL_MS = 250;
  const startTime = performance.now();

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function tickLoader(now) {
    const elapsed = now - startTime;
    const progressT = Math.min(elapsed / FILL_MS, 1);
    const eased = easeInOutCubic(progressT);
    const val = Math.round(eased * 100);

    if (loaderFill) loaderFill.style.width = val + '%';
    if (loaderNum) loaderNum.textContent = String(val).padStart(3, '0');

    if (progressT < 1) {
      requestAnimationFrame(tickLoader);
    } else {
      finishLoader();
    }
  }
  requestAnimationFrame(tickLoader);

  function finishLoader() {
    if (loaderCenter) {
      loaderCenter.style.opacity = '0';
      loaderCenter.style.transform = 'translateY(-12px)';
    }
    loaderEl.style.transform = 'translateY(-100%)';

    setTimeout(() => {
      ready = true;
      startScroll();
      loaderEl.style.display = 'none';
      triggerHeroReveals();
    }, 350);
  }
}
