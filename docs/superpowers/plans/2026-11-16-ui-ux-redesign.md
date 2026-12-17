# SyneMaze UI/UX Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the look and the broken interactions of all 15 SyneMaze views on one design system with real imagery and a Topview-style front door, then translate the UI to Turkish.

**Architecture:** The current 73 KB `globals.css` is parked as `styles/legacy.css` and a new token-based system is added beside it under collision-free class prefixes. Each screen area is rebuilt in its own component, CSS and message files, so four agents work in parallel git worktrees without touching the same file. When every area is rebuilt, `legacy.css` is deleted. All UI strings live in per-area message files from the start, so Turkish is a set of added files, not a second sweep.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript strict, plain CSS with custom properties, `next/font`, `next/image`, `lucide-react`, Vitest, Playwright (Desktop Chrome + iPhone 13 WebKit), pnpm 11 workspace. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-11-16-ui-ux-redesign-design.md`. Read it before any task. This plan decides files, names and tests; the spec decides what the product must be.

## Global Constraints

- All paths below are relative to `apps/web/` unless they start with `docs/`, `packages/` or a root file name.
- `AGENTS.md` applies. Access checks stay server-side; do not change `lib/auth.ts`, `app/api/**`, `packages/core`, `packages/db`, `packages/providers`, `packages/media`.
- No new dependencies. Plain CSS. Dark theme only.
- Minimum text size 13 px. Text contrast at least 4.5:1. Focus visible on every interactive control. Status never by colour alone.
- Every icon-only button has an accessible name and every form field has a label. No interactive element is nested inside a link. At 390 px, primary controls are at least 44 px in their smaller dimension.
- All motion is disabled under `prefers-reduced-motion: reduce`.
- No visible control is dead: it works, is removed, or is `disabled` with `title` "Not available in the offline demo" (message key `common.unavailable`).
- No claim the product cannot back: no customers, testimonials, usage totals, prices, "community", or wording that says a fixture was generated.
- Provenance labels: `Mock fixture` on stills standing in for generated shots and variants, `Legacy animatic` on the five keyframes, `Sample still` on other stock.
- No identifiable faces. No private material: from `Prototip_Video_SynergyMazeAI/` only the five PNGs in `assets/` may be copied, and no mp4.
- No UI string as a JSX literal. Every string comes from `lib/i18n/messages/en/<area>.ts`. Demo content in `lib/demo-data.ts` (film title, logline, shot names, comments) is content, stays English, and is not moved.
- These strings and roles are asserted by existing tests and must stay exactly: role `tab` named `Creator`, `Reviewer`, `Admin`; buttons `Enter Film Studio`, `Continue`, `Create project`, `Generate variant`, `Retry`, `New export`; headings `Give the story a clear starting point.`, `The whole film, at a glance.`, `Shot 02B · Second listener`; texts `Variant D` (must appear exactly once after generating), `Film Preview is ready`, `REVIEW DECISION`, `This page could not be found.`; `Generate one variant` stays a different accessible name from `Generate variant`; exactly one checkbox on wizard step 4; `html[data-hydrated="true"]`.
- New class names use these prefixes and nothing else: `ui-` shared primitives, `lp-` landing, `si-` sign-in, `sh-` shell, `hm-` studio home and projects page, `wz-` wizard, `ad-` admin, `stt-` not-found/loading/error, `ws-` workspace frame, `ov-` overview, `sy-` story, `as-` assets, `sb-` storyboard, `pr-` production, `tl-` timeline, `sp-` sponsor, `ex-` exports, `ac-` activity, `se-` settings. Selectors target classes, not bare tags under a class.
- Commits go to the task's branch only. Never `git add .` or `git add -A`: add paths explicitly. Never push. End commit messages with `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
- Node on this machine is 22; the engine warning is expected.

## Review Focus

Failure modes the spec implies that are most likely to bite the supervisor demo. Each has a test in the task named.

1. An image file is missing, misnamed or fails to load: the frame must show the gradient fallback with its provenance badge, never a broken-image icon. (Task 2: `media.test.ts` file-existence test. Task 7: every `img` on every view has `naturalWidth > 0`.)
2. The prompt box is submitted empty, or with 5,000 characters, or when `sessionStorage` throws: empty does not navigate and shows the hint; long text is cut to 600 characters; a throwing storage still navigates. (Task 3: `brief.test.ts`.)
3. The locale cookie holds garbage or is absent: the app renders English and `<html lang="en">`. (Task 3: `i18n.test.ts`.)
4. Any of the 15 views at 390 px, in English and in Turkish, overflows horizontally: Turkish strings run longer. (Task 7 for English, Task 10 for Turkish.)
5. A reviewer or a keyboard-only user walks the demo path: the reviewer home lists no project that returns 404, and the prompt box, wizard and generate flow complete with Tab, Enter and Space alone. (Task 5 and Task 7.)

## File Structure

```
app/
  globals.css                      only @import lines, in the order below
  layout.tsx                       fonts, <html lang>, I18nProvider
  not-found.tsx                    Task 5
  styles/
    legacy.css                     old globals.css, deleted in Task 8
    tokens.css base.css primitives.css        Task 3
    media.css                      stubbed in Task 3, filled in Task 2
    landing.css sign-in.css        Task 4
    shell.css home.css wizard.css admin.css states.css      Task 5
    workspace.css overview.css story.css assets.css storyboard.css      Task 6
    production.css timeline.css sponsor.css exports.css activity.css settings.css      Task 7
    README.md                      token and primitive reference, Task 3
  studio/
    layout.tsx                     auth guard + StudioShell (mounted once)
    not-found.tsx loading.tsx error.tsx        Task 5
    projects/page.tsx              Task 5 (project list)
components/
  ui/media-frame.tsx provenance-badge.tsx format-tiles.tsx     Task 2
  ui/prompt-box.tsx page-title.tsx empty-state.tsx locale-switch.tsx      Task 3
  landing.tsx sign-in-form.tsx     Task 4
  studio-shell.tsx dashboard.tsx new-project-wizard.tsx admin-health.tsx      Task 5
  workspace/workspace.tsx overview.tsx story.tsx assets.tsx storyboard.tsx     Task 6
  workspace/production.tsx timeline.tsx sponsor.tsx exports.tsx activity.tsx settings.tsx     Task 7
  workspace/shared.tsx             created in Task 1, deleted in Task 8
lib/
  media.ts media.test.ts           Task 2
  brief.ts brief.test.ts           Task 3
  i18n/index.ts server.ts client.tsx i18n.test.ts      Task 3
  i18n/messages/en/<area>.ts       one file per area, stubbed in Task 3, filled by the area's task
  i18n/messages/tr/<area>.ts       Task 10
public/media/legacy/*.png public/media/stock/*.jpg       Task 2
scripts/check-ui.mjs               Task 3
e2e/critical-flows.spec.ts         existing, kept green
e2e/front-door.spec.ts studio.spec.ts workspace-a.spec.ts workspace-b.spec.ts all-views.spec.ts locale.spec.ts
docs/MEDIA_CREDITS.md              Task 2
```

Message areas (file names under `lib/i18n/messages/en/`): `common`, `landing`, `sign-in`, `shell`, `home`, `wizard`, `admin`, `states`, `workspace`, `overview`, `story`, `assets`, `storyboard`, `production`, `timeline`, `sponsor`, `exports`, `activity`, `settings`.

## Execution order

Task 1, then Task 3, then Task 2 (Task 2 uses Task 3's tokens and i18n), then Tasks 4 to 7 in parallel (each in its own git worktree off `redesign/ui-ux`), then Tasks 8, 9, 10, 11 in sequence. Task 10 fans out to four translators.

Worktree setup for a parallel task: `pnpm install`, copy `.env.local` from the main checkout, `pnpm db:seed`, and run every command with a unique `PORT` (Task 4: 3104, Task 5: 3105, Task 6: 3106, Task 7: 3107). Port 3000 belongs to the owner's running preview; never stop it.

---

### Task 1: Structural refactor with no visual change

**Files:**
- Create: `app/styles/legacy.css` (the entire current `app/globals.css`, byte for byte)
- Modify: `app/globals.css` (becomes `@import "./styles/legacy.css";`)
- Create: `components/workspace/workspace.tsx`, `shared.tsx`, `overview.tsx`, `story.tsx`, `assets.tsx`, `storyboard.tsx`, `production.tsx`, `timeline.tsx`, `sponsor.tsx`, `exports.tsx`, `activity.tsx`, `settings.tsx`
- Delete: `components/workspace.tsx`
- Modify: `app/studio/layout.tsx`, `app/studio/page.tsx`, `app/studio/new/page.tsx`, `app/studio/admin/page.tsx`, `app/studio/projects/[projectId]/[[...section]]/page.tsx`, `components/studio-shell.tsx`
- Modify: `playwright.config.ts`, `app/layout.tsx`

**Interfaces:**
- Produces: `Workspace({ section, role }: { section?: string; role: string })` exported from `components/workspace/workspace.tsx`, same behaviour as today.
- Produces: one named export per section file: `Overview`, `Story`, `Assets`, `Storyboard`, `Production`, `Timeline`, `Sponsor`, `Exports`, `ActivitySurface`, `ProjectSettings`.
- Produces: `components/workspace/shared.tsx` exporting `PageTitle`, `SourceBadge`, `FrameVisual` unchanged.
- Produces: `StudioShell({ user, children })` mounted once in `app/studio/layout.tsx`. Pages under `app/studio/` return their content only. The shell derives the breadcrumb project title on the client from `usePathname()` and `projectList` in `lib/demo-data.ts`.
- Produces: `playwright.config.ts` reads `process.env.PORT ?? "3000"` for `baseURL` and `webServer.url`.
- Produces: the shell wraps page content in `<main id="main">`; `Workspace` renders a `<div>` where it had `<main>`, so there is exactly one `main` per studio page.

- [ ] **Step 1:** Run `pnpm typecheck && pnpm test && pnpm test:e2e`. Expected: all pass (8 unit, 8 e2e). This is the baseline; if anything fails, stop and report.
- [ ] **Step 2:** Move the CSS and make `globals.css` a single import. Run `pnpm test:e2e`. Expected: 8 pass.
- [ ] **Step 3:** Run `pnpm exec prettier --write "apps/web/components/**/*.tsx" "apps/web/app/**/*.tsx"`. Commit this alone as `style: format web components with prettier` so later diffs are readable.
- [ ] **Step 4:** Split `components/workspace.tsx` into the files above. Move code only; each file keeps `"use client"` and imports exactly what it uses. Update the one importer.
- [ ] **Step 5:** Mount `StudioShell` in `app/studio/layout.tsx` and remove it from the four pages. Add `data-scroll-behavior="smooth"` to `<html>` in `app/layout.tsx`.
- [ ] **Step 6:** Parametrise the port in `playwright.config.ts`.
- [ ] **Step 7:** Run `pnpm typecheck && pnpm lint && pnpm test && pnpm test:e2e && pnpm build`. Expected: all pass.
- [ ] **Step 8:** Capture `/studio`, `/studio/projects/project_lantern_signal/production` and `/` at 1440×900 and compare with the baseline PNGs named in the spec. Expected: no visible difference except the breadcrumb source. Commit.

