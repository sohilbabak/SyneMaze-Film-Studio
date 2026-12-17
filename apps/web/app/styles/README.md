# SyneMaze design system

Everything you need to build a screen: tokens, type, primitives, the five shared components, strings, and the rules that keep the product looking like one product. See it rendered at `/design-system` on the dev server (dev only, `app/design-system/page.tsx`).

## The idea in four lines

- **Stills supply the colour.** Surfaces are neutral near-black. No tinted panels, no gradients on surfaces.
- **Gold is the one accent.** It marks the primary action, the active state and focus. Nothing else.
- **Type is large and few.** Nine sizes, 13 px is the floor, two typefaces.
- **Every control is honest.** It works, or it is `disabled` with the reason in `title` and on screen.

## Files and loading order

`app/globals.css` imports, in this order: `tokens.css`, `base.css`, `primitives.css`, `media.css`, then one file per area. Area files load last, so a rule in your area file overrides a primitive of the same specificity.

| You are building                                           | CSS file                                                                                  | Class prefix                        | Messages          |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------- | ----------------- |
| Landing                                                    | `landing.css`                                                                             | `lp-`                               | `en/landing.ts`   |
| Sign-in                                                    | `sign-in.css`                                                                             | `si-`                               | `en/sign-in.ts`   |
| Studio shell                                               | `shell.css`                                                                               | `sh-`                               | `en/shell.ts`     |
| Studio home, projects page                                 | `home.css`                                                                                | `hm-`                               | `en/home.ts`      |
| Wizard                                                     | `wizard.css`                                                                              | `wz-`                               | `en/wizard.ts`    |
| Admin                                                      | `admin.css`                                                                               | `ad-`                               | `en/admin.ts`     |
| Not-found, loading, error                                  | `states.css`                                                                              | `stt-`                              | `en/states.ts`    |
| Workspace frame                                            | `workspace.css`                                                                           | `ws-`                               | `en/workspace.ts` |
| Overview, Story, Assets, Storyboard                        | `overview.css` `story.css` `assets.css` `storyboard.css`                                  | `ov-` `sy-` `as-` `sb-`             | same names        |
| Production, Timeline, Sponsor, Exports, Activity, Settings | `production.css` `timeline.css` `sponsor.css` `exports.css` `activity.css` `settings.css` | `pr-` `tl-` `sp-` `ex-` `ac-` `se-` | same names        |
| Shared primitives and components                           | `primitives.css`, `media.css`                                                             | `ui-`                               | `en/common.ts`    |

Rules for area CSS:

1. Use tokens for every colour, font size, space, radius, shadow and duration. No hex values, no raw `px` font sizes.
2. Select by class. Never a bare tag under a class (`.hm-card h3` is wrong, `.hm-card__title` is right). The old CSS did that and it caused two of the audited bugs.
3. Name classes `prefix-block`, `prefix-block__part`, `prefix-block--variant`.
4. To change a primitive in one place, add your own class beside it and set the property: `<div class="ui-grid hm-projects">` with `.hm-projects { gap: var(--space-6); }`. Do not edit `primitives.css` and do not restate a primitive.
5. Breakpoints: `@media (max-width: 40rem)` for phones and `@media (max-width: 64rem)` for tablets and small laptops. Write the wide layout first.
6. Any `transition` or `animation` uses `var(--dur-1)` or `var(--dur-2)` and `var(--ease)`. Both durations become 0 under `prefers-reduced-motion`, and `base.css` also switches off every other animation and smooth scrolling there, so you add nothing.

Run `pnpm check:ui --only "apps/web/components/<your files>"` before you commit (see the last section).

## Tokens

### Surfaces and lines

| Token           | Value                     | Use                                                           |
| --------------- | ------------------------- | ------------------------------------------------------------- |
| `--bg`          | `#0a0a09`                 | The page                                                      |
| `--surface-1`   | `#151514`                 | Cards, sidebar, panels                                        |
| `--surface-2`   | `#1f1f1d`                 | Form fields, secondary buttons, hover of a `--surface-1` item |
| `--surface-3`   | `#2b2b28`                 | Badges, progress track, hover of a `--surface-2` item, menus  |
| `--line`        | `rgb(245 243 238 / 0.12)` | Hairline around cards and between rows                        |
| `--line-strong` | `rgb(245 243 238 / 0.24)` | Border of a control, hover of a hairline                      |

Lighter means higher. Step up one surface for something that sits on another. The lines are translucent, so they work on every surface and over a still.

### Text

| Token      | Value     | Use                                    | On `--bg` | On `--surface-1` | On `--surface-2` | On `--surface-3` |
| ---------- | --------- | -------------------------------------- | --------- | ---------------- | ---------------- | ---------------- |
| `--text`   | `#f5f3ee` | Titles, body copy, values              | 17.86     | 16.48            | 14.89            | 12.80            |
| `--text-2` | `#bcb9b2` | Supporting copy, labels, inactive tabs | 10.11     | 9.33             | 8.43             | 7.25             |
| `--text-3` | `#a09d95` | Placeholders only                      | 7.31      | 6.74             | 6.09             | 5.24             |

The numbers are WCAG contrast ratios. All three pass 4.5:1 on the lightest surface, so they pass everywhere; `tokens.test.ts` fails if a change breaks that. Do not dim text with `opacity`, and do not invent a fourth grey. Most supporting text should be `--text-2`; if a line seems to need `--text-3`, ask whether it needs to be on the screen.

### Accent

| Token             | Value                    | Use                                                                          |
| ----------------- | ------------------------ | ---------------------------------------------------------------------------- |
| `--accent`        | `#efb93f`                | Primary button, active tab or chip, focus ring                               |
| `--accent-strong` | `#ffd166`                | Hover of the primary button                                                  |
| `--accent-ink`    | `#1a1203`                | Text and icons on gold (10.32:1 on `--accent`, 12.87:1 on `--accent-strong`) |
| `--accent-soft`   | `rgb(239 185 63 / 0.14)` | Fill behind an active item, glow of the focused prompt box                   |

Gold does **not** go on eyebrows, links, badges, icons, headings, borders of ordinary cards, or decoration. The old UI used it 93 times and nothing stood out. For secondary emphasis use weight (600), `--text` against `--text-2`, a higher surface, or a `--line-strong` outline. A link in running text is underlined in the text colour: `text-decoration: underline; text-underline-offset: 0.2em;`.

One primary button per screen. If two things look primary, one of them is `ui-button--secondary`.

### Status

