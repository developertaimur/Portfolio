# Muhammad Haris K. — Portfolio

Personal portfolio for **Muhammad Haris K.** — Top Rated Plus Google Ads, PPC & SEO expert.

Live structure: single-page home (`index.html`) + full projects page (`/work`), with fullscreen case-study panels. No build step — static HTML, CSS, and Vanilla JS.

**Stack:** HTML5 · CSS3 · Vanilla JS · GSAP · ScrollTrigger · Lenis · SplitType · Vanilla Tilt  
**Hosting:** Hostinger (Apache + `.htaccess` clean URLs)

---

## Quick start

```bash
# From the project root
npx serve . -p 8080
# or
python -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080)

| Page | Local URL |
|------|-----------|
| Home | http://localhost:8080 |
| Work | http://localhost:8080/work |
| About (hash) | http://localhost:8080/#about |

> On Hostinger, `/work` maps to `work.html` via `.htaccess`. Local `serve` may need `/work.html` unless the server supports extensionless URLs.

---

## Project structure

```
portfolio/
├── index.html          # Home (hero, about, services, work preview, reviews, contact)
├── work.html           # All case studies
├── .htaccess           # HTTPS, hide .html, caching, security headers
├── robots.txt
├── assets/images/      # Portrait, project screenshots
├── css/
│   ├── variables.css   # Themes, tokens
│   ├── responsive.css  # Mobile overrides
│   └── components/     # Section styles
└── js/
    ├── main.js         # App boot (safe init if libs fail)
    ├── navbar.js       # Hash URLs: /#about, /#services, /work
    ├── portfolio-data.js
    ├── portfolio.js
    ├── contact.js      # FormSubmit contact form
    └── vendor/         # Self-hosted GSAP, Lenis, etc. (no CDN required)
```

---

## Features

- Dark theme by default; light theme saved in `localStorage`
- Clean URLs on Hostinger (`/work`, `/#contact` — no `.html` in the bar)
- Home shows a project preview; **View All** → `/work`
- Case studies open in a fullscreen panel (screenshots + metrics)
- Services explorer (desktop tabs / mobile accordion)
- Testimonials marquee, process & FAQ
- Contact form via FormSubmit (AJAX)
- Self-hosted vendor JS for reliable Hostinger deploys
- Cache-busting query strings on CSS/JS (`?v=…`)
- SEO: meta tags, Open Graph, Schema.org

---

## Hostinger deploy

1. Upload **everything** in this repo into `public_html` (overwrite).
2. Especially include:
   - `.htaccess`
   - full `css/` and `js/` (including `js/vendor/`)
   - `index.html`, `work.html`, `assets/`
3. After upload, open the site in a **private/incognito** window (avoids old CSS/JS cache).
4. Verify:
   - Home → About → URL shows `/#about`
   - Services → `/#services`
   - Work → `/work`
   - Mobile layout matches local

Apache rewrite (from `.htaccess`):

- `/index.html` → `/`
- `/work.html` → `/work`
- Extensionless paths serve matching `.html` files

---

## Customize

| Content | File |
|---------|------|
| Hero, about, reviews, FAQ copy | `index.html` |
| Case study data & screenshots | `js/portfolio-data.js` + `assets/images/projects/` |
| Contact email / FormSubmit | `js/contact.js`, `index.html` |
| Colors & fonts | `css/variables.css` |
| Mobile spacing | `css/responsive.css`, `css/components/about.css` |

Portrait: `assets/images/portrait.png`  
Socials: LinkedIn & Upwork links in `index.html` footer / social dock  

---

## Scripts

App entry: `js/main.js` (Navbar inits even if animation libraries fail).

Vendor libs (self-hosted in `js/vendor/`):

| File | Library |
|------|---------|
| `gsap.min.js` | GSAP 3.12.5 |
| `ScrollTrigger.min.js` | ScrollTrigger |
| `lenis.min.js` | Lenis |
| `split-type.min.js` | SplitType |
| `vanilla-tilt.min.js` | Vanilla Tilt |

---

## Browser support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+.  
Custom cursor / heavy motion degrade on touch and `prefers-reduced-motion`.

---

## License

Private portfolio — © 2026 Muhammad Haris K.