### Task 2: Media assets, manifest and MediaFrame

**Files:**
- Create: `public/media/legacy/keyframe-01.png` to `keyframe-05.png`, `public/media/stock/<slot>.jpg` for the 20 slots in the spec's stock table
- Create: `lib/media.ts`, `lib/media.test.ts`, `components/ui/media-frame.tsx`, `components/ui/provenance-badge.tsx`, `components/ui/format-tiles.tsx`
- Modify: `app/styles/media.css` (stub from Task 3), `lib/i18n/messages/en/common.ts` (adds `mediaAlt`)
- Create: `docs/MEDIA_CREDITS.md`

**Interfaces:**
- Consumes from Task 3 (already merged): the tokens and `ui-` classes documented in `app/styles/README.md`, `useT`, `messages.common`, `saveBrief`, `ProjectType`, `PROJECT_TYPES`.
- Produces:

```ts
export type Provenance = "mock" | "legacy" | "sample";
export type MediaSlot =
  | "shot-01a" | "shot-01b" | "shot-02a" | "shot-02b" | "shot-03a" | "shot-03b"
  | "variant-b" | "variant-c" | "variant-d"
  | "char-elif" | "char-cem" | "loc-coast" | "loc-observatory" | "prop-recorder"
  | "project-salt-air" | "project-echo-room"
  | "usecase-film" | "usecase-drama" | "usecase-social" | "hero-wide"
  | "legacy-01" | "legacy-02" | "legacy-03" | "legacy-04" | "legacy-05";
export type MediaItem = {
  src: string; provenance: Provenance; width: number; height: number;   // alt text lives in messages.common.mediaAlt[slot]
  credit?: { author: string; source: "Unsplash" | "Pexels"; url: string };
};
export const media: Record<MediaSlot, MediaItem>;
export function shotSlot(shotId: string): MediaSlot;        // shot_1..shot_6 -> shot-01a..shot-03b, unknown -> "shot-02a"
export function projectSlot(projectId: string): MediaSlot;  // lantern -> shot-02a, salt_air -> project-salt-air, echo_room -> project-echo-room
export function assetSlot(assetName: string): MediaSlot | null; // Elif Kaya, Cem Arın, Koru Coast, Hill Observatory, Field Recorder; Brand Kit -> null
```

