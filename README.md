# Al Safina — L'Arche Syria

Trilingual static website (Arabic · French · English) built with Astro.
Ships **pure static HTML, zero JavaScript** — fast, secure, host anywhere.

Content, images, blog posts, and letters were recovered from the original
WordPress site (2010–2015) and rebuilt cleanly.

## Languages & URLs
| Language | Direction | URL |
|----------|-----------|-----|
| Arabic (default) | RTL | `/` |
| French | LTR | `/fr/` |
| English | LTR | `/en/` |

## Run locally
```bash
npm install      # first time only
npm run dev      # → http://localhost:4321
```

## Build for production
```bash
npm run build    # outputs static files to dist/
npm run preview  # preview the built site locally
```
Upload the **contents of `dist/`** to any static host: Netlify, Vercel,
GitHub Pages, Cloudflare Pages, or ordinary shared hosting. No database,
no PHP, no server runtime.

## Site structure (264 pages across 3 languages)
- **Home** — hero + section cards with images
- **The Community** — inline captioned images (clickable to enlarge)
- **The Foyer** — inline captioned images, links to **Residents**
  - **Residents** — photo + name for each person in the house
- **Workshops** — links to **Awakening Workshop** and **Paper Recycling**
- **Products** — links to 6 product galleries:
  Products 2013 · Products 2012 · Engravings of the XIX Century ·
  Paper, Bags, Carton & Files · Paintings on Recycled Paper ·
  Greeting Cards, Lamps & Page Markers
- **Family Support**
- **Spiritual Life** — lists 11 letters from Jean Vanier, each its own page
- **Photo Album** — image grid
- **News** — full blog: 58 posts, each its own page, with thumbnail index
- **Contact**

All gallery and inline images open in a **CSS-only lightbox** (click to
enlarge) — no JavaScript required.

## Where to edit things
| What | Where |
|------|-------|
| Static page text (per language) | `src/content/pages/<slug>.<lang>.md` |
| Community / Foyer inline blocks | `src/data/structured.json` |
| Blog posts | `src/data/news.json` |
| Jean Vanier letters | `src/data/letters.json` |
| Residents (names + photos) | `src/data/residents.json` |
| Which images appear on each page | `src/i18n/image-manifest.json` |
| Menu labels · footer · buttons | `src/i18n/ui.ts` |
| Colours · fonts · layout | `src/styles/global.css` |
| Header / Footer markup | `src/components/` |
| Homepage intro text | `src/pages/index.astro`, `src/pages/fr/`, `src/pages/en/` |
| Images | `public/images/` |
| Social media links | `src/components/Footer.astro` |

## Brand
- **Blue** `#3351b5` (logo, dominant)
- **Pink** `#ff7080` (primary accent)
- **Teal** `#0b4c76`, **Navy** `#1c1269`, **Orange** `#ff7800` (support)

## Hero background
The hero uses `public/images/bg.jpg`. Until that file is added, a branded
gradient fallback shows. Drop your `bg.jpg` into `public/images/` to enable it.

## To do later (waiting on client)
- New product photos → add to `public/images/`, list in `image-manifest.json`
- `bg.jpg` for the hero background
- Confirm/refresh any outdated text or photos
- Optional: transparent-background PNG logo for the header
