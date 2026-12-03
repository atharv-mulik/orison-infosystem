# File 2: Implementation Guide & Complete Tech Stack

This document explains how the modernized **Orison Info System** full-stack web application was engineered, its directory layout, database schema, API routes, and UI architecture.

---

## 1. Complete Tech Stack

### Frontend
- **Framework:** React `^19.0.0` + TypeScript `^5.7.3`
- **Build Tool & Dev Server:** Vite `^6.1.1` (with `/api` proxy to Express on port `4000`)
- **Routing:** `react-router-dom` `^7.2.0`
- **Styling:** Tailwind CSS `^4.0.9` (`@tailwindcss/vite`) + CSS Custom Properties (`--bg-base`, `--bg-surface`, `--bg-elevated`, `--bg-glass`, `--border-subtle`, `--border-strong`, `--text-primary`, `--text-secondary`)
- **Icons & Typography:** `lucide-react` `^0.475.0`, Google Fonts (`Sora`, `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)

### Backend & Persistence
- **Runtime:** Node.js `v22.16.0` (ES Modules)
- **Web Server:** Express `^4.21.2` + `cors` `^2.8.5`
- **Database:** Built-in `node:sqlite` (`DatabaseSync`) with WAL mode stored at `server/data/orison.db` (zero native C++ build dependencies)
- **Dev Process Runner:** `concurrently` `^9.1.2` (`npm run dev` runs API + Vite concurrently)

---

## 2. Project Structure

```text
orison-infosystem/
├── index.html                        # SEO meta tags, Google Fonts, root mount
├── package.json                      # Scripts: dev, build, start
├── vite.config.ts                    # React + Tailwind v4 plugin + /api proxy
├── tsconfig.json                     # Strict TypeScript config
├── server/
│   ├── db.js                         # SQLite schema & automatic seed data
│   ├── index.js                      # Express REST API + production static server
│   └── data/orison.db                # Persisted SQLite database (auto-created)
└── src/
    ├── index.css                     # Color grading tokens, mesh gradients, dark/light rules
    ├── types.ts                      # Shared TypeScript interfaces
    ├── main.tsx & App.tsx            # Router + global layout shell
    ├── context/AppContext.tsx        # Bootstrap fetch, theme state, modals, Ctrl+K state
    ├── components/
    │   ├── BrandMark.tsx             # Custom SVG geometric orbit logo + wordmark
    │   ├── Navbar.tsx                # Dual-tier sticky header, mega-menus, theme toggle
    │   ├── Footer.tsx                # 4-column footer + live newsletter signup
    │   ├── CommandPalette.tsx        # Global Ctrl+K / Cmd+K instant search overlay
    │   ├── AssistantWidget.tsx       # Floating "Ask Orison AI" solutions advisor
    │   ├── ConsultationForm.tsx      # Inline & modal consultation intake with ticket IDs
    │   └── IconMap.tsx               # Dynamic Lucide icon resolver
    └── pages/
        ├── HomePage.tsx              # 13-section executive homepage
        ├── ServiceDetailPage.tsx     # Dynamic view for all 10 services
        ├── IndustryDetailPage.tsx    # Dynamic view for all 10 verticals
        ├── EstimatorPage.tsx         # Interactive AI & ERP Architecture + ROI Estimator
        ├── CaseStudiesPage.tsx       # Filterable enterprise case studies
        ├── InsightsPage.tsx          # Engineering blog list & article reader
        ├── CareersPage.tsx           # Global job board + application modal
        ├── AdminPage.tsx             # Live CMS & Lead Management Portal (/admin)
        └── LegalPage.tsx             # Privacy Policy, Terms of Service, Cookie Policy
```

---

## 3. How We Built It (Core Architecture)

### 1. Database-Driven Seeding & Persistence (`server/db.js`)
On startup, `server/db.js` opens `server/data/orison.db` in WAL mode and creates 10 relational tables:
- **Content Tables (seeded idempotently on first boot):** `services` (10), `industries` (10), `case_studies` (4), `insights` (3), `jobs` (4), `faqs` (5), `testimonials` (3).
- **Transactional Tables (live user writes):** `consultations`, `applications`, `newsletter_subscribers`.

### 2. REST API Layer (`server/index.js`)
- `GET /api/bootstrap` — Hydrates services, industries, case studies, insights, jobs, FAQs, testimonials, and global hub configs in a single request.
- `GET /api/services`, `GET /api/services/:slug`, `GET /api/industries`, `GET /api/industries/:slug` — Practice & industry endpoints.
- `POST /api/estimator` — Calculates recommended architecture topology (`4` layers), pilot vs. full rollout weeks, annual hours saved, and projected ROI based on platform, VPC/on-prem perimeter, team scale, subsidiary count, and compliance frameworks (`SOC2`, `HIPAA`, `GDPR`, `PCI-DSS`, `ISO 27001`).
- `POST /api/assistant` — Intent-aware advisor returning tailored guidance on Private VPC AI, NetSuite OneWorld, Salesforce/ServiceNow, global hubs, and careers with deep links.
- `POST /api/consultations`, `GET /api/consultations`, `PATCH /api/consultations/:id` — Persists consultation inquiries with generated `ORI-YYYY-XXXX` ticket IDs and allows status updates (`New`, `In Review`, `Scheduled`, `Archived`) in `/admin`.
- `POST /api/applications`, `GET /api/applications` — Persists job applications from `/careers`.
- `POST /api/newsletter`, `GET /api/newsletter` — Persists email subscriptions with duplicate handling.
- `POST /api/insights`, `DELETE /api/insights/:id`, `POST /api/case-studies` — Live CMS endpoints powering `/admin`.
- **Single-Port Production Serving:** When `dist/` exists, Express serves static assets and falls back non-API routes to `dist/index.html`.

### 3. Dual-Theme Modern Color Grading (`src/index.css`)
- **Dark Mode (Default):** Deep obsidian canvas (`#050814`) layered with subtle radial cyan/cobalt/violet mesh lighting (`mesh-hero-dark`), subtle grid overlay (`grid-pattern`), and translucent `card-glass` containers (`backdrop-filter: blur(14px)`).
- **Light Mode (`html.light`):** Clean alabaster background (`#F4F7FB`) with elevated white cards (`#FFFFFF`) and scoped high-contrast accent overrides (`:not(.dark-panel)`) so tinted badges stay legible on light backgrounds while intentionally dark hero/telemetry panels preserve bright cyan/white contrast.

---

## 4. Local Development & Production Commands

```bash
# Install dependencies (use System CA if behind TLS inspection on Windows)
npm install

# Run Express API (port 4000) + Vite dev server (port 5173)
npm run dev

# Type-check and build production bundle into dist/
npx tsc --noEmit
npm run build

# Start production server serving both API and dist/ on http://localhost:4000
npm start
```