```tsx
// components/ui/media-frame.tsx, client component
export function MediaFrame(props: {
  slot: MediaSlot;
  ratio?: "16/9" | "9/16" | "1/1" | "4/5" | "21/9";   // default "16/9"
  take?: "a" | "b" | "c" | "d";      // crop and grade variation of the same still, for mock variants
  badge?: boolean;                   // default true: shows ProvenanceBadge
  scrim?: boolean;                   // default false: bottom gradient for overlaid text
  priority?: boolean; sizes?: string; className?: string;
  children?: React.ReactNode;        // rendered over the image
}): React.JSX.Element;
// components/ui/provenance-badge.tsx
export function ProvenanceBadge(props: { kind: Provenance }): React.JSX.Element; // text from messages.common.provenance[kind]
// components/ui/format-tiles.tsx, client component
export function FormatTiles(props: { variant: "landing" | "studio" }): React.JSX.Element;
// four media tiles, one per ProjectType (slots usecase-film, usecase-drama, legacy-01 for branded content, usecase-social).
// Choosing one calls saveBrief({ text: "", type }) directly (an empty text is valid here, only normalizeBrief rejects it),
// then pushes "/sign-in" (landing) or "/studio/new" (studio).
```

- `messages.common.mediaAlt` is a `Record<MediaSlot, string>` of descriptive alt text; `MediaFrame` reads it with `useT()`.

- Provenance per slot: `shot-*` and `variant-*` are `mock`; `legacy-*` are `legacy`; everything else is `sample`.
- Production variants A to D of Shot 02B are the `shot-02b` still with `take` a to d, not different photos.

