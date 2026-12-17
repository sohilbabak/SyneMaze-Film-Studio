"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  FlaskConical,
  ImageIcon,
  Info,
  Mic,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MediaFrame } from "@/components/ui/media-frame";
import {
  PROJECT_TYPES,
  markCreated,
  takeBrief,
  type ProjectType,
} from "@/lib/brief";
import { DEMO_LANG, demoProject } from "@/lib/demo-data";
import { useT } from "@/lib/i18n/client";
import { typeSlot } from "@/lib/media";

const RULE_ICONS = [ImageIcon, Mic, FileText];
const RATIOS = ["16:9", "9:16", "1:1"];
const FRAME_RATES = [24, 25, 30];
const LAST_STEP = 4;

// The title takes focus after a step change (tabIndex -1), so a screen reader announces it.
function StepHeading(props: {
  step: number;
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <header className="wz-heading">
      <p className="ui-eyebrow">{props.eyebrow}</p>
      <h1
        id={`wz-title-${props.step}`}
        className="wz-heading__title"
        tabIndex={-1}
      >
        {props.title}
      </h1>
      <p className="wz-heading__body">{props.body}</p>
    </header>
  );
}

export function NewProjectWizard() {
  const t = useT();
  const w = t.wizard;
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [rights, setRights] = useState(false);
  // What the prompt box or a format tile carried over; until then, the sample's own values.
  const [draft, setDraft] = useState<{
    type: ProjectType;
    brief: string;
    carried: boolean;
  }>({ type: demoProject.typeKey, brief: demoProject.synopsis, carried: false });
  const moved = useRef(false);

  useEffect(() => {
    // takeBrief() empties the store, and StrictMode runs this twice: set state only on a hit.
    const stored = takeBrief();
    if (stored) {
      // One read of sessionStorage after hydration, as README "The brief" prescribes.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDraft((current) => ({
        type: stored.type,
        brief: stored.text || current.brief,
        carried: stored.text !== "",
      }));
    }
  }, []);

  useEffect(() => {
    // Not on first render: the page keeps its normal focus order until a step changes.
    if (!moved.current) return;
    // A new step starts at its top. The jump is instant: letting focus() scroll would
    // animate (base.css sets smooth scrolling) and the page would still be moving while
    // the visitor, or a test, reaches for the first control.
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById(`wz-title-${step}`)?.focus({ preventScroll: true });
  }, [step]);

  function go(next: number) {
    moved.current = true;
    setStep(next);
  }

  // Offline demo: nothing typed here is planned or generated. It opens the sample production.
  function create(event: React.FormEvent) {
    event.preventDefault();
    // The disabled button is not the only gate: nothing opens without the declaration.
    if (!rights) return;
    markCreated();
    router.push(`/studio/projects/${demoProject.id}/overview`);
  }

  return (
    <div className="ui-container wz-page">
      <ol className="wz-steps" aria-label={w.progressLabel}>
        {w.steps.map((label, index) => {
          const number = index + 1;
          return (
            <li
              key={index}
              className={
                number < step
                  ? "wz-steps__item wz-steps__item--done"
                  : number === step
                    ? "wz-steps__item wz-steps__item--current"
                    : "wz-steps__item"
              }
              aria-current={number === step ? "step" : undefined}
            >
              <span className="wz-steps__mark">
                {number < step ? (
                  <Check className="wz-steps__check" aria-hidden="true" />
                ) : (
                  number
                )}
              </span>
              {label}
              {number < step && (
                <span className="ui-visually-hidden">{w.stepDone}</span>
              )}
            </li>
          );
        })}
      </ol>

      {/* Every step stays mounted, so what was typed survives going back and forth. */}
      <form
        className={step === 1 ? "wz-form wz-form--wide" : "wz-form"}
        onSubmit={create}
      >
        <section className="wz-step" hidden={step !== 1}>
          <StepHeading step={1} {...w.type} />
          <div className="wz-types" role="group" aria-label={w.type.groupLabel}>
            {PROJECT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className="wz-type"
                aria-pressed={draft.type === type}
                onClick={() => setDraft({ ...draft, type })}
              >
                <MediaFrame
                  slot={typeSlot(type)}
                  ratio="4/5"
                  className="wz-type__frame"
                  scrim
                  decorative
                  priority
                  sizes="(max-width: 40rem) 50vw, 16rem"
                >
                  <span className="wz-type__title">
                    {t.common.projectTypes[type].label}
                  </span>
                  <span className="wz-type__desc">
                    {t.common.projectTypes[type].desc}
                  </span>
                </MediaFrame>
                {draft.type === type && (
                  <span className="wz-type__check">
                    <Check className="wz-type__check-icon" aria-hidden="true" />
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        <section className="wz-step" hidden={step !== 2}>
          <StepHeading step={2} {...w.brief} />
          <div className="wz-fields wz-fields--single">
            <label className="ui-field">
              <span className="ui-field__label">{w.brief.briefLabel}</span>
              <textarea
                className="ui-textarea wz-brief"
                name="brief"
                // The sample synopsis is English; a brief the visitor typed has no stated language.
                lang={draft.brief === demoProject.synopsis ? DEMO_LANG : undefined}
                value={draft.brief}
                onChange={(event) =>
                  setDraft({ ...draft, brief: event.target.value })
                }
              />
              {draft.carried && (
                <span className="ui-field__hint">{w.brief.carriedHint}</span>
              )}
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{w.brief.titleLabel}</span>
              <input
                className="ui-input"
                name="title"
                defaultValue={demoProject.title}
              />
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{w.brief.audienceLabel}</span>
              <input
                className="ui-input"
                name="audience"
                defaultValue={w.brief.audienceSample}
              />
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{w.brief.styleLabel}</span>
              <input
                className="ui-input"
                name="style"
                defaultValue={w.brief.styleSample}
              />
            </label>
          </div>
        </section>

        <section className="wz-step" hidden={step !== 3}>
          <StepHeading step={3} {...w.settings} />
          <div className="wz-fields">
            <label className="ui-field">
              <span className="ui-field__label">{w.settings.language}</span>
              <select className="ui-select" name="language" defaultValue="en">
                <option value="en">{w.settings.english}</option>
                <option value="tr">{w.settings.turkish}</option>
              </select>
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{w.settings.duration}</span>
              <input
                className="ui-input"
                name="duration"
                type="number"
                min={1}
                defaultValue={demoProject.durationTarget}
              />
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{w.settings.ratio}</span>
              <select
                className="ui-select"
                name="ratio"
                defaultValue={demoProject.aspectRatio}
              >
                {RATIOS.map((ratio) => (
                  <option key={ratio}>{ratio}</option>
                ))}
              </select>
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{w.settings.fps}</span>
              <select
                className="ui-select"
                name="fps"
                defaultValue={demoProject.fps}
              >
                {FRAME_RATES.map((rate) => (
                  <option key={rate} value={rate}>
                    {w.settings.fpsOption(rate)}
                  </option>
                ))}
              </select>
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{w.settings.rating}</span>
              <select className="ui-select" name="rating" defaultValue="family">
                <option value="family">{w.settings.ratings.family}</option>
                <option value="general">{w.settings.ratings.general}</option>
                <option value="mature">{w.settings.ratings.mature}</option>
              </select>
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{w.settings.mode}</span>
              <select className="ui-select" name="mode" defaultValue="mock">
                <option value="mock">{w.settings.modeMock}</option>
              </select>
            </label>
          </div>
          <div className="wz-notice">
            <FlaskConical className="wz-notice__icon" aria-hidden="true" />
            <div className="wz-notice__text">
              <p className="wz-notice__title">{w.settings.noticeTitle}</p>
              <p>{w.settings.noticeBody(t.common.provenance.mock)}</p>
            </div>
          </div>
        </section>

        <section className="wz-step" hidden={step !== 4}>
          <StepHeading step={4} {...w.rights} />
          <div className="ui-card wz-rights">
            <ShieldCheck className="wz-rights__icon" aria-hidden="true" />
            <div className="ui-stack">
              <h2 className="wz-rights__title">{w.rights.panelTitle}</h2>
              <p className="wz-rights__body">{w.rights.panelBody}</p>
              <label className="wz-check">
                <input
                  className="wz-check__box"
                  type="checkbox"
                  checked={rights}
                  onChange={(event) => setRights(event.target.checked)}
                />
                <span className="wz-check__text">
                  <span className="wz-check__title">{w.rights.checkTitle}</span>
                  <span>{w.rights.checkBody}</span>
                </span>
              </label>
            </div>
          </div>
          <ul className="wz-rules">
            {w.rights.rules.map((rule, index) => {
              const Icon = RULE_ICONS[index] ?? FileText;
              return (
                <li key={index} className="wz-rule">
                  <Icon className="wz-rule__icon" aria-hidden="true" />
                  <p className="wz-rule__title">{rule.title}</p>
                  <p>{rule.body}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <footer className="wz-footer">
          {step > 1 && (
            <button
              type="button"
              className="ui-button ui-button--ghost"
              onClick={() => go(step - 1)}
            >
              <ArrowLeft aria-hidden="true" />
              {w.back}
            </button>
          )}
          {step === LAST_STEP && (
            <p className="wz-footer__note" id="wz-demo-note">
              <Info className="wz-footer__note-icon" aria-hidden="true" />
              {w.demoNote}
            </p>
          )}
          {/* Two keys: one reused button would turn into a submit button mid-click and submit. */}
          {step < LAST_STEP ? (
            <button
              key="next"
              type="button"
              className="ui-button ui-button--primary wz-footer__next"
              onClick={() => go(step + 1)}
            >
              {w.next}
              <ArrowRight aria-hidden="true" />
            </button>
          ) : (
            <button
              key="create"
              type="submit"
              className="ui-button ui-button--primary wz-footer__next"
              disabled={!rights}
              aria-describedby="wz-demo-note"
            >
              {w.create}
              <ArrowRight aria-hidden="true" />
            </button>
          )}
        </footer>
      </form>
    </div>
  );
}
