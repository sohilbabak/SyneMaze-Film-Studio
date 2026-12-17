"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  CircleAlert,
  CircleCheck,
  History,
  MessageSquare,
  MessageSquareWarning,
  Redo2,
  X,
} from "lucide-react";
import { PageTitle } from "@/components/ui/page-title";
import {
  activity,
  comments,
  DEMO_LANG,
  demoProject,
  initialShots,
  type ActivityEvent,
} from "@/lib/demo-data";
import type { Messages } from "@/lib/i18n";
import { useT } from "@/lib/i18n/client";

type Kind = "review" | "generation" | "edit";
type Decision = "approved" | "changes" | "rejected";

// An event's icon shows its outcome (status in lib/demo-data.ts); one without is a plain edit.
function EventIcon({ status }: { status: "ok" | "warn" | "err" | undefined }) {
  if (status === "err")
    return (
      <CircleAlert
        className="ac-event__icon ac-event__icon--err"
        aria-hidden="true"
      />
    );
  if (status === "ok")
    return (
      <CircleCheck
        className="ac-event__icon ac-event__icon--ok"
        aria-hidden="true"
      />
    );
  if (status === "warn")
    return (
      <MessageSquareWarning
        className="ac-event__icon ac-event__icon--warn"
        aria-hidden="true"
      />
    );
  return <History className="ac-event__icon" aria-hidden="true" />;
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

const reviewed =
  initialShots.find((shot) => shot.id === comments[0]!.shotId) ??
  initialShots[3]!;

// An event's label and detail, in the words of the active language.
function describe(
  e: Messages["activity"]["events"],
  item: ActivityEvent,
): [label: string, detail: string] {
  switch (item.key) {
    case "timelineSaved":
      return [
        e.timelineSaved.label(item.revision),
        e.timelineSaved.detail(item.by, item.moved, item.before),
      ];
    case "variantApproved":
      return [
        e.variantApproved.label(item.letter),
        e.variantApproved.detail(item.code),
      ];
    case "generationFailed":
      return [e.generationFailed.label, e.generationFailed.detail(item.code)];
    case "changesRequested":
      return [
        e.changesRequested.label,
        e.changesRequested.detail(item.by, item.code),
      ];
  }
}

export function ActivitySurface({ role }: { role: string }) {
  const t = useT();
  const m = t.activity;
  const reviewer = role === "reviewer";
  const [filter, setFilter] = useState<"all" | Kind>("all");
  const [draft, setDraft] = useState("");
  const [posted, setPosted] = useState<string[]>([]);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const events = activity.filter(
    (item) => filter === "all" || item.kind === filter,
  );
  const open = comments.filter((item) => item.state === "changes").length;

  // The pressed button is replaced, so focus moves to the card's heading.
  const focusDecision = () =>
    document.getElementById("ac-decision-title")?.focus();

  function decide(next: Decision | null) {
    setDecision(next);
    if (next) setAnnouncement(m.decisionSet(m.decided[next]));
    focusDecision();
  }

  return (
    <div className="ac-page ui-container">
      <PageTitle eyebrow={m.eyebrow} title={m.title} body={m.body} />

      <div className="ac-layout">
        <section
          className="ac-history ui-card"
          aria-labelledby="ac-history-title"
        >
          <div className="ac-history__head">
            <h3 id="ac-history-title">{m.historyTitle}</h3>
            <label className="ui-field ac-filter">
              <span className="ui-field__label">{m.filter}</span>
              <select
                className="ui-select"
                value={filter}
                onChange={(event) =>
                  setFilter(event.target.value as "all" | Kind)
                }
              >
                <option value="all">{m.filters.all}</option>
                <option value="review">{m.filters.review}</option>
                <option value="generation">{m.filters.generation}</option>
                <option value="edit">{m.filters.edit}</option>
              </select>
            </label>
          </div>
          {events.length ? (
            <ol className="ac-events">
              {events.map((item) => {
                const [label, detail] = describe(m.events, item);
                return (
                  <li key={`${item.key}-${item.time}`} className="ac-event">
                    <EventIcon status={item.status} />
                    <p className="ac-event__label">{label}</p>
                    <p className="ac-event__time">{item.time}</p>
                    <p className="ac-event__detail">{detail}</p>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="ac-empty">{m.empty}</p>
          )}
        </section>

        <div className="ac-side">
          {reviewer && (
            <section
              className="ac-decision ui-card"
              aria-labelledby="ac-decision-title"
            >
              <p className="ui-eyebrow">{m.decisionEyebrow}</p>
              <h3 id="ac-decision-title" tabIndex={-1}>
                {m.decisionTitle(reviewed.code, reviewed.title)}
              </h3>
              {decision ? (
                <>
                  <p className="ac-decision__result">
                    {decision === "approved" ? (
                      <CircleCheck
                        className="ac-event__icon--ok"
                        aria-hidden="true"
                      />
                    ) : decision === "changes" ? (
                      <Redo2
                        className="ac-event__icon--warn"
                        aria-hidden="true"
                      />
                    ) : (
                      <X className="ac-event__icon--err" aria-hidden="true" />
                    )}
                    {m.decisionResult(m.decided[decision])}
                  </p>
                  <p className="ac-decision__body">{m.pageOnly}</p>
                  <button
                    type="button"
                    className="ui-button ui-button--ghost ui-button--sm ac-decision__undo"
                    onClick={() => decide(null)}
                  >
                    {m.changeDecision}
                  </button>
                </>
              ) : (
                <>
                  <p className="ac-decision__body">{m.decisionBody}</p>
                  <div className="ac-decision__actions">
                    <button
                      type="button"
                      className="ui-button ui-button--primary"
                      onClick={() => decide("approved")}
                    >
                      <Check aria-hidden="true" />
                      {m.approve}
                    </button>
                    <button
                      type="button"
                      className="ui-button ui-button--secondary"
                      onClick={() => decide("changes")}
                    >
                      <Redo2 aria-hidden="true" />
                      {m.requestChanges}
                    </button>
                    <button
                      type="button"
                      className="ui-button ui-button--ghost"
                      onClick={() => decide("rejected")}
                    >
                      <X aria-hidden="true" />
                      {m.reject}
                    </button>
                  </div>
                </>
              )}
            </section>
          )}
          <section
            className="ac-thread ui-card"
            aria-labelledby="ac-thread-title"
          >
            <div className="ac-thread__head">
              <h3 id="ac-thread-title">{m.threadTitle}</h3>
              <span className="ui-badge ui-badge--warn">
                <MessageSquareWarning aria-hidden="true" />
                {m.open(open)}
              </span>
            </div>
            <ul className="ac-comments">
              {comments.map((item) => (
                <li key={item.body} className="ac-comment">
                  <span className="ac-comment__avatar" aria-hidden="true">
                    {initials(item.author)}
                  </span>
                  <p className="ac-comment__author">{item.author}</p>
                  <p className="ac-comment__meta">
                    {m.commentMeta(
                      t.shell.roles[item.role],
                      t.common.today(item.time),
                    )}
                  </p>
                  <span className="ui-badge ui-badge--warn ac-comment__state">
                    <MessageSquareWarning aria-hidden="true" />
                    {m.decided[item.state]}
                  </span>
                  <p className="ac-comment__body" lang={DEMO_LANG}>
                    {item.body}
                  </p>
                  <Link
                    className="ac-comment__link"
                    href={`/studio/projects/${demoProject.id}/production?shot=${reviewed.id}`}
                  >
                    {m.openTarget(reviewed.code)}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
              {posted.map((body, index) => (
                <li key={index} className="ac-comment">
                  <span className="ac-comment__avatar" aria-hidden="true">
                    {initials(m.you)}
                  </span>
                  <p className="ac-comment__author">{m.you}</p>
                  <p className="ac-comment__meta">{m.justNow}</p>
                  <p className="ac-comment__body">{body}</p>
                </li>
              ))}
            </ul>
            <form
              className="ac-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (!draft.trim()) return;
                setPosted((list) => [...list, draft.trim()]);
                setDraft("");
                setAnnouncement(m.posted);
                // Post turns disabled with an empty draft, so focus returns to the field.
                document.getElementById("ac-comment")?.focus();
              }}
            >
              <label className="ui-field">
                <span className="ui-field__label">{m.commentLabel}</span>
                <textarea
                  id="ac-comment"
                  className="ui-textarea"
                  aria-describedby="ac-comment-hint"
                  value={draft}
                  placeholder={m.commentPlaceholder}
                  rows={4}
                  onChange={(event) => setDraft(event.target.value)}
                />
                <span className="ui-field__hint" id="ac-comment-hint">
                  {m.pageOnly}
                </span>
              </label>
              <button
                type="submit"
                className={`ui-button ${reviewer ? "ui-button--secondary" : "ui-button--primary"} ac-form__submit`}
                disabled={!draft.trim()}
              >
                <MessageSquare aria-hidden="true" />
                {m.post}
              </button>
            </form>
          </section>
        </div>
      </div>

      <p className="ui-visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
