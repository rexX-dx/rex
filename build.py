#!/usr/bin/env python3
"""
Portfolio Assembler & Watcher
Compiles individual section files from `sections/` and modular scripts from `js/` into `index.html`.
Ensures index.html is 100% self-contained and works seamlessly both via direct double-click (file:///)
and via web server (http://).
"""

import os
import sys
import time
import re
import base64

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SECTIONS_DIR = os.path.join(BASE_DIR, 'sections')
JS_DIR = os.path.join(BASE_DIR, 'js')
OUTPUT_FILE = os.path.join(BASE_DIR, 'index.html')

SECTIONS = [
    ("loader.html", "PAGE LOADER"),
    ("header.html", "SITE HEADER"),
    ("hero.html", "HERO SECTION"),
    ("about.html", "ABOUT SECTION"),
    ("workflow.html", "WORKFLOW / CREATE BAND"),
    ("portfolio.html", "PORTFOLIO / FEATURED WORKS"),
    ("capabilities.html", "CAPABILITIES / SERVICES"),
    ("stats.html", "STATS SECTION"),
    ("footer.html", "SITE FOOTER"),
    ("nav-menu.html", "FULLSCREEN NAV MENU"),
    ("contact-modal.html", "CONTACT / REQUEST MODAL")
]

JS_MODULES = [
    'adaptive-grid.js',
    'scroll.js',
    'animations.js',
    'loader.js',
    'liquid-reveal.js',
    'carousel.js',
    'clock.js',
    'modals.js',
    'live-previews.js'
]

HTML_TEMPLATE_TOP = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hi Ritama — Ritama Dutta | Data Science & ML Portfolio</title>
  <meta name="description" content="Portfolio of Ritama Dutta — MSc Data Science student & CS grad turning complex data into scalable, production-ready ML solutions." />
  <meta name="theme-color" content="#0a0a0a" />

  <!-- Favicon (Transparent Cutout) -->
  __FAVICON_DATA_LINK__
  <link rel="icon" type="image/png" sizes="256x256" href="favicon.png?v=2" />
  <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png?v=2" />
  <link rel="shortcut icon" href="favicon.ico?v=2" />
  <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png?v=2" />

  <!-- Preload Critical Hero Imagery for Instant Liquid Reveal -->
  <link rel="preload" as="image" href="hero-bw.jpg">
  <link rel="preload" as="image" href="hero-color.jpg">

  <!-- Google Typography: Onest -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap" rel="stylesheet">

  <!-- External Stylesheet -->
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <!-- Accessibility Skip Link -->
  <a href="#main" class="sr-only">Skip to content</a>
"""

def bundle_javascript():
    code_blocks = []
    
    for filename in JS_MODULES:
        filepath = os.path.join(JS_DIR, filename)
        if not os.path.exists(filepath):
            continue
        with open(filepath, 'r', encoding='utf-8') as f:
            code = f.read()

        # Remove ES module file imports: import { ... } from './...';
        code = re.sub(r"^\s*import\s+.*?;\s*$", "", code, flags=re.MULTILINE)
        # Convert exported declarations into regular declarations
        code = re.sub(r"\bexport\s+(async\s+function|function|let|const|var)\b", r"\1", code)
        
        code_blocks.append(f"  /* ==========================================================\n     Module: js/{filename}\n     ========================================================== */\n" + code.strip())

    # Add master bootstrap caller
    code_blocks.append("""  /* ==========================================================
     Master Bootstrap Coordinator
     ========================================================== */
  window.__app_initialized__ = true;
  initAdaptiveGrid();
  initAnimations();
  initLoader();
  initLiquidReveal();
  initCarousel();
  initClock();
  initModals();
  initLivePreviews();
  initScroll();
""")

    return "\n\n".join(code_blocks)

def build():
    top_html = HTML_TEMPLATE_TOP
    fav_path = os.path.join(BASE_DIR, 'favicon-32x32.png')
    if os.path.exists(fav_path):
        with open(fav_path, 'rb') as ff:
            fav_b64 = base64.b64encode(ff.read()).decode('ascii')
        fav_tag = f'<link rel="icon" type="image/png" href="data:image/png;base64,{fav_b64}" />'
    else:
        fav_tag = ''
    top_html = top_html.replace('__FAVICON_DATA_LINK__', fav_tag)
    parts = [top_html]
    in_main = False

    for filename, label in SECTIONS:
        path = os.path.join(SECTIONS_DIR, filename)
        if not os.path.exists(path):
            print(f"Warning: Section file not found: {filename}")
            continue

        with open(path, 'r', encoding='utf-8') as f:
            content = f.read().strip()

        if filename == 'hero.html' and not in_main:
            parts.append('\n  <!-- Main Content Area -->\n  <main id="main">\n')
            in_main = True

        parts.append(f"\n  <!-- ======================================================== -->\n")
        parts.append(f"  <!-- SECTION: {label} (Source: sections/{filename}) -->\n")
        parts.append(f"  <!-- ======================================================== -->\n")
        parts.append(f"  {content}\n")

        if filename == 'stats.html' and in_main:
            parts.append('\n  </main>\n')
            in_main = False

    # Failsafe script for loader
    parts.append("""
  <!-- Loader Failsafe: Ensures UI opens even if browser blocks modules on file:/// -->
  <script>
    setTimeout(function() {
      var loader = document.getElementById('page-loader');
      if (loader && loader.style.display !== 'none' && !window.__app_initialized__) {
        loader.style.opacity = '0';
        loader.style.pointerEvents = 'none';
        setTimeout(function() { loader.style.display = 'none'; }, 300);
      }
    }, 700);
  </script>
""")

    # CDN Importmap for Lenis
    parts.append("""  <!-- CDN Importmap for Lenis Smooth Scroll -->
  <script type="importmap">
  {
    "imports": {
      "lenis": "https://unpkg.com/lenis@1.3.23/dist/lenis.mjs"
    }
  }
  </script>
""")

    # Bundled modular JavaScript
    bundled_js = bundle_javascript()
    parts.append(f"  <!-- Application Script (Assembled from js/*.js modules) -->\n  <script type=\"module\">\n{bundled_js}\n  </script>\n")

    parts.append("</body>\n</html>\n")

    final_html = "".join(parts)
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write(final_html)

    print(f"[{time.strftime('%H:%M:%S')}] Successfully compiled index.html ({len(final_html)} bytes) from sections/ and js/")

def watch():
    print(f"Watching {SECTIONS_DIR}, {JS_DIR}, and css/ for changes... Press Ctrl+C to stop.")
    build()
    last_mtimes = {}

    watch_dirs = [SECTIONS_DIR, JS_DIR]

    while True:
        try:
            changed = False
            for d in watch_dirs:
                for root, _, files in os.walk(d):
                    for file in files:
                        full_path = os.path.join(root, file)
                        mtime = os.path.getmtime(full_path)
                        if full_path not in last_mtimes or last_mtimes[full_path] != mtime:
                            last_mtimes[full_path] = mtime
                            changed = True

            css_path = os.path.join(BASE_DIR, 'css', 'style.css')
            if os.path.exists(css_path):
                mtime = os.path.getmtime(css_path)
                if css_path not in last_mtimes or last_mtimes[css_path] != mtime:
                    last_mtimes[css_path] = mtime
                    changed = True

            if changed:
                build()
            time.sleep(0.5)
        except KeyboardInterrupt:
            print("\nStopped watcher.")
            break

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--watch':
        watch()
    else:
        build()
