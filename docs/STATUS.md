# Implementation status

Last updated: 2026-11-23 — the UI/UX redesign (17 November 2026: Tasks 1 to 11, rebuild, independent review and fix passes, Turkish interface, final gate, final fix wave) and the "Watch the demo" recording on the landing page (18 November 2026) are both merged into `main`.

## Implemented

- Next.js 16 / React 19 TypeScript application, separate worker entry, and reusable core/db/provider/media/UI packages.
- Signed HttpOnly local sessions, creator/reviewer/admin accounts, protected workspace routes, role-aware API/project access, and private-project isolation.
- PostgreSQL schema and migration covering users, memberships, projects, story revisions, scenes, shots, assets/versions, jobs, variants, approvals, timeline revisions, comments/activity, sponsor measurements, exports/manifests, consent, and deletion records.
- Dashboard, four-step rights-aware project wizard, structured story planning/approval, Asset Bible, reorderable storyboard, focused production editor, simple timeline, Sponsor Lab, export center, activity/review, project settings, and administration health UI.
- Provider capability contracts and deterministic text/image/video/speech fixtures with normalized statuses/errors and explicit mock badges.
- State-machine, authorization, validation, sponsor geometry, manifest checksum, aspect preset, provider, and idempotency unit coverage.
- Automated creator/reviewer/generation/export/responsive journeys in Chromium and WebKit.
- Browser-reviewed desktop, tablet, and mobile layouts with no horizontal overflow or console errors.
- UI/UX redesign (Milestone 7, see `IMPLEMENTATION_PLAN.md`): one design system with no legacy CSS left, real stills with provenance labels on every view, a landing page with a prompt box and format tiles that carry a brief into the wizard, a split-screen sign-in, a studio shell mounted once, a projects page, and all ten workspace sections rebuilt. Every view passes the all-views gate (no horizontal overflow at 390 and 1440 px, every still loads, no text under 13 px, no console error, a title of its own).
- Independent design and code review (Task 9) with two fix passes: each variant of Shot 02A is its own still and every other shot's takes are distinct reframings; the failed-job card stays true after a later success; the brief's promise is worded as what happens; reviewers see production and export actions disabled with the reason; contrast over stills and phone tap targets fixed; the account record and `node:crypto` no longer reach the browser; shared e2e helpers with assertions that can fail.
- English and Turkish interface (Task 10): every UI string is in `apps/web/lib/i18n/messages/{en,tr}/`, aligned to one film-term glossary; numbers and dates follow the active language; the EN/TR switch on the landing page, sign-in and the studio top bar writes a cookie, so the choice survives reloads and navigation, and `<html lang>` follows it. Parity tests (`lib/i18n/i18n.test.ts`) and locale tests (`e2e/locale.spec.ts`, including every view at 390 px in Turkish).
- "Watch the demo" on the landing page (18 November 2026, branch `feat/landing-demo-video`): a hero button opens a dialog with a silent, script-driven screen recording of the six-step demo path in the interface language (`apps/web/public/media/demo/walkthrough-en.mp4`, 1:36, 4.2 MB; `walkthrough-tr.mp4`, 1:38, 4.2 MB; 1280×776), labelled as a scripted recording of the offline demo with an added cursor and step captions, whose images are labelled stand-ins, with the six steps as text and a "Try it yourself" link to the same place as the prompt box. `pnpm record:demo` re-records both files against the production build (`apps/web/scripts/record-demo.ts`: Playwright Chromium with a 1280×720 page and an injected cursor, ffmpeg adds the step captions in a band under the page and encodes H.264); the e2e suite checks the dialog in both languages.
- Item-by-item verification of the spec's "Done means" and baseline-audit lists: `docs/superpowers/specs/2026-11-16-ui-ux-redesign-verification.md`.
- Final fix wave after the whole-branch review: this file's API note corrected; the before/after sheets re-encoded as JPEG (10.8 MB to 4.5 MB); the root `.gitignore` turned into an allow-list so private root files cannot be added by accident; the reviewer lock extended to Story, Storyboard, Timeline and the Settings fields, with the header Export's reason on screen; focus after Generate, Retry or Approve no longer scrolls smoothly; the sidebar marks a project page's section with `aria-current="true"`; the studio home greeting no longer changes after load; the Overview live region holds only its note; the Turkish caption clip is translated and two English scene titles are marked `lang="en"`; a signed-in reviewer's prompt note is true for them; the playhead slider is 44 px tall; `test.slow()` kept only where the mobile runs needed it.

