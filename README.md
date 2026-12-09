# The Legacey by Ananda Homes — Web Application

A component-wise **React + Vite + Node.js (Express)** web application for **The Legacey by Ananda Homes** (Manikonda, Hyderabad · RERA No: `P02400008615`), pairing editorial copy, 2 / 2.5 / 3 BHK unit data, and custom architectural visuals with a scroll-choreographed animation engine built on **GSAP**, **Lenis**, **Swiper**, and **Lottie**.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, React Router v7, Vite 6 |
| **Animations** | GSAP 3.15 (`ScrollTrigger`, `SplitText`, `CustomEase`), Lenis 1.3, Swiper 11, Lottie Web 5.12 |
| **Styling** | Modular CSS (`fonts.css`, `webflow.css`, `custom.css`) with theme-switching containers (`light`, `color`, `dark`) |
| **Backend** | Node.js (ESM), Express 4, CORS, JSON file-backed inventory & inquiry storage |
| **Dev Tooling** | `concurrently` (parallel Vite dev server + `node --watch` backend) |

---

## High-Level Architecture

```mermaid
flowchart LR
  User["Browser Client"] -->|":5173 (dev) / :3001 (prod)"| Router["React Router v7 SPA"]
  Router --> Pages["Pages (Home, Apartments, Detail, Contact, ComingSoon)"]
  Pages --> Anim["eraEngine.js (GSAP + Lenis + Swiper + Lottie)"]
  Pages --> StaticData["client/src/data/siteContent.js & apartments.json"]
  Router -->|"/api/* (Vite proxy in dev)"| Express["Express Server (:3001)"]
  Express --> Health["GET /api/health"]
  Express --> AptRoute["GET /api/apartments & /:id"]
  Express --> InqRoute["GET & POST /api/inquiries"]
  AptRoute --> AptJson["server/data/apartments.json"]
  InqRoute --> InqJson["server/data/inquiries.json"]
  Express -->|"Static fallback (prod)"| Dist["client/dist/"]
```

### Runtime Lifecycle

1. **Bootstrap & Preloader ([App.jsx](client/src/App.jsx))**:
   - Initializes global smooth scrolling via `initGlobalLenis()` and runs the arch-reveal preloader (`runPreloader()`) once on first load.
   - On every route transition (`location.pathname`), `requestAnimationFrame` mounts `mountPageAnimations()` and returns an `AbortController`-backed cleanup callback so `ScrollTrigger`, `Lenis`, `Swiper`, `Lottie`, timers, and listeners are cleanly torn down before the next page mounts.
2. **Inventory & Inquiry Flow**:
   - `ApartmentsPage` initializes from bundled `client/src/data/apartments.json` for instant rendering and syncs with `GET /api/apartments` (`server/data/apartments.json`).
   - `BookCallModal` validates inputs (`name`, `email`, `phone`, optional `message`) + UTM parameters and submits via `POST /api/inquiries`, persisted to `server/data/inquiries.json`.
3. **Production Serving ([server/index.js](server/index.js))**:
   - Serves `/api/*` endpoints and falls back to `client/dist/index.html` for all non-API routes when `client/dist/` exists.

---

## Repository Structure

```text
legacy/
├── package.json                          # Root scripts (install:all, dev, build, start)
├── .gitignore                            # Ignores node_modules/, client/dist/, .env, logs
├── README.md
├── client/
│   ├── index.html                        # Entry HTML & Open Graph / SEO metadata
│   ├── vite.config.js                    # Port 5173 + /api -> http://localhost:3001 proxy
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
└── server/
    ├── index.js                          # Express server (:3001), CORS & SPA static handler
    ├── package.json
    ├── data/
    │   ├── apartments.json               # Server-side 25-unit dataset
    │   └── inquiries.json                # Persisted appointment/callback submissions
    └── routes/
        ├── apartments.js                 # Query filtering (type, bed) & sorting (relevant, area)
        └── inquiries.js                  # Request validation & JSON persistence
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

## API Reference (`server/`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check returning `{ "status": "ok", "service": "the-legacey-api" }` |
| `GET` | `/api/apartments` | Lists apartments with optional query params: `type`, `bed`, `sort` (`relevant` \| `area`), `order` (`asc` \| `desc`) |
| `GET` | `/api/apartments/:id` | Returns `{ apartment, similar }` for a given unit ID (`404` if missing) |
| `GET` | `/api/inquiries` | Returns `{ count, inquiries }` from `server/data/inquiries.json` |
| `POST` | `/api/inquiries` | Validates `name`, `email`, `phone` (+ optional `message`, UTM metadata) and saves entry (`201`) |

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation
```bash
npm run install:all
```

### Development Mode (Frontend `:5173` + Backend `:3001`)
```bash
npm run dev
```

### Production Build & Start
```bash
npm run build
npm start
```
The Express server listens on `process.env.PORT || 3001` and serves both the `/api/*` endpoints and the compiled bundle in `client/dist/`.

---

## Visual Assets & Data Notes
- Custom WebP asset sets (`500w`–`1920w`) for the Hero Day/Night crossfade, Location Aerial view, Quote, Architecture, Amenities tabs, and CTA live in `client/public/assets/images/legacey-*.webp`.
- Unit floorplan cards, block diagrams (`client/public/assets/svg/`), and ambient video overlays (`client/public/assets/videos/`) reuse the original layout's asset filenames to preserve aspect ratios and animation triggers.
