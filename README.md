# Lumora — Data Science & Machine Learning Portfolio

A modular, high-performance, interactive portfolio built with vanilla modern HTML5, CSS3, and ES Modules.

## 📁 Project Architecture

The project has been modularized into separate, focused files for easy maintenance:

```text
c:\Portfolio\
├── index.html                 # Compiled master landing page
├── hero-bw.jpg                # Base black & white portrait photo
├── hero-color.jpg             # Aligned color portrait photo (liquid cursor reveal)
├── build.py                   # Automated compiler & watcher script
├── build.bat                  # One-click Windows build runner
├── serve.bat                  # One-click Windows preview web server (http://localhost:3000)
├── README.md                  # Documentation and architecture guide
│
├── css/
│   └── style.css              # Complete design tokens, adaptive grid, transitions & styles
│
├── js/
│   ├── app.js                 # Master bootstrap coordinator
│   ├── adaptive-grid.js       # Viewport rem scaling calculations
│   ├── scroll.js              # Lenis smooth-scroll & scroll-lock state
│   ├── loader.js              # Dark intro counter (000 → 100) and reveal sequence
│   ├── animations.js          # IntersectionObserver, word reveals, and stats counter
│   ├── liquid-reveal.js       # Dual-image cursor brush reveal engine
│   ├── carousel.js            # Hero card carousel slides & controls
│   ├── clock.js               # Real-time local clock and date
│   └── modals.js              # Fullscreen menu and contact request modals
│
└── sections/
    ├── loader.html            # Intro preloader markup
    ├── header.html            # Header with logo, local clock & menu trigger
    ├── hero.html              # Hero with liquid canvas, watermark, ratings & carousel
    ├── about.html             # About statement with staggered word reveal
    ├── workflow.html          # Process band (Extract / Model / Deploy / Scale)
    ├── portfolio.html         # Featured Machine Learning & Data Science projects
    ├── capabilities.html      # Capabilities and core service offerings
    ├── stats.html             # Scroll-driven key statistics panel
    ├── footer.html            # Footer with contact CTA, links & watermark
    ├── nav-menu.html          # Full-screen dark navigation overlay
    └── contact-modal.html     # Interactive project inquiry form dialog
```

---

## 🚀 How to Maintain & Edit

### 1. Editing Any Section
To change any text, project, or section markup, open the corresponding file inside `sections/`:
- To update your projects: edit `sections/portfolio.html`
- To update the hero headline or carousel: edit `sections/hero.html`
- To update your about statement: edit `sections/about.html`
- To update your skills/capabilities: edit `sections/capabilities.html`
- To update contact modal fields: edit `sections/contact-modal.html`

### 2. Compiling Changes to `index.html`
After editing any file in `sections/`, compile `index.html` using either:
- **Double click**: `build.bat`
- **Or command line**:
  ```bash
  python build.py
  ```

### 3. Live Auto-Compile Mode (Optional)
If you want `index.html` to update automatically whenever you save any section:
```bash
python build.py --watch
```

### 4. Preview in Browser
To preview the site with full smooth scrolling and liquid cursor reveal:
- **Double click**: `serve.bat`
- Or run:
  ```bash
  python -m http.server 3000
  ```
  Then open `http://localhost:3000` in your web browser.