- [ ] **Step 1:** Write `lib/media.test.ts`: every `media[slot].src` resolves to an existing file under `public/`; every non-legacy item has a `credit` with an `https://` url; every `legacy-*` item has no credit; `shotSlot("shot_4") === "shot-02b"`; `shotSlot("nope") === "shot-02a"`; `assetSlot("SyneMaze Studio") === null`. Run `pnpm test`. Expected: fail, module missing.
- [ ] **Step 2:** Copy the five keyframes from `Prototip_Video_SynergyMazeAI/assets/` (workspace root). Open each PNG and confirm it carries no text, logo, stamp or identifiable face. If one does, do not copy it; report it.
- [ ] **Step 3:** For each stock slot, open the photo page from the spec's table and confirm the free licence line. Download the 1920 px JPEG from the site's image CDN (`images.unsplash.com/...?w=1920&q=80&fm=jpg`, `images.pexels.com/photos/<n>/pexels-photo-<n>.jpeg?auto=compress&w=1920`). Open each file at full size and confirm no readable logo, no identifiable face, no baked-in text. On failure use the slot's second candidate from the hand-over note; if that fails too, leave the slot without a file and report it. Do not download anything outside those two lists. If a site shows a bot check, do not work around it; report the slot as open.
- [ ] **Step 4:** Write `lib/media.ts` with real pixel dimensions, and `mediaAlt` in `en/common.ts`. Run `pnpm test`. Expected: pass.
- [ ] **Step 5:** Write `MediaFrame`, `ProvenanceBadge`, `FormatTiles` and `media.css` (classes `ui-media`, `ui-media__img`, `ui-media__scrim`, `ui-media__badge`, `ui-media--take-b|c|d`, `ui-media--fallback`). Use `next/image` with `fill`. On image error switch to the fallback gradient and keep the badge. A slow zoom on hover is allowed and is off under reduced motion.
- [ ] **Step 6:** Write `docs/MEDIA_CREDITS.md`: slot, file, source page, photographer, licence, date retrieved; a section stating the keyframes are the owner's legacy animatic material.
- [ ] **Step 7:** Run `pnpm typecheck && pnpm lint && pnpm test`. Expected: pass. Commit, adding `public/media`, `lib/media.ts`, `lib/media.test.ts`, the three components, `app/styles/media.css`, `en/common.ts` and the credits file by path.

### Task 3: Design system, i18n and front-door primitives

**Files:**
- Create: `app/styles/tokens.css`, `base.css`, `primitives.css`, `README.md`
- Create: stub CSS for `media.css` and every area file in the File Structure, each holding only a one-line header comment
- Modify: `app/globals.css` (imports, in this order: legacy, tokens, base, primitives, media, then area files), `app/layout.tsx`
- Create: `lib/i18n/index.ts`, `server.ts`, `client.tsx`, `i18n.test.ts`, `lib/i18n/messages/en/index.ts`, `en/common.ts` and one stub per area, `lib/i18n/messages/tr/index.ts`
- Delete: `lib/i18n.ts` (update its one importer, `components/studio-shell.tsx`, to the new API with no visual change)
- Create: `lib/brief.ts`, `lib/brief.test.ts`
- Create: `components/ui/prompt-box.tsx`, `page-title.tsx`, `empty-state.tsx`, `locale-switch.tsx`
- Create: `scripts/check-ui.mjs`
- Modify: `packages/ui/src/index.ts` (values match `tokens.css`)