## Mocked or local-fixture backed

- Story plans and generated image/video/speech variants.
- Job progress, transient failure/retry, export progress, and export-ready/download states in the UI.
- In-browser edits and autosave indicators; page reload restores the deterministic seed rather than a durable repository record.
- Provider cost is `$0.00` only for local fixtures. Unknown external cost is never estimated.
- The stills are stock photographs and the five legacy keyframes, standing in for generated media: each carries `Mock fixture`, `Legacy animatic` or `Sample still`. Variants B to D of Shot 02A are its three alternate lighthouse stills; for every other shot they are the same still reframed (tighter on the middle, tight on the bottom-left corner, tight along the top) and regraded. None of them is a separate generation.
- The prompt box and the format tiles do not generate anything: they carry the brief and type into the wizard, and the wizard always opens the sample production (The Lantern Signal) and says so, as do the prompt box's note and, once after Create project, the Overview. Other projects show an honest empty state and no progress percentage.
- A reviewer sees the editing actions disabled, with "Reviewers can comment and approve." on screen and in the title: the header Export, Story's Save and Plan story locally, the Storyboard reorder arrows, Production's Generate and Retry, the Timeline clip settings, New export, and Apply settings; the Settings fields are read-only. Review decisions and comments stay enabled. This is UI only: the permission model and the API are unchanged.
- Story planning, review decisions, settings and timeline edits change the page only; nothing is stored.
- On Turkish screens the demo film's content (logline, story, scene and shot text, prompts, notes, the seeded comment, asset and brand details) stays English: it is fixture data, not interface text. Its passages are marked `lang="en"` so a screen reader reads them in an English voice; short names such as shot titles are mostly left unmarked.

## Production-shaped but not connected to the demo UI

- PostgreSQL migration/health and deterministic account seed.
- Redis/BullMQ worker connection and queue boundary.
- MinIO environment/compose contract.
- Export manifest/checksum utilities and timeline revision binding.

## Blocked or intentionally deferred

- Docker, system FFmpeg, and ffprobe are not installed in the delivery environment, so containers and real video encodes could not be run here.
- Real external generation remains disabled because no provider, credentials, current contract test, pricing evidence, or policy review was supplied.
- Repository-backed web mutations, object upload validation/storage, signed downloads, and end-to-end queue consumption remain integration work.
- Production security controls still needed: persistent session store/rotation, CSRF tokens, mutation rate limiting, upload malware scanning, audit-log immutability, and recovery-tested deletion.
- CV/attention/sentiment/ROI/contextual brand-safety claims remain `Not measured`; only reproducible overlay geometry is shown.
- In a production build the session cookie is `Secure` (`app/api/auth/sign-in*`), so signing in needs HTTPS or a browser that treats `http://localhost` as secure (Chrome and Edge do). Playwright's WebKit on `http://localhost` drops the cookie and lands back on sign-in (not checked on a real Safari), and so does every browser on a LAN address over plain HTTP. Demo the production build in Chrome or Edge on `localhost`. Found in Task 8; the auth routes were out of that task's scope. The owner decided on 17 November 2026 to keep the `Secure` flag as it is (see the deviations below).

## UI/UX redesign: deliberate deviations from the design spec

