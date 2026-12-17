"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  FlaskConical,
  LoaderCircle,
  Plus,
  RefreshCw,
  WandSparkles,
} from "lucide-react";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import {
  DEMO_LANG,
  demoProject,
  generatedVariantNote,
  initialShots,
  jobs as seededJobs,
  variants as seededVariants,
} from "@/lib/demo-data";
import type { WorkspaceData } from "@/lib/demo-server";
import { useT } from "@/lib/i18n/client";
import { media, variantMedia, type Take } from "@/lib/media";

type Shot = (typeof initialShots)[number];
type Capabilities = WorkspaceData["videoCapabilities"];
type Ratio = Capabilities["aspectRatios"][number];
type Variant = (typeof seededVariants)[number] & { take: Take };
// time: null is "now", so it follows the language like every other label.
type Job = Omit<(typeof seededJobs)[number], "cost" | "time"> & {
  time: string | null;
};

const codeOf = (shotId: string) =>
  initialShots.find((item) => item.id === shotId)?.code ?? "";

const TAKES: readonly Take[] = ["a", "b", "c", "d"];
const DEFAULT_SHOT = "shot_4";
const GENERATE_CONTROLS = ["pr-generate", "pr-generate-slot"];

// readOnly: a reviewer sees the shot but cannot generate or retry (UI only; nothing is stored).
// capabilities: what the local mock video adapter declares, read on the server.
export function Production({
  readOnly,
  capabilities,
}: {
  readOnly: boolean;
  capabilities: Capabilities;
}) {
  const requested = useSearchParams().get("shot");
  const shot =
    initialShots.find((item) => item.id === requested) ??
    initialShots.find((item) => item.id === DEFAULT_SHOT)!;
  // Keyed, so variants and jobs start fresh when the shot changes.
  return (
    <ShotEditor
      key={shot.id}
      shot={shot}
      readOnly={readOnly}
      caps={capabilities}
    />
  );
}