**Interfaces:**
- Produces token names (values are yours to choose inside the spec's direction: neutral near-black surfaces, gold as the single accent):
  `--bg --surface-1 --surface-2 --surface-3 --line --line-strong --text --text-2 --text-3 --accent --accent-strong --accent-ink --accent-soft --ok --warn --err --info --radius-s --radius-m --radius-l --radius-xl --radius-pill --space-1` to `--space-10` (4, 8, 12, 16, 20, 24, 32, 40, 56, 80 px) `--text-xs` (13 px) `--text-sm` (14) `--text-md` (16) `--text-lg` (18) `--text-xl` (22) `--text-2xl` (28) `--text-3xl` (36) `--text-4xl` (48) `--text-5xl` (clamp to 64) `--font-display --font-body --font-mono --shadow-1 --shadow-2 --ease --dur-1` (150 ms) `--dur-2` (250 ms) `--page-max` (1440 px) `--gutter`.
  `--text`, `--text-2` and `--text-3` must each measure at least 4.5:1 on `--surface-3`.
- Produces primitive classes: `ui-button` (`--primary`, `--secondary`, `--ghost`, `--sm`, `--icon`), `ui-chip` (`--active`), `ui-card`, `ui-badge` (`--ok`, `--warn`, `--err`, `--info`), `ui-tabs` and `ui-tab` (`--active`), `ui-field`, `ui-input`, `ui-select`, `ui-textarea`, `ui-eyebrow`, `ui-stack`, `ui-row`, `ui-grid`, `ui-container`, `ui-backdrop`, `ui-skip-link`, `ui-visually-hidden`, `ui-progress`. Lucide icons inside `ui-button` are sized by CSS, so call sites pass no `size`.
- Produces:

```ts
// lib/brief.ts
export const PROJECT_TYPES = ["film", "short_drama", "branded_content", "social_video"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];
export type Brief = { text: string; type: ProjectType };
export const BRIEF_MAX = 600;
export function normalizeBrief(text: string, type: string): Brief | null; // trims, cuts to BRIEF_MAX, unknown type -> "branded_content", empty text -> null
export function saveBrief(brief: Brief, storage?: Storage): void;         // never throws
export function takeBrief(storage?: Storage): Brief | null;               // reads then removes; never throws; bad JSON -> null
export function hasBrief(storage?: Storage): boolean;
```

```ts
// lib/i18n/index.ts
export type Locale = "en" | "tr";
export const LOCALES: readonly Locale[];
export const LOCALE_COOKIE = "synemaze.locale";
export function parseLocale(value: string | undefined | null): Locale; // anything but "tr" -> "en"
export type Messages;                       // shape of the English messages, string leaves widened to string, function leaves kept
export const messages: Record<Locale, Messages>;   // tr re-exports en until Task 10
// lib/i18n/server.ts
export async function getLocale(): Promise<Locale>;   // from the cookie
export async function getT(): Promise<Messages>;
// lib/i18n/client.tsx
export function I18nProvider(props: { locale: Locale; children: React.ReactNode }): React.JSX.Element;
export function useT(): Messages;
export function useLocale(): { locale: Locale; setLocale(next: Locale): void }; // writes the cookie for one year, path "/", then router.refresh()
```

```tsx
export function PromptBox(props: { variant: "landing" | "studio"; autoFocus?: boolean }): React.JSX.Element;
// type tabs for the four ProjectTypes, textarea (maxLength BRIEF_MAX), example chips that fill the textarea,
// one line stating it starts a project in the offline demo. Submit: normalizeBrief; null -> focus the textarea and show the hint;
// otherwise saveBrief and push "/sign-in" (landing) or "/studio/new" (studio). Enter submits, Shift+Enter is a newline.
export function PageTitle(props: { eyebrow?: string; title: string; body?: string; actions?: React.ReactNode }): React.JSX.Element; // renders the title as <h2>
export function EmptyState(props: { icon?: React.ReactNode; title: string; body: string; action?: React.ReactNode }): React.JSX.Element;
export function LocaleSwitch(): React.JSX.Element; // button, accessible name from messages.common.changeLanguage, shows EN or TR
```

- `messages.common` must contain at least: `provenance.{mock,legacy,sample}` ("Mock fixture", "Legacy animatic", "Sample still"), `unavailable` ("Not available in the offline demo"), `changeLanguage`, `projectTypes.{film,short_drama,branded_content,social_video}.{label,desc}`, `prompt.{placeholder,submit,hint,emptyHint,demoNote,examples}`. `prompt.examples` are briefs that match The Lantern Signal.
- `scripts/check-ui.mjs` exits non-zero and lists offenders when: a `<button` in `components/**` or `app/**` has none of `onClick`, `type="submit"`, `disabled`, `formAction`; or a static class token in a `className` string is defined in no file under `app/styles/` other than `legacy.css`. It accepts `--only <glob>` so an area task checks its own files. Root script: `"check:ui": "node apps/web/scripts/check-ui.mjs"`.

- [ ] **Step 1:** Write `lib/brief.test.ts` and `lib/i18n/i18n.test.ts`:
  - `normalizeBrief("  a ferry ghost story  ", "film")` equals `{ text: "a ferry ghost story", type: "film" }`
  - `normalizeBrief("", "film")` and `normalizeBrief("   ", "film")` are `null`
  - `normalizeBrief("x".repeat(5000), "film")!.text.length === 600`
  - `normalizeBrief("a", "nonsense")!.type === "branded_content"`
  - with a storage whose `setItem` and `getItem` throw: `saveBrief` does not throw, `takeBrief` returns `null`
  - `takeBrief` returns the saved brief once and `null` the second time; stored `"{not json"` returns `null`
  - `parseLocale("tr") === "tr"`; `parseLocale("xx")`, `parseLocale("")`, `parseLocale(undefined)` are `"en"`
  - every key path in `messages.en` exists in `messages.tr` with the same `typeof`
  Run `pnpm test`. Expected: fail, modules missing.
- [ ] **Step 2:** Implement `lib/brief.ts` and the i18n modules. Run `pnpm test`. Expected: pass.
- [ ] **Step 3:** Write `tokens.css`, `base.css` (reset, typography, focus ring, skip link, reduced-motion block, `svg` stroke width) and `primitives.css`. Load one display face and one text face with `next/font/google`, `subsets: ["latin", "latin-ext"]`, exposed as `--font-display` and `--font-body`.
- [ ] **Step 4:** `app/layout.tsx`: `lang` from `getLocale()`, font variables on `<html>`, `I18nProvider`, a skip link to `#main`.
- [ ] **Step 5:** Build the four components and `styles/README.md` (every token and primitive with a one-line use and a markup example; the area agents read only this to learn the system).
- [ ] **Step 6:** Write `scripts/check-ui.mjs` and the root script. Run `pnpm check:ui`. Expected: it runs and lists the legacy offenders (they are removed by Tasks 4 to 7); with `--only "apps/web/components/ui/**"` it exits 0.
- [ ] **Step 7:** Run `pnpm typecheck && pnpm lint && pnpm test && pnpm test:e2e && pnpm build`. Expected: pass; the 8 existing e2e tests stay green with the legacy screens still in place. Commit.

### Task 4: Landing and sign-in

**Files:**
- Modify: `components/landing.tsx` (may be split into `components/landing/*.tsx`), `app/page.tsx`, `app/sign-in/page.tsx`, `components/sign-in-form.tsx`
- Modify: `app/styles/landing.css`, `app/styles/sign-in.css`, `lib/i18n/messages/en/landing.ts`, `en/sign-in.ts`
- Create: `e2e/front-door.spec.ts`

**Interfaces:**
- Consumes: `MediaFrame`, `ProvenanceBadge`, `FormatTiles`, `media` (Task 2); `PromptBox`, `LocaleSwitch`, `getT`, `useT`, all `ui-` classes (Task 3).
- Produces: nothing other tasks import.

Build the landing sections and the sign-in split screen exactly as the spec's Screens section lists them. Section ids for the nav anchors: `#workflow`, `#samples`, `#provenance`. The sample gallery has filter chips and a viewer (native `<dialog>`) that shows the five legacy keyframes labelled `Legacy animatic`; it closes on Esc and returns focus. The sign-in form keeps `method="post" action="/api/auth/sign-in-form"`, `role="tablist"`/`role="tab"`, the three accounts and the `Enter Film Studio` name; add arrow-key movement between the role tabs. `LocaleSwitch` sits in the landing nav and on sign-in. The footer's "Media credits" control opens a dialog that lists every credited item from `media` (photographer, source, link).

- [ ] **Step 1:** Write `e2e/front-door.spec.ts`:
  - landing has at least 8 `img` elements, each with `naturalWidth > 0`, and no `.preview-frame`, `.moon` or `.orbit` element
  - typing "A ferry ghost story" in the prompt box, choosing the Film tab and pressing Enter lands on `/sign-in` and `sessionStorage` holds that text
  - submitting the empty prompt box stays on `/` and shows the empty hint
  - opening the first legacy sample shows a dialog containing `Legacy animatic`; Escape closes it
  - the page body text contains none of: `community`, `customers`, `testimonial`, `trusted by` (case-insensitive)
  - at 390×844 neither `/` nor `/sign-in` overflows horizontally
  Run `PORT=3104 pnpm test:e2e front-door`. Expected: fail.
- [ ] **Step 2:** Rebuild the landing. Run the spec. Expected: landing tests pass.
- [ ] **Step 3:** Rebuild sign-in. Run `PORT=3104 pnpm test:e2e`. Expected: `front-door` and the 8 existing tests pass.
- [ ] **Step 4:** Run `pnpm check:ui --only "apps/web/components/landing*" --only "apps/web/components/sign-in-form.tsx" --only "apps/web/app/sign-in/**" --only "apps/web/app/page.tsx"`. Expected: exit 0.
- [ ] **Step 5:** Screenshot `/` and `/sign-in` at 1440×900 and 390×844, look at them, and fix what falls short of the spec's Design direction. Run `pnpm typecheck && pnpm lint`. Commit.

### Task 5: Shell, studio home, projects page, wizard, admin, state screens

**Files:**
- Modify: `components/studio-shell.tsx`, `components/dashboard.tsx`, `components/new-project-wizard.tsx`, `components/admin-health.tsx`, `app/studio/page.tsx`, `app/studio/new/page.tsx`, `app/studio/admin/page.tsx`
- Create: `app/studio/projects/page.tsx`, `app/studio/not-found.tsx`, `app/studio/loading.tsx`, `app/studio/error.tsx`, `app/not-found.tsx`, `app/studio/[...rest]/page.tsx` (calls `notFound()` so unknown studio URLs render the studio not-found screen inside the shell)
- Modify: `app/styles/shell.css`, `home.css`, `wizard.css`, `admin.css`, `states.css`; messages `shell`, `home`, `wizard`, `admin`, `states`
- Create: `e2e/studio.spec.ts`

**Interfaces:**
- Consumes: Task 2 and Task 3 exports; `takeBrief`, `hasBrief`.
- Produces: sidebar destinations `/studio` (Home), `/studio/projects` (Projects), `/studio/admin` (admin only). Exactly one carries `aria-current="page"`: `/studio` on exact match, `/studio/projects` on that path and every project path, `/studio/admin` on its own path, none on `/studio/new`.
- Produces: a `<main id="main">` around the page content inside the shell.
- Does not touch `app/studio/projects/[projectId]/**` or `components/workspace/**`.

Behaviour to build, all from the spec: studio home with greeting from the real weekday and time of day, `PromptBox variant="studio"`, a Continue card, project media cards, `FormatTiles`, a compact stat strip; reviewer and admin greetings without the creator's name line; reviewers see only `project_lantern_signal` in every project list. A client effect on the home redirects to `/studio/new` when `hasBrief()` is true. The wizard calls `takeBrief()` on mount, preselects the type, puts the text in the step 2 brief field, labels all four steps at every width, shows "Offline demo: this opens the sample production." beside `Create project`, and removes the dead "Choose files" control or disables it with the stated reason. The Production guide panel and the mobile nav drawer get a backdrop, close on Esc, trap nothing behind them, and return focus. Search, the bell and any other control with no behaviour are removed. Every route sets a page title. `not-found` screens keep the sentence `This page could not be found.`

- [ ] **Step 1:** Write `e2e/studio.spec.ts`:
  - on `/studio`, `/studio/projects`, `/studio/projects/project_lantern_signal/overview` there is exactly one `[aria-current="page"]` in the Studio nav, with the names Home, Projects, Projects
  - with a brief pre-seeded in `sessionStorage` (`addInitScript`), signing in ends on `/studio/new`, step 2 shows the brief text, and the text "Offline demo: this opens the sample production." is visible on step 4
  - as Reviewer, `/studio` and `/studio/projects` do not contain "Salt Air / 30" or "Echo Room"
  - `/studio/projects` as Creator shows three project cards, each with an `img` of `naturalWidth > 0`
  - at 390×844: opening the nav drawer then pressing Escape closes it; `/studio`, `/studio/projects`, `/studio/new`, `/studio/admin` (Admin) do not overflow
  - `/studio/does-not-exist` shows `This page could not be found.` inside the shell (the Studio nav is present)
  - no element matching `.coast-sky`, `.project-table`
  Run `PORT=3105 pnpm test:e2e studio`. Expected: fail.
- [ ] **Step 2:** Rebuild the shell and state screens. Run the spec.
- [ ] **Step 3:** Rebuild the home and the projects page. Run the spec.
- [ ] **Step 4:** Rebuild the wizard and admin. Run `PORT=3105 pnpm test:e2e`. Expected: `studio` and the 8 existing tests pass.
- [ ] **Step 5:** Run `pnpm check:ui` limited to this task's files. Expected: exit 0.
- [ ] **Step 6:** Screenshot the five screens at both sizes, look, fix. Run `pnpm typecheck && pnpm lint`. Commit.

### Task 6: Workspace frame, Overview, Story, Assets, Storyboard

**Files:**
- Modify: `app/studio/projects/[projectId]/[[...section]]/page.tsx`, `components/workspace/workspace.tsx`, `overview.tsx`, `story.tsx`, `assets.tsx`, `storyboard.tsx`
- Modify: `app/styles/workspace.css`, `overview.css`, `story.css`, `assets.css`, `storyboard.css`; messages `workspace`, `overview`, `story`, `assets`, `storyboard`
- Create: `e2e/workspace-a.spec.ts`

**Interfaces:**
- Consumes: Task 2 and Task 3 exports. Does not import `components/workspace/shared.tsx`.
- Produces: `Workspace({ project, section, role }: { project: (typeof projectList)[number]; section?: string; role: string })`. Tabs link to `/studio/projects/${project.id}/${tab}`. For a project other than `project_lantern_signal`, the frame shows that project's title, type, aspect ratio, status and poster, and every section renders `EmptyState` with a link to the sample project. Section components are rendered only for the sample project and take no props, except `ActivitySurface({ role })`.
- Produces: storyboard cards link to `/studio/projects/${project.id}/production?shot=${shot.id}`. Header Export links to the `exports` tab, Share review to the `activity` tab.
- Does not touch the six section files owned by Task 7.

Fix from the audit: the Assets badge circle, card selection updating the inspector, the inspector close control, the half-empty storyboard list view, the workspace tabs (larger, horizontally scrollable with a visible cue at 390 px, `aria-current` on the active tab), one Export in the header only.

- [ ] **Step 1:** Write `e2e/workspace-a.spec.ts`:
  - `/studio/projects/project_salt_air/overview` shows heading "Salt Air / 30", does not contain "The Lantern Signal" in `main`, and shows the empty-state link to the sample; its tabs link to `project_salt_air`
  - Storyboard shows six cards, each with an `img` of `naturalWidth > 0` and the text `Mock fixture`; clicking the card for "Lighthouse approach" lands on a URL containing `production?shot=shot_3`
  - header Export lands on `/exports`; Share review lands on `/activity`
  - on Assets, clicking "Cem Arın" makes the inspector heading "Cem Arın"
  - Storyboard list view: each row is under 160 px tall
  - at 390×844, overview, story, assets and storyboard do not overflow, and the last tab "Settings" can be scrolled into view
  - no `.frame-visual` element in any of the four sections
  Run `PORT=3106 pnpm test:e2e workspace-a`. Expected: fail.
- [ ] **Step 2:** Rebuild the frame and the page. Run the spec.
- [ ] **Step 3:** Rebuild Overview and Story. Step 4: Assets and Storyboard. Run `PORT=3106 pnpm test:e2e`. Expected: `workspace-a` and the 8 existing tests pass.
- [ ] **Step 5:** Run `pnpm check:ui` limited to this task's files. Expected: exit 0.
- [ ] **Step 6:** Screenshot the four sections and the Salt Air empty state at both sizes, look, fix. Run `pnpm typecheck && pnpm lint`. Commit.

### Task 7: Production, Timeline, Sponsor Lab, Exports, Activity, Settings

**Files:**
- Modify: `components/workspace/production.tsx`, `timeline.tsx`, `sponsor.tsx`, `exports.tsx`, `activity.tsx`, `settings.tsx`
- Modify: `app/styles/production.css`, `timeline.css`, `sponsor.css`, `exports.css`, `activity.css`, `settings.css`; messages `production`, `timeline`, `sponsor`, `exports`, `activity`, `settings`
- Create: `e2e/workspace-b.spec.ts`

**Interfaces:**
- Consumes: Task 2 and Task 3 exports. Does not import `components/workspace/shared.tsx`. Does not touch `workspace.tsx` or the page.
- Produces: `Production` reads `?shot=` with `useSearchParams`; with no or an unknown value it shows `shot_4`. Its heading is `Shot ${code} · ${title}`. Export names stay as listed in Task 1.

Fix from the audit: the "Jobs" tab switches panels; the Duration select matches the shot's duration; one `Generate variant` control plus the distinct `Generate one variant`; generation, retry, export progress and autosave announce through `aria-live`; export progress has `role="progressbar"`; export presets are a radio group and only the chosen one looks chosen; the timeline loses the black band, its audio clips title the inspector with the clip label alone, Play moves the playhead while playing, and toolbar controls with no behaviour are removed or disabled with the stated reason; the Activity filter uses `ui-select` and has a label; Settings has no unconfirmed Delete; Sponsor Lab draws the overlay geometry over `MediaFrame` and collapses the five "Not measured" cards into one compact list. Variants A to D show `MediaFrame slot="shot-02b"` with takes a to d (for another shot: that shot's slot with the same takes).