- No loading screen under `/studio`: a `loading.tsx` there made every denied page answer HTTP 200, so it was removed in favour of correct 404 responses.
- No plum glow behind hero areas: neutral surfaces read better against the stills.
- Reviewers have no "New project", prompt box or format tiles, and `/studio/new` answers 404 for them: the product spec says reviewers cannot create projects.
- The prompt box and format tiles start the project wizard with the brief carried over; the wizard always opens the sample production and says so.
- Fonts are variable fonts (Bricolage Grotesque, Hanken Grotesk); not verified on a real Safari.
- For a demo, run the production build in a clean browser profile or an Incognito window: browser extensions cause a hydration warning badge in development.
- The session cookie keeps its `Secure` flag in production builds (owner decision, 17 November 2026). Consequence: the production build signs in only where the browser treats the origin as secure, that is over HTTPS or in Chrome and Edge on `http://localhost`. Safari/WebKit on plain-HTTP `localhost` (seen with Playwright's WebKit, not checked on a real Safari) and every browser on a plain-HTTP network address drop the cookie and land back on sign-in. So the mobile e2e suite (WebKit) runs against the development server, and the demo is run in Chrome or Edge.
- `/api/projects` and `/api/projects/[projectId]` (`GET`, and the `PATCH` echo of the project) return the shared demo records the screens use, so their project objects changed in three fields. Two are new on every project, `typeKey` and `ratingKey`, which the screens use to pick translated labels. One changed value: `progress` is now `null` for the two projects that have no production data, Salt Air / 30 (was `38`) and Echo Room (was `91`); The Lantern Signal keeps `74`. The change is not purely additive: a client that expects `progress` to be a number would have to handle `null`. Nothing in this repository reads these routes, and the route code is unchanged.
- The demo film's content stays English on Turkish screens by design (it is the sample film's material, not interface text); its passages are marked `lang="en"`.

## Verification log

