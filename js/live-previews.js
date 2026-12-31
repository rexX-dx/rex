/**
 * Live Project Card Website Previews
 * Scales 1280x800 live iframes to fit each card and fades them in smoothly over the static screenshot fallback.
 */
export function initLivePreviews() {
  const frames = document.querySelectorAll('.card-preview-iframe[data-src]');
  if (!frames.length) return;

  const BASE_WIDTH = 1280;

  function scaleFrame(frame) {
    const layer = frame.parentElement;
    if (!layer) return;
    const width = layer.clientWidth;
    if (!width) return;
    const scale = width / BASE_WIDTH;
    frame.style.transform = `scale(${scale})`;
  }

  // Observe container resizes so preview stays sharp across viewports
  const ro = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver((entries) => {
        entries.forEach((entry) => {
          const frame = entry.target.querySelector('.card-preview-iframe');
          if (frame) scaleFrame(frame);
        });
      })
    : null;

  // Load iframes only when scrolled near the viewport (keeps initial page load fast)
  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const frame = entry.target;
          const src = frame.getAttribute('data-src');
          if (src && !frame.getAttribute('src')) {
            scaleFrame(frame);
            frame.addEventListener('load', () => {
              frame.classList.add('is-loaded');
            }, { once: true });
            frame.setAttribute('src', src);
          }
          observer.unobserve(frame);
        });
      }, { rootMargin: '200px 0px' })
    : null;

  frames.forEach((frame) => {
    scaleFrame(frame);
    if (ro && frame.parentElement) ro.observe(frame.parentElement);

    if (io) {
      io.observe(frame);
    } else {
      const src = frame.getAttribute('data-src');
      if (src) {
        frame.addEventListener('load', () => frame.classList.add('is-loaded'), { once: true });
        frame.setAttribute('src', src);
      }
    }
  });

  window.addEventListener('resize', () => frames.forEach(scaleFrame));
}