- [ ] **Step 1:** Write `e2e/workspace-b.spec.ts`:
  - `/production?shot=shot_3` shows heading "Shot 02A · Lighthouse approach"; `/production?shot=zzz` shows "Shot 02B · Second listener"
  - clicking the "Jobs" tab shows the job "Video · Shot 02B" and hides the settings fields
  - the Duration control shows 6 seconds on Shot 02B
  - after `Generate variant`, the `aria-live` region is non-empty and `getByText("Variant D", { exact: true })` has count 1 (the announcement must not be the bare string "Variant D")
  - on Exports the presets are `role="radio"`; clicking the second sets `aria-checked="true"` on it and `false` on the first; during an export a `role="progressbar"` exists
  - on Timeline, clicking the "Coastal pulse" clip makes the inspector heading "Coastal pulse"; the video track shows six `img` thumbnails
  - Sponsor Lab shows an `img` under the overlay and the text `Not measured`
  - at 390×844 all six sections do not overflow
  - no `.frame-visual` element in any of the six sections
  Run `PORT=3107 pnpm test:e2e workspace-b`. Expected: fail.
- [ ] **Step 2:** Rebuild Production. Step 3: Timeline. Step 4: Sponsor Lab and Exports. Step 5: Activity and Settings. Run `PORT=3107 pnpm test:e2e`. Expected: `workspace-b` and the 8 existing tests pass.
- [ ] **Step 6:** Run `pnpm check:ui` limited to this task's files. Expected: exit 0.
- [ ] **Step 7:** Screenshot the six sections at both sizes, look, fix. Run `pnpm typecheck && pnpm lint`. Commit.

