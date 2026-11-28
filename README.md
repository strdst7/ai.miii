# miii.ai

> A living self-learning lab — and the portfolio it runs on.

<p>
  <a href="https://github.com/strdst7/ai.miii/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/strdst7/ai.miii/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
  <a href="https://aimiii-nuramirahmohdkamil.vercel.app"><img alt="Live site" src="https://img.shields.io/badge/live-aimiii.vercel.app-000000?logo=vercel&logoColor=white" /></a>
  <a href="LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" /></a>
</p>

<p>
  <img alt="Next.js 16.2.6" src="https://img.shields.io/badge/Next.js-16.2.6-000000?logo=nextdotjs&logoColor=white" />
  <img alt="React 19.2.6" src="https://img.shields.io/badge/React-19.2.6-61DAFB?logo=react&logoColor=black" />
  <img alt="TypeScript 5.9.3" src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS 4.1.17" src="https://img.shields.io/badge/Tailwind_CSS-4.1.17-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" />
  <img alt="Drizzle ORM 0.45.2" src="https://img.shields.io/badge/Drizzle_ORM-0.45.2-C5F74F?logo=drizzle&logoColor=black" />
  <img alt="Node.js 20.9+" src="https://img.shields.io/badge/Node.js-20.9%2B-339933?logo=nodedotjs&logoColor=white" />
</p>

**miii.ai** is the personal site and engineering notebook of **Nur Amirah Mohd Kamil (Mia)** — an AI systems engineer and founder building a non-linear path through fundamentals, software development, AI engineering, and shipped systems.

It is not a static résumé. It is a working application: a server-rendered Next.js portfolio with a 10-stage learning roadmap, 57 verified credentials, shipped projects, an open resource library, honest field notes, an interactive learning-decision matrix, a draggable AI canvas, and a grounded assistant that can optionally call Claude.

The site runs in **two modes from one codebase** — fully database-backed, or fully static from a bundled dataset — so it deploys first and attaches Postgres later with zero downtime.

<p>
  <a href="https://aimiii-nuramirahmohdkamil.vercel.app"><strong>Live site</strong></a> ·
  <a href="#features">Features</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#api">API</a> ·
  <a href="#deployment">Deployment</a> ·
  <a href="#project-structure">Project structure</a>
</p>

---

