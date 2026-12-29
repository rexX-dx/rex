/**
 * Lenis Smooth Scroll, Scroll Lock & Anchor Smooth Scrolling
 */
export let lenis = null;
export let scrollEnabled = true;

export async function initScroll() {
  try {
    const mod = await import('lenis');
    const Lenis = mod.default || mod;
    window.scrollTo(0, 0);
    lenis = new Lenis({ smoothWheel: true });
    function raf(t) {
      if (lenis) lenis.raf(t);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  } catch (e) {
    console.warn('Lenis could not be loaded via CDN, falling back to native scroll:', e);
    window.scrollTo(0, 0);
  }

  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-scroll-to');
      scrollToId(targetId);
    });
  });
}

export function stopScroll() {
  scrollEnabled = false;
  if (lenis) lenis.stop();
  document.documentElement.style.position = 'relative';
  document.documentElement.style.overflow = 'hidden';
  document.documentElement.style.height = '100%';
}

export function startScroll() {
  scrollEnabled = true;
  if (lenis) lenis.start();
  document.documentElement.style.removeProperty('position');
  document.documentElement.style.removeProperty('overflow');
  document.documentElement.style.removeProperty('height');
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.2 });
  } else {
    const top = el.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
