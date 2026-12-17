# SyneMaze UI/UX redesign — design

Date: 16 November 2026
Status: draft, awaiting owner approval

## Intent

The owner has to show SyneMaze Film Studio to a supervisor, who said the UI/UX needs high-quality improvement. The reference for the quality bar is https://www.topview.ai. Today SyneMaze reads as a dense internal dashboard: small type, a narrow column, boxes of text, and one CSS-drawn moon standing in for every film frame. Topview reads as a film product because real stills carry the page and the first screen offers one obvious action.

The redesign makes SyneMaze look and feel like a premium AI film product in the first ten seconds, and keeps that quality through every screen the supervisor may click into.

## What the owner decided

- Scope: a new front door (landing and studio home in the Topview pattern) plus one design system applied to all 15 views. Workspace flows and its ten tabs stay as they are.
- Imagery: the five legacy AI keyframes in `Prototip_Video_SynergyMazeAI/assets/` may be used in the app, and free-licence stock (Unsplash, Pexels) may be used. The owner approves the stock file list before anything is downloaded.
- Supervisor feedback was general, so priorities come from the baseline audit and the Topview comparison.

## Goals

1. Landing and studio home look like a film product: imagery first, large type, one obvious action.
2. One consistent design system across all 15 views (5 top-level, 10 workspace sections).
3. Every CSS-drawn placeholder frame is replaced by a real still.
4. The demo path is smooth end to end: landing, sign in, studio home, describe a film, wizard, workspace, generate a variant, timeline, export.
5. Good at 390 px and at 1440 px and wider. Wide screens are used, not left as empty margins.
6. Auth, role checks, API routes, domain logic and the existing test suite keep working.

## Non-goals

- No backend work, no real AI generation, no change to state machines, permissions or API routes.
- No restructuring of the workspace (tabs, sections and their flows stay).
- No migration to Tailwind or a component library.
- No light theme.
- No translation sweep. The dictionary in `apps/web/lib/i18n.ts` keeps working as it does now; hard-coded strings elsewhere are not migrated in this project.

## Anti-goals

These make the project a failure even if everything runs:

- It looks like a Topview clone: their violet, their layout copied section for section, their copy.
- It makes a claim the product cannot back. `docs/PRODUCT_SPEC.md` forbids fake customers, testimonials, usage totals, prices and provider success states. There is no "Community" gallery; there are "Sample productions", labelled as samples.
- The prompt box pretends to generate. It is a brief intake that opens the project wizard with the text carried over.
- Private material reaches the browser. Only the five raw keyframe PNGs are copied, after a visual check that they carry no company, tax, TÜBİTAK or proposal text. The legacy mp4 files are not used (their overlays name the company).
- A stock still appears without a provenance label where the product presents it as generated media. Stills that stand in for generated shots or variants keep the `Mock fixture` badge; legacy keyframes say `Legacy animatic`; decorative stock on the front door is credited as sample media.
- The demo path breaks, or `pnpm test:e2e` fails.

## Constraints

- `AGENTS.md` rules apply: TypeScript strict, access checks stay server-side, provenance labels explicit, status never by colour alone, visible focus, responsive layouts, `IMPLEMENTATION_PLAN.md` and `docs/STATUS.md` updated after the milestone.
- Plain CSS stays. No new runtime dependencies; `lucide-react` and `next/image`/`next/font` are already available.
- `apps/web/e2e/critical-flows.spec.ts` depends on these and they must survive, or the spec is updated in the same change: `html[data-hydrated="true"]`; role tabs named `Creator`/`Reviewer`/`Admin` on sign-in; buttons `Enter Film Studio`, `Continue`, `Create project`, `Generate variant`, `Retry`, `New export`; headings `Give the story a clear starting point.`, `The whole film, at a glance.`, `Shot 02B · Second listener`; texts `Variant D`, `Film Preview is ready`, `REVIEW DECISION`; one checkbox on wizard step 4; the reviewer 404 on a private project; no horizontal overflow at 390 px on the production view.
- The repo asks for Node 24; the working machine has Node 22. It runs with an engine warning. Nothing in this project may depend on Node 24-only behaviour.

## Approaches

**Scope**

