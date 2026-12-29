/**
 * Liquid Cursor Reveal Engine (B&W Base -> Color Reveal)
 * Uses hero-bw.jpg as base and hero-color.jpg (calibrated & aligned) on cursor trail
 */
export function initLiquidReveal() {
  const container = document.getElementById('hero-liquid-wrap');
  const mainCanvas = document.getElementById('liquid-canvas');
  if (!container || !mainCanvas) return;
  const mainCtx = mainCanvas.getContext('2d');
  const baseImg = document.getElementById('liquid-base-img');

  // Parameters
  const brushRadius = 143;
  const decay = 0.016;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Color image to reveal on hover trail (cached by browser)
  const colorImage = new Image();
  colorImage.src = 'hero-color.jpg';

  let coverCanvas = document.createElement('canvas');
  let coverCtx = coverCanvas.getContext('2d');

  let brushCanvas = document.createElement('canvas');
  let brushCtx = brushCanvas.getContext('2d');

  // Render color image into offscreen cover canvas with matching zoom & bottom-aligned framing
  function renderCover() {
    if (!mainCanvas) return;
    const cw = mainCanvas.width;
    const ch = mainCanvas.height;
    coverCanvas.width = cw;
    coverCanvas.height = ch;

    if (!colorImage.complete || colorImage.naturalWidth === 0) return;

    const iw = colorImage.naturalWidth;
    const ih = colorImage.naturalHeight;
    const portraitZoom = 1.05;
    const scale = (ch / ih) * portraitZoom;
    const sw = iw * scale;
    const sh = ih * scale;
    
    // Math matches CSS: bottom: 0; left: 50%; transform: translateX(-50%); height: 105%;
    const sx = (cw - sw) * 0.5;
    const sy = ch - sh;

    coverCtx.clearRect(0, 0, cw, ch);
    coverCtx.drawImage(colorImage, sx, sy, sw, sh);
  }

  if (colorImage.complete && colorImage.naturalWidth > 0) {
    renderCover();
  } else {
    colorImage.onload = () => {
      renderCover();
    };
  }

  function resizeCanvases() {
    if (!container || !mainCanvas) return;
    const rect = container.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    mainCanvas.width = Math.round(rect.width * dpr);
    mainCanvas.height = Math.round(rect.height * dpr);

    const radius = brushRadius * dpr;
    const diam = Math.ceil(radius * 2);
    brushCanvas.width = diam;
    brushCanvas.height = diam;

    renderCover();
  }

  resizeCanvases();
  window.addEventListener('resize', resizeCanvases);

  let lastPoint = null;
  const points = [];
  let idle = 0;

  window.addEventListener('pointermove', (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!container || !mainCanvas) return;
    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left) * dpr;
    const y = (e.clientY - rect.top) * dpr;
    const radius = brushRadius * dpr;

    if (x < -radius || y < -radius || x > mainCanvas.width + radius || y > mainCanvas.height + radius) {
      lastPoint = null;
      return;
    }

    if (!lastPoint) {
      lastPoint = { x, y };
      points.push({ x, y });
      return;
    }

    const dist = Math.hypot(x - lastPoint.x, y - lastPoint.y);
    const step = Math.max(radius * 0.3, 1);
    const n = Math.min(Math.ceil(dist / step), 60);

    for (let i = 1; i <= n; i++) {
      const t = i / n;
      points.push({
        x: lastPoint.x + (x - lastPoint.x) * t,
        y: lastPoint.y + (y - lastPoint.y) * t
      });
    }
    lastPoint = { x, y };
  });

  function stamp(x, y) {
    const radius = brushRadius * dpr;
    const diam = Math.ceil(radius * 2);
    const c = diam / 2;

    brushCtx.clearRect(0, 0, diam, diam);
    brushCtx.globalCompositeOperation = 'source-over';

    const grad = brushCtx.createRadialGradient(c, c, 0, c, c, radius);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.55, 'rgba(255,255,255,0.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');

    brushCtx.fillStyle = grad;
    brushCtx.fillRect(0, 0, diam, diam);

    brushCtx.globalCompositeOperation = 'source-in';
    brushCtx.drawImage(coverCanvas, x - c, y - c, diam, diam, 0, 0, diam, diam);

    mainCtx.globalCompositeOperation = 'source-over';
    mainCtx.drawImage(brushCanvas, x - c, y - c);
  }

  function loopLiquid() {
    requestAnimationFrame(loopLiquid);
    if (!mainCanvas || !mainCtx) return;

    const drawing = points.length > 0;
    if (drawing) {
      idle = 0;
    } else {
      idle++;
      if (idle > 120) return;
    }

    const fade = drawing ? decay : Math.min(decay + idle * 0.004, 0.5);
    mainCtx.globalCompositeOperation = 'destination-out';
    mainCtx.fillStyle = `rgba(0,0,0,${fade})`;
    mainCtx.fillRect(0, 0, mainCanvas.width, mainCanvas.height);

    if (drawing) {
      for (let i = 0; i < points.length; i++) {
        stamp(points[i].x, points[i].y);
      }
      points.length = 0;
    }

    if (idle >= 120) {
      mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);
    }
  }
  requestAnimationFrame(loopLiquid);
}
