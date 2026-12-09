# The Legacey by Ananda Homes — Web Application

A component-wise static **React + Vite** website for **The Legacey by Ananda Homes** (Manikonda, Hyderabad · RERA No: `P02400008615`), pairing editorial copy, 2 / 2.5 / 3 BHK unit data, and custom architectural visuals with a scroll-choreographed animation engine built on **GSAP**, **Lenis**, **Swiper**, and **Lottie**.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, React Router v7, Vite 6 |
| **Animations** | GSAP 3.15 (`ScrollTrigger`, `SplitText`, `CustomEase`), Lenis 1.3, Swiper 11, Lottie Web 5.12 |
| **Styling** | Modular CSS (`fonts.css`, `webflow.css`, `custom.css`) with theme-switching containers (`light`, `color`, `dark`) |
| **Hosting** | 100% static build (`client/dist`) — Netlify, Vercel, Cloudflare Pages, GitHub Pages, any CDN. No backend |
| **Enquiries** | Optional static form service (Formspree / Web3Forms) via env vars; otherwise the form opens WhatsApp with the lead prefilled |

---

## High-Level Architecture

```mermaid
flowchart LR
  User["Browser"] --> CDN["Static host / CDN (client/dist)"]
  CDN --> Router["React Router v7 SPA"]
  Router --> Pages["Pages (Home, Apartments, Detail, Contact, ComingSoon)"]
  Pages --> Anim["eraEngine.js (GSAP + Lenis + Swiper + Lottie)"]
  Pages --> StaticData["src/data/siteContent.js & apartments.json"]
  Pages -->|"enquiry form"| Form["Form service (optional) or WhatsApp deep link"]
```

### Runtime Lifecycle

1. **Bootstrap & Preloader ([App.jsx](client/src/App.jsx))**:
   - Initializes global smooth scrolling via `initGlobalLenis()` and runs the arch-reveal preloader (`runPreloader()`) once on first load.
   - On every route transition (`location.pathname`), `requestAnimationFrame` mounts `mountPageAnimations()` and returns an `AbortController`-backed cleanup callback so `ScrollTrigger`, `Lenis`, `Swiper`, `Lottie`, timers, and listeners are cleanly torn down before the next page mounts.
2. **Inventory & Enquiries**:
   - `ApartmentsPage` renders from the bundled `client/src/data/apartments.json` (no network calls).
   - `BookCallModal` validates inputs + UTM parameters, then posts to the configured form service or opens WhatsApp with the lead prefilled.

---

## Repository Structure

```text
legacy/
├── package.json                          # Root scripts (install:all, dev, build, preview)
├── .gitignore                            # Ignores node_modules/, client/dist/, .env, logs
├── README.md
├── client/
│   ├── index.html                        # Entry HTML & Open Graph / SEO metadata
│   ├── vite.config.js                    # Dev port 5173 + SEO plugin (sitemap, robots, site URL)
│   ├── package.json
│   ├── public/assets/
│   │   ├── docs/                         # Unit & legal PDF assets
│   │   ├── fonts/                        # Self-hosted WOFF2 typography
│   │   ├── images/                       # Responsive WebP/AVIF/PNG sets (500w–1920w) & renders
│   │   ├── lottie/                       # Footer credits Lottie animation JSON
│   │   ├── svg/                          # Block diagrams, path graphics, map SVGs
│   │   └── videos/                       # Looping ambient botanical WebM/MOV clips
│   └── src/
│       ├── App.jsx                       # Route definitions & preloader/animation lifecycle
│       ├── main.jsx                      # React root + global stylesheet imports
│       ├── animations/
│       │   └── eraEngine.js              # GSAP/ScrollTrigger/SplitText/Lenis/Swiper engine
│       ├── data/
│       │   ├── siteContent.js            # Brand metadata, pins, slides, amenities, accordion
│       │   └── apartments.json           # 25 residence listings (2, 2.5 & 3 BHK across Towers 1–12)
│       ├── styles/
│       │   ├── fonts.css                 # @font-face declarations
│       │   ├── webflow.css               # Base grid, typography & layout utilities
│       │   └── custom.css                # Theme tokens, transitions & component styling
│       ├── pages/
│       │   ├── HomePage.jsx              # 13-section narrative scroll experience
│       │   ├── ApartmentsPage.jsx        # Filterable/sortable 25-unit grid + inline benefit cards
│       │   ├── ApartmentDetailPage.jsx   # Lot specs, orientation compass, gallery & similar units
│       │   ├── ContactPage.jsx           # Sales office/site locations, direct contact & map pin
│       │   └── ComingSoonPage.jsx        # Fallback/upcoming selection view
│       └── components/
│           ├── common/                   # Header, Footer, Preloader, BookCallModal, LightboxModal,
│           │                             # MobileMenuModal, CtaSection, CircleButton, AnimatedLink, SvgIcons
│           ├── home/                     # HeroSection (day/night toggle + floating pins),
│           │                             # BenefitsIntroSection, BenefitsSliderSection, QuoteSection,
│           │                             # ConceptHorizontalSection, LocationMapSection,
│           │                             # TypologySliderSection, ResidencesIntroSection,
│           │                             # AmenitiesScrollSection, LivingSpaceSection,
│           │                             # ArchitectureScrollSection, OtherAccordionSection, FloatingTips
│           ├── apartments/               # ApartmentsFilterBar, ApartmentCard, BenefitInlineCard
│           └── detail/                   # LotInfoPanel, LotMediaGallery, SimilarOptionsSection
```