| Option | What it is | Trade-off |
| --- | --- | --- |
| A. Restyle only | Same pages and flows, new look | Lowest risk; still opens on a text dashboard, so the least Topview-like |
| B. Front door + restyle (chosen) | New landing and studio home in the Topview pattern, one design system on all views | Gets the first-impression change the supervisor will judge, keeps logic and tests |
| C. Full rethink | B plus a restructured workspace with an agent panel | Most Topview-like; largest, riskiest, rewrites tests, and works against the product's "structured data is primary" principle |

The owner picked B.

**How it gets built** (supervisor's call)

| Option | Verdict |
| --- | --- |
| Rebuild the CSS on new tokens, keep plain CSS and the component structure | Chosen. Changes what the user sees and nothing else. |
| Migrate to Tailwind or shadcn | Rejected. Rewrites 73 KB of CSS and all markup for no visible gain. |
| Override the colour tokens only | Rejected. The problems are type scale, layout width, density and missing imagery, which tokens do not reach. |

## Design direction

**Identity.** SyneMaze keeps its own: warm gold as the single accent, on neutral near-black surfaces. The current aubergine tint on every surface goes, so that stills supply the colour. Plum survives only as a faint glow behind hero areas. Status colours stay, always paired with text and an icon.

**Type.** One display face and one text face through `next/font`, both with the Latin Extended subset so Turkish renders correctly. Minimum text size 13 px (many labels are around 10 px today), body 15 to 16 px, headings 28 to 64 px. Uppercase micro-labels become the exception, not the default.

**Shape and layout.** Radii 12 / 16 / 24. Fluid page width up to about 1440 px with fluid gutters; studio pages use the available width. Media cards put the title on the image over a bottom scrim.

**Motion.** 150 to 250 ms hover and press feedback, scroll-snap carousels, a slow zoom on hero stills. CSS only. All of it is off under `prefers-reduced-motion`.

**Imagery.** One `MediaFrame` component (image via `next/image`, fixed aspect ratio, scrim, provenance badge, graceful gradient fallback when a file is missing) replaces every CSS-drawn frame: `FrameVisual` in the workspace, the dashboard "coast sky", the landing preview frame and the sign-in orbit graphic. One manifest module maps a slot name to file, alt text, provenance label and credit, so screens never hard-code paths.

## Screens

**Landing**

1. Sticky nav: brand, Workflow, Sample productions, Provenance, Sign in.
2. Hero over a dark full-bleed still: headline, one line of support, and a prompt box ("Describe the film you want to make…") with four type tabs (Film, Short Drama, Branded Content, Social Video). Example chips fill the box. Submitting stores the brief and type in `sessionStorage` and goes to sign-in, then the wizard opens with them carried over. The box says plainly that it starts a project; it does not generate.
3. Featured row: wide media cards in a horizontal scroll-snap carousel.
4. "What are you making?": four large use-case tiles, each opening the wizard on that type.
5. Sample productions: a gallery with filter chips, each tile labelled `Sample` or `Legacy animatic`.
6. Workflow: three steps, each shown with a still or a real product capture, not a text box.
7. Provenance band ("Mock means mock. Unknown means unknown.") kept and restyled. It is the product's differentiator.
8. Footer with a media credits link.

The line "A production workspace, not a chat transcript" is reworded so it no longer argues against the prompt box, for example "Start with a sentence. Finish with a production."

**Sign-in.** Split screen: full-height still with the headline on one side, the form on the other. Role picker, pre-filled demo accounts and the `Enter Film Studio` button stay.

**Studio shell.** Sidebar with icon and label at a readable size, a calmer top bar, tabs that scroll horizontally on mobile.

**Studio home.** Greeting and the same prompt box ("What are you making today?"). A "Continue" hero card with the project still and progress. Projects as media cards in a grid instead of a table. "Start from a format" tiles. The four stat tiles shrink to one compact strip. The reviewer variant keeps "Your review queue".

**New-project wizard.** Same four steps, headings and buttons. Type cards get imagery, the wizard accepts the carried-over brief and type, and the step indicator gets labels.

**Workspace.** Structure unchanged, every section rebuilt on the system:

- Overview: project still with logline, workflow progress, summary cards.
- Story: a readable document layout.
- Assets: media cards for characters, locations, props and the brand kit.
- Storyboard: large still cards, one real image per shot.
- Production: large player with the shot still, variant filmstrip with distinct stills, a readable settings panel.
- Timeline: preview with the still, clip thumbnails on the video track.
- Sponsor Lab: overlay geometry drawn over a real still.
- Exports, Activity, Settings and Admin health: restyled on the system.

## Imagery plan

- `apps/web/public/media/legacy/`: the five raw keyframes, label `Legacy animatic`. They form one sample production ("Eşik / The Threshold") and feed use-case tiles.
- `apps/web/public/media/stock/`: approved stock stills for the six Lantern Signal shots, three variant alternates, asset-bible entries, the two other demo projects, use-case tiles and the landing hero.
- `docs/MEDIA_CREDITS.md`: source URL, author and licence for every stock file.
- Until the stock list is approved, everything builds against the legacy keyframes and the `MediaFrame` fallback, so stock is a drop-in.

## Calls made after the builder check

These are the supervisor's calls, not owner decisions. The owner can overrule any of them.

- **Projects other than The Lantern Signal.** Today `Workspace` hard-codes The Lantern Signal, so opening "Salt Air / 30" shows a lighthouse film under another project's breadcrumb. `Workspace` takes the opened project as a prop. For the two other projects it renders the header with their own title, format, status and poster, and each section shows an honest empty state ("No production data in the offline demo") with a link to the full sample. No new story data is invented.
- **Reviewer home** lists only the projects shared with the reviewer, so no card leads to a 404. The server-side check is untouched.
- **"The Threshold" legacy sample** is gallery-only: its tile opens a viewer with the five keyframes labelled `Legacy animatic`. It is not an openable project and adds nothing to `projectList`.
- **Asset Bible imagery.** No identifiable faces anywhere: silhouettes, backs, hands, places and props only. The image carries its own `Sample still` badge. The rights text in `demo-data.ts` describes the character or location design, not the photo, and stays as it is.
- **Stock timing.** The stock list is approved together with this document and downloaded during the foundation step, before any workspace agent starts. A slot with no approved still uses the `MediaFrame` fallback and is reported as open, not hidden.
- **Baseline commit contents.** Only `apps/`, `packages/`, `docs/`, `AGENTS.md`, `README.md`, `IMPLEMENTATION_PLAN.md`, `LICENSE`, `.gitignore`, `.nvmrc`, `.env.example`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig.base.json`, `playwright.config.ts`, `vitest.config.ts` and `docker-compose.yml`, added by explicit path. Never `git add .`: the workspace root also holds the company stamp, proposals and official forms, and `.gitignore` does not exclude them.
- **Baseline audit.** Its ranked findings are appended to this document as acceptance criteria for the design review once the audit agent reports.

## Owner decisions, second round

- **Prompt box behaviour: honest sample.** The box offers example chips that match The Lantern Signal. The typed text and chosen type are carried into the wizard. The wizard states plainly "Offline demo: this opens the sample production." and `create()` keeps opening The Lantern Signal. Nothing typed is presented as planned or generated.
- **Deadline: within a week.** The full sequence runs: all 15 views, independent review, fix pass, before and after screenshots.
- **Local Git: yes.** Done: baseline commit `82b19fb` on `main`, work happens on branch `redesign/ui-ux`. One commit per build phase. Never pushed.

## Owner decisions, third round

- **Design approved** on 16 November 2026.
- **Stock download approved**: the 20 listed files, with the listed second candidate as the only permitted substitute for a file that fails its full-resolution check.
- **Turkish: full pass after the rebuild.** Once the screens are rebuilt, every UI string moves into the dictionary and is translated, the language choice persists across navigation and reloads, `<html lang>` follows it, and landing and sign-in get the selector. English stays the default language. This replaces the "no translation sweep" non-goal above. During the rebuild, agents keep new strings out of JSX literals where it costs nothing, but do not translate.

## Baseline audit: what the redesign must fix

The audit ran against the app on 16 November 2026 in clean Chromium at 1440×900 and 390×844. Baseline screenshots are in the session scratchpad under `before/`. These findings are acceptance criteria for the design review.

**Blocking for the demo**

1. No real media: zero `<img>`, `<video>` or `<canvas>` elements across all captures.
2. Type too small: 70% of rendered characters are under 12 px and 54% under 10 px. The intended Inter font is never loaded; the browser falls back to Segoe UI.
3. Small grey text fails contrast: measured 2.85:1 to 4.19:1 on labels, timestamps, counters and captions.
4. Dead controls: 68 of 101 studio buttons do nothing, including the header Export and Share review, storyboard card actions, the Production "Jobs" tab, the timeline toolbar and the export presets.
5. Every project card and the wizard open The Lantern Signal (covered above).

**Rule for controls.** No visible control is dead. Each one works, is removed, or is visibly disabled with a stated reason ("Not available in the offline demo"). On the demo path these get wired with client-side navigation or selection only, no new domain logic: header Export opens Exports; Share review opens Activity; a storyboard card opens its shot in Production; the Production "Jobs" tab switches; export presets select; an Asset Bible card updates the inspector; the grid/list toggle keeps working.

**Layout and behaviour bugs to fix**

- Assets: the "Original demo" badge renders as a 78 px circle.
- Storyboard list view: cards are half empty.
- Production: the "Shot intent" list is unstyled; the Duration select shows 4 seconds on a 6 second shot.
- Activity: the filter is an unstyled white native select.
- Exports: unselected presets look selected.
- Timeline: a 115 px black band under the player; selecting the music clip titles the inspector "Shot Coastal pulse · Lighthouse approach".
- Icons: 110 icons without a size render at 24 px inside small buttons.
- Production guide panel: no backdrop, covers its own toggle, no Esc.
- Dashboard: "TUESDAY" and "Good afternoon" are hard-coded; a `<button>` sits inside an `<a>`.

**Shell and navigation**

- Each sidebar item has a real destination and exactly one is marked active (`aria-current`). Today "Dashboard" is active on every studio page and "Projects" is only an anchor.
- Shell state (drawer, language, guide panel) survives navigation. Today `StudioShell` is mounted per page and resets.
- Duplicate calls to action are removed: one "New project" per screen, one "Generate", one "Export".
- Custom `not-found`, `loading` and `error` screens inside the shell. The not-found screen keeps the sentence "This page could not be found." because the reviewer test asserts it.
- Every route sets its own page title.

**Mobile, 390 px**

- Project table becomes cards. Workspace tabs scroll with a visible cue. Storyboard toolbar and timeline controls no longer clip.
- Primary controls are at least 44 px in their smaller dimension.
- The nav drawer gets a backdrop, blocks the content behind it and closes on Esc.

**Accessibility and motion**

- `prefers-reduced-motion` is honoured (it is absent today).
- The search input gets a focus style. A skip link is added.
- Icon-only buttons and form fields get accessible names (13 buttons and 12 fields lack them).
- Generate, export progress and autosave announce through `aria-live`; export progress exposes a progressbar role.
- `html{scroll-behavior:smooth}` gets the `data-scroll-behavior` attribute Next.js asks for.

**CSS debt that shapes the build**

- 401 hard-coded hex colours (291 unique), 251 font-size declarations in 26 values, 216 distinct spacing values, and 47% of selectors target a bare tag under a class, which is what caused two of the bugs above. The rebuild replaces these with tokens for colour, type, spacing and radius, and with class-based selectors.
- `packages/ui/src/index.ts` `designTokens` is unused and disagrees with the CSS. It is updated to match the new tokens.

**Extra test coupling found by the audit**

- "Variant D" must appear exactly once after generating, so the new variant must not also be echoed into the stage title.
- "Generate one variant" must stay a different accessible name from "Generate variant".
- The e2e projects are Desktop Chrome and iPhone 13 (WebKit).

**The "1 Issue" badge is not an app defect.** Browser extensions in the owner's Chrome inject attributes before React hydrates. Clean Chromium shows no badge and no console errors. For the demo, run the production build (`pnpm build`, then `pnpm --filter @synemaze/web start`), which has no dev overlay, or use an Incognito window.

## Stock list for approval

Twenty files, one per slot, saved as `apps/web/public/media/stock/<slot>.jpg` at 1920 px wide (about 0.2 to 0.8 MB each, roughly 10 MB in total). All were found through free-licence searches; the second-ranked candidate is used only if the first fails a full-resolution check for logos, faces or baked-in text. No identifiable faces.

| Slot | Source | Photo page | Photographer | Licence |
| --- | --- | --- | --- | --- |
| shot-01a | Unsplash | https://unsplash.com/photos/L1R7Mg_69O0 | Aleksandrs Zeltisevs | Unsplash |
| shot-01b | Unsplash | https://unsplash.com/photos/TdHkY97lxsg | Mourad Saadi | Unsplash |
| shot-02a | Unsplash | https://unsplash.com/photos/29TzUQFI39o | Luca Severin | Unsplash |
| shot-02b | Pexels | https://www.pexels.com/photo/vintage-audio-player-with-warm-sunset-lighting-35582258/ | Steph Quernemoen | Pexels |
| shot-03a | Pexels | https://www.pexels.com/photo/misty-outdoor-lantern-pathway-at-night-30567896/ | Nguyen Ngoc Tien | Pexels |
| shot-03b | Unsplash | https://unsplash.com/photos/ZQYIGGbM110 | Evgeni Tcherkasski | Unsplash |
| variant-b | Unsplash | https://unsplash.com/photos/SHA85I0G8K4 | Evgeni Tcherkasski | Unsplash |
| variant-c | Unsplash | https://unsplash.com/photos/pt95lOn1NS8 | Ethan Grey | Unsplash |
| variant-d | Unsplash | https://unsplash.com/photos/239aSpUemPY | Nathan Jennings | Unsplash |
| char-elif | Unsplash | https://unsplash.com/photos/12kKVMGAuH0 | Dadee Aissa | Unsplash |
| char-cem | Unsplash | https://unsplash.com/photos/6rHoet4NZ0I | Beyza Yurtkuran | Unsplash |
| loc-coast | Unsplash | https://unsplash.com/photos/TEpJdLB8j8U | Sasha Matic | Unsplash |
| loc-observatory | Unsplash | https://unsplash.com/photos/hjFxqfQyuxo | Ahmed Atef | Unsplash |
| prop-recorder | Pexels | https://www.pexels.com/photo/recorder-with-earphones-on-a-notebook-10992804/ | Karl Solano | Pexels |
| project-salt-air | Unsplash | https://unsplash.com/photos/Eddw3RItv14 | Daria Shepeleva | Unsplash |
| project-echo-room | Unsplash | https://unsplash.com/photos/rFlds8vzil0 | Peter Herrmann | Unsplash |
| usecase-film | Unsplash | https://unsplash.com/photos/LP24lfRFKis | Huong Do | Unsplash |
| usecase-drama | Unsplash | https://unsplash.com/photos/qJV-4gsVVrM | Radin Damandan | Unsplash |
| usecase-social | Unsplash | https://unsplash.com/photos/laK7LFWDMnQ | Kenneth Schipper | Unsplash |
| hero-wide | Unsplash | https://unsplash.com/photos/NBOGKyDRk8c | Al Butler | Unsplash |

Known limits of the shortlist: all candidates were judged from 420 to 740 px previews because both sites blocked the automated browser; only 4 of the 30 Unsplash photo pages were opened individually to confirm the licence line (all 10 Pexels pages were). `shot-01a` has no figure in a yellow jacket, `shot-02b` has no lantern, and `prop-recorder` shows blurred handwriting on a notebook. Each downloaded file is checked at full resolution before use, and each Unsplash page is opened to confirm its licence before the file is credited in `docs/MEDIA_CREDITS.md`.

## Build sequence

0. Local `git init` and a baseline commit, so the redesign is diffable and reversible. Local only, never pushed. (Done.)
1. Foundation, one agent, sequential: tokens, base styles, primitives (button, chip, card, media card, prompt box, tabs), fonts, `MediaFrame`, the media manifest, legacy keyframes copied and checked. `globals.css` is split into per-area files and `workspace.tsx` into one file per section, with no visual change, so later agents own disjoint files.
2. Four agents in parallel on disjoint files: landing and sign-in; shell, studio home, wizard and admin; workspace overview, story, assets and storyboard; workspace production, timeline, sponsor, exports, activity and settings.
3. Independent review by agents that did not build it: design review from fresh screenshots against this document, code review of the diff, contrast and keyboard checks, then a fix pass.
4. After-screenshots of all 15 views at desktop and mobile beside the baseline set; `IMPLEMENTATION_PLAN.md` and `docs/STATUS.md` updated.

## Left to the builders

Exact token values, the font pair within the constraints above, component internals, class naming, and copy polish inside the non-claims rule.

## Done means

- `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm test:e2e` and `pnpm build` pass.
- No CSS-drawn placeholder frame remains.
- Text contrast is at least 4.5:1; focus is visible on every interactive control.
- No horizontal overflow at 390 px on any of the 15 views.
- No visible control is dead (see the rule for controls).
- Every item under "Baseline audit: what the redesign must fix" is resolved or explicitly reported as open.
- In clean Chromium the Next.js dev overlay shows no issue and the console shows no error on any view.
- The reviewer agents have no open blocking finding.
