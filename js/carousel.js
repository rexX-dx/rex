/**
 * Hero "Currently Learning" Card Carousel Interaction
 * Supports click, prev/next buttons, indicator dots, and swipe left/right (touch + mouse drag)
 */
export function initCarousel() {
  const slides = [
    document.getElementById('card-slide-0'),
    document.getElementById('card-slide-1'),
    document.getElementById('card-slide-2')
  ];
  const tiles = [
    document.getElementById('tile-slide-0'),
    document.getElementById('tile-slide-1'),
    document.getElementById('tile-slide-2')
  ];
  if (!slides[0]) return;

  const dots = document.querySelectorAll('.card-dot');
  const heroCardWrap = document.getElementById('hero-carousel-card');
  const prevBtn = document.getElementById('card-prev-btn');
  const nextBtn = document.getElementById('card-next-btn');

  let currentSlide = 0;

  function goToSlide(targetIdx, direction = 'next') {
    const normalized = (targetIdx + slides.length) % slides.length;
    if (normalized === currentSlide) return;
    const prevSlide = currentSlide;
    currentSlide = normalized;

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });

    tiles.forEach((tile, idx) => {
      if (tile) tile.classList.toggle('active', idx === currentSlide);
    });

    slides[prevSlide].className = `hero-card-content ${direction === 'next' ? 'out-up' : 'out-down'}`;
    slides[currentSlide].className = `hero-card-content ${direction === 'next' ? 'in-from-down' : 'in-from-up'}`;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        slides[currentSlide].className = 'hero-card-content active';
      });
    });
  }

  // Click on indicator dots
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      const dir = idx >= currentSlide ? 'next' : 'prev';
      goToSlide(idx, dir);
    });
  });

  // Swipe / drag tracking
  let startX = 0;
  let startY = 0;
  let isPointerDown = false;
  let didSwipe = false;
  const SWIPE_THRESHOLD = 36;

  if (heroCardWrap) {
    // Touch swipe (mobile / tablet)
    heroCardWrap.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      didSwipe = false;
    }, { passive: true });

    heroCardWrap.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        didSwipe = true;
        if (dx < 0) goToSlide(currentSlide + 1, 'next');
        else goToSlide(currentSlide - 1, 'prev');
      }
    }, { passive: true });

    // Mouse / pointer drag swipe (desktop)
    heroCardWrap.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      isPointerDown = true;
      didSwipe = false;
      startX = e.clientX;
      startY = e.clientY;
    });

    window.addEventListener('pointerup', (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        didSwipe = true;
        if (dx < 0) goToSlide(currentSlide + 1, 'next');
        else goToSlide(currentSlide - 1, 'prev');
      }
    });

    // Simple click advances slide if user didn't drag/swipe
    heroCardWrap.addEventListener('click', (e) => {
      if (didSwipe) {
        didSwipe = false;
        return;
      }
      if (e.target.closest('#card-prev-btn') || e.target.closest('#card-next-btn') || e.target.closest('.card-dot')) return;
      goToSlide(currentSlide + 1, 'next');
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(currentSlide - 1, 'prev');
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(currentSlide + 1, 'next');
    });
  }
}
