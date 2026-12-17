"use client";

import { useState } from "react";
import { CircleCheck, LockKeyhole, Save, UserRound } from "lucide-react";
import { PageTitle } from "@/components/ui/page-title";
import { PROJECT_TYPES } from "@/lib/brief";
import { DEMO_LANG, demoProject, team } from "@/lib/demo-data";
import { useT } from "@/lib/i18n/client";

const RATIOS = ["16:9", "9:16", "1:1"];
const FRAME_RATES = [24, 25, 30];
const ACCESS_ICONS = { owner: LockKeyhole, reviewer: UserRound };

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

// readOnly: a reviewer sees the settings but cannot change or apply them (UI only). Text fields
// are read-only, so they stay focusable and readable; a select cannot be, so it is disabled.
export function ProjectSettings({ readOnly }: { readOnly: boolean }) {
  const t = useT();
  const m = t.settings;
  const [saved, setSaved] = useState(false);

  return (
    <div className="se-page ui-container">
      <PageTitle eyebrow={m.eyebrow} title={m.title} body={m.body} />

      <div className="se-layout">
        <form
          className="se-details ui-card"
          aria-labelledby="se-details-title"
          onChange={() => setSaved(false)}
          onSubmit={(event) => {
            event.preventDefault();
            if (!readOnly) setSaved(true);
          }}
        >
          <h3 id="se-details-title">{m.detailsTitle}</h3>
          <label className="ui-field">
            <span className="ui-field__label">{m.projectTitle}</span>
            <input
              className="ui-input"
              defaultValue={demoProject.title}
              readOnly={readOnly}
            />
          </label>
          <label className="ui-field">
            <span className="ui-field__label">{m.logline}</span>
            <textarea
              className="ui-textarea"
              lang={DEMO_LANG}
              defaultValue={demoProject.logline}
              rows={4}
              readOnly={readOnly}
            />
          </label>
          <div className="se-fields">
            <label className="ui-field">
              <span className="ui-field__label">{m.type}</span>
              <select
                className="ui-select"
                defaultValue={demoProject.typeKey}
                disabled={readOnly}
              >
                {PROJECT_TYPES.map((key) => (
                  <option key={key} value={key}>
                    {t.common.projectTypes[key].label}
                  </option>
                ))}
              </select>
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{m.ratio}</span>
              <select
                className="ui-select"
                defaultValue={demoProject.aspectRatio}
                disabled={readOnly}
              >
                {RATIOS.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <label className="ui-field">
              <span className="ui-field__label">{m.frameRate}</span>
              <select
                className="ui-select"
                defaultValue={demoProject.fps}
                disabled={readOnly}
              >
                {FRAME_RATES.map((value) => (
                  <option key={value} value={value}>
                    {m.fps(value)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="se-details__foot">
            <button
              type="submit"
              className="ui-button ui-button--primary"
              disabled={readOnly}
              title={readOnly ? t.common.reviewerLocked : undefined}
            >
              <Save aria-hidden="true" />
              {m.save}
            </button>
            <p className="se-saved" role="status" aria-live="polite">
              {readOnly && t.common.reviewerLocked}
              {saved && (
                <>
                  <CircleCheck className="se-saved__icon" aria-hidden="true" />
                  {m.saved}
                </>
              )}
            </p>
          </div>
        </form>

        <div className="se-side">
          <section className="se-team ui-card" aria-labelledby="se-team-title">
            <h3 id="se-team-title">{m.teamTitle}</h3>
            <ul className="se-members">
              {team.map((member) => {
                const Icon = ACCESS_ICONS[member.key];
                return (
                  <li key={member.name} className="se-member">
                    <span className="se-member__avatar" aria-hidden="true">
                      {initials(member.name)}
                    </span>
                    <p className="se-member__name">{member.name}</p>
                    <p className="se-member__role">
                      {m.members[member.key].role}
                    </p>
                    <span className="ui-badge se-member__access">
                      <Icon aria-hidden="true" />
                      {m.members[member.key].access}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            className="se-local ui-card"
            aria-labelledby="se-local-title"
          >
            <h3 id="se-local-title">{m.localTitle}</h3>
            <div className="se-local__row">
              <p className="se-local__name">{m.localName}</p>
              <span className="ui-badge ui-badge--ok">
                <CircleCheck aria-hidden="true" />
                {m.localStatus}
              </span>
            </div>
            <p className="se-local__body">{m.localBody}</p>
            <p className="se-local__note">{m.localNote}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
