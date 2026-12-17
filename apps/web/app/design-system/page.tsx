import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  CircleAlert,
  CircleCheck,
  Download,
  Film,
  FolderOpen,
  Info,
  Plus,
  Search,
  Settings,
  TriangleAlert,
} from "lucide-react";
import { contrastRatio, designTokens, type DesignToken } from "@synemaze/ui";
import { EmptyState } from "@/components/ui/empty-state";
import { FormatTiles } from "@/components/ui/format-tiles";
import { LocaleSwitch } from "@/components/ui/locale-switch";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import { PromptBox } from "@/components/ui/prompt-box";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import "./design-system.css";

// Dev-only preview of the design system. Not product UI: its strings are literals, and
// scripts/check-ui.mjs checks its classes but not its buttons, which are here to be looked at.
export const metadata: Metadata = { title: "Design system" };

const SURFACES = ["--bg", "--surface-1", "--surface-2", "--surface-3"] as const;
const TEXTS = [
  ["--text", "Titles and body copy"],
  ["--text-2", "Supporting copy, labels"],
  ["--text-3", "Placeholders, the quietest text allowed"],
] as const;
const ACCENTS = [
  ["--accent", "Primary action, active state, focus"],
  ["--accent-strong", "Hover of the primary action"],
  ["--accent-ink", "Text and icons on gold"],
  ["--accent-soft", "Fill behind an active item"],
] as const;
const STATUSES = [
  ["--ok", "Approved", CircleCheck],
  ["--warn", "Needs review", TriangleAlert],
  ["--err", "Failed", CircleAlert],
  ["--info", "Mock fixture", Info],
] as const;
const TYPE_SCALE = [
  ["--text-5xl", "40 to 64", "display", "Start with a sentence."],
  ["--text-4xl", "48", "display", "Finish with a production."],
  ["--text-3xl", "36", "display", "The whole film, at a glance."],
  ["--text-2xl", "28", "display", "Give the story a clear starting point."],
  ["--text-xl", "22", "display", "Shot 02B · Second listener"],
  ["--text-lg", "18", "display", "Card title, lead paragraph"],
  [
    "--text-md",
    "16",
    "body",
    "Body copy. A young sound recordist follows a lantern signal across a rain-soaked coast.",
  ],
  ["--text-sm", "14", "body", "Controls, labels and supporting copy."],
  ["--text-xs", "13", "body", "The smallest size: captions and badges."],
] as const;
const RADII = [
  "--radius-s",
  "--radius-m",
  "--radius-l",
  "--radius-xl",
  "--radius-pill",
] as const;
const SPACES = [
  "--space-1",
  "--space-2",
  "--space-3",
  "--space-4",
  "--space-5",
  "--space-6",
  "--space-7",
  "--space-8",
  "--space-9",
  "--space-10",
] as const;

const MOTION_AND_LAYOUT = [
  ["--ease", "Every transition and animation"],
  ["--dur-1", "Hover, press and colour changes"],
  ["--dur-2", "Things that move or appear: panels, backdrops"],
  ["--page-max", "The widest the page content grows (ui-container)"],
  ["--gutter", "Page side padding: 16 px at 390, 56 px at 1440"],
] as const;
const FIELD_STATES = ["default", "focused", "invalid", "disabled"] as const;

// The class and attributes that put a field in one of the four states.
const fieldState = (state: (typeof FIELD_STATES)[number], base: string) => ({
  className: state === "focused" ? `${base} ui-ds-focus` : base,
  "aria-invalid": state === "invalid" ? true : undefined,
  disabled: state === "disabled",
  title: state === "disabled" ? "Not available in the offline demo" : undefined,
});

const cssVar = (token: DesignToken) => `var(${token})`;
const ratio = (token: DesignToken, on: DesignToken) =>
  `${contrastRatio(designTokens[token], designTokens[on]).toFixed(1)}:1`;

function Section(props: {
  id?: string;
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section id={props.id} className="ui-ds-section">
      <header className="ui-ds-section__head">
        <h2>{props.title}</h2>
        <p className="ui-ds-note">{props.note}</p>
      </header>
      {props.children}
    </section>
  );
}

function Demo(props: { label: string; children: React.ReactNode }) {
  return (
    <div className="ui-ds-demo">
      <p className="ui-ds-label">{props.label}</p>
      {props.children}
    </div>
  );
}

