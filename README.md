# Mangalam HDPE Pipes — Product Page
### Gushwork Frontend Assignment

A responsive product detail page for Mangalam HDPE Pipes, built with vanilla HTML, CSS, and JavaScript.

---

## Live Preview

> Open `index.html` in any modern browser, or clone and serve locally.

---

## Project Structure

```
├── index.html                  # Main HTML file
├── css/
│   ├── base.css                # CSS variables, reset, typography, buttons
│   ├── header.css              # Navbar, sticky bar, mobile menu
│   ├── carousel.css            # Product image carousel + zoom preview
│   ├── layout.css              # All page sections (product, FAQ, footer, modals, etc.)
│   └── responsive.css          # Breakpoints: 1200px, 1080px, 800px, 480px, 360px, 315px
├── js/
│   ├── header.js               # Sticky bar, navbar dropdown, mobile menu
│   ├── carousel.js             # Image carousel with zoom-on-hover
│   └── script.js               # FAQ, applications scroller, process tabs, modals
└── assets/
    └── images/
        ├── carousel/           # Product images (pipe-1.jpg to pipe-6.jpg)
        ├── icons/              # SVG icons (BIS, ISO, CE, arrows, etc.)
        └── logo/               # MangalamLogo.svg, EuroflexLogo.svg
```

---

## Features

- **Product Image Carousel** — Prev/Next navigation, thumbnail strip, smooth cross-fade, touch/swipe support
- **Zoom on Hover** — Lens overlay + magnified preview panel (desktop only)
- **Sticky Bar** — Slides in after 90% scroll with product info and CTA
- **FAQ Accordion** — Single open at a time, animated chevron
- **Applications Scroller** — Full-bleed draggable horizontal scroll with button controls
- **Manufacturing Process** — Desktop tab switcher, mobile step-by-step nav with badge
- **Infinite Testimonials** — Auto-scrolling, pauses on hover
- **Catalogue & Callback Modals** — Triggered by multiple CTAs across the page
- **Fully Responsive** — Tested across 315px to 1600px+

---

## Responsive Breakpoints

| Breakpoint | Padding | Notes |
|---|---|---|
| 1600px+ | 100px | Larger zoom preview |
| 1200px | 80px | — |
| 1080px | 60px | Single column product grid |
| 800px | 48px | Mobile nav, process step UI |
| 480px | — | Reduced trust logos |
| 360px | 16px | Compact layout |
| 315px | 12px | Smallest supported size |

---

## Key Technical Decisions

- **No frameworks or libraries** — Pure HTML, CSS, and vanilla JavaScript
- **CSS custom properties** — All colors, spacing, and typography via variables in `base.css`
- **IIFE pattern** — All JS modules wrapped in IIFEs to avoid global scope pollution
- **Accessible markup** — ARIA roles, labels, and keyboard navigation throughout
- **Performance** — `defer` on scripts, `lazy` loading on images, `IntersectionObserver` for animations

---

## Setup

No build step required.

```bash
git clone https://github.com/Hsk12699/mangalam-hdpe-pipes-website
# Open index.html in your browser
```

Or use a local server:

```bash
npx serve .
# or
python -m http.server 5500
```

---

Built by **[Your Name]** for the Gushwork Frontend Developer Assignment.