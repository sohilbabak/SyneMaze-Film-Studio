"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, Download, LoaderCircle } from "lucide-react";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import type { WorkspaceData } from "@/lib/demo-server";
import { useT } from "@/lib/i18n/client";

const PRESETS = [
  { id: "film", ratio: "16:9", frame: "16/9" },
  { id: "vertical", ratio: "9:16", frame: "9/16" },
  { id: "square", ratio: "1:1", frame: "1/1" },
] as const;
const STEPS = [32, 57, 78, 100];
const FRAME_RATES = ["24", "25", "30"] as const;
const CAPTIONS = ["sidecar", "burned", "none"] as const;
const AUDIO = ["preview", "social"] as const;
const ARROWS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

type Job = { name: string; summary: string };

// readOnly: a reviewer sees the export setup but cannot start one (UI only). The manifest and
// the preset sizes are computed on the server (lib/demo-server.ts).
export function Exports({
  readOnly,
  manifest,
  sizes,
}: {
  readOnly: boolean;
  manifest: WorkspaceData["manifest"];
  sizes: WorkspaceData["exportSizes"];
}) {
  const t = useT();
  const m = t.exports;
  const [preset, setPreset] = useState(0);
  const [rate, setRate] = useState<(typeof FRAME_RATES)[number]>("24");
  const [captions, setCaptions] =
    useState<(typeof CAPTIONS)[number]>("sidecar");
  const [audio, setAudio] = useState<(typeof AUDIO)[number]>("preview");
  const [status, setStatus] = useState<"idle" | "running" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [job, setJob] = useState<Job | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const timers = useRef<number[]>([]);
  const radios = useRef<(HTMLButtonElement | null)[]>([]);

  const clear = () => timers.current.forEach((id) => window.clearTimeout(id));
  useEffect(() => clear, []);

  const sizeOf = (index: number) => {
    const { width, height } = sizes[PRESETS[index]!.ratio];
    return m.size(width, height, PRESETS[index]!.ratio);
  };
  const stageOf = (value: number) =>
    value < 40
      ? m.stages.video
      : value < 80
        ? m.stages.audio
        : m.stages.manifest;

  function start() {
    if (status === "running" || readOnly) return;
    clear();
    const name = m.presets[PRESETS[preset]!.id].name;
    setJob({
      name,
      summary: m.readySummary(
        sizeOf(preset),
        m.frameRates[rate],
        m.captionModes[captions],
        m.audioTargets[audio],
      ),
    });
    setStatus("running");
    setProgress(12);
    setAnnouncement(m.announce.started(name));
    timers.current = STEPS.map((value, index) =>
      window.setTimeout(
        () => {
          setProgress(value);
          // Only start and finish are announced; the progressbar carries the steps.
          if (value === 100) {
            // Cancel unmounts on completion; if it had focus, New export takes it.
            if (document.activeElement?.id === "ex-cancel")
              document.getElementById("ex-new")?.focus();
            setStatus("done");
            setAnnouncement(m.announce.done(name));
          }
        },
        (index + 1) * 450,
      ),
    );
  }

  function cancel() {
    clear();
    setStatus("idle");
    setAnnouncement(m.announce.cancelled);
    // Cancel disappears with the status card; New export takes the focus back.
    document.getElementById("ex-new")?.focus();
  }

  // Arrow keys move the choice through the group (ARIA radio group pattern).
  function onPresetKey(event: React.KeyboardEvent, index: number) {
    const delta = ARROWS[event.key];
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + PRESETS.length) % PRESETS.length;
    setPreset(next);
    radios.current[next]?.focus();
  }

  const running = status === "running";

  return (
    <div className="ex-page ui-container">
      <PageTitle
        eyebrow={m.eyebrow}
        title={m.title}
        body={m.body}
        actions={
          <>
            {readOnly && <p className="ex-locked">{t.common.reviewerLocked}</p>}
            <button
              type="button"
              id="ex-new"
              className="ui-button ui-button--primary"
              onClick={start}
              disabled={readOnly}
              title={readOnly ? t.common.reviewerLocked : undefined}
              // aria-disabled, not disabled, so a focused button keeps its focus while it runs.
              aria-disabled={running}
            >
              {running ? (
                <LoaderCircle className="ui-spin" aria-hidden="true" />
              ) : (
                <Download aria-hidden="true" />
              )}
              {running ? m.exporting : m.newExport}
            </button>
          </>
        }
      />

      {running && job && (
        <section
          className="ex-status ui-card"
          aria-labelledby="ex-status-title"
        >
          <LoaderCircle
            className="ex-status__icon ui-spin"
            aria-hidden="true"
          />
          <div className="ex-status__text">
            <h3 className="ex-status__title" id="ex-status-title">
              {m.rendering(job.name)}
            </h3>
            <p className="ex-status__meta">
              {m.runningMeta(manifest.timelineRevision)}
            </p>
          </div>
          <button
            type="button"
            id="ex-cancel"
            className="ui-button ui-button--secondary ui-button--sm ex-status__action"
            onClick={cancel}
          >
            {m.cancel}
          </button>
          <div className="ex-status__progress">
            <progress
              className="ui-progress ex-progress"
              value={progress}
              max={100}
              aria-label={m.progressLabel}
            />
            <p className="ex-status__stage">
              <span className="ex-status__percent">{m.percent(progress)}</span>
              {stageOf(progress)}
            </p>
          </div>
        </section>
      )}

      {status === "done" && job && (
        <section
          className="ex-status ui-card"
          aria-labelledby="ex-status-title"
        >
          <CircleCheck
            className="ex-status__icon ex-status__icon--ok"
            aria-hidden="true"
          />
          <div className="ex-status__text">
            <h3 className="ex-status__title" id="ex-status-title">
              {m.ready(job.name)}
            </h3>
            <p className="ex-status__meta">{job.summary}</p>
            <p className="ex-status__note">{m.readyNote}</p>
          </div>
        </section>
      )}

      <div className="ex-layout">
        <div className="ex-main">
          <section className="ex-section" aria-labelledby="ex-presets-title">
            <div className="ex-section__head">
              <h3 id="ex-presets-title">{m.presetsTitle}</h3>
              <ProvenanceBadge kind="mock" />
            </div>
            <div
              className="ex-presets"
              role="radiogroup"
              aria-labelledby="ex-presets-title"
            >
              {PRESETS.map((item, index) => {
                const checked = index === preset;
                const copy = m.presets[item.id];
                return (
                  <button
                    key={item.id}
                    ref={(element) => {
                      radios.current[index] = element;
                    }}
                    type="button"
                    role="radio"
                    className="ex-preset"
                    aria-checked={checked}
                    aria-labelledby={`ex-preset-${item.id}`}
                    aria-describedby={`ex-preset-${item.id}-size ex-preset-${item.id}-note`}
                    tabIndex={checked ? 0 : -1}
                    onClick={() => setPreset(index)}
                    onKeyDown={(event) => onPresetKey(event, index)}
                  >
                    <span className="ex-preset__view">
                      <MediaFrame
                        slot="shot-03b"
                        ratio={item.frame}
                        badge={false}
                        decorative
                        sizes="14rem"
                        className={`ex-preset__frame ex-preset__frame--${item.id}`}
                      />
                    </span>
                    <span
                      className="ex-preset__name"
                      id={`ex-preset-${item.id}`}
                    >
                      {copy.name}
                      {checked && (
                        <CircleCheck
                          className="ex-preset__check"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span
                      className="ex-preset__size"
                      id={`ex-preset-${item.id}-size`}
                    >
                      {sizeOf(index)}
                    </span>
                    <span
                      className="ex-preset__note"
                      id={`ex-preset-${item.id}-note`}
                    >
                      {copy.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section
            className="ex-section ui-card"
            aria-labelledby="ex-options-title"
          >
            <h3 id="ex-options-title" className="ex-section__title">
              {m.optionsTitle}
            </h3>
            <div className="ex-options">
              <label className="ui-field">
                <span className="ui-field__label">{m.frameRate}</span>
                <select
                  className="ui-select"
                  value={rate}
                  onChange={(event) =>
                    setRate(event.target.value as (typeof FRAME_RATES)[number])
                  }
                >
                  {FRAME_RATES.map((value) => (
                    <option key={value} value={value}>
                      {m.frameRates[value]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ui-field">
                <span className="ui-field__label">{m.captions}</span>
                <select
                  className="ui-select"
                  value={captions}
                  onChange={(event) =>
                    setCaptions(event.target.value as (typeof CAPTIONS)[number])
                  }
                >
                  {CAPTIONS.map((value) => (
                    <option key={value} value={value}>
                      {m.captionModes[value]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ui-field">
                <span className="ui-field__label">{m.audio}</span>
                <select
                  className="ui-select"
                  value={audio}
                  onChange={(event) =>
                    setAudio(event.target.value as (typeof AUDIO)[number])
                  }
                >
                  {AUDIO.map((value) => (
                    <option key={value} value={value}>
                      {m.audioTargets[value]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>
        </div>

        <aside
          className="ex-manifest ui-card"
          aria-labelledby="ex-manifest-title"
        >
          <h3 id="ex-manifest-title" className="ex-section__title">
            {m.manifestTitle}
          </h3>
          <p className="ex-manifest__body">{m.manifestBody}</p>
          <dl className="ex-facts">
            <div className="ex-fact">
              <dt className="ex-fact__label">{m.manifest.schema}</dt>
              <dd className="ex-fact__value ex-mono">
                {manifest.schemaVersion}
              </dd>
            </div>
            <div className="ex-fact">
              <dt className="ex-fact__label">{m.manifest.project}</dt>
              <dd className="ex-fact__value ex-mono">{manifest.projectId}</dd>
            </div>
            <div className="ex-fact ex-fact--pair">
              <dt className="ex-fact__label">{m.manifest.revision}</dt>
              <dd className="ex-fact__value">{manifest.timelineRevision}</dd>
            </div>
            <div className="ex-fact ex-fact--pair">
              <dt className="ex-fact__label">{m.manifest.clips}</dt>
              <dd className="ex-fact__value">{manifest.clips.length}</dd>
            </div>
            <div className="ex-fact">
              <dt className="ex-fact__label">{m.manifest.transformations}</dt>
              <dd className="ex-fact__value">
                <ul className="ex-chips">
                  {manifest.transformations.map((item) => (
                    <li key={item} className="ex-chip ex-mono">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="ex-fact">
              <dt className="ex-fact__label">
                {m.manifest.checksum(manifest.checksum.algorithm)}
              </dt>
              <dd className="ex-checksum ex-mono">{manifest.checksum.value}</dd>
            </div>
          </dl>
          <details className="ex-json">
            <summary className="ex-json__summary">{m.showJson}</summary>
            <pre className="ex-json__code">
              {JSON.stringify(manifest, null, 2)}
            </pre>
          </details>
        </aside>
      </div>

      <p className="ui-visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