| Token    | Value     | Meaning                                     | On `--surface-3` |
| -------- | --------- | ------------------------------------------- | ---------------- |
| `--ok`   | `#5fcf9a` | Approved, ready, saved                      | 7.36             |
| `--warn` | `#f59a5a` | Needs review, attention                     | 6.53             |
| `--err`  | `#f6898b` | Failed, invalid                             | 6.00             |
| `--info` | `#7db7f7` | Neutral information, mock and sample labels | 6.75             |

Status is never colour alone: always an icon and a word (`ui-badge--ok` with a `CircleCheck` and "Approved").

### Shape, space, depth, motion, layout

| Token                       | Value                                   | Use                                              |
| --------------------------- | --------------------------------------- | ------------------------------------------------ |
| `--radius-s`                | 8 px                                    | Badges, small buttons, thumbnails                |
| `--radius-m`                | 12 px                                   | Buttons, form fields                             |
| `--radius-l`                | 16 px                                   | Cards, media frames                              |
| `--radius-xl`               | 24 px                                   | Prompt box, hero panels, dialogs                 |
| `--radius-pill`             | 999 px                                  | Chips, avatars, progress                         |
| `--space-1` to `--space-10` | 4, 8, 12, 16, 20, 24, 32, 40, 56, 80 px | Every gap, padding and margin                    |
| `--shadow-1`                | soft, short                             | Cards that float, menus                          |
| `--shadow-2`                | deep                                    | Prompt box on the landing page, dialogs, drawers |
| `--ease`                    | `cubic-bezier(0.2, 0.7, 0.2, 1)`        | Every transition                                 |
| `--dur-1`                   | 150 ms                                  | Hover, press, colour changes                     |
| `--dur-2`                   | 250 ms                                  | Things that move or appear: panels, backdrops    |
| `--page-max`                | 1440 px                                 | Widest the page content grows                    |
| `--gutter`                  | `clamp(16px, 4vw, 56px)`                | Page side padding: 16 px at 390, 56 px at 1440   |

Spacing guide: 4 to 8 inside a control, 12 to 16 between related items, 24 to 32 between groups inside a section, 56 to 80 between page sections.

Stacking order: `ui-backdrop` is `z-index: 40`, so a drawer or panel above it uses 41 or more; `ui-skip-link` is 100. Sticky bars stay under 40.

### Type

| Token        | Size               | Role                                                             |
| ------------ | ------------------ | ---------------------------------------------------------------- |
| `--text-5xl` | 40 to 64 px, fluid | Landing hero headline only                                       |
| `--text-4xl` | 48 px              | Landing section headline (step down to `--text-3xl` under 40rem) |
| `--text-3xl` | 36 px              | Page title on wide screens                                       |
| `--text-2xl` | 28 px              | Page title on phones, section title                              |
| `--text-xl`  | 22 px              | Card and panel titles, empty-state title                         |
| `--text-lg`  | 18 px              | Small titles, lead paragraph                                     |
| `--text-md`  | 16 px              | Body copy, form fields, default buttons                          |
| `--text-sm`  | 14 px              | Controls, labels, supporting copy                                |
| `--text-xs`  | 13 px              | Badges, captions, eyebrows. The floor: nothing is smaller        |

| Token            | Face                | Use                                          |
| ---------------- | ------------------- | -------------------------------------------- |
| `--font-display` | Bricolage Grotesque | Headings, the text typed into the prompt box |
| `--font-body`    | Hanken Grotesk      | Everything else                              |
| `--font-mono`    | system monospace    | Timecodes, ids, code                         |

Why this pair. **Bricolage Grotesque** has character where the product needs it: tight proportions, ink traps and a slightly irregular rhythm at headline sizes, which reads as a film title and not as a dashboard. It has an optical-size axis, loaded on purpose, so the same family tightens itself at 64 px and opens up at 22 px; that also keeps long Turkish headlines from wrapping badly at 390 px. **Hanken Grotesk** is the quiet partner: a large x-height, open apertures and even spacing, so labels at 13 to 16 px stay easy to read on a dark surface, and it does not compete with the display face. Inter was the old intent; it was never loaded, and it would have made this look like every other tool. Both faces are loaded with `next/font/google` in `app/layout.tsx` with the `latin` and `latin-ext` subsets, so `ş ğ ı İ` render in the real font. No italic is loaded: use weight for emphasis.

`base.css` gives headings their defaults, so a plain tag is already right:

| Tag          | Default                                      |
| ------------ | -------------------------------------------- |
| `h1`         | display face, 600, `--text-5xl`              |
| `h2`         | display face, 600, `--text-2xl`              |
| `h3`         | display face, 600, `--text-xl`               |
| `h4` to `h6` | display face, 600, `--text-lg`               |
| `body`       | text face, 400, `--text-md`, line-height 1.5 |

Headings and paragraphs have no margin; space them with `gap` on the parent. Weights in use: 400 body, 500 controls and chips, 600 headings, labels and buttons. Heading tracking is already set (about -0.01em); do not tighten it further, the optical size does that.

Keep uppercase for `ui-eyebrow` and nothing else. A screen needs three or four sizes: one title, one section size, body, and a small size.

## Base behaviour you get for free

- `box-sizing: border-box` everywhere; `color-scheme: dark`, so native menus and scrollbars are dark.
- One focus ring: 2 px gold, 2 px offset, on `:focus-visible`. Never remove it. If you must restyle focus, keep it at least as visible.
- A list with a class (`<ul class="hm-list">`) has no bullets, margin or padding. A list without a class keeps its bullets, for prose.
- `img` and `video` are `display: block; max-width: 100%`.
- Lucide icons draw at stroke width 1.75. Inside `ui-button`, `ui-chip`, `ui-tab`, `ui-badge` and `ui-eyebrow` the CSS sizes them, so pass no `size` prop there. Anywhere else, size the icon from your own class (`.hm-stat__icon { width: 1.25rem; height: 1.25rem; }`).
- The skip link and `<html lang>` are in `app/layout.tsx`. Every page needs one `<main id="main">` (the studio layout already has it).

## Primitives

All markup below is plain HTML class names; in JSX write `className`.

### Layout

`ui-container`: centres the page content, caps it at `--page-max`, adds the gutter.

```html
<div class="ui-container">…</div>
```

`ui-stack`: children in a column, 16 px apart. `ui-row`: children in a wrapping row, centred vertically, 12 px apart. `ui-grid`: cards in columns at least 280 px wide that fill the width.

