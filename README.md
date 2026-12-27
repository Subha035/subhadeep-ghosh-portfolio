# Subhadeep Ghosh — Portfolio

Personal portfolio of **Subhadeep Ghosh** (Full-Stack & AI Engineer, Bangalore) — Java/Spring Boot
backends and applied GenAI products, presented with verified profile data:

- **LeetCode:** 1,158 problems solved (Java 1,082 · MySQL 54 · JavaScript 13), contest rating
  1,809 (Knight, top 8.11%), 63-day max streak — live profile linked from the site
- **GitHub:** 27 public repositories since Jul 2023, including SmartDocs, TastyBite and ChatApp
- **Flagship project:** [SmartDocs Invoice Verifier](https://github.com/Subha035/smartdocs-invoice-verifier)
  — Gemini multimodal invoice extraction with deterministic Java (`BigDecimal`) verification and
  human-in-the-loop approval

## Features

- Hero with GitHub avatar card and animated counters for LeetCode/GitHub stats
- Featured-project showcase (SmartDocs) with a pure-CSS workbench mock — no screenshot dependencies
- Filterable project grid (AI-powered / Java backend / Web apps) — every "Live demo" link is a
  verified deployment; source-only projects are labelled honestly
- LeetCode dashboard: solved ring, difficulty & language bars, contest-rating sparkline (real
  contest history), consistency stats and top-topic chips
- Daily auto-sync: a GitHub Actions workflow (`scripts/sync-profiles.mjs`) refreshes LeetCode, GitHub and TakeUForward stats into `src/data/liveStats.json` every day (LinkedIn has no public API, so it stays a static link)
- GitHub snapshot: repo/language breakdown and recently-active repositories (auto-synced)
- Skills with evidence notes, education + certification cards, backend-free contact form
  (opens the visitor's mail app pre-filled — nothing is stored by the site)
- SEO/social meta, Open Graph image, JSON-LD `Person` schema, reduced-motion support

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3, custom design tokens (`ink`, `brand`) |
| Animation | Framer Motion (scroll reveals, animated counters, layout filters) |
| Icons | Lucide React |
| Fonts | Space Grotesk (display) · Inter (body) · JetBrains Mono (labels) |

## Project structure

```
├── index.html                  # SEO/OG/Twitter meta, JSON-LD, fonts
├── public/
│   ├── favicon.svg             # SG monogram
│   └── og-image.png / .svg     # 1200×630 social-share card
├── profile-data/PROFILE.md     # Snapshot of fetched GitHub/LeetCode facts (Dec 2026)
├── scripts/sync-profiles.mjs # Daily stats sync (run by GitHub Actions)
├── .github/workflows/      # daily-profile-sync.yml (cron schedule)
└── src/
    ├── data/portfolioData.js   # All content — single source of truth
    ├── components/             # Navbar, Hero, About, Projects, LeetCode,
    │                           # GitHub, Skills, Education, Contact, Footer, ui helpers
    ├── App.jsx
    ├── index.css               # Tailwind + base styles, grid/surface utilities
    └── main.jsx
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build into dist/
npm run preview    # preview the production build
```

> **Note:** stats on the site are a December 2026 snapshot (see `profile-data/PROFILE.md`).
> Update `src/data/portfolioData.js` and the snapshot note whenever numbers change materially.

## Customizing

All copy, links, projects, LeetCode/GitHub stats, skills, education and certifications live in
[`src/data/portfolioData.js`](src/data/portfolioData.js) — edit that file and the whole site
updates. The Open Graph/canonical domain in `index.html` should point at your deployed URL.

## Deployment

Static SPA — build and serve `dist/` on any static host:

- **Vercel / Netlify / Cloudflare Pages** — connect the repo; build command `npm run build`,
  output directory `dist`.
- The `dist/` folder is currently tracked in this repo (legacy); if you deploy via a host's
  build pipeline, consider untracking it and adding it to `.gitignore`.

## License

Distributed under the MIT License. See `LICENSE` for details.