---

## Frontend Architecture Details

- **Routes (`client/src/App.jsx`)**:
  - `/` — `HomePage`
  - `/apartments` — `ApartmentsPage` (supports `?type=2-bhk|2-5-bhk|3-bhk` & `?bed=2|2.5|3`)
  - `/apartments/:id` — `ApartmentDetailPage` (unit IDs `011`–`224`)
  - `/contact` — `ContactPage`
  - `/coming-soon` — `ComingSoonPage`
- **Home Page Section Sequence (`HomePage.jsx`)**:
  1. `HeroSection` — Full-viewport **by day / by night** crossfade, parallax courtyard, and 3 interactive pins (`FloatingTips`).
  2. `BenefitsIntroSection` & `BenefitsSliderSection` — Arch transition, curved SVG headline text, and Swiper benefits carousel.
  3. `QuoteSection` — Full-bleed twilight clubhouse backdrop with scroll-reveal editorial quote.
  4. `ConceptHorizontalSection` — Horizontal pinned scroll track (`The Legacey by Ananda Homes`, `Heart of Manikonda`, `Legacey for generations`).
  5. `LocationMapSection` — Marquee cloud layers over Manikonda / ORR / Hyderabad aerial view.
  6. `TypologySliderSection` — Interactive slider for `2 BHK`, `2.5 BHK`, and `3 BHK` linking directly to pre-filtered `/apartments`.
  7. `ResidencesIntroSection` & `AmenitiesScrollSection` — Vertical tab-highlighted showcase (`Central Courtyard`, `Club Houses`, `Sports & Pool`, `Fitness & Spa`, `High-Rise Views`).
  8. `LivingSpaceSection` & `ArchitectureScrollSection` — Clubhouse 1 Lakh+ Sft overview, interior slider, and `data-fit-text` Architecture reveal.
  9. `OtherAccordionSection` — Expandable project overview rows (Ananda Homes, TS RERA, 18.1 Acres · 12 Towers, Construction Update).
  10. `CtaSection` & `Footer` — High-rise call-to-action, brochure/EC links, and Lottie credits.

---

## Getting Started

```bash
npm run install:all
npm run dev        # http://localhost:5173
npm run build      # client build + static pre-render of all 28 pages -> client/dist
npm run preview
```

### Deploying (static)
1. Copy `client/.env.example` to `client/.env` and set `VITE_SITE_URL` to the live domain (used for canonical, Open Graph and `sitemap.xml`).
2. Optional: set `VITE_FORM_ENDPOINT` (+ `VITE_FORM_ACCESS_KEY` for Web3Forms) so enquiries are emailed to the sales team. Without it the form opens WhatsApp with the details prefilled.
3. Build command `npm run build`, publish directory `client/dist`, base directory `client` if the host asks. `_redirects` / `_headers` (Netlify, Cloudflare Pages) and `vercel.json` provide the SPA fallback and long-term caching.

### Marketing / SEO
**Pre-rendering (SSG):** `npm run build` renders every route (home, listing, contact and all 25 unit pages) to its own HTML file with page-specific title, description, canonical and Open Graph tags (`scripts/prerender.mjs`, `src/entry-server.jsx`); the browser then hydrates it. Use `npm run build:spa` for a plain client-only build. Note: `vite preview` does not serve the per-page files — test with a real static server or after deploying.

`index.html` ships Open Graph + Twitter cards (1200×630 `og-image.jpg`), canonical URL and `ApartmentComplex` JSON-LD; each route sets its own `<title>`; the build emits `sitemap.xml` (home, listing, contact, all 25 units) and `robots.txt`. Apartment data is bundled in `client/src/data/apartments.json`.

## Performance Notes

- Images are `loading="lazy" decoding="async"` except the hero/preloader; videos use `preload="none"` and are played/paused by ScrollTrigger.
- Snap-scroll only fires after Lenis inertia has fully settled; resize handlers ignore height-only (mobile toolbar) changes; ScrollTrigger refreshes once after lazy images load.
- Routes are code-split, vendor libs are split into cacheable chunks and `lottie-web` loads on demand.
- Flower videos are 640px / 15fps VP9 with alpha (Safari uses the HEVC `.mov` fallback).

## Visual Assets & Data Notes
- Custom WebP asset sets (`500w`–`1920w`) for the Hero Day/Night crossfade, Location Aerial view, Quote, Architecture, Amenities tabs, and CTA live in `client/public/assets/images/legacey-*.webp`.
- Unit floorplan cards, block diagrams (`client/public/assets/svg/`), and ambient video overlays (`client/public/assets/videos/`) reuse the original layout's asset filenames to preserve aspect ratios and animation triggers.
