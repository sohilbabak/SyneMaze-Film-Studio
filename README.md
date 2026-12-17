# SyneMaze Film Studio

SyneMaze is a local-first, AI-assisted film production workspace. It turns a creative brief into structured story, asset, storyboard, shot-variant, timeline, sponsor-evidence, review, and export workflows while keeping every automated result attributable and reviewable.

This repository currently delivers a polished offline product demonstration. Text, image, motion, and speech generation use deterministic local fixtures; they are visibly marked `Mock`. The export lifecycle is simulated in the web app. No screen claims that external AI motion or a finished video encode happened.

## Quick start

Prerequisites:

- Node.js 24 LTS
- pnpm 11.19 through Corepack
- Optional for the production-shaped infrastructure path: Docker Desktop
- Required for a future real media worker: FFmpeg and ffprobe

```bash
corepack enable
corepack prepare pnpm@11.19.0 --activate
pnpm install
cp .env.example .env.local
pnpm db:seed
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Use `localhost`, not `127.0.0.1`, so Next.js client assets share the canonical development origin.

Demo accounts:

| Role | Email | Password |
| --- | --- | --- |
| Creator | `creator@synemaze.local` | `creator-demo` |
| Reviewer | `reviewer@synemaze.local` | `reviewer-demo` |
| Admin | `admin@synemaze.local` | `admin-demo` |

The seed command writes scrypt password hashes to `.data/development-accounts.json`; plaintext passwords exist only in this development runbook.

## Running the demo

For a demonstration, run the production build rather than `pnpm dev`: every page is compiled ahead of time and there is no development overlay.

```bash
pnpm install
pnpm db:seed
pnpm build
pnpm --filter @synemaze/web start
```

Open [http://localhost:3000](http://localhost:3000) in Chrome or Edge (or in any browser over HTTPS). Use a clean browser profile or an Incognito window: browser extensions inject attributes before React hydrates, which makes the development server show a hydration badge. In a production build the session cookie is `Secure`; Chrome and Edge keep it on `http://localhost`, but Safari/WebKit on plain-HTTP `localhost`, and every browser on a network address over plain HTTP, drop it and return to sign-in.

- **Accounts.** `/sign-in` is pre-filled for the Creator account. Reviewer and Admin are role tabs on the same page (see the table above).
- **Language.** The `EN`/`TR` button in the landing page's navigation, on sign-in and in the studio top bar switches the interface between English and Turkish. The choice is kept in a cookie, so it survives reloads and navigation. The demo film's own content (story, shot design, notes, comments) stays English on Turkish screens by design; its passages are marked `lang="en"`.
- **Offline.** Everything generated is a labelled mock fixture: nothing is generated, encoded or exported for real.
- **Watch the demo.** The **Watch the demo** button in the landing hero opens a silent screen recording of the six steps below, in the interface language, with the steps written out under it. A script drove the browser, and the cursor and the step captions were added for viewing. It records the offline demo, so every image in it is a labelled stand-in.

The demo path in six steps:

1. **Landing.** Type a sentence in the prompt box, or pick an example chip and a format, and press **Start project**. The box carries the brief into the wizard; it does not generate anything.
2. **Sign in.** The Creator account is pre-filled: press **Enter Film Studio**.
3. **Wizard.** The brief and format are waiting. Go through the four steps, tick the rights confirmation and press **Create project**. The offline demo opens the sample production, The Lantern Signal, and says so.
4. **Storyboard.** Open a shot card, for example "Lighthouse approach": it opens that shot in Production.
5. **Production.** Press **Generate variant**: a Variant D mock fixture joins the filmstrip and is announced. **Retry** marks the failed mock job as succeeded on a second attempt; nothing is run again.
6. **Timeline and export.** In Timeline, play the cut and click a clip to inspect it. In Exports, press **New export**: a simulated export of the selected preset runs to "Film Preview is ready" (for the default preset). No file is written; the manifest and its checksum are the record.