## Table of contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Two modes: static vs. full](#two-modes-static-vs-full)
- [Database](#database)
- [API](#api)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Continuous integration](#continuous-integration)
- [Repository contents](#repository-contents)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## Features

### 01 · Personal learning roadmap (M00–M09)

Ten iterative modules across fundamentals, software development, cloud and data, and agentic AI. Each module carries a phase, a tagline, the artifact it produced, the tools used, and a live status (`Shipped`, `Active Loop`, `Continuous`). Filter by phase or status and expand any module in place.

### 02 · Shipped systems and experiments

Four flagship builds, each with the engineering lesson behind it:

| Code | Project | What it explores |
| --- | --- | --- |
| SYS-01 | **AI-OS** | Stability-centric supervisory architecture for enterprise AI |
| SYS-02 | **ReadyTensor RAG Assistant** | Context-aware research discovery and retrieval |
| SYS-03 | **VOILAA** | Turning any YouTube video into an interactive lesson with Google Gemini |
| SYS-04 | **MI4 Inc. Modular AI Workflows** | Workflow automation, data integrity, and human-centered interfaces |

### 03 · Credentials and learning receipts

57 credentials from July 2025 to November 2026, grouped by issue month and filterable by category:

`AI & Agents` · `Data & Analytics` · `Cloud & Security` · `Software & Web` · `Business & Leadership` · `Community & Recognition`

The dataset lives in [`src/db/certifications-data.ts`](src/db/certifications-data.ts) and is the single source of truth for both the static fallback and the seeded database.

### 04 · Open curriculum and free resources

A curated library of free or open-tier courses, docs, and platforms, with the reason each one actually worked. Visitors can submit resources when the database is connected.

### 05 · Honest engineering field notes

Short, tagged write-ups — `What Worked`, `What Didn't`, `Lesson Learned` — with context, what happened, and the takeaway. Each note can be resonated with.

### 06 · Learning evaluation framework

An interactive decision matrix that scores a learning topic on four axes:

- **Friction** — how much real effort it demands
- **Shelf life** — how long the knowledge stays useful
- **Artifact** — what tangible thing it produces
- **Survivability** — how well it compounds under change

The 20-point score resolves to one of three verdicts: *Deep-dive & ship now*, *Weekend prototype spike*, or *Skip / defer noise*.

### 07 · Background, writing, and open channel

Professional timeline, external writing, and a database-backed guestbook for notes and collaboration.

### The AI layer

- **Grounded assistant** — `/api/chat` answers from a deterministic knowledge base built from the verified profile, projects, roadmap, and credentials.
- **Optional live Claude** — set `ANTHROPIC_API_KEY` and the route upgrades to Claude 3.5 Haiku with a verified-facts system prompt, falling back cleanly to the grounded engine on any error.
- **AI Canvas** — a second view mode with draggable, stackable windows for the roadmap, credentials, projects, and field notes, plus the assistant as a persistent panel.
- **OS-aware 3D command key** — detects Android, Windows, Linux, or macOS and renders the matching glyph without hydration flashes, using `useSyncExternalStore` and a server-safe snapshot.

### Built to survive a demo

- **Static fallback** — no `DATABASE_URL` means the whole site renders from `src/db/static-portfolio.ts`; write features explain that a database is needed instead of crashing.
- **Auto-seeding** — the first database request seeds roadmap modules, certifications, resources, and field notes; certifications are upserted so the database mirrors the source file.
- **Server-first rendering** — the homepage is a React Server Component that queries Postgres through Drizzle and hands a typed payload to the client experience.
- **SEO and metadata** — title, description, keywords, Open Graph, theme color, and viewport are defined in the root layout.
- **Quality gates** — CI runs install, typecheck, lint, and a production build on every push to `main` and every pull request.

---

## Architecture

```mermaid
flowchart LR
  B["Browser"] --> N["Next.js 16 App Router"]
  N --> Q{"DATABASE_URL set?"}
  Q -->|Yes| P[("PostgreSQL + Drizzle ORM")]
  Q -->|No| S["Bundled static dataset"]
  N --> C{"ANTHROPIC_API_KEY set?"}
  C -->|Yes| A["Claude 3.5 Haiku"]
  C -->|No| G["Grounded knowledge base"]
  P --> N
  S --> N
  A --> N
  G --> N
```

The homepage (`src/app/page.tsx`) is a Server Component. It calls `getPortfolioPayload()`, which either queries Postgres (and seeds it on first use) or returns the bundled dataset. The result is a single `PortfolioPayload` consumed by the client-side `MiiiExperience` and `AiCanvasWorkspace` components. Mutations go through App Router route handlers under `src/app/api/`.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) — App Router, React Server Components, route handlers |
| UI | [React 19](https://react.dev), [Tailwind CSS 4](https://tailwindcss.com), [Lucide](https://lucide.dev) icons |
| Language | [TypeScript 5.9](https://www.typescriptlang.org) in strict mode |
| Database | [PostgreSQL](https://www.postgresql.org) via [`pg`](https://node-postgres.com) |
| ORM / migrations | [Drizzle ORM](https://orm.drizzle.team) + Drizzle Kit |
| AI (optional) | [Anthropic Claude 3.5 Haiku](https://www.anthropic.com) |
| Fonts | Inter, JetBrains Mono, Silkscreen via `next/font` |
| Hosting | [Vercel](https://vercel.com) (primary) or [Netlify](https://netlify.com) |
| CI | GitHub Actions — typecheck, lint, production build |

---

## Getting started

### Prerequisites

- **Node.js 20.9+** (CI uses Node 22)
- **npm 10+** (a `package-lock.json` is committed)
- **PostgreSQL** — optional; the site runs without it in static mode

### 1. Clone and install

```bash
git clone https://github.com/strdst7/ai.miii.git
cd ai.miii
npm ci
```

### 2. Configure the environment

```bash
cp .env.example .env
```

Edit `.env` only if you want database-backed features or live Claude answers. With an empty `DATABASE_URL`, the app runs in static mode.

### 3. Run the development server

```bash
npm run dev
```

Open <http://localhost:3000>.

### 4. Optional: create the database tables

```bash
npx drizzle-kit push --config drizzle.config.ts
```

The app seeds content automatically on the first request.

### Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint (Next.js core-web-vitals) |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npx drizzle-kit push --config drizzle.config.ts` | Push the Drizzle schema to Postgres |
| `npx tsx scripts/verify-os-glyphs.ts` | Run the OS-detection / glyph verification harness |

---

## Configuration

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | No | PostgreSQL connection string. Enables the guestbook, resource submissions, and resonance counts. Without it the site runs in static mode. |
| `ANTHROPIC_API_KEY` | No | Enables live Claude answers in the "Ask miii.ai" assistant. Without it the deterministic grounded engine answers. |

`.env.example` contains a local Postgres example:

```dotenv
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5432/app_db"
ANTHROPIC_API_KEY=""
```

---

## Two modes: static vs. full

| Mode | `DATABASE_URL` | Behaviour |
| --- | --- | --- |
| **Static** | Unset | Every section renders from the bundled dataset. Guestbook, resource submission, and resonance controls show a friendly "needs a database" message. |
| **Full** | Set | Postgres-backed reads and writes, auto-seeding, visitor submissions, and resonance counts. |

`next build` succeeds in both modes, so you can deploy first and attach a database later with no downtime.

---

## Database

The schema lives in [`src/db/schema.ts`](src/db/schema.ts) and is managed with Drizzle Kit.

| Table | Purpose |
| --- | --- |
| `roadmap_modules` | M00–M09 learning modules, artifacts, tools, and status |
| `certifications` | Credential records, issuers, dates, categories, verification notes |
| `learning_resources` | Free/open resources and why they worked |
| `field_notes` | Tagged engineering notes and resonance counts |
| `guestbook_messages` | Visitor notes and collaboration messages |

Seeding lives in [`src/db/seed.ts`](src/db/seed.ts) and [`src/db/certifications-data.ts`](src/db/certifications-data.ts). The static fallback in [`src/db/static-portfolio.ts`](src/db/static-portfolio.ts) uses the same data, so the two modes never drift.

**Health check**

```bash
curl http://localhost:3000/api/health
```

With a database:

```json
{ "ok": true, "db": "connected" }
```

Without one:

```json
{ "ok": true, "db": "unconfigured-static-mode" }
```

---

## API

All routes live under `src/app/api/`.

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness and database status |
| `GET` | `/api/portfolio` | Full portfolio payload (profile, projects, roadmap, credentials, resources, notes, guestbook) |
| `POST` | `/api/chat` | Grounded assistant; upgrades to Claude when `ANTHROPIC_API_KEY` is set |
| `POST` | `/api/guestbook` | Create a guestbook message (requires a database) |
| `POST` | `/api/resources` | Submit a learning resource (requires a database) |
| `POST` | `/api/notes/resonate` | Increment a field note's resonance count (requires a database) |

**Chat example**

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"What has Mia shipped?"}]}'
```

The response includes `reply`, `suggestedFollowUps`, an optional `highlightSection`, and `mode` (`grounded-knowledge` or `live-claude`).

---

## Project structure

```text
.
├── .github/workflows/ci.yml     # install → typecheck → lint → build
├── scripts/
│   └── verify-os-glyphs.ts      # OS detection + SVG glyph verification harness
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts
│   │   │   ├── guestbook/route.ts
│   │   │   ├── health/route.ts
│   │   │   ├── notes/resonate/route.ts
│   │   │   ├── portfolio/route.ts
│   │   │   └── resources/route.ts
│   │   ├── globals.css          # Tailwind 4 theme, gradients, animations
│   │   ├── layout.tsx           # fonts, metadata, viewport
│   │   └── page.tsx             # server component → portfolio payload
│   ├── components/
│   │   ├── AiCanvasWorkspace.tsx
│   │   ├── CommandKey3D.tsx
│   │   ├── MiiiExperience.tsx
│   │   ├── MiiiMarkdown.tsx
│   │   └── OsGlyphs.tsx
│   ├── db/
│   │   ├── certifications-data.ts
│   │   ├── index.ts             # lazy Drizzle client + static-mode guard
│   │   ├── schema.ts
│   │   ├── seed.ts
│   │   └── static-portfolio.ts
│   ├── lib/os-detection.ts
│   └── types/portfolio.ts
├── .env.example
├── DEPLOY.md
├── drizzle.config.ts
├── eslint.config.mjs
├── netlify.toml
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── vercel.json
```

---

## Deployment

The repository ships config for both platforms. The build works with or without a database.

### Vercel (recommended)

1. Import the repository at [vercel.com/new](https://vercel.com/new). Next.js is auto-detected from `vercel.json`.
2. Add environment variables in **Project → Settings → Environment Variables**:
   - `DATABASE_URL` — required for full mode (Vercel Postgres, Neon, Supabase, or any Postgres URL)
   - `ANTHROPIC_API_KEY` — optional, enables live Claude answers
3. Deploy.
4. Create the tables once:

   ```bash
   DATABASE_URL="<connection-string>" npx drizzle-kit push --config drizzle.config.ts
   ```

### Netlify

1. Import the repository at [app.netlify.com](https://app.netlify.com). Settings come from `netlify.toml` (`npm run build`, Node 20).
2. Add the same environment variables.
3. Deploy, then run the Drizzle push command once.

### Custom domain

Point `miii.ai` (and `www`) at your host through the platform's domain settings, then update DNS at your registrar. See [`DEPLOY.md`](DEPLOY.md) for the full walkthrough.

---

## Continuous integration

Every push to `main` and every pull request runs [`.github/workflows/ci.yml`](.github/workflows/ci.yml):

```text
Install dependencies (npm ci)
        ↓
Typecheck (tsc --noEmit)
        ↓
Lint (eslint .)
        ↓
Build (next build)
```

The workflow uses Node 22, caches npm from the committed lockfile, and cancels superseded runs on the same ref.

---

## Repository contents

The root of the repository is the production Next.js application. Two extra directories are kept for reference and are excluded from the root app's lint and typecheck:

| Path | What it is |
| --- | --- |
| `src/`, `scripts/`, root configs | The live Next.js app |
| `agon-agent_1-2803e1be/` | A standalone Vite + React + TypeScript prototype of the portfolio, with React Router and Supabase dependencies |
| `miii.ai  rna/` | Archived earlier versions and source snapshots (the original static site, an earlier Next.js redesign, and uploaded component drafts) |

---

## Roadmap

- [x] Database-backed portfolio with static fallback
- [x] 10-stage roadmap, 57 credentials, resources, field notes
- [x] Grounded assistant with optional Claude upgrade
- [x] AI Canvas with draggable windows
- [x] OS-aware 3D command key
- [x] CI with typecheck, lint, and production build
- [ ] Automated tests for API routes and the static/full mode switch
- [ ] Moderation and rate limiting for public submissions
- [ ] Richer analytics for resource recommendations

---

## Contributing

Issues and pull requests are welcome. Before opening a PR:

```bash
npm ci
npm run typecheck
npm run lint
npm run build
```

Keep the static fallback working: any new database feature should degrade gracefully when `DATABASE_URL` is unset. Content changes to certifications should be made in [`src/db/certifications-data.ts`](src/db/certifications-data.ts), which seeds both modes.

---

## License

Released under the [Apache License 2.0](LICENSE).

---

## Author

**Nur Amirah Mohd Kamil (Mia)** — AI Systems Engineer & Founder, [MI4 Inc.](https://www.mi4inc.co)

- Website: [aimirah.com](https://aimirah.com)
- GitHub: [@strdst7](https://github.com/strdst7)
- LinkedIn: [nur-amirah-mohd-kamil-](https://www.linkedin.com/in/nur-amirah-mohd-kamil-/)
- Writing: [dev.to/miii](https://dev.to/miii)

> *“Stability is the discipline of not trusting your own output.”*