```html
<section class="ui-stack">
  <div class="ui-row">
    <h3>Recent projects</h3>
    <span class="ui-badge">3</span>
  </div>
  <div class="ui-grid">
    <article class="ui-card">…</article>
    <article class="ui-card">…</article>
  </div>
</section>
```

To change a gap or the column width, add your class and set `gap` or `grid-template-columns`. Children of `ui-stack` and `ui-grid` get `min-width: 0`, which prevents the usual overflow at 390 px.

### ui-button

Variants: `--primary` (gold, one per screen), `--secondary` (the default look, also what a bare `ui-button` gets), `--ghost` (no box until hover). Sizes: default 44 px high with 16 px text for page-level actions; `--sm` 36 px with 14 px text for toolbars and cards, growing to 44 px on touch and under 40rem. `--icon` makes it square.

```html
<button type="button" class="ui-button ui-button--primary" onClick="…">
  Generate variant
</button>
<button type="button" class="ui-button ui-button--secondary">
  <Download aria-hidden="true" />Export
</button>
<button type="button" class="ui-button ui-button--ghost ui-button--sm">
  Dismiss
</button>
<button
  type="button"
  class="ui-button ui-button--ghost ui-button--icon"
  aria-label="Close navigation"
>
  <X aria-hidden="true" />
</button>
<a class="ui-button ui-button--primary" href="/studio/new">New project</a>
```