function FieldError(props: { children: React.ReactNode }) {
  return (
    <span className="ui-field__error">
      <CircleAlert aria-hidden="true" />
      {props.children}
    </span>
  );
}

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main id="main" className="ui-container ui-ds">
      <header className="ui-ds-top">
        <div className="ui-stack">
          <p className="ui-eyebrow">
            Dev preview · not linked from the product
          </p>
          <h1>SyneMaze design system</h1>
          <p className="ui-ds-lead">
            Neutral near-black surfaces, one warm gold accent, two typefaces.
            Stills supply the colour; the interface stays out of their way.
          </p>
        </div>
        <LocaleSwitch />
      </header>

      <Section
        title="PromptBox"
        note="Where a film starts. It takes a brief and a type and opens a project; it does not generate."
      >
        <Demo label='variant="landing": floats over the hero still (a plain glow stands in for it here)'>
          <div className="ui-ds-hero">
            <PromptBox variant="landing" />
          </div>
        </Demo>
        <Demo label='variant="studio": on the studio home'>
          <div className="ui-ds-narrow">
            <PromptBox variant="studio" />
          </div>
        </Demo>
      </Section>

      <Section
        id="media"
        title="Media"
        note="MediaFrame shows every still: fixed ratio, cover crop, a hairline, the provenance badge, and a quiet gradient when a file fails. FormatTiles is four of them as links."
      >
        <Demo label='ratio="21/9" with scrim and one line of text, priority'>
          <MediaFrame slot="hero-wide" ratio="21/9" scrim priority>
            <span className="ui-ds-media-title">The Lantern Signal</span>
          </MediaFrame>
        </Demo>
        <div className="ui-ds-media-ratios">
          <Demo label='"16/9", the default · shot-02a · Mock fixture'>
            <MediaFrame
              slot="shot-02a"
              sizes="(max-width: 40rem) 100vw, 40vw"
            />
          </Demo>
          <Demo label='"4/5" · char-elif · Sample still'>
            <MediaFrame
              slot="char-elif"
              ratio="4/5"
              sizes="(max-width: 40rem) 100vw, 20vw"
            />
          </Demo>
          <Demo label='"1/1" · legacy-03 · Legacy animatic'>
            <MediaFrame
              slot="legacy-03"
              ratio="1/1"
              sizes="(max-width: 40rem) 100vw, 20vw"
            />
          </Demo>
          <Demo label='"9/16" · project-salt-air'>
            <MediaFrame
              slot="project-salt-air"
              ratio="9/16"
              sizes="(max-width: 40rem) 100vw, 15vw"
            />
          </Demo>
        </div>
        <div className="ui-ds-pair">
          <Demo label="loc-coast, no scrim, no children">
            <MediaFrame
              slot="loc-coast"
              sizes="(max-width: 40rem) 100vw, 50vw"
            />
          </Demo>
          <Demo label="A media card: one link, a decorative frame with scrim, span children. White text holds on the palest still.">
            <a className="ui-ds-media-card" href="#media">
              <MediaFrame
                slot="loc-coast"
                scrim
                decorative
                sizes="(max-width: 40rem) 100vw, 50vw"
              >
                <span className="ui-ds-media-title">Koru Coast</span>
                <span className="ui-ds-media-body">
                  Rock coast before dawn: mist, black basalt and a directional
                  beacon.
                </span>
              </MediaFrame>
            </a>
          </Demo>
        </div>
        <Demo label='take="a" to "d" at filmstrip size: shot-02b as Variants A to D of Shot 02B. Same still, reframed (b tighter on the middle, c the bottom-left corner, d along the top) and regraded.'>
          <div className="ui-ds-media-takes">
            {(["a", "b", "c", "d"] as const).map((take) => (
              <div key={take} className="ui-ds-demo">
                <MediaFrame
                  slot="shot-02b"
                  take={take}
                  sizes="(max-width: 40rem) 50vw, 13.75rem"
                />
                <p className="ui-ds-label">Variant {take.toUpperCase()}</p>
              </div>
            ))}
          </div>
        </Demo>
        <div className="ui-ds-pair">
          <Demo label="Fallback: the file is missing or fails to load. The badge stays; no credit is shown.">
            {/* The markup MediaFrame renders on an image error, written out so the state is visible. */}
            <span className="ui-media ui-media--fallback">
              <span
                className="ui-media__img"
                role="img"
                aria-label="A hand pressing a button on the front panel of an old audio player, in warm low light."
              />
              <span className="ui-media__badge">
                <ProvenanceBadge kind="mock" />
              </span>
            </span>
          </Demo>
          <Demo label="ProvenanceBadge: mock, legacy, sample. Readable on a surface and over a still.">
            <div className="ui-ds-media-badges">
              <div className="ui-row">
                <ProvenanceBadge kind="mock" />
                <ProvenanceBadge kind="legacy" />
                <ProvenanceBadge kind="sample" />
              </div>
              <MediaFrame
                slot="project-salt-air"
                ratio="21/9"
                badge={false}
                sizes="(max-width: 40rem) 100vw, 50vw"
              >
                <span className="ui-row">
                  <ProvenanceBadge kind="mock" />
                  <ProvenanceBadge kind="legacy" />
                  <ProvenanceBadge kind="sample" />
                </span>
              </MediaFrame>
            </div>
          </Demo>
        </div>
        <Demo label='FormatTiles variant="landing": four 4:5 tiles, each one link to /sign-in. A sideways row under 64rem.'>
          <FormatTiles variant="landing" />
        </Demo>
        <Demo label='FormatTiles variant="studio": square tiles, each one link to /studio/new.'>
          <FormatTiles variant="studio" />
        </Demo>
      </Section>

      <Section
        title="Surfaces and lines"
        note="Four steps, lighter means higher. Hairlines are translucent so they hold on every step and over a still."
      >
        <div className="ui-ds-elevation">
          {SURFACES.map((token) => (
            <div
              key={token}
              className="ui-ds-elevation__step"
              style={{ background: cssVar(token) }}
            >
              <code>{token}</code>
              <span>{designTokens[token]}</span>
              <div className="ui-ds-elevation__lines">
                <span className="ui-ds-line">--line</span>
                <span className="ui-ds-line ui-ds-line--strong">
                  --line-strong
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Text"
        note="Three steps and no more. Each is measured on --surface-3, the lightest surface, so it passes everywhere."
      >
        <div className="ui-ds-texts">
          {TEXTS.map(([token, use]) => (
            <div key={token} className="ui-ds-text">
              <p
                className="ui-ds-text__sample"
                style={{ color: cssVar(token) }}
              >
                The lantern signal
              </p>
              <p style={{ color: cssVar(token) }}>{use}</p>
              <p className="ui-ds-text__meta">
                <code>{token}</code>
                <span>{designTokens[token]}</span>
                <span className="ui-badge ui-badge--ok">
                  <Check aria-hidden="true" />
                  {ratio(token, "--surface-3")}
                </span>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Accent and status"
        note="Gold marks the primary action, the active state and focus. Status colours always travel with an icon and a word."
      >
        <div className="ui-ds-swatches">
          {ACCENTS.map(([token, use]) => (
            <div key={token} className="ui-ds-swatch">
              <span
                className="ui-ds-swatch__chip"
                style={{ background: cssVar(token) }}
              />
              <code>{token}</code>
              <span className="ui-ds-note">{use}</span>
            </div>
          ))}
        </div>
        <div className="ui-ds-swatches">
          {STATUSES.map(([token, word, Icon]) => (
            <div key={token} className="ui-ds-swatch">
              <span
                className="ui-ds-swatch__chip"
                style={{ background: cssVar(token) }}
              />
              <code>{token}</code>
              {/* "--ok" appended to "ui-badge" gives the modifier class. */}
              <span className={`ui-badge ui-badge${token}`}>
                <Icon aria-hidden="true" />
                {word}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Type"
        note="Bricolage Grotesque for display, Hanken Grotesk for text, the system monospace for timecodes. Nothing is set below 13 px."
      >
        <div className="ui-ds-faces">
          <div className="ui-card">
            <p className="ui-ds-label">--font-display · Bricolage Grotesque</p>
            <p className="ui-ds-face ui-ds-face--display">
              Işığın izinde şafak, gölge, çığlık
            </p>
            <p className="ui-ds-note">
              ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ abcçdefgğhıijklmnoöprsştuüvyz
              0123456789
            </p>
          </div>
          <div className="ui-card">
            <p className="ui-ds-label">--font-body · Hanken Grotesk</p>
            <p className="ui-ds-face">
              Elif, fırtınanın içine gizlenmiş bir sesi kaydeder ve İstanbul’dan
              ayrılır.
            </p>
            <p className="ui-ds-note">
              ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ abcçdefgğhıijklmnoöprsştuüvyz
              0123456789
            </p>
          </div>
          <div className="ui-card">
            <p className="ui-ds-label">--font-mono · system monospace</p>
            <p className="ui-ds-face ui-ds-face--mono">
              00:02:18 / 00:06:00 · shot_4
            </p>
            <p className="ui-ds-note">
              Timecodes, ids and code. No web font is loaded for it:{" "}
              {designTokens["--font-mono"]}
            </p>
          </div>
        </div>
        <div className="ui-ds-scale">
          {TYPE_SCALE.map(([token, px, face, sample]) => (
            <div key={token} className="ui-ds-scale__row">
              <p className="ui-ds-scale__meta">
                <code>{token}</code>
                <span>{px} px</span>
              </p>
              <p
                className={
                  face === "display"
                    ? "ui-ds-scale__sample ui-ds-scale__sample--display"
                    : "ui-ds-scale__sample"
                }
                style={{ fontSize: cssVar(token) }}
              >
                {sample}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Shape, space, depth and motion"
        note="Radii 8, 12, 16 and 24. Spacing on a 4 px base. Two shadows. Motion runs 150 or 250 ms on one curve and is off under reduced motion. The page stops at 1440 px with a fluid gutter."
      >
        <div className="ui-ds-shapes">
          {RADII.map((token) => (
            <div key={token} className="ui-ds-shape">
              <span
                className="ui-ds-shape__box"
                style={{ borderRadius: cssVar(token) }}
              />
              <code>{token}</code>
              <span className="ui-ds-note">{designTokens[token]}</span>
            </div>
          ))}
          {(["--shadow-1", "--shadow-2"] as const).map((token) => (
            <div key={token} className="ui-ds-shape">
              <span
                className="ui-ds-shape__box ui-ds-shape__box--raised"
                style={{ boxShadow: cssVar(token) }}
              />
              <code>{token}</code>
              <span className="ui-ds-note">
                {token === "--shadow-1"
                  ? "Cards, menus"
                  : "Prompt box, dialogs"}
              </span>
            </div>
          ))}
        </div>
        <div className="ui-ds-spaces">
          {SPACES.map((token) => (
            <div key={token} className="ui-ds-space">
              <span
                className="ui-ds-space__bar"
                style={{ width: cssVar(token) }}
              />
              <code>{token}</code>
              <span className="ui-ds-note">{designTokens[token]}</span>
            </div>
          ))}
        </div>
        <div className="ui-ds-rows">
          {MOTION_AND_LAYOUT.map(([token, use]) => (
            <div key={token} className="ui-ds-row">
              <code>{token}</code>
              <span>{designTokens[token]}</span>
              <span className="ui-ds-note">{use}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Buttons"
        note="One primary per screen. Hover and focus are forced here so every state is visible at once."
      >
        <div className="ui-ds-states">
          <span />
          <p className="ui-ds-label">Default</p>
          <p className="ui-ds-label">Hover</p>
          <p className="ui-ds-label">Focus</p>
          <p className="ui-ds-label">Disabled</p>

          <p className="ui-ds-label">--primary</p>
          <button className="ui-button ui-button--primary">
            Generate variant
          </button>
          <button className="ui-button ui-button--primary ui-ds-hover">
            Generate variant
          </button>
          <button className="ui-button ui-button--primary ui-ds-focus">
            Generate variant
          </button>
          <button
            className="ui-button ui-button--primary"
            disabled
            title="Not available in the offline demo"
          >
            Generate variant
          </button>

          <p className="ui-ds-label">--secondary</p>
          <button className="ui-button ui-button--secondary">
            <Download aria-hidden="true" />
            Export
          </button>
          <button className="ui-button ui-button--secondary ui-ds-hover">
            <Download aria-hidden="true" />
            Export
          </button>
          <button className="ui-button ui-button--secondary ui-ds-focus">
            <Download aria-hidden="true" />
            Export
          </button>
          <button
            className="ui-button ui-button--secondary"
            disabled
            title="Not available in the offline demo"
          >
            <Download aria-hidden="true" />
            Export
          </button>

          <p className="ui-ds-label">--ghost</p>
          <button className="ui-button ui-button--ghost">Cancel</button>
          <button className="ui-button ui-button--ghost ui-ds-hover">
            Cancel
          </button>
          <button className="ui-button ui-button--ghost ui-ds-focus">
            Cancel
          </button>
          <button
            className="ui-button ui-button--ghost"
            disabled
            title="Not available in the offline demo"
          >
            Cancel
          </button>
        </div>
        <div className="ui-ds-pair">
          <Demo label="--sm, for toolbars and cards. Grows to 44 px on touch.">
            <div className="ui-row">
              <button className="ui-button ui-button--primary ui-button--sm">
                <Plus aria-hidden="true" />
                New project
              </button>
              <button className="ui-button ui-button--secondary ui-button--sm">
                Open review
              </button>
              <button className="ui-button ui-button--ghost ui-button--sm">
                Dismiss
              </button>
            </div>
          </Demo>
          <Demo label="--icon, always with an aria-label">
            <div className="ui-row">
              <button
                className="ui-button ui-button--primary ui-button--icon"
                aria-label="Continue"
              >
                <ArrowRight aria-hidden="true" />
              </button>
              <button
                className="ui-button ui-button--secondary ui-button--icon"
                aria-label="Search"
              >
                <Search aria-hidden="true" />
              </button>
              <button
                className="ui-button ui-button--ghost ui-button--icon"
                aria-label="Settings"
              >
                <Settings aria-hidden="true" />
              </button>
              <button
                className="ui-button ui-button--secondary ui-button--icon ui-button--sm"
                aria-label="Add"
              >
                <Plus aria-hidden="true" />
              </button>
              <button
                className="ui-button ui-button--ghost ui-button--icon ui-button--sm"
                aria-label="Settings"
              >
                <Settings aria-hidden="true" />
              </button>
            </div>
          </Demo>
        </div>
      </Section>

      <Section
        title="Chips, badges and tabs"
        note="A chip filters or fills. A badge labels. Tabs switch views and scroll sideways when they run out of room."
      >
        <div className="ui-ds-pair">
          <Demo label='ui-chip: default, hover, aria-pressed="true", focus, disabled'>
            <div className="ui-row">
              <button className="ui-chip">All</button>
              <button className="ui-chip ui-ds-hover">Samples</button>
              <button className="ui-chip" aria-pressed="true">
                <Film aria-hidden="true" />
                Short drama
              </button>
              <button className="ui-chip ui-ds-focus">Branded</button>
              <button
                className="ui-chip"
                disabled
                title="Not available in the offline demo"
              >
                Social
              </button>
            </div>
          </Demo>
          <Demo label="ui-badge: neutral, --ok, --warn, --err, --info">
            <div className="ui-row">
              <span className="ui-badge">16:9 · 24 fps</span>
              <span className="ui-badge ui-badge--ok">
                <CircleCheck aria-hidden="true" />
                Approved
              </span>
              <span className="ui-badge ui-badge--warn">
                <TriangleAlert aria-hidden="true" />
                Needs review
              </span>
              <span className="ui-badge ui-badge--err">
                <CircleAlert aria-hidden="true" />
                Failed
              </span>
              <span className="ui-badge ui-badge--info">
                <Info aria-hidden="true" />
                Mock fixture
              </span>
            </div>
          </Demo>
        </div>
        <Demo label="ui-tabs and ui-tab: --active, default, hover, focus, disabled">
          <div className="ui-tabs" role="tablist" aria-label="Workspace">
            <button
              className="ui-tab ui-tab--active"
              role="tab"
              aria-selected="true"
            >
              Overview
            </button>
            <button className="ui-tab" role="tab" aria-selected="false">
              Story
            </button>
            <button
              className="ui-tab ui-ds-hover"
              role="tab"
              aria-selected="false"
            >
              Storyboard
            </button>
            <button
              className="ui-tab ui-ds-focus"
              role="tab"
              aria-selected="false"
            >
              <Film aria-hidden="true" />
              Production
            </button>
            <button className="ui-tab" role="tab" aria-selected="false">
              Timeline
            </button>
            <button
              className="ui-tab"
              role="tab"
              aria-selected="false"
              disabled
              title="Not available in the offline demo"
            >
              Sponsor Lab
            </button>
          </div>
        </Demo>
      </Section>

      <Section
        title="Form fields"
        note="Every field sits in a ui-field with a visible label. Each control is shown default, focused, invalid and disabled. Field text is 16 px so iOS does not zoom on focus."
      >
        <div className="ui-ds-fields">
          {FIELD_STATES.map((state) => (
            <label key={state} className="ui-field">
              <span className="ui-field__label">ui-input, {state}</span>
              <input
                {...fieldState(state, "ui-input")}
                placeholder="The Lantern Signal"
                defaultValue={
                  state === "default" ? "" : "A signal on the coast"
                }
              />
              {state === "default" && (
                <span className="ui-field__hint">Shown on every export.</span>
              )}
              {state === "invalid" && (
                <FieldError>Keep it under 60 characters.</FieldError>
              )}
            </label>
          ))}
          {FIELD_STATES.map((state) => (
            <label key={state} className="ui-field">
              <span className="ui-field__label">ui-select, {state}</span>
              <select {...fieldState(state, "ui-select")} defaultValue="16:9">
                <option>16:9</option>
                <option>9:16</option>
                <option>1:1</option>
              </select>
              {state === "invalid" && (
                <FieldError>This provider cannot render 16:9.</FieldError>
              )}
            </label>
          ))}
          {FIELD_STATES.map((state) => (
            <label key={state} className="ui-field">
              <span className="ui-field__label">ui-textarea, {state}</span>
              <textarea
                {...fieldState(state, "ui-textarea")}
                defaultValue="A young sound recordist follows a mysterious lantern signal across a rain-soaked coast."
              />
              {state === "invalid" && (
                <FieldError>Say where the story ends.</FieldError>
              )}
            </label>
          ))}
        </div>
      </Section>

      <Section
        title="Cards, progress and layout"
        note="ui-grid lays cards out and fills the width. A card that is a link reacts as one piece."
      >
        <div className="ui-grid">
          <article className="ui-card ui-stack">
            <p className="ui-eyebrow">ui-eyebrow</p>
            <h3>ui-card</h3>
            <p className="ui-ds-note">
              On --surface-1 with a hairline and a 16 px radius. The eyebrow
              above is the one place for uppercase.
            </p>
          </article>
          <a className="ui-card ui-stack ui-ds-hover" href="#main">
            <h3>Card as a link</h3>
            <p className="ui-ds-note">
              Shown in its hover state. The whole card is the target, so nothing
              interactive sits inside it.
            </p>
          </a>
          <article className="ui-card ui-stack">
            <h3>ui-progress</h3>
            <div className="ui-stack">
              <progress
                className="ui-progress"
                value={74}
                max={100}
                aria-label="Workflow progress"
              />
              <p className="ui-ds-note">74% · neutral by default</p>
              <progress
                className="ui-progress ui-ds-running"
                value={38}
                max={100}
                aria-label="Export progress"
              />
              <p className="ui-ds-note">38% · gold for the one running job</p>
            </div>
          </article>
          <article className="ui-card ui-stack">
            <h3>ui-backdrop</h3>
            <div className="ui-ds-stage">
              <span className="ui-backdrop" />
              <span className="ui-ds-stage__panel">Drawer</span>
            </div>
            <p className="ui-ds-note">
              Fixed and full-screen in use; boxed here to show it.
            </p>
          </article>
        </div>
        <p className="ui-ds-note">
          Also in the system: <code>ui-container</code> (this page),{" "}
          <code>ui-stack</code>, <code>ui-row</code>,{" "}
          <code>ui-visually-hidden</code> and <code>ui-skip-link</code> (press
          Tab on a fresh page load).
        </p>
      </Section>

      <Section
        title="PageTitle and EmptyState"
        note="The heading block of a screen, and the honest answer when there is nothing to show."
      >
        <div className="ui-card">
          <PageTitle
            eyebrow="Overview"
            title="The whole film, at a glance."
            body="Story, shots, review and exports for The Lantern Signal, with every fixture labelled as a fixture."
            actions={
              <>
                <button className="ui-button ui-button--secondary">
                  Open review
                </button>
                <button className="ui-button ui-button--primary">
                  <Download aria-hidden="true" />
                  Export
                </button>
              </>
            }
          />
        </div>
        <EmptyState
          icon={<FolderOpen />}
          title="No production data in the offline demo"
          body="This project has a title and a poster only. Open the full sample to see a complete production."
          action={
            <button className="ui-button ui-button--secondary">
              Open The Lantern Signal
            </button>
          }
        />
      </Section>
    </main>
  );
}