To re-record that walkthrough after a UI change: `pnpm build`, start the production server with `PORT=3200 pnpm --filter @synemaze/web start`, then run `FFMPEG=<path to an ffmpeg with libx264> pnpm record:demo` (add `en` or `tr` for one language). The script (`apps/web/scripts/record-demo.ts`) walks these six steps in headless Chromium with a 1280×720 page, draws a cursor and click ripple over the page, then has ffmpeg add the step captions in a 56 px band under the page (Segoe UI Bold by default, `CAPTION_FONT` to change it) and writes `apps/web/public/media/demo/walkthrough-{en,tr}.mp4` and `.jpg` at 1280×776. Restart the server afterwards: a running server does not serve files added to `public/` after it started.

The verification gate, one command at a time (the machine this was run on has about 3 GB of free memory, so never a build alongside browser tests):

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm check:ui
pnpm build                     # then: git checkout -- apps/web/next-env.d.ts
PORT=3200 E2E_PROD=1 pnpm exec playwright test --project=desktop   # Chromium, production build
pnpm exec playwright test --project=mobile                         # WebKit, dev server on port 3000
```

The mobile suite runs against the development server because Playwright's WebKit does not store the production build's `Secure` session cookie on plain-HTTP `localhost`. Results are recorded in [Status](docs/STATUS.md).

## Windows and VS Code

Install Node 24 LTS, Git, and VS Code. In PowerShell:

```powershell
corepack enable
corepack prepare pnpm@11.19.0 --activate
pnpm install
Copy-Item .env.example .env.local
pnpm db:seed
pnpm dev
```

For the optional services, install Docker Desktop and run `docker compose up -d`. For future real local encodes, install FFmpeg (for example `winget install Gyan.FFmpeg`) and confirm both `ffmpeg -version` and `ffprobe -version` work.

Recommended VS Code extensions are ESLint and Prettier. Open the outer repository folder—the nested historical proposal checkout is intentionally not the application root.

## Commands

```bash
pnpm dev          # web + worker in watch mode
pnpm build        # production web build + package/worker builds
pnpm typecheck    # all TypeScript projects
pnpm lint         # Next/ESLint checks
pnpm test         # domain/provider/media unit tests
pnpm test:e2e     # Chromium desktop + WebKit mobile journeys
pnpm db:migrate   # applies PostgreSQL migration when DATABASE_URL is set
pnpm db:seed      # creates deterministic local development accounts
pnpm audit:prod   # production dependency advisory check (network required)
```

First-time E2E setup:

```bash
pnpm exec playwright install chromium webkit
```

## Optional production-shaped services

```bash
docker compose up -d
cp .env.example .env.local
pnpm db:migrate
pnpm db:seed
pnpm dev
```

The compose file defines PostgreSQL 17, Redis 7.4, and private MinIO storage. The current web demo reads deterministic in-process fixtures, so it remains usable without these services. The SQL schema and worker queue contracts are implemented, but repository-backed web mutations and FFmpeg encoding are the next integration milestone.

## Architecture

```text
apps/web       Next.js UI, server routes, signed local sessions
apps/worker    BullMQ-ready generation/export worker entry point
packages/core  IDs, authorization, validation, state machines, sponsor formulas
packages/db    PostgreSQL schema, migration, health, development seed
packages/providers  normalized provider contracts + deterministic mock adapters
packages/media manifests, checksums, aspect presets
packages/ui    shared design tokens
```

See [Product specification](docs/PRODUCT_SPEC.md), [Architecture](docs/ARCHITECTURE.md), [Implementation plan](IMPLEMENTATION_PLAN.md), [Status](docs/STATUS.md), and [ADRs](docs/decisions/).

## Privacy boundary

Proposal documents, company forms, stamps, proformas, historical videos, and the nested legacy checkout are private source references. They are not copied into `apps/web/public` or browser payloads. Do not publish this workspace wholesale. A future deployment must include only built application artifacts and explicitly approved product assets.

## Current boundary

- Real: signed role sessions, protected route/API checks, structured domain models, deterministic metrics, manifests/checksums, SQL schema, responsive UI, comments/approvals/job state demonstrations, build/tests.
- Mocked: planner/image/video/speech outputs, generation/retry timing, export progress/downloads, in-browser persistence.
- Not yet integrated: durable web repositories, Redis-backed job execution, private object uploads, FFmpeg/ffprobe encode pipeline, external provider contract tests, CSRF/rate-limit/virus-scan production controls.

No public deployment is included or authorized by this repository state.
