# SyneMaze Film Studio — Supervisor Briefing

## UI/UX redesign, November 2026

Date: 17 November 2026

### What changed and why

Your feedback was that the interface needed a high-quality improvement. In August the studio read as a dense internal dashboard: small grey type, a narrow column, boxes of text, and one drawn moon standing in for every film frame. The redesign keeps every workflow and every server-side permission check as it was, with two additions for the reviewer role: the New project page now answers "not found" for a reviewer, and the screens show a reviewer's editing actions disabled, with the reason. Otherwise it changes what you see: real film stills (each labelled as a stand-in) carry every screen, type is larger and higher in contrast, gold is the one accent on near-black, and the first screen offers one obvious action, a box where you describe the film you want to make. All 15 views were rebuilt on one design system, work at phone width (390 px) and on wide screens, and the interface is now available in English and Turkish.

### What to look at in the demo

1. **Landing page.** Describe a film in the prompt box (or pick an example and a format) and press Start project.
2. **Sign in.** The Creator account is pre-filled; press Enter Film Studio.
3. **New-project wizard.** Your sentence and format are carried over. Go through the four steps and press Create project; the offline demo then opens the sample production, The Lantern Signal, and says so.
4. **Storyboard.** Each shot is a still card; opening one takes you to that shot in Production.
5. **Production.** Generate variant adds a fourth take (Variant D, a labelled mock) to the filmstrip for side-by-side comparison; Retry marks the failed mock job as succeeded on a second attempt (nothing is run again).
6. **Timeline and export.** Play the cut and click clips to inspect them, then start a new export in Exports and watch it finish.

To see these steps before trying them, press **Watch the demo** on the landing page: it plays a silent screen recording of all six (about a minute and a half, in English or Turkish with the interface), with the steps written out under it. A script drove the browser, and the cursor and the step captions were added for viewing. It is a recording of the offline demo, so every picture in it is the same labelled stand-in, and nothing in it was generated.

### What is real and what is a labelled mock

Real: the sign-in with three roles (creator, reviewer, administrator), the server-side checks that keep a private project from a reviewer, the structured story, shot, timeline and review data, the overlay geometry in Sponsor Lab, and the export manifest with its checksum. Edits, comments and review decisions are not stored: they last only while the page is open, and a reload brings back the sample data.

Labelled mock: every picture is a stock photograph or a frame from the earlier animatic standing in for generated media, and carries a "Mock fixture", "Sample still" or "Legacy animatic" label. Generating a variant, job progress, retries and exports are simulated in the browser; nothing is generated, encoded or exported for real, and the screens say so. Research measures such as attention or sentiment are shown as "Not measured". The prompt box does not generate a film: it starts the wizard, which opens the sample production.

### English and Turkish

The EN/TR button on the landing page, on sign-in and in the studio top bar switches the whole interface; the choice is remembered. On Turkish screens the sample film's own content (story, shot descriptions, notes) stays in English by design, as it is the film's material rather than the interface.

### Before and after

Side-by-side sheets of every view, the interface before the redesign on the left (captured on 16 November 2026) and the redesign on the right, are in `docs/screenshots/redesign/`: `before-after-desktop-1.jpg` to `-4.jpg` (1440×900) and `before-after-mobile-1.jpg` to `-4.jpg` (390×844). They show only application screens.

### Checks

On 17 November 2026, after the last round of review fixes, the type check, lint, 40 unit tests, the UI guard and the production build passed, and the browser suite passed 114 of 114 journeys on desktop Chrome. On the iPhone-sized WebKit run, which uses the development server, 111 of 114 passed on the first run and 112 after the allowed re-runs; the two that did not pass failed for reasons outside the product (a development-server loading error, and a network error inside the WebKit test browser while signing in), and the same screens pass on desktop Chrome. Each item of the redesign's acceptance list is checked in `docs/superpowers/specs/2026-11-16-ui-ux-redesign-verification.md`: 46 resolved, 3 partly resolved, none open.

---

Date: 19 August 2026

## What was provided

The starting workspace contained the TÜBİTAK project proposal and technical architecture material, sponsor/product-placement research, Word/PDF/Excel submission documents, brand-reference files, private company paperwork, and a legacy still-image animatic. A detailed implementation brief was also supplied in the chat. The private proposal and company materials were used only as references and were not exposed in the web application.

## Current status

The project is working locally at `http://localhost:3000/`. The production build, strict TypeScript check, 8 unit tests, and 8 automated desktop/mobile browser journeys all pass. Creator, reviewer, and administrator demo accounts work, and private-project access is enforced on server routes.

## Page count

The application has **15 user-facing page views**:

- 5 top-level views: landing page, sign-in, dashboard, new-project wizard, and administration.
- 10 project-workspace views: overview, story, assets, storyboard, production, timeline, Sponsor Lab, exports, activity/review, and settings.

It also exposes 8 server API route handlers for authentication, projects, jobs, and administration health.

## How it works

SyneMaze is a TypeScript modular monolith built with Next.js and React, plus a separate worker entry point. A user signs in with a signed local session, creates or opens a production, structures the story, manages reusable assets, arranges shots, compares generated variants, edits a simple timeline, reviews sponsor-overlay measurements, collaborates through review decisions, and starts provenance-aware exports.

The demonstration is offline-first. Planner, image, video, and speech providers are deterministic local fixtures and are clearly labeled `Mock`. PostgreSQL, Redis/BullMQ, MinIO, and FFmpeg have schemas or integration boundaries, but the current UI uses resettable local demo data and simulated export progress.

## What was built

- Responsive cinematic design system for desktop, tablet, and mobile.
- Signed creator/reviewer/admin authentication and protected routes.
- Dashboard and four-step rights-aware project creation flow.
- Structured story planning and approval workflow.
- Versioned Asset Bible for characters, locations, props, and brand assets.
- Reorderable storyboard and focused shot-production editor.
- Capability-aware mock providers, variants, jobs, retry, and approval states.
- Simple multitrack timeline with trim, volume, captions, overlays, and autosave states.
- Sponsor Lab with reproducible geometry metrics and explicit `Not measured` research boundaries.
- Export center, timeline-revision manifest, SHA-256 checksum utilities, activity log, comments, review decisions, settings, and admin health surfaces.
- Production-shaped PostgreSQL schema, migration and seed scripts, BullMQ-ready worker, Redis/MinIO configuration, unit/E2E tests, screenshots, architecture documentation, implementation plan, status log, and ADRs.

## Remaining production work

The next stage is to connect browser mutations to PostgreSQL, execute jobs through Redis/BullMQ, store uploads privately in MinIO, implement real FFmpeg/ffprobe encoding, and add production security controls such as CSRF protection, rate limiting, malware scanning, and recovery-tested deletion.