### Task 8: Integration and legacy removal

**Files:**
- Delete: `app/styles/legacy.css`, `components/workspace/shared.tsx`
- Modify: `app/globals.css`
- Create: `e2e/all-views.spec.ts`
- Modify: `IMPLEMENTATION_PLAN.md`, `docs/STATUS.md`. Check that the landing does not claim a Turkish UI yet (Task 4 omits the line, Task 10 adds it).

- [ ] **Step 1:** Merge the four task branches into `redesign/ui-ux`. They own disjoint files; a conflict means a task broke its file list, so stop and report which.
- [ ] **Step 2:** Write `e2e/all-views.spec.ts`, parametrised over the 15 views (landing, sign-in, home, the four wizard steps, admin as Admin, ten workspace sections):
  - no horizontal overflow at 390×844 and at 1440×900
  - every `img` has `naturalWidth > 0`
  - no console error
  - no element whose computed `font-size` is under 13 px contains visible text
  - `document.title` differs between any two of: home, projects, wizard, admin, each workspace section
  - keyboard only: from `/`, focus the prompt box, type, Enter, Enter on `Enter Film Studio`, then `Continue` ×3, Space on the checkbox, Enter on `Create project` reaches `project_lantern_signal/overview`
- [ ] **Step 3:** Delete `legacy.css` and `shared.tsx`, remove the import. Run `pnpm check:ui`. Expected: exit 0 with no `--only`. Fix every offender in the owning area's files.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint && pnpm test && pnpm test:e2e && pnpm build`. Expected: all pass on both Playwright projects.
- [ ] **Step 5:** Update `IMPLEMENTATION_PLAN.md` and `docs/STATUS.md` with what changed and what is still mocked. Commit.

