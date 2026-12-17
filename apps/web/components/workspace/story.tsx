"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Check, CircleCheck, Clock3, Info, Save, Sparkles } from "lucide-react";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import {
  DEMO_LANG,
  demoProject,
  initialShots,
  sceneBeats,
  scenes,
  storySettings,
} from "@/lib/demo-data";
import { useT } from "@/lib/i18n/client";
import { shotSlot } from "@/lib/media";

const BASE = `/studio/projects/${demoProject.id}`;

// The story as a readable document. Save and the planner only change this page: the offline
// demo stores no edits, and the copy says so. readOnly: a reviewer cannot save or plan (UI only).
export function Story({ readOnly }: { readOnly: boolean }) {
  const all = useT();
  const t = all.story;
  const locked = readOnly ? all.common.reviewerLocked : undefined;
  const [saved, setSaved] = useState(false);
  const [plan, setPlan] = useState<"none" | "ready" | "approved">("none");
  const planButton = useRef<HTMLButtonElement>(null);
  const beatCount = scenes.reduce((sum, scene) => sum + scene.beats, 0);

  return (
    <div className="sy ui-container">
      <PageTitle
        title={t.title}
        body={t.body}
        actions={
          <>
            <span className="sy-saved" role="status">
              {locked}
              {saved && (
                <>
                  <CircleCheck className="sy-saved__icon" aria-hidden="true" />
                  {t.saved}
                </>
              )}
            </span>
            <button
              ref={planButton}
              type="button"
              className="ui-button ui-button--secondary"
              disabled={readOnly}
              title={locked}
              onClick={() => setPlan("ready")}
            >
              <Sparkles aria-hidden="true" />
              {t.plan}
            </button>
            <button
              type="submit"
              form="sy-form"
              className="ui-button ui-button--primary"
              disabled={readOnly}
              title={locked}
            >
              <Save aria-hidden="true" />
              {t.save}
            </button>
          </>
        }
      />
      {/* The announcement holds only the words; the banner's buttons stay out of it. */}
      <div className="ui-visually-hidden" role="status">
        {plan !== "none" && (
          <>
            <p>{plan === "ready" ? t.planReady : t.planApproved}</p>
            <p>{plan === "ready" ? t.planReadyBody : t.planApprovedBody}</p>
          </>
        )}
      </div>
      {plan !== "none" && (
        <div className="sy-plan">
          <Sparkles className="sy-plan__icon" aria-hidden="true" />
          <div className="sy-plan__text" aria-hidden="true">
            <p className="sy-plan__title">
              {plan === "ready" ? t.planReady : t.planApproved}
            </p>
            <p className="sy-plan__body">
              {plan === "ready" ? t.planReadyBody : t.planApprovedBody}
            </p>
          </div>
          {plan === "ready" && (
            <div className="sy-plan__actions">
              {/* Both buttons go away when pressed: focus returns to the planner button. */}
              <button
                type="button"
                className="ui-button ui-button--ghost"
                onClick={() => {
                  setPlan("none");
                  planButton.current?.focus();
                }}
              >
                {t.discard}
              </button>
              <button
                type="button"
                className="ui-button ui-button--secondary"
                onClick={() => {
                  setPlan("approved");
                  planButton.current?.focus();
                }}
              >
                <Check aria-hidden="true" />
                {t.approve}
              </button>
            </div>
          )}
        </div>
      )}
      <form
        id="sy-form"
        className="sy-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (!readOnly) setSaved(true);
        }}
        onInput={() => setSaved(false)}
      >
        <div className="sy-layout">
          <section className="sy-doc" aria-labelledby="sy-doc-title">
            <h3 id="sy-doc-title" className="ui-visually-hidden">
              {t.documentTitle}
            </h3>
            <label className="ui-field">
              <span className="ui-field__label">{t.logline}</span>
              <textarea
                className="ui-textarea sy-logline"
                rows={4}
                maxLength={240}
                lang={DEMO_LANG}
                defaultValue={demoProject.logline}
              />
              <span className="ui-field__hint">{t.loglineHint}</span>
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{t.synopsis}</span>
              <textarea
                className="ui-textarea sy-synopsis"
                rows={4}
                lang={DEMO_LANG}
                defaultValue={demoProject.synopsis}
              />
            </label>
            <fieldset className="sy-outline">
              <legend className="ui-field__label sy-outline__legend">
                {t.outline}
              </legend>
              {demoProject.outline.map((point, index) => (
                <label key={point} className="sy-point">
                  <span className="sy-point__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="ui-visually-hidden">
                    {t.outlinePoint(index + 1)}
                  </span>
                  <input
                    className="ui-input"
                    lang={DEMO_LANG}
                    defaultValue={point}
                  />
                </label>
              ))}
            </fieldset>
          </section>
          <aside className="sy-aside">
            <section
              className="ui-card sy-settings"
              aria-labelledby="sy-settings-title"
            >
              <h3 id="sy-settings-title" className="sy-settings__title">
                {t.settingsTitle}
              </h3>
              <label className="ui-field">
                <span className="ui-field__label">{t.language}</span>
                <select className="ui-select" defaultValue="en">
                  <option value="en">{t.languages.en}</option>
                  <option value="tr">{t.languages.tr}</option>
                </select>
              </label>
              <label className="ui-field">
                <span className="ui-field__label">{t.tone}</span>
                <input
                  className="ui-input"
                  lang={DEMO_LANG}
                  defaultValue={storySettings.tone}
                />
              </label>
              <label className="ui-field">
                <span className="ui-field__label">{t.duration}</span>
                <input
                  className="ui-input"
                  type="number"
                  min={1}
                  defaultValue={demoProject.durationTarget}
                />
              </label>
              <label className="ui-field">
                <span className="ui-field__label">{t.audience}</span>
                <input
                  className="ui-input"
                  lang={DEMO_LANG}
                  defaultValue={storySettings.audience}
                />
              </label>
            </section>
            <div className="sy-note">
              <Info className="sy-note__icon" aria-hidden="true" />
              <div className="sy-note__text">
                <p className="sy-note__title">{t.approvalTitle}</p>
                <p>{t.approvalBody}</p>
              </div>
            </div>
          </aside>
        </div>
        <section className="sy-scenes" aria-labelledby="sy-scenes-title">
          <div className="sy-scenes__head">
            <h3 id="sy-scenes-title">{t.scenesTitle}</h3>
            <p className="sy-scenes__meta">
              {t.scenesMeta(scenes.length, beatCount)}
            </p>
          </div>
          <ol className="sy-scene-list">
            {scenes.map((scene) => {
              const shots = initialShots.filter(
                (shot) => shot.scene === scene.number,
              );
              const seconds = shots.reduce(
                (sum, shot) => sum + shot.duration,
                0,
              );
              return (
                <li key={scene.id} className="sy-scene">
                  <span className="sy-scene__num" aria-hidden="true">
                    {String(scene.number).padStart(2, "0")}
                  </span>
                  <div className="sy-scene__text">
                    <p className="sy-scene__label">
                      {t.sceneLabel(scene.number, scene.location)}
                    </p>
                    <h4 className="sy-scene__title" lang={DEMO_LANG}>
                      {scene.title}
                    </h4>
                    <p className="sy-scene__summary" lang={DEMO_LANG}>
                      {scene.summary}
                    </p>
                    <p className="sy-scene__facts">
                      <Clock3 className="sy-scene__clock" aria-hidden="true" />
                      {t.sceneFacts(seconds, shots.length)}
                    </p>
                    <div className="sy-beats">
                      {(sceneBeats[scene.id] ?? []).map((beat, index) => (
                        <label key={beat} className="ui-field">
                          <span className="ui-field__label">
                            {t.beat(index + 1)}
                          </span>
                          <input
                            className="ui-input"
                            lang={DEMO_LANG}
                            defaultValue={beat}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                  <ul
                    className="sy-scene__shots"
                    aria-label={t.sceneShots(scene.number)}
                  >
                    {shots.map((shot) => (
                      <li key={shot.id}>
                        <Link
                          className="sy-shot"
                          href={`${BASE}/production?shot=${shot.id}`}
                        >
                          <MediaFrame
                            slot={shotSlot(shot.id)}
                            scrim
                            decorative
                            sizes="(max-width: 40rem) 50vw, (max-width: 64rem) 30vw, 18vw"
                          >
                            <span className="sy-shot__code">{shot.code}</span>
                            <span className="sy-shot__title">{shot.title}</span>
                          </MediaFrame>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </section>
      </form>
    </div>
  );
}
