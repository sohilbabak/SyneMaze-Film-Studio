# SyneMaze Film Studio implementation plan

Last updated: 2026-11-17

## Audit result

The workspace is proposal-first and contains no prior web application. The outer workspace duplicates a clean Git checkout nested under `TUBITAK-1507_AI-Destekli-Yeni-Nesil-Sinematik-Icerik-ve-Sanal-Produksiyon-Platformu/`. Product work will live at the outer workspace root so the active editor opens directly into the app. The nested checkout and submission files are preserved unchanged.

The existing 45-second deliverables are still-image keyframes animated with deterministic FFmpeg pan/zoom, text overlays, and procedural audio. They are a useful legacy animatic and media fixture reference, not evidence of AI motion generation. Existing SPP/SCC/Qcam/brand-safety values have no reproducible calculation implementation and will not be presented as measured product metrics.

## Source classification

| Source | Classification | Product handling |
| --- | --- | --- |
| `TUBITAK_1507_PROJE_ONERISI.md` | Research proposal | Requirements reference; private |
| `PROJE_ONERISI_AGY101*.md`, LaTeX/PDF variants | Confidential submission material | Preserve; never serve publicly |
| `TEKNIK_MIMARI_v01.md` | Research proposal | Conceptual reference; superseded by `docs/ARCHITECTURE.md` for the app |
| `SPONSORLUK_VE_SPP_STRATEJISI.md` | Product requirement + confidential commercial strategy | Use only reproducible geometry concepts; private |
| `README.md` | Research proposal / legacy repository index | Replace with safe product runbook after preserving context in docs |
| `a7.png`, `LaTeX.../assets/logo.png` | Brand asset candidate | Inspect rights/visual suitability before app use |
| `kaşe.jpeg`, `LaTeX.../assets/kase.jpeg` | Confidential official stamp | Never serve or copy into app assets |
| Office forms, declarations, proformas, company documents | Confidential submission material | Preserve untouched; exclude from app/public paths |
| `Prototip_Video_SynergyMazeAI/` source files | Prototype artifact | Read-only legacy reference |
| `Prototip_Video_SynergyMazeAI/output/` | Generated output | Keep outside app public tree; label as legacy |
| Nested repository directory | Private legacy/submission area | Preserve unchanged |

## Milestones

- [x] Milestone 0 — audit, privacy boundary, repository rules, product/architecture/status docs, ADRs.
- [x] Milestone 1 — pnpm monorepo, web/worker packages, local auth, design system, migrations, seed.
- [x] Milestone 2 — dashboard, project wizard, protected workspace, structured story, asset bible.
- [x] Milestone 3 — storyboard, production editor, capability-aware mock providers, jobs, variants, approvals.
- [ ] Milestone 4 — simple timeline, deterministic media export, captions, overlay, manifest, aspect presets. Timeline/UI lifecycle and manifest utilities are complete; real FFmpeg output is deferred.
- [x] Milestone 5 — sponsor geometry, review/comments, activity log, administration.
- [ ] Milestone 6 — authorization hardening, responsive/accessibility QA, tests/build, documentation. Local RBAC/QA/tests/docs are complete; production security controls and persistent repositories remain.
- [x] Milestone 7 — UI/UX redesign for the supervisor demo (`docs/superpowers/specs/2026-11-16-ui-ux-redesign-design.md`, plan in `docs/superpowers/plans/2026-11-16-ui-ux-redesign.md`). Done on 17 November 2026 on branch `redesign/ui-ux`, not yet merged to `main` (the owner decides): one design system, real stills with provenance labels, a new landing page and sign-in, the studio shell, home, projects page, wizard and admin, the ten workspace sections, the integration pass that removed the old CSS (Tasks 1 to 8), the independent design and code review with two fix passes (Task 9), the Turkish interface (Task 10), and the final gate, before/after screenshots and hand-over (Task 11). Item-by-item verification: `docs/superpowers/specs/2026-11-16-ui-ux-redesign-verification.md`.

## UI/UX redesign (Milestone 7)

What changed, by area:

- **Design system.** Tokens, base styles and `ui-` primitives in `apps/web/app/styles/` (reference: `apps/web/app/styles/README.md`). Neutral near-black surfaces, gold as the one accent, a 13 px type floor, two variable fonts loaded with `next/font`. Every screen has its own prefixed CSS file; the old 73 KB `legacy.css` and `components/workspace/shared.tsx` are deleted, and `pnpm check:ui` passes for the whole app.
- **Media.** Every picture is a `MediaFrame` with a slot from `lib/media.ts`: real stills, each labelled `Mock fixture`, `Legacy animatic` or `Sample still`, with a gradient fallback instead of a broken image. Credits are in `docs/MEDIA_CREDITS.md` and in the landing page's credits dialog.
- **Front door.** A landing page with a prompt box, format tiles, sample productions, the workflow and the provenance band; a split-screen sign-in with the three demo roles.
- **Studio.** The shell is mounted once (sidebar, breadcrumb, drawer and Production guide survive navigation); a studio home with the prompt box and a Continue card; a projects page; the four-step wizard with type stills and the carried-over brief; admin health; not-found and error screens inside the shell. Every route sets its own title, and a denied page answers 404 with a single "Page not found" title.
- **Workspace.** Overview, Story, Assets, Storyboard, Production, Timeline, Sponsor Lab, Exports, Activity and Settings rebuilt on the system. Controls that did nothing are now wired (header Export and Open review, storyboard cards open their shot in Production, the Jobs tab, export presets, the asset inspector), so no control is left dead. The only disabled controls carry their reason: a reviewer sees Generate variant, Generate one variant, Retry, New export, Apply settings and the header Export disabled with "Reviewers can comment and approve."; Generate variant is disabled at four takes, Post while the comment is empty, a clip's Volume while it is muted, and Create project until the rights box is ticked.
- **Integration (Task 8).** One `Brand` component; `PageTitle` and `EmptyState` take a heading level; `MediaFrame` has a `bleed` option and documented hooks (`--ui-media-ring`, `--ui-media-zoom`, `--ui-media-focus`) so no area CSS reaches inside it, and `priority` loads eagerly; demo content (story beats, team names, sponsor placements, the generated variant's note) moved into `lib/demo-data.ts` with explicit fields instead of wording-based guesses; one `visibleProjects(role)` list filter and one `typeSlot(type)` helper. New e2e coverage in `apps/web/e2e/all-views.spec.ts`, and a production mode for the e2e suite (`E2E_PROD=1`).
- **Review and fix passes (Task 9).** An independent design review and code review, then two fix passes: distinct variant stills, honest failed-job and brief wording, reviewer actions visibly disabled, contrast and tap-target fixes, account data and `node:crypto` kept out of the browser, shared e2e helpers.
- **Turkish (Task 10).** Every UI string comes from `apps/web/lib/i18n/messages/{en,tr}/`, one glossary for film terms, numbers and dates in the active locale, the choice kept in a cookie with `<html lang>` following it, and the demo film's English content marked `lang="en"`. Parity and locale tests in `lib/i18n/i18n.test.ts` and `e2e/locale.spec.ts`.

### Deliberate deviations from the design spec

- No loading screen under `/studio`: a `loading.tsx` there made every denied page answer HTTP 200, so it was removed in favour of correct 404 responses.
- No plum glow behind hero areas: neutral surfaces read better against the stills.
- Reviewers have no "New project", prompt box or format tiles, and `/studio/new` answers 404 for them: the product spec says reviewers cannot create projects.
- The prompt box and format tiles start the project wizard with the brief carried over; the wizard always opens the sample production and says so.
- Fonts are variable fonts (Bricolage Grotesque, Hanken Grotesk); not verified on a real Safari.
- For a demo, run the production build in a clean browser profile or an Incognito window: browser extensions cause a hydration warning badge in development.

## Delivery strategy

The first complete pass prioritizes a demonstrable offline product with deterministic local providers and durable local data. PostgreSQL/Redis/MinIO/BullMQ contracts and Docker services remain the production-shaped path; the no-key demo must remain runnable even when external AI providers are unavailable. No real video provider will be marked working without official current documentation plus a contract test and credentials.