States are built in: hover, press (slight scale), focus-visible, and disabled, which turns any variant neutral and dim. A control that does nothing for this visitor (a reviewer's editing actions) is written like this, so it explains itself:

```html
<button
  type="button"
  class="ui-button ui-button--secondary"
  disabled
  title="Reviewers can comment and approve."
>
  Generate variant
</button>
<p class="ui-field__hint">Reviewers can comment and approve.</p>
```

Take the reason from messages (`t.common.reviewerLocked` for a reviewer) and show it on screen near the control as well: touch users never see a `title`, and keyboard users cannot focus a disabled button. A control the offline demo cannot back is removed, not disabled. For a link styled as a button, use `aria-disabled="true"`. An icon-only button always has `aria-label`. Never put a button inside a link or a link inside a button.

### ui-chip

A pill that filters a list or fills a field. `aria-pressed="true"` marks the chosen one in gold.

```html
<button type="button" class="ui-chip" aria-pressed="true">
  All
</button>
<button type="button" class="ui-chip" aria-pressed="false">Samples</button>
```

36 px high, 44 px on touch and under 40rem. Has hover, focus and disabled states.

### ui-card

A panel on `--surface-1` with a hairline, `--radius-l` and 16 to 24 px padding. If the card itself is an `<a>` or a `<button>` it gets a hover state; then nothing interactive goes inside it.

```html
<article class="ui-card ui-stack">
  <h3>Story</h3>
  <p>…</p>
</article>
<a
  class="ui-card ui-stack"
  href="/studio/projects/project_lantern_signal/overview"
  >…</a
>
```

A media card (still, scrim, title on the image) is `MediaFrame` (see Media below), not `ui-card`.

### ui-badge

A small label. Neutral by default; `--ok`, `--warn`, `--err`, `--info` for status, always with an icon and a word.

```html
<span class="ui-badge">16:9 · 24 fps</span>
<span class="ui-badge ui-badge--ok"
  ><CircleCheck aria-hidden="true" />Approved</span
>
<span class="ui-badge ui-badge--err"
  ><CircleAlert aria-hidden="true" />Failed</span
>
```

Not for provenance on a still: that is `ProvenanceBadge` (see Media below).

### ui-tabs and ui-tab

A strip that switches views. The active tab gets a gold underline through `--active`, `aria-selected="true"`, `aria-current="page"` or `aria-pressed="true"`, so set the ARIA state and the look follows. The strip scrolls sideways when it runs out of room and fades at its end on a phone.

Pick the roles by what the strip does. Panels that swap in place: `role="tablist"` and `role="tab"` with `aria-selected`, each tab pointing at its `role="tabpanel"` with `aria-controls`. Links to other routes: a `<nav>` of links with `aria-current="page"`. One choice out of a few, with no panel (the type picker in `PromptBox`): a `role="group"` with a name, holding buttons with `aria-pressed`.

```html
<div class="ui-tabs" role="tablist" aria-label="Shot panel">
  <button
    type="button"
    class="ui-tab"
    role="tab"
    id="tab-generate"
    aria-selected="true"
    aria-controls="panel-generate"
  >
    Generate
  </button>
  <button
    type="button"
    class="ui-tab"
    role="tab"
    id="tab-jobs"
    aria-selected="false"
    aria-controls="panel-jobs"
  >
    Jobs
  </button>
</div>
<div role="tabpanel" id="panel-generate" aria-labelledby="tab-generate">…</div>

<nav class="ui-tabs" aria-label="Project workspace">
  <a class="ui-tab" href="…/overview" aria-current="page">Overview</a>
  <a class="ui-tab" href="…/story">Story</a>
</nav>
```

Tabs are 44 px high. Has hover, focus (ring drawn inside, because the strip clips) and disabled states.

### ui-field, ui-input, ui-select, ui-textarea

Every field has a visible label. Wrap the control in a `<label class="ui-field">`, or use `htmlFor`.

```html
<label class="ui-field">
  <span class="ui-field__label">Project title</span>
  <input class="ui-input" placeholder="The Lantern Signal" />
  <span class="ui-field__hint">Shown on every export.</span>
</label>

<label class="ui-field">
  <span class="ui-field__label">Aspect ratio</span>
  <select class="ui-select">
    <option>16:9</option>
    <option>9:16</option>
  </select>
</label>

<label class="ui-field">
  <span class="ui-field__label">Duration</span>
  <input
    class="ui-input"
    aria-invalid="true"
    aria-describedby="duration-error"
  />
  <span class="ui-field__error" id="duration-error"
    ><CircleAlert aria-hidden="true" />Keep it under 90 seconds.</span
  >
</label>

<label class="ui-field">
  <span class="ui-field__label">Logline</span>
  <textarea class="ui-textarea"></textarea>
</label>
```

Fields are 44 px high with 16 px text (iOS zooms the page on focus below 16 px). Hover, focus, `aria-invalid="true"` and `disabled` are styled. A search box with no visible label still needs `aria-label`.

### ui-eyebrow

The small uppercase line above a title. Neutral, never gold. At most one per section.

```html
<p class="ui-eyebrow">Overview</p>
```

### ui-progress

Goes on a native `<progress>`, which already has the progressbar role. Always give it a name. The fill is `currentColor`: neutral by default. Set `color: var(--accent)` from your class only for the one job that is running now.

```html
<progress
  class="ui-progress"
  value="74"
  max="100"
  aria-label="Workflow progress"
></progress>
<progress
  class="ui-progress ex-job__progress"
  value="38"
  max="100"
  aria-label="Export progress"
></progress>
```

Pair it with the number as text ("74%").

### ui-spin

Turns a busy icon while work runs: `<LoaderCircle className="ui-spin" aria-hidden="true" />`. It stops under reduced motion, so pair it with a word ("Exporting…").

### ui-backdrop

The dim layer behind a drawer or panel. Fixed, full-screen, `z-index: 40`. Close on click and on Esc, and put the panel at `z-index: 41` or more.

```html
<div class="ui-backdrop" onClick="close()" aria-hidden="true"></div>
```

### ui-skip-link and ui-visually-hidden

`ui-skip-link` is already in the root layout; the studio shell makes it inert while its drawer or guide is open, like the rest of the page behind. `ui-visually-hidden` hides text from the eye and keeps it for screen readers:

```html
<h2 class="ui-visually-hidden">Project list</h2>
```

## Components

```tsx
import { PromptBox } from "@/components/ui/prompt-box";
import { PageTitle } from "@/components/ui/page-title";
import { EmptyState } from "@/components/ui/empty-state";
import { LocaleSwitch } from "@/components/ui/locale-switch";
import { Brand } from "@/components/ui/brand";
```

### PromptBox

```tsx
PromptBox(props: { variant: "landing" | "studio"; href?: string })
```

The centrepiece of the front door: a project-type picker, a large textarea (600 characters; from 500 a counter reads `523/600`, from `common.prompt.count`, and is part of the textarea's description; a polite status tells screen readers once at 540 that the limit is near and once at 600 that it is reached), example chips that fill it, and one line saying that, in the offline demo, the brief opens the project wizard and then the sample production (or, when `href` is `/studio`, a signed-in reviewer's, that it opens the studio home). It is a brief intake, not a generator. On submit it stores `{ text, type }` in `sessionStorage` and goes to `href`: by default `/sign-in` (`landing`) or `/studio/new` (`studio`). The landing page passes `/studio/new` when a session exists, so a signed-in visitor does not sign in again (`/studio` for a reviewer, who cannot start a project). Enter submits, Shift+Enter makes a new line. An empty submit stays on the page, focuses the textarea and shows a hint.

Roles it exposes, for tests and for assistive technology:

- The type picker is a `group` named "Project type" (`common.prompt.typeLabel`). Inside it are four `button`s named Film, Short Drama, Branded Content and Social Video; the chosen one has `aria-pressed="true"`, and Film is chosen at the start. It looks like a tab strip and is not one: there are no `tab` roles. All four are in the Tab order, so Tab, Enter and Space alone can change the type.
- The textarea is a `textbox` named "Describe the film you want to make".
- The submit is a `button` named "Start project". Each example chip is a `button` named by its label.

```ts
const types = page.getByRole("group", { name: "Project type" });
await types.getByRole("button", { name: "Short Drama" }).click();
await expect(
  types.getByRole("button", { name: "Short Drama", pressed: true }),
).toBeVisible();
```

Scope the type buttons to the group: a page may have other controls with the same names.

```tsx
<PromptBox variant="landing" />
<PromptBox variant="studio" />
```

It fills the width of its parent, so set the width there (about 50 to 60rem reads well). `landing` is translucent with a blur, made to sit on the hero still; give it a scrim dark enough for the note under it to read. `studio` is opaque. It brings no imagery and no heading: the headline above it is yours.

The next screen reads the brief with `takeBrief()` from `@/lib/brief` (see below).

### PageTitle

```tsx
PageTitle(props: { as?: "h1" | "h2"; eyebrow?: string; title: string; body?: string; actions?: React.ReactNode })
```

The heading block of a screen. The title is an `<h2>`, 28 to 36 px; pass `as="h1"` on a page whose title this block is (the projects page, admin). The size is the same either way. Actions sit on the right and wrap under the text on narrow screens.

```tsx
<PageTitle
  eyebrow={t.overview.eyebrow}
  title={t.overview.title}
  body={t.overview.body}
  actions={
    <button
      type="button"
      className="ui-button ui-button--primary"
      onClick={openExports}
    >
      {t.workspace.export}
    </button>
  }
/>
```

### EmptyState

```tsx
EmptyState(props: { as?: "h2" | "h3"; icon?: React.ReactNode; title: string; body: string; action?: React.ReactNode })
```

For a section with nothing to show, for example a project with no production data in the offline demo. The title is an `<h3>`; pass `as="h2"` when the block sits directly under the page's `<h1>` (the workspace frame of a project without production data), so no heading level is skipped. The size is the same either way. Pass a Lucide icon with no `size`.

```tsx
<EmptyState
  as="h2"
  icon={<FolderOpen />}
  title={t.workspace.emptyTitle}
  body={t.workspace.emptyBody}
  action={
    <Link className="ui-button ui-button--secondary" href={sampleHref}>
      {t.workspace.openSample}
    </Link>
  }
/>
```

### LocaleSwitch

```tsx
LocaleSwitch();
```

A small ghost button that shows `EN` or `TR` and switches to the other language. Its accessible name is `common.changeLanguage` followed by the visible code: "Change language EN" or "Change language TR". The code is part of the name on purpose (WCAG 2.5.3, Label in Name), so match it with `getByRole("button", { name: "Change language" })` and not with `exact: true`. It writes the `synemaze.locale` cookie for a year and refreshes the route, so the choice survives navigation and reloads.

### Brand

```tsx
Brand(props: { href: string; onClick?: () => void })
```

The SyneMaze lockup: the "SM" mark and "SyneMaze / Film Studio", as one link whose accessible name is "SyneMaze Film Studio home" (`common.brand.home`). It is 44 px tall, so it is a touch target on a phone. The landing page and sign-in link it to `/`, the studio sidebar to `/studio` (and passes `onClick` to close the drawer). It is the only brand lockup: do not draw another one.

`BrandLockup(props: { className?: string })` is the same lockup as a picture, not a link, hidden from screen readers: for a place that shows the brand inside another control, such as the Brand kit card in the Asset Bible.

```tsx
<Brand href="/" />
<Brand href="/studio" onClick={close} />
<BrandLockup />
```

## Media

Real stills carry this interface. Every picture on every screen is a `MediaFrame` with a slot name; nothing else puts an image on the page. Styles are in `media.css`; see them all at `/design-system#media`.

```tsx
import { MediaFrame } from "@/components/ui/media-frame";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import { FormatTiles } from "@/components/ui/format-tiles";
import {
  assetSlot,
  media,
  missingSlots,
  projectSlot,
  shotSlot,
  takeTransform,
  takeWindow,
  typeSlot,
  variantMedia,
  type MediaSlot,
  type Take,
} from "@/lib/media";
```

### MediaFrame

```tsx
MediaFrame(props: {
  slot: MediaSlot;
  ratio?: "16/9" | "9/16" | "1/1" | "4/5" | "21/9"; // default "16/9"
  take?: Take;                                       // "a" to "d"; default "a", the still as shot
  badge?: boolean;                                   // default true
  scrim?: boolean;                                   // default false
  bleed?: boolean;                                   // default false: fill the positioned parent
  priority?: boolean;                                // default false: eager and preloaded
  sizes?: string;                                    // default "100vw"
  className?: string;
  decorative?: boolean;                              // default false: see "Decorative or informative"
  children?: React.ReactNode;                        // spans, drawn on the picture at the bottom
})
```

What you get without asking:

- The still fills the frame (`object-fit: cover`) at the ratio you pick, with the `--radius-l` corners and a hairline drawn over the picture. The crop keeps the slot's focal point (`media[slot].focus`) in frame, so a portrait still in a wide frame, or a subject off centre, is not cut away.
- The provenance badge in the top-left corner, taken from the manifest. You never choose its label.
- Alt text from `messages.common.mediaAlt[slot]`. Do not pass your own. With `decorative` the picture is skipped by screen readers instead.
- A gentle shared grade (slightly less saturation, slightly more contrast) so stills from different photographers read as one film. It is off for the legacy keyframes and the daylight stills `project-salt-air`, `loc-coast` and `char-elif`.
- A slow zoom on hover and keyboard focus when the frame sits inside an `<a>` or a `<button>`. A frame that is not part of a control never moves unless its card asks for it (`--ui-media-zoom`). Off under reduced motion.
- A fallback: when the file is missing (`missingSlots`) or fails to load, a quiet gradient takes the picture's place, the badge stays, and screen readers still get the alt text (none when `decorative`). Never a broken-image icon.

The frame is as wide as its parent and takes its height from `ratio`. Other ways to size it, all from your own class on the frame:

- **By height.** Set `height` and `width: auto` in a flex row (the workspace poster beside the project title): the width then follows `ratio`.
- **By its box.** `bleed` makes the frame fill its positioned parent (`position: absolute; inset: 0`) with no corners and no line: a hero still behind copy. To fill a grid cell instead, set `height: 100%; aspect-ratio: auto` (a gallery tile that spans two rows).
- **Another ratio at a breakpoint.** Set `aspect-ratio`.

| Ratio  | Use it for                                                                                      |
| ------ | ----------------------------------------------------------------------------------------------- |
| `16/9` | Shot cards, the production player, timeline and filmstrip thumbnails, project posters in a grid |
| `21/9` | Wide banners. About 150 px tall at 390 px: one line of text on it at most                       |
| `4/5`  | Tall tiles, character and portrait stills                                                       |
| `1/1`  | Square tiles, the 1:1 project (Echo Room)                                                       |
| `9/16` | Vertical: the 9:16 project (Salt Air / 30), social formats                                      |

A media card, title and description over the scrim. Copy this: the whole card is one link, the frame is `decorative` because the title names it, and the children are spans with your classes. The link's name then reads "Salt Air / 30, Social Video, Sample still".

```tsx
<Link className="hm-project" href={`/studio/projects/${project.id}/overview`}>
  <MediaFrame
    slot={projectSlot(project.id)}
    scrim
    decorative
    sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 33vw"
  >
    <span className="hm-project__title">{project.title}</span>
    <span className="hm-project__meta">{project.type}</span>
  </MediaFrame>
</Link>
```

```css
/* home.css. The body is a flex column, so each span is already its own line. */
.hm-project {
  display: block;
  border-radius: var(--radius-l);
  color: var(--text);
}

.hm-project__title {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 600;
  line-height: 1.15;
}

.hm-project__meta {
  font-size: var(--text-sm);
}
```

More uses:

```tsx
// A storyboard card.
<MediaFrame slot={shotSlot(shot.id)} sizes="(max-width: 40rem) 100vw, 33vw" />

// Production: the player shows the chosen variant, the filmstrip all four under one badge.
<MediaFrame {...variantMedia(shot.id, chosenTake)} priority sizes="(max-width: 64rem) 220vw, 136vw" />
<ProvenanceBadge kind={media[variantMedia(shot.id, "a").slot].provenance} />
{(["a", "b", "c", "d"] as const).map((take) => (
  <MediaFrame key={take} {...variantMedia(shot.id, take)} badge={false} sizes="12rem" />
))}

// A full-bleed hero that fills its section instead of keeping a ratio.
<div className="lp-hero__media">
  <MediaFrame slot="variant-b" bleed priority className="lp-hero__still" />
</div>
```

```css
/* landing.css: the box the still fills, behind the copy. */
.lp-hero__media {
  position: absolute;
  inset: 0;
  z-index: -2;
  overflow: hidden;
}
```

**Hooks for area CSS.** Never select inside a frame (`.my-card .ui-media__img`, `.my-card .ui-media::after`): its inner markup is not part of the contract. Set these custom properties instead:

| Property           | Default                                                     | What it is, and how to set it                                                                                                                                                                                  |
| ------------------ | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--ui-media-ring`  | `inset 0 0 0 1px var(--line)`                               | The line drawn over the picture, as a `box-shadow`. Hover: `inset 0 0 0 1px var(--line-strong)`; chosen: `inset 0 0 0 2px var(--accent)`. Set it on the card's own state (`.as-card[aria-pressed="true"]`) |
| `--ui-media-zoom`  | none; `1.04` inside a hovered or focused link or button     | The picture's scale. A card whose link is not around the frame sets `--ui-media-zoom: 1.04` on its own `:hover`. Ignored under reduced motion                                                                |
| `--ui-media-focus` | the slot's `focus`                                          | The crop's focal point (`object-position`), for a screen that needs another crop, per breakpoint if needed. Set it on the frame's own class only. Not on a frame with a `take`: takes frame around the slot's own focus |
| `--ui-media-scrim-depth` | `0%`                                                  | How much more `--bg` the `scrim` lays over its lower half, for text that sits on bright stills (the wizard's type tiles at 390 px use `20%`). Set it on the frame's own class                                    |

```css
/* storyboard.css: the card is the hit area, and the still is not inside the link. */
.sb-card:hover {
  --ui-media-ring: inset 0 0 0 1px var(--line-strong);
  --ui-media-zoom: 1.04;
}

/* landing.css: the provenance panel shows open water, not the slot's centre. */
.lp-provenance__still {
  --ui-media-focus: 50% 0;
}
```

The ring and the zoom inherit, so set them on the card, not on a whole section: every frame inside the element gets them. An animation of the whole still (the landing hero's one-time push-in) goes on the frame's own class, inside `@media (prefers-reduced-motion: no-preference)`, in a wrapper that clips it.

Rules:

- **Children.** They are laid out in a column pinned to the bottom of the frame, padded, in `--text`. The frame is built of `<span>`s so it is valid inside an `<a>` and a `<button>`, which means children must be phrasing content: `<span>`s with your classes, never `<h3>`, `<p>` or `<div>`. Whenever there are children, set `scrim`: it is what keeps white text readable on the pale stills (`loc-coast`, `project-salt-air`, `usecase-drama`'s window). Put nothing interactive in them.
- **A real heading.** When the card needs an `<h3>` (a list a screen-reader user should be able to jump through), put the heading under the frame, not on it, and make the heading's link the card's target: `<article className="hm-card"><MediaFrame slot={…} decorative /><h3 className="hm-card__title"><Link className="hm-card__link" href={…}>{title}</Link></h3></article>`, with `.hm-card { position: relative; }` and `.hm-card__link::after { content: ""; position: absolute; inset: 0; }` so the whole card is clickable. The hover zoom only runs by itself when the frame is inside the link, so set `--ui-media-zoom: 1.04` on `.hm-card:hover` if you want one (see Hooks for area CSS above).
- **Decorative or informative.** Set `decorative` when the same link, button or card already shows a visible title that names what the picture is (format tiles, project and shot cards, asset cards with the asset's name): the picture gets `alt=""` and the fallback is hidden from screen readers, so the name starts with the title. Leave it off when the still is the content (the production player, a gallery, the sign-in still, any picture with no title beside it): screen readers then get the alt text. The provenance badge is read in both cases.
- **`sizes`.** The default `100vw` is never blurry but downloads the largest file. In a grid or a row, pass the real width, as in the examples.
- **`priority`.** Only for the one still that is on screen when the page opens: the landing hero, the sign-in still, the production player. It loads eagerly and is preloaded; every other still loads lazily.
- **`take`.** Only for mock variants of one shot, through `variantMedia(shotId, take)`, which gives the slot and take of Variants A to D. Shot 02A (`shot_3`) has alternate stills: its Variants B to D are `variant-b`, `variant-c` and `variant-d`, as shot. Every other shot shows its own still in four framings: a is the still as shot; b tighter on the middle of the frame, warmer light; c tight on the bottom-left corner, cooler and dimmer; d tight along the top, across from the focal point, harder contrast. `takeWindow(slot, take)` computes the framing and keeps it inside the still, so no edge shows. `media.test.ts` checks that for every slot, and holds any two takes of a shot apart so they read as different set-ups at filmstrip size: their windows' centres at least a quarter of the frame apart, or one window at least 1.6 times as wide as the other. Do not use takes to make one picture look like several unrelated ones.
- **`badge={false}`.** Only when the provenance label is already shown right beside the still, for example one `ProvenanceBadge` above a strip of tiny thumbnails (the timeline's video track, the production filmstrip). A still the product presents as generated media always carries its label; the production player keeps its own badge.
- **Corners.** To change the radius, set `border-radius` from your class. A `bleed` still has none.
- **Lazy images in tests.** Off-screen stills load only when they scroll near, and some sit in sideways scrollers that a test never scrolls. So the all-views check of `naturalWidth > 0` does not scroll: it sets `loading = "eager"` on every `img`, then waits for each one to load or fail.

### ProvenanceBadge

```tsx
ProvenanceBadge(props: { kind: "mock" | "legacy" | "sample"; className?: string })
```

The label that says where a still comes from: an icon and `common.provenance[kind]` ("Mock fixture", "Legacy animatic", "Sample still") on a dark, blurred pill that reads over any picture and on any surface. `MediaFrame` already renders it; use it on its own only where a still has `badge={false}` or in a list of media, such as the sample gallery viewer.

```tsx
<ProvenanceBadge kind={media[slot].provenance} />
```

To place it in your layout (a grid column, a margin), pass your own class: `<ProvenanceBadge kind="mock" className="tl-track__badge" />`. Do not select `.ui-provenance` from area CSS.

### FormatTiles

```tsx
FormatTiles(props: { variant: "landing" | "studio"; href?: string })
```

Four media tiles, one per project type, each a single link with the type's name and description on the still: Film (`usecase-film`), Short Drama (`usecase-drama`), Branded Content (`legacy-01`), Social Video (`usecase-social`). Choosing one saves `{ text: "", type }` with `saveBrief` and opens `href`, by default `/sign-in` (`landing`) or `/studio/new` (`studio`); the landing page passes the same `href` as to its PromptBox. The description is always two lines tall, so the titles of a row line up. `landing` tiles are 4:5, `studio` tiles are square. Their `sizes` is the width the picture is drawn at, not the tile's: a tall tile crops a wide file by its height, so a 16:9 still is about 2.2 tiles wide in a 4:5 tile and 1.8 in a square one. Four across on a wide screen; under 64rem one row that scrolls sideways with the next tile peeking in, so nothing overflows at 390 px. It brings no heading: the section title above it is yours.

```tsx
<section className="lp-formats ui-stack">
  <h2>{t.landing.formatsTitle}</h2>
  <FormatTiles variant="landing" />
</section>
```

After a tile, `hasBrief()` is true and `takeBrief()` returns `{ text: "", type }`, so the wizard opens on that type and keeps the sample production's synopsis as the brief, since the tile carried no text (see The brief below).

### Slots

Every slot, what is in the picture, and where it belongs. Provenance is fixed per slot: `shot-*` and `variant-*` are `Mock fixture`, `legacy-*` are `Legacy animatic`, everything else is `Sample still`.

| Slot                | What it shows                                                           | Use it for                                                                                                   |
| ------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `shot-01a`          | An empty, wet city street at night in fog, amber streetlights           | Shot 01A "Rain frequency" (`shot_1`)                                                                         |
| `shot-01b`          | Rain on window glass at night, blurred city lights behind               | Shot 01B "Signal on glass" (`shot_2`)                                                                        |
| `shot-02a`          | A white lighthouse on a dark hill, beams across a starry sky            | Shot 02A "Lighthouse approach" (`shot_3`); poster of The Lantern Signal; the default for unknown ids         |
| `shot-02b`          | A hand pressing a button on an old audio player, warm low light         | Shot 02B "Second listener" (`shot_4`) and its Variants A to D through `variantMedia`. The file is 16:9       |
| `shot-03a`          | A misty stone path lined with glowing lanterns at dusk                  | Shot 03A "Lantern alignment" (`shot_5`)                                                                      |
| `shot-03b`          | The Milky Way over a dark sea, a tiny figure on a rock arch             | Shot 03B "The horizon returns" (`shot_6`)                                                                    |
| `variant-b`         | A red lighthouse at blue hour, its beams mirrored in still water        | Alternate lighthouse stills of Shot 02A: its Variants B to D in Production, a featured row, a gallery        |
| `variant-c`         | A distant lighthouse beam through near-black fog                        | As `variant-b`. Very dark: its `exposure: 1.4` lifts it so the lantern and beam read in a filmstrip thumbnail |
| `variant-d`         | Looking up a white lighthouse tower against a violet starry sky         | As `variant-b`                                                                                               |
| `char-elif`         | A person in a yellow hooded raincoat, from behind, grey street          | Asset Bible: Elif Kaya. A 2:3 portrait file: best at `4/5` or `9/16`                                         |
| `char-cem`          | A grey-haired man in a dark coat, from behind, looking at a dark sea    | Asset Bible: Cem Arın                                                                                        |
| `loc-coast`         | A pale, misty shoreline of dark boulders                                | Asset Bible: Koru Coast. Pale: always `scrim` under text                                                     |
| `loc-observatory`   | A grey observatory dome under a deep blue starry sky                    | Asset Bible: Hill Observatory                                                                                |
| `prop-recorder`     | A man from behind in headphones beside a boom microphone, autumn colour | Asset Bible: Field Recorder. Shows sound kit, not a handheld recorder                                        |
| `project-salt-air`  | A stormy grey-green sea, waves breaking on the shore, daylight          | Poster of Salt Air / 30. A 2:3 portrait file, bright: `scrim` under text                                     |
| `project-echo-room` | A dim, empty stone attic lit by one small window, a stool               | Poster of Echo Room                                                                                          |
| `usecase-film`      | A camera operator in silhouette, blue and red stage light               | The Film format tile; any "film" use case on the front door                                                  |
| `usecase-drama`     | Black-and-white silhouettes of two men at a bright window               | The Short Drama format tile                                                                                  |
| `usecase-social`    | A raised hand filming a night street on a phone                         | The Social Video format tile                                                                                 |
| `hero-wide`         | A dark teal sea at dusk, one small lit ship on the horizon              | The landing hero behind the prompt box. Dark and grainy; the ship sits at the centre                         |
| `legacy-01`         | A dark blue concept car from behind on a wet plaza at blue hour         | The sample "Eşik / The Threshold", frame 1; the Branded Content format tile                                  |
| `legacy-02`         | A hand holding a tablet of film stills and charts in a car at night     | "Eşik / The Threshold", frame 2                                                                              |
| `legacy-03`         | Two people by a campfire beside a silver caravan at sunset              | "Eşik / The Threshold", frame 3                                                                              |
| `legacy-04`         | A film crew in silhouette on the terrace of a lit villa at dusk         | "Eşik / The Threshold", frame 4                                                                              |
| `legacy-05`         | A person at a control desk facing monitors and a large screen           | "Eşik / The Threshold", frame 5                                                                              |

### Helpers

- `shotSlot(shotId)`: `shot_1` to `shot_6` give `shot-01a`, `shot-01b`, `shot-02a`, `shot-02b`, `shot-03a`, `shot-03b`. Any other id gives `shot-02a`.
- `projectSlot(projectId)`: `project_salt_air` gives `project-salt-air`, `project_echo_room` gives `project-echo-room`. `project_lantern_signal` and any other id give `shot-02a`.
- `typeSlot(type)`: the still of a project type, as the format tiles and the wizard show it: `film` gives `usecase-film`, `short_drama` `usecase-drama`, `branded_content` `legacy-01`, `social_video` `usecase-social`.
- `assetSlot(assetName)`: `Elif Kaya`, `Cem Arın`, `Koru Coast`, `Hill Observatory` and `Field Recorder` give their slot. The Brand Kit entry (`SyneMaze Studio`) and any other name give `null`: render no `MediaFrame` for it; the Asset Bible draws the kit itself (`BrandLockup`, the gold swatch, the safe margin).
- `variantMedia(shotId, take)`: `{ slot, take }` for Variant A to D of a shot (see `take` above). Spread it into `MediaFrame`.
- `takeWindow(slot, take)` and `takeTransform(slot, take)`: the part of the frame a take shows (`{ scale, left, top }`, fractions of the frame) and the CSS transform for it. `MediaFrame` applies the transform; you only need these in a test.
- `media[slot]` is `{ src, provenance, width, height, credit?, focus?, exposure? }`. `exposure` is a brightness factor (default 1) for a still too dark to read small; only `variant-c` has one (1.4). MediaFrame applies it after the grade. Read `provenance` for a standalone badge and `credit` for the credits list. Never put `src` in an `<img>` or a CSS `url()` yourself.
- `focus` is the still's focal point as `"x% y%"`, each between 10 and 90 (`media.test.ts` checks it). It is set where the subject is off centre: `shot-02b` (the hand on the dial), `shot-03b`, `variant-c`, `char-elif`, `loc-coast`, `loc-observatory`, `prop-recorder`, `project-salt-air` and `legacy-01`. Without it the crop is centred. A new still with an off-centre subject gets one.
- `missingSlots` lists slots that have no file (none today). `MediaFrame` shows their fallback without requesting the file.

### Rules for imagery

- A screen names a slot, never a path under `/media`.
- **Which label goes where.** `Mock fixture` on stills standing in for generated shots and variants (`shot-*`, `variant-*`); `Legacy animatic` on the five keyframes (`legacy-*`); `Sample still` on all other stock. The manifest decides it, so the rule holds as long as you use the slot that matches what the screen shows.
- **Credits.** `MediaFrame` shows no credit. The landing footer's media credits dialog lists `media[slot].credit` (author, source, link) for every slot that has one and is not in `missingSlots`: a picture that is not shown gets no credit. The legacy keyframes have none; they are the owner's own material. The full record is `docs/MEDIA_CREDITS.md`.
- **Alt text** comes from `messages.common.mediaAlt`, one line per slot that says what is in the picture. A new slot needs its line there, in English and in Turkish.
- No identifiable faces, no new stills outside the manifest, and the image files are never edited: the look comes from CSS.

## Strings

No UI string is a JSX literal. Each area has a file in `lib/i18n/messages/en/`; fill your own and never edit `en/index.ts`. Demo content (names of people, story beats, notes on fixtures, sponsor placements) belongs in `lib/demo-data.ts`, not in messages, and stays English. Give a demo record an explicit field (`kind`, `status`, `shotId`, `key`, `typeKey`) rather than reading meaning from its wording, and never compare, sort, key or look up anything by a message value: under Turkish the wording changes. To list projects for a role, use `visibleProjects(role)` from there; it filters lists only, and each project page still checks access on the server.

`lib/demo-data.ts` holds plain records and imports no package, because client components import it. A value computed with `@synemaze/core`, `media` or `providers` (the export manifest, the sponsor geometry, the video adapter's capabilities) is in `lib/demo-server.ts`, which is server only: the project page passes it to the section as a prop.

```ts
// lib/i18n/messages/en/home.ts
export const home = {
  title: "What are you making today?",
  shots: (count: number) => `${count} shots`,
};
```

```tsx
// Client component
import { useT } from "@/lib/i18n/client";
const t = useT();
<h1>{t.home.title}</h1>;

// Server component
import { getT } from "@/lib/i18n/server";
const t = await getT();
```

A message may be a function, for interpolation and plurals. Keep the values to strings, arrays, objects and functions: Turkish has to match the same shape key for key, and `i18n.test.ts` checks that it does. Every new string goes in both `en/<area>.ts` and `tr/<area>.ts`.

Each file exports a constant named after its area (`home`, `signIn`, `storyboard`), with one exception: `en/exports.ts` exports `exportsMessages`, because `exports` is the module binding in CommonJS. Keep that name. The key is unchanged, so you still read `t.exports`.

`messages.common` already holds: `provenance.mock` ("Mock fixture"), `provenance.legacy` ("Legacy animatic"), `provenance.sample` ("Sample still"), `reviewerLocked` ("Reviewers can comment and approve."), `changeLanguage`, `skipToContent`, `brand.{mark,name,product,home}` (the Brand lockup), `projectTypes.{film,short_drama,branded_content,social_video}.{label,desc}`, `prompt.*`, and `mediaAlt`.

Other exports: `useLocale()` gives `{ locale, setLocale }` on the client; `getLocale()` on the server; `parseLocale` and `LOCALE_COOKIE` come from `@/lib/i18n`; the locales are the keys of `messages`.

## The brief

```ts
import {
  PROJECT_TYPES,
  BRIEF_MAX,
  normalizeBrief,
  saveBrief,
  takeBrief,
  hasBrief,
  type Brief,
  type ProjectType,
} from "@/lib/brief";
```

- `normalizeBrief(text, type)` is for what a person typed: it trims, cuts to 600 characters, turns an unknown type into `"branded_content"`, and returns `null` for empty text. The prompt box uses it, so an empty prompt never starts a project.
- `saveBrief(brief)` writes it to `sessionStorage`.
- `takeBrief()` reads the stored brief and removes it. It validates what it reads the same way, with one difference: a brief with a known type and no text comes back as `{ text: "", type }`, because that is what a format tile stores. Anything else that cannot be used (broken JSON, text that is not a string, no text and an unknown type) gives `null`.
- `hasBrief()` only looks. It is true exactly when `takeBrief()` would return a brief.
- None of them throws, on the server or when storage is blocked.

`takeBrief()` is a destructive read, and React StrictMode runs every effect twice in development: the first run gets the brief, the second gets `null`. So never store its result unconditionally. Take it in an effect and set state only when there is something:

```tsx
const [brief, setBrief] = useState<Brief | null>(null);

useEffect(() => {
  const stored = takeBrief();
  if (stored) setBrief(stored); // setBrief(takeBrief()) would wipe it on the second run
}, []);
```

Do not call it during render either: it reads `sessionStorage`, which the server does not have, so the first client render would not match the server's. A page that only needs to know whether to redirect uses `hasBrief()` and leaves the brief for the wizard to take.

## Rules every screen must meet

- Text is 13 px or larger and at least 4.5:1. The tokens guarantee that if you use them.
- At 390 px there is no horizontal scroll, and primary controls are at least 44 px in their smaller dimension.
- Every icon-only button has `aria-label`; every field has a label; nothing interactive is nested in a link.
- Status has an icon and a word. Fixtures are labelled: `Mock fixture`, `Legacy animatic`, `Sample still`.
- No claim the product cannot back: no customers, testimonials, totals, prices, or wording that says a fixture was generated.
- No dead control.

## Checking your work

```bash
pnpm check:ui                                             # the whole app
pnpm check:ui --only "apps/web/components/workspace/**"   # your files only
pnpm check:ui --only "apps/web/components/landing.tsx" --only "apps/web/app/sign-in/**"   # several globs
```

`scripts/check-ui.mjs` exits non-zero and lists the offenders when a `<button>` has none of `onClick`, `type="submit"`, `disabled`, `formAction`, or when a static class in a `className` is defined in no file under `app/styles/` (a typo, or a class whose last rule was removed). The whole app passes it: `pnpm check:ui` with no `--only` exits 0, and must keep doing so.

`--only` takes a glob relative to the repo root and may be repeated; a file is checked when any glob matches it. `**` crosses folders and `*` stays inside one. The run prints how many files each glob matches. A glob that matches no `.tsx` file is an error, not a pass, so a mistyped path cannot go green.

| Exit code | Meaning                                                                               |
| --------- | ------------------------------------------------------------------------------------- |
| 0         | Every checked file is clean                                                           |
| 1         | Problems found; they are listed                                                       |
| 2         | Bad arguments: an unknown flag, `--only` with no glob, or a glob that matches nothing |

E2e specs share `open`, `signIn` (it signs out first), `waitForHydration`, `tabTo`, `overflows`, `expectNoOverflow` and `expectRealStills` from `apps/web/e2e/helpers.ts`; use them rather than writing your own.

The preview in `app/design-system/` is checked for classes (its own `design-system.css` counts there) and exempt from the button rule, because it shows controls only to be looked at.

One note on screenshots: Playwright's WebKit build on Windows (the `mobile` e2e project) draws every weight of a variable font the same, so headings look too heavy and labels too light there. Layout is unaffected. Judge type from Chromium or a real Safari.
