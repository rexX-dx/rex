/**
 * Lenis Smooth Scroll, Scroll Lock, Refresh Button & Anchor Smooth Scrolling
 */
export let lenis = null;
export let scrollEnabled = true;

export async function initScroll() {
  // Bind refresh buttons immediately (e.g. top-left "Hi Ritama" brand button)
  document.querySelectorAll('[data-refresh-page]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.reload();
    });
  });

  // Bind smooth anchor scroll buttons immediately (even before Lenis finishes loading)
  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-scroll-to');
      scrollToId(targetId);
    });
  });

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