### Task 9: Independent review and fix pass

- [ ] **Step 1:** A design reviewer that has not seen any builder's brief captures all 15 views at 1440×900 and 390×844 from a production build, reads the spec, and reports findings against the spec's Design direction, Screens, Anti-goals and audit list, ranked, each with a screenshot name.
- [ ] **Step 2:** A code reviewer reads `git diff main...redesign/ui-ux` for correctness, accessibility, leftover dead code, strings outside message files, and anything that weakens the server-side access checks.
- [ ] **Step 3:** Fix every blocking finding in the owning files, re-run Task 8 Step 4, and have the same reviewers confirm their findings are closed. Commit.

### Task 10: Turkish

**Files:**
- Create: `lib/i18n/messages/tr/<area>.ts` for all 19 areas, each typed against its English file
- Modify: `lib/i18n/messages/tr/index.ts`
- Create: `e2e/locale.spec.ts`
- Modify: `lib/i18n/i18n.test.ts`, landing copy (restore the bilingual line)

Four translators in parallel, split as Tasks 4 to 7 split the areas; `common` goes with the Task 5 group. Natural product Turkish, not word-for-word; film terms a Turkish crew uses; "Storyboard", "Sponsor Lab" and the product name stay. Provenance labels: "Mock veri", "Eski animatik", "Örnek görsel". Demo content stays English.

- [ ] **Step 1:** Extend `i18n.test.ts`: no Turkish leaf is an empty string; apart from an allow-list of proper nouns and format strings, no Turkish leaf equals its English leaf. Write `e2e/locale.spec.ts`: switching to TR on the landing sets `html[lang="tr"]` and changes the nav labels; the choice survives a reload and navigation into the studio; at 390×844 none of the 15 views overflows in Turkish; switching back to EN restores `Enter Film Studio`. Run both. Expected: fail.
- [ ] **Step 2:** Write the Turkish files. Run `pnpm typecheck && pnpm test`. Expected: pass.
- [ ] **Step 3:** One reviewer reads all Turkish files in one pass for consistency of terms across areas and fixes them.
- [ ] **Step 4:** Run `pnpm test:e2e`. Fix overflow from longer strings in the owning CSS. Expected: all pass, including the 8 original tests in English. Commit.

### Task 11: Final verification and hand-over

- [ ] **Step 1:** Run `pnpm typecheck && pnpm lint && pnpm test && pnpm test:e2e && pnpm build && pnpm check:ui`. Record the real output.
- [ ] **Step 2:** From the production build, capture all 15 views at both sizes into an `after/` folder beside the baseline `before/` set, with the same file names.
- [ ] **Step 3:** Go through the spec's "Done means" list and the audit list line by line and mark each resolved or open, with evidence.
- [ ] **Step 4:** Update `docs/STATUS.md` and `README.md` (demo run instructions: production build, clean browser profile). Commit. Do not merge to `main` and do not push; the owner decides.
