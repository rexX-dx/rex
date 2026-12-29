/**
 * Entrance reveals, staggered word splitting, and scroll-driven stats count-up
 */
export function triggerHeroReveals() {
  setTimeout(() => {
    const header = document.getElementById('site-header');
    if (header) header.classList.add('revealed');
  }, 150);

  setTimeout(() => {
    const eyebrow = document.getElementById('hero-eyebrow');
    if (eyebrow) eyebrow.classList.add('revealed');
  }, 200);

  setTimeout(() => {
    const h1 = document.getElementById('hero-h1');
    if (h1) h1.classList.add('revealed');
  }, 250);

  setTimeout(() => {
    const watermark = document.getElementById('hero-watermark');
    if (watermark) watermark.classList.add('revealed');
  }, 300);

  setTimeout(() => {
    const card = document.getElementById('hero-card');
    if (card) card.classList.add('revealed');
  }, 400);

  setTimeout(() => {
    const partners = document.getElementById('hero-partners');
    if (partners) partners.classList.add('revealed');
  }, 550);

  setTimeout(() => {
    const rating = document.getElementById('hero-rating');
    if (rating) rating.classList.add('revealed');
  }, 650);

  setTimeout(() => {
    const ctas = document.getElementById('hero-ctas');
    if (ctas) ctas.classList.add('revealed');
  }, 750);

  setTimeout(() => {
    const statusBar = document.getElementById('hero-status-bar');
    if (statusBar) statusBar.classList.add('revealed');
  }, 900);
}

export function initAnimations() {
  // Word-reveal preprocessing for About statement
  const aboutH2 = document.getElementById('about-statement');
  if (aboutH2) {
    const part1 = "I partner with forward-thinking teams to build ";
    const part2 = "predictive models, robust data pipelines, and intelligent AI systems that unlock strategic value.";
    
    const words1 = part1.trim().split(/\s+/);
    const words2 = part2.trim().split(/\s+/);

    let html = '';
    let wordIdx = 0;

    words1.forEach((w) => {
      html += `<span class="word-span" style="transition-delay: ${wordIdx * 35}ms;">${w}</span> `;
      wordIdx++;
    });

    words2.forEach((w) => {
      html += `<span class="word-span word-muted" style="transition-delay: ${wordIdx * 35}ms;">${w}</span> `;
      wordIdx++;
    });

    aboutH2.innerHTML = html.trim();
  }

  // Scroll reveal observer
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  });

  document.querySelectorAll('[data-reveal]').forEach(el => {
    revealObserver.observe(el);
  });

  // Stats scroll-driven count-up
  const statElements = document.querySelectorAll('[data-stat-target]');
  let statsTicking = false;

  function updateStats() {
    const vh = window.innerHeight;
    statElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const startY = vh;
      const endY = vh / 2 - rect.height / 2;
      const progress = Math.min(Math.max((startY - rect.top) / (startY - endY), 0), 1);
      const target = parseFloat(el.getAttribute('data-stat-target'));
      const current = Math.round(progress * target);
      el.textContent = current;
    });
    statsTicking = false;
  }

  function onScrollStats() {
    if (!statsTicking) {
      statsTicking = true;
      setTimeout(updateStats, 30);
    }
  }
  window.addEventListener('scroll', onScrollStats, { passive: true });
  updateStats();
}