function ShotEditor({
  shot,
  readOnly,
  caps,
}: {
  shot: Shot;
  readOnly: boolean;
  caps: Capabilities;
}) {
  const t = useT();
  const m = t.production;
  const locked = t.common.reviewerLocked;
  const index = initialShots.indexOf(shot);
  const previous = initialShots[index - 1];
  const next = initialShots[index + 1];
  const durations = caps.durationsSeconds ?? [];
  // shortcut: pairs each ratio with the resolution at the same position, as the adapter lists
  // them ("1280x720" for 16:9); match by shape if an adapter ever orders them differently.
  const resolutionOf = (ratio: Ratio) =>
    caps.resolutions[caps.aspectRatios.indexOf(ratio)]?.replace("x", "×") ?? "";

  const [variants, setVariants] = useState<Variant[]>(() =>
    seededVariants.map((variant, i) => ({ ...variant, take: TAKES[i]! })),
  );
  const [selectedId, setSelectedId] = useState(variants[0]!.id);
  const [approvedId, setApprovedId] = useState(variants[0]!.id);
  const [freshId, setFreshId] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [jobs, setJobs] = useState<Job[]>(seededJobs);
  const [retried, setRetried] = useState<number | null>(null);
  const [tab, setTab] = useState<"generate" | "jobs">("generate");
  const [ratio, setRatio] = useState<Ratio>(caps.aspectRatios[0]!);
  const [duration, setDuration] = useState(
    durations.find((value) => value >= shot.duration) ??
      durations.at(-1) ??
      shot.duration,
  );
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // When the control that had focus goes away, focus moves here after the next render. It
  // does not scroll smoothly (html is scroll-behavior: smooth): on a phone the page would
  // glide away under the user's thumb a second after the tap. Out of view, it jumps there.
  const focusAfter = useRef<string | null>(null);
  useEffect(() => {
    if (!focusAfter.current) return;
    const target = document.getElementById(focusAfter.current);
    focusAfter.current = null;
    if (!target) return;
    target.focus({ preventScroll: true });
    const box = target.getBoundingClientRect();
    if (box.top < 0 || box.bottom > window.innerHeight)
      target.scrollIntoView({ block: "nearest", behavior: "instant" });
  });

  // The label comes from the take letter: take d is "Variant D".
  const labelOf = (variant: Variant) =>
    m.variantLabel(variant.take.toUpperCase());
  const current = variants.find((item) => item.id === selectedId)!;
  const player = variantMedia(shot.id, current.take);
  const full = variants.length >= TAKES.length;
  const failed = jobs.find(
    (job) => job.state === "Failed" && job.shotId === shot.id,
  );

  function generate() {
    if (generating || full || readOnly) return;
    const take = TAKES[variants.length]!;
    const jobId = `job_${shot.id}_${take}`;
    setGenerating(true);
    setAnnouncement(m.announce.generating);
    setJobs((list) => [
      {
        id: jobId,
        shotId: shot.id,
        kind: "video",
        // The seeded video jobs name the local fixture that ran them.
        provider: seededJobs[0]!.provider,
        state: "Running",
        attempts: 1,
        time: null,
      },
      ...list,
    ]);
    timer.current = window.setTimeout(() => {
      const variant: Variant = {
        ...seededVariants[0]!,
        id: `variant_${take}`,
        note: generatedVariantNote,
        resolution: resolutionOf(ratio),
        duration,
        state: "Ready",
        take,
      };
      setVariants((list) => [...list, variant]);
      setJobs((list) =>
        list.map((job) =>
          job.id === jobId ? { ...job, state: "Succeeded" } : job,
        ),
      );
      setSelectedId(variant.id);
      setFreshId(variant.id);
      // Follow the result only if focus is still where generation started (or was dropped);
      // a user who moved on keeps their place, and the live region announces it anyway.
      const active = document.activeElement;
      if (
        !active ||
        active === document.body ||
        GENERATE_CONTROLS.includes(active.id)
      )
        focusAfter.current = `pr-take-${variant.id}`;
      setGenerating(false);
      setAnnouncement(m.announce.generated(labelOf(variant)));
    }, 900);
  }

  // From the notice, focus the success note that replaces it; from the list, the Jobs tab.
  function retry(id: string, from: "notice" | "list") {
    const job = jobs.find((item) => item.id === id);
    if (!job) return;
    const attempts = job.attempts + 1;
    setJobs((list) =>
      list.map((item) => {
        if (item.id !== id) return item;
        const { error, ...rest } = item;
        void error; // a retried job carries no error
        return { ...rest, state: "Succeeded", attempts, time: null };
      }),
    );
    setRetried(attempts);
    setAnnouncement(m.retried(attempts));
    focusAfter.current = from === "notice" ? "pr-retried" : "pr-tab-jobs";
  }

  function approve() {
    setApprovedId(current.id);
    setAnnouncement(m.announce.approved(labelOf(current)));
    focusAfter.current = `pr-take-${current.id}`;
  }

  // Arrow keys move between the two tabs (ARIA tabs pattern, roving tabindex).
  function onTabKey(event: React.KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const other = tab === "generate" ? "jobs" : "generate";
    setTab(other);
    document.getElementById(`pr-tab-${other}`)?.focus();
  }

  const shotHref = (id: string) =>
    `/studio/projects/${demoProject.id}/production?shot=${id}`;

  return (
    <div className="pr-page ui-container">
      <PageTitle
        eyebrow={m.eyebrow(shot.scene)}
        title={m.title(shot.code, shot.title)}
        body={shot.action}
        bodyLang={DEMO_LANG}
        actions={
          <nav className="pr-shots" aria-label={m.shotNav}>
            {previous && (
              <Link
                className="ui-button ui-button--secondary ui-button--icon"
                href={shotHref(previous.id)}
                aria-label={m.previousShot(previous.code, previous.title)}
              >
                <ChevronLeft aria-hidden="true" />
              </Link>
            )}
            <span className="pr-shots__pos">
              {m.shotPosition(index + 1, initialShots.length)}
            </span>
            {next && (
              <Link
                className="ui-button ui-button--secondary ui-button--icon"
                href={shotHref(next.id)}
                aria-label={m.nextShot(next.code, next.title)}
              >
                <ChevronRight aria-hidden="true" />
              </Link>
            )}
          </nav>
        }
      />

      <div className="pr-layout">
        <section className="pr-stage" aria-label={m.filmstrip}>
          <figure aria-labelledby="pr-variant-title">
            <MediaFrame
              {...player}
              priority
              // A reframed take is drawn up to 2.2 times the frame, so it asks for the widest file.
              sizes={
                player.take === "a"
                  ? "(max-width: 64rem) 100vw, 62vw"
                  : "(max-width: 64rem) 220vw, 136vw"
              }
              className="pr-player"
            />
          </figure>

          {/* The thumbnails are too small for a badge each: one label for the strip. */}
          <ProvenanceBadge
            kind={media[player.slot].provenance}
            className="pr-strip__badge"
          />
          <ul className="pr-strip">
            {variants.map((variant) => (
              <li key={variant.id} className="pr-strip__item">
                <button
                  type="button"
                  id={`pr-take-${variant.id}`}
                  className="pr-take"
                  aria-pressed={variant.id === selectedId}
                  onClick={() => setSelectedId(variant.id)}
                >
                  <MediaFrame
                    {...variantMedia(shot.id, variant.take)}
                    badge={false}
                    decorative
                    sizes="(max-width: 40rem) 45vw, 16rem"
                  />
                  <span className="pr-take__caption">
                    <span className="pr-take__label">{labelOf(variant)}</span>
                    <span className="pr-take__state">
                      {variant.id === approvedId ? (
                        <>
                          <CircleCheck aria-hidden="true" />
                          {m.approved}
                        </>
                      ) : (
                        m.ready
                      )}
                      {variant.id === freshId && (
                        <span className="ui-badge ui-badge--info">
                          {m.newBadge}
                        </span>
                      )}
                    </span>
                  </span>
                </button>
              </li>
            ))}
            {!full && (
              <li className="pr-strip__item">
                {/* aria-disabled, not disabled, so focus stays here while it works. */}
                <button
                  type="button"
                  id="pr-generate-slot"
                  className="pr-slot"
                  disabled={readOnly}
                  aria-disabled={generating}
                  title={readOnly ? locked : undefined}
                  onClick={generate}
                >
                  {generating ? (
                    <LoaderCircle className="ui-spin" aria-hidden="true" />
                  ) : (
                    <Plus aria-hidden="true" />
                  )}
                  {generating ? m.generatingTile : m.generateOne}
                </button>
              </li>
            )}
          </ul>

          <div className="pr-meta">
            <p className="pr-meta__title" id="pr-variant-title">
              {m.variantTitle(labelOf(current))}{" "}
              <span lang={DEMO_LANG}>{current.note}</span>
            </p>
            <dl className="pr-facts">
              <div className="pr-fact">
                <dt className="pr-fact__label">{m.facts.model}</dt>
                <dd className="pr-fact__value pr-fact__value--mono">
                  {current.model}
                </dd>
              </div>
              <div className="pr-fact">
                <dt className="pr-fact__label">{m.facts.resolution}</dt>
                <dd className="pr-fact__value">{current.resolution}</dd>
              </div>
              <div className="pr-fact">
                <dt className="pr-fact__label">{m.facts.duration}</dt>
                <dd className="pr-fact__value">
                  {m.variantSeconds(current.duration)}
                </dd>
              </div>
              <div className="pr-fact">
                <dt className="pr-fact__label">{m.facts.cost}</dt>
                <dd className="pr-fact__value">{m.freeCost}</dd>
              </div>
            </dl>
            {current.id === approvedId ? (
              <span className="ui-badge ui-badge--ok pr-meta__approved">
                <CircleCheck aria-hidden="true" />
                {m.approved}
              </span>
            ) : (
              <button
                type="button"
                className="ui-button ui-button--secondary"
                onClick={approve}
              >
                <Check aria-hidden="true" />
                {m.approve}
              </button>
            )}
          </div>
        </section>

        <section className="pr-panel ui-card" aria-label={m.panel}>
          <div
            className="ui-tabs pr-panel__tabs"
            role="tablist"
            aria-label={m.panel}
          >
            <button
              type="button"
              role="tab"
              id="pr-tab-generate"
              className="ui-tab pr-panel__tab"
              aria-selected={tab === "generate"}
              aria-controls="pr-panel-generate"
              tabIndex={tab === "generate" ? 0 : -1}
              onClick={() => setTab("generate")}
              onKeyDown={onTabKey}
            >
              {m.tabGenerate}
            </button>
            <button
              type="button"
              role="tab"
              id="pr-tab-jobs"
              className="ui-tab pr-panel__tab"
              aria-selected={tab === "jobs"}
              aria-controls="pr-panel-jobs"
              tabIndex={tab === "jobs" ? 0 : -1}
              onClick={() => setTab("jobs")}
              onKeyDown={onTabKey}
            >
              {m.tabJobs}
              <span className="ui-badge">{jobs.length}</span>
            </button>
          </div>

          <div
            role="tabpanel"
            id="pr-panel-generate"
            aria-labelledby="pr-tab-generate"
            hidden={tab !== "generate"}
          >
            <form
              className="pr-panel__body"
              onSubmit={(event) => {
                event.preventDefault();
                generate();
              }}
            >
              <div className="pr-adapter">
                <FlaskConical className="pr-adapter__icon" aria-hidden="true" />
                <p className="pr-adapter__title">{m.adapterTitle}</p>
                <p className="pr-adapter__text">{m.adapterBody}</p>
                <p className="pr-adapter__text">
                  {m.adapterCaps(
                    caps.inputs.map((input) => m.inputs[input]),
                    durations,
                    caps.canExtend,
                  )}
                </p>
              </div>

              {failed ? (
                <div className="pr-notice">
                  <span className="ui-badge ui-badge--err">
                    <CircleAlert aria-hidden="true" />
                    {m.states.Failed}
                  </span>
                  <p className="pr-notice__title">
                    {m.failedTitle(failed.time ?? m.jobNow)}
                  </p>
                  {failed.error && (
                    <p className="pr-notice__text">
                      {m.jobErrors[failed.error]}
                    </p>
                  )}
                  <button
                    type="button"
                    className="ui-button ui-button--secondary ui-button--sm"
                    disabled={readOnly}
                    title={readOnly ? locked : undefined}
                    onClick={() => retry(failed.id, "notice")}
                  >
                    <RefreshCw aria-hidden="true" />
                    {m.retry}
                  </button>
                </div>
              ) : (
                retried !== null && (
                  <p
                    className="pr-notice pr-notice--ok"
                    id="pr-retried"
                    tabIndex={-1}
                  >
                    <CircleCheck aria-hidden="true" />
                    {m.retried(retried)}
                  </p>
                )
              )}

              <label className="ui-field">
                <span className="ui-field__label">{m.prompt}</span>
                <textarea
                  className="ui-textarea pr-prompt"
                  lang={DEMO_LANG}
                  defaultValue={shot.prompt}
                  rows={5}
                />
              </label>
              <div className="pr-field-row">
                <label className="ui-field">
                  <span className="ui-field__label">{m.duration}</span>
                  <select
                    className="ui-select"
                    value={duration}
                    onChange={(event) =>
                      setDuration(Number(event.target.value))
                    }
                    aria-describedby="pr-duration-hint"
                  >
                    {durations.map((value) => (
                      <option key={value} value={value}>
                        {m.durationOption(value)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="ui-field">
                  <span className="ui-field__label">{m.ratio}</span>
                  <select
                    className="ui-select"
                    value={ratio}
                    onChange={(event) => setRatio(event.target.value as Ratio)}
                  >
                    {caps.aspectRatios.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p
                className="ui-field__hint pr-duration-hint"
                id="pr-duration-hint"
              >
                {m.durationHint(shot.duration)}
              </p>
              <dl className="pr-facts pr-facts--panel">
                <div className="pr-fact">
                  <dt className="pr-fact__label">{m.facts.resolution}</dt>
                  <dd className="pr-fact__value">{resolutionOf(ratio)}</dd>
                </div>
                <div className="pr-fact">
                  <dt className="pr-fact__label">{m.facts.cost}</dt>
                  <dd className="pr-fact__value">{m.freeCost}</dd>
                </div>
              </dl>
              <button
                type="submit"
                id="pr-generate"
                className="ui-button ui-button--primary pr-generate"
                disabled={full || readOnly}
                aria-disabled={generating}
                title={readOnly ? locked : full ? m.limitHint : undefined}
              >
                {generating ? (
                  <LoaderCircle className="ui-spin" aria-hidden="true" />
                ) : (
                  <WandSparkles aria-hidden="true" />
                )}
                {generating ? m.generating : m.generate}
              </button>
              {readOnly ? (
                <p className="ui-field__hint">{locked}</p>
              ) : (
                full && <p className="ui-field__hint">{m.limitHint}</p>
              )}
            </form>
          </div>

          <div
            role="tabpanel"
            id="pr-panel-jobs"
            aria-labelledby="pr-tab-jobs"
            className="pr-panel__body"
            hidden={tab !== "jobs"}
          >
            <h3 className="pr-panel__title">{m.jobsTitle}</h3>
            <ul className="pr-jobs">
              {jobs.map((job) => (
                <li key={job.id} className="pr-job">
                  <p className="pr-job__label">
                    {m.jobLabel(m.jobKinds[job.kind], codeOf(job.shotId))}
                  </p>
                  <JobState state={job.state} labels={m.states} />
                  <p className="pr-job__meta">
                    {m.jobMeta(
                      t.common.adapters[job.provider],
                      job.attempts,
                      job.time ?? m.jobNow,
                    )}
                  </p>
                  {job.error && (
                    <p className="pr-job__error">{m.jobErrors[job.error]}</p>
                  )}
                  {job.state === "Failed" && (
                    <button
                      type="button"
                      className="ui-button ui-button--secondary ui-button--sm pr-job__retry"
                      disabled={readOnly}
                      title={readOnly ? locked : undefined}
                      onClick={() => retry(job.id, "list")}
                    >
                      <RefreshCw aria-hidden="true" />
                      {m.retry}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pr-plan ui-card">
          <h3 className="pr-plan__title">{m.plan}</h3>
          <dl className="pr-plan__facts">
            <div className="pr-fact">
              <dt className="pr-fact__label">{m.planFacts.camera}</dt>
              <dd className="pr-fact__value" lang={DEMO_LANG}>
                {shot.camera}
              </dd>
            </div>
            <div className="pr-fact">
              <dt className="pr-fact__label">{m.planFacts.size}</dt>
              <dd className="pr-fact__value" lang={DEMO_LANG}>
                {shot.size}
              </dd>
            </div>
            <div className="pr-fact">
              <dt className="pr-fact__label">{m.planFacts.duration}</dt>
              <dd className="pr-fact__value">{m.seconds(shot.duration)}</dd>
            </div>
            <div className="pr-fact">
              <dt className="pr-fact__label">{m.planFacts.location}</dt>
              <dd className="pr-fact__value" lang={DEMO_LANG}>
                {shot.location}
              </dd>
            </div>
            <div className="pr-fact">
              <dt className="pr-fact__label">{m.planFacts.characters}</dt>
              <dd className="pr-fact__value">{shot.characters.join(", ")}</dd>
            </div>
          </dl>
        </section>
      </div>

      <p className="ui-visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}

function JobState({
  state,
  labels,
}: {
  state: string;
  labels: { Succeeded: string; Failed: string; Running: string };
}) {
  if (state === "Failed")
    return (
      <span className="ui-badge ui-badge--err">
        <CircleAlert aria-hidden="true" />
        {labels.Failed}
      </span>
    );
  if (state === "Running")
    return (
      <span className="ui-badge ui-badge--info">
        <LoaderCircle className="ui-spin" aria-hidden="true" />
        {labels.Running}
      </span>
    );
  return (
    <span className="ui-badge ui-badge--ok">
      <CircleCheck aria-hidden="true" />
      {labels.Succeeded}
    </span>
  );
}