| Check | Result |
| --- | --- |
| `pnpm build` | Passed; web routes compiled and worker/package builds completed |
| `pnpm typecheck` | Passed across all workspace projects |
| `pnpm lint` | Passed with no warnings |
| `pnpm test` | Passed: 3 files, 8 unit tests |
| `pnpm test:e2e` | Passed: 8/8 across Chromium desktop and WebKit mobile |
| `pnpm db:seed` | Passed; 3 scrypt-hashed development accounts |
| `pnpm db:migrate` | Passed in fixture mode; SQL ready, no `DATABASE_URL` supplied |
| Manual browser QA | Passed on 1440×900, 768×1024, and 390×844; primary routes and interactions reviewed |
| Docker / real FFmpeg | Environment blocker: executables absent |
| `pnpm audit --prod` | Passed; no known vulnerabilities after patched transitive overrides |
| 2026-08-19 re-verification | HTTP 200, build/typecheck/unit tests passed, E2E 8/8 passed |
| 2026-11-17 `pnpm typecheck` (redesign Task 8) | Passed across all workspace projects |
| 2026-11-17 `pnpm lint` | Passed: 0 errors, 0 warnings |
| 2026-11-17 `pnpm test` | Passed: 7 files, 31 unit tests |
| 2026-11-17 `pnpm check:ui` (whole app, no `--only`) | Passed: 44 files, 0 problems |
| 2026-11-17 `pnpm build` | Passed; 18 routes |
| 2026-11-17 `E2E_PROD=1 pnpm test:e2e` (production build, port 3200) | Desktop Chromium: 78/78 passed. Mobile WebKit: the two signed-out all-views checks passed, every signed-in test failed at sign-in because the production session cookie is `Secure` and Playwright WebKit drops it on `http://localhost` (see Blocked); run stopped there |
| 2026-11-17 `pnpm test:e2e --project=mobile` (dev server) | 77/78 passed; the one failure (Sponsor all-views: dev-server chunk load error) passed on its re-run |
| 2026-11-17 Task 9b fix pass: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm check:ui` | Passed: 7 projects; 0 errors, 0 warnings; 7 files, 35 unit tests; 44 files, 0 problems |
| 2026-11-17 Task 9b `pnpm build` | Passed. Studio first-load JS (gzip, measured from the build manifests): `/studio` 371.1 KB before, 178.6 KB after; no studio route loads the Node crypto polyfill or another project's title |
| 2026-11-17 Task 9b `PORT=3200 E2E_PROD=1 playwright --project=desktop` | 86/86 passed against a fresh `next start` (`reuseExistingServer` is off in production mode) |
| 2026-11-17 Task 9b `playwright --project=mobile` (dev server) | 84/86; the two failures (admin and Sponsor all-views: dev-only Turbopack HMR chunk load error in the console) passed on their re-run |
| 2026-11-17 Task 11 final gate: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm check:ui` | Passed: 7 projects; 0 errors, 0 warnings; 7 files, 40 unit tests; 44 files, 0 problems |
| 2026-11-17 Task 11 `pnpm build` | Passed; 18 routes |
| 2026-11-17 Task 11 `PORT=3200 E2E_PROD=1 playwright --project=desktop` (Chromium, production build) | 109/109 passed (the suite now includes the Turkish locale tests) |
| 2026-11-17 Task 11 `playwright --project=mobile` (WebKit, dev server) | 108/109 on the first run. The failure, critical-flows "mock generation, retry…", was a test-timing defect: Retry was clicked while the page was still scrolling smoothly to the new take. Fixed by emulating reduced motion in that test; the spec then passed 12/12 on mobile (three runs) and 4/4 on desktop production |
| 2026-11-17 Task 11 `playwright e2e/all-views.spec.ts --project=desktop` (Chromium, dev server) | 24/24 passed: no console error on any view in development either |
| 2026-11-17 Task 11 after screenshots (production build, Chromium) | Every view at 1440×900 and 390×844 in English and Turkish (76 captures): no page overflow, no broken still, no text under 13 px, no console or HTTP error. Item-by-item results: `docs/superpowers/specs/2026-11-16-ui-ux-redesign-verification.md` |
| 2026-11-17 final fix wave: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm check:ui` | Passed: 7 projects; 0 errors, 0 warnings; 7 files, 40 unit tests; 44 files, 0 problems |
| 2026-11-17 final fix wave `pnpm build` | Passed; 18 routes; no client chunk contains "Echo Room" or "Salt Air"; `apps/web/next-env.d.ts` restored afterwards |
| 2026-11-17 final fix wave `PORT=3200 E2E_PROD=1 pnpm exec playwright test --project=desktop` (Chromium, production build) | 114/114 passed (3.0 min), no re-run |
| 2026-11-17 final fix wave `pnpm exec playwright test --project=mobile` (WebKit, dev server, full suite) | 111/114 on the first run (14.4 min); 112/114 after the allowed re-runs. "the Overview says once that the brief did not plan the sample": WebKit hydration timeout, passed on its re-run. All-views "overview": dev-only Turbopack `ChunkLoadError` (the first on-demand compile of the project route cancels the previous page's HMR chunk load), failed again the same way on its one re-run; the same view passes on the production build. Locale "admin in Turkish fits 390 px": the Admin sign-in request failed inside WebKit's network layer ("Send failed since rewinding of the data stream failed", the request never reached the server); not one of the allowed re-run kinds, so not re-run |
| 2026-11-17 final fix wave, production build probe (Chromium) | Timeline playhead slider 44 px tall at 390 and 1440 px; studio home heading identical in the served HTML and after hydration |
| 2026-11-17 final fix wave, Turkish text over stills (dev server, Chromium, every view at 1440×900 and 390×844, pixel-sampled) | 390 text runs; every visible run passes 4.5:1 at its worst pixel except the grey "Film Studio" brand line on the sign-in still at 390 px (4.40:1 worst pixel, 5.09:1 5th percentile; the same in English, unchanged since Task 9a). Details in the verification document, D3 |
