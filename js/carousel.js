/**
 * Hero Card Carousel Interaction
 */
export function initCarousel() {
  const slides = [
    document.getElementById('card-slide-0'),
    document.getElementById('card-slide-1'),
    document.getElementById('card-slide-2')
  ];
  if (!slides[0]) return;
  const dots = document.querySelectorAll('.card-dot');
  const heroCardWrap = document.getElementById('hero-carousel-card');
  const prevBtn = document.getElementById('card-prev-btn');
  const nextBtn = document.getElementById('card-next-btn');

  let currentSlide = 0;

  function goToSlide(targetIdx, direction = 'next') {
    if (targetIdx === currentSlide) return;
    const prevSlide = currentSlide;
    currentSlide = (targetIdx + slides.length) % slides.length;

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });

    slides[prevSlide].className = `hero-card-content ${direction === 'next' ? 'out-up' : 'out-down'}`;
    slides[currentSlide].className = `hero-card-content ${direction === 'next' ? 'in-from-down' : 'in-from-up'}`;
    
    requestAnimationFrame(() => {
      slides[currentSlide].className = 'hero-card-content active';
    });
  }

  if (heroCardWrap) {
    heroCardWrap.addEventListener('click', (e) => {
      if (e.target.closest('#card-prev-btn') || e.target.closest('#card-next-btn')) return;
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
