"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Circle,
  CircleAlert,
  CircleCheck,
  CircleDot,
  Info,
  MessageSquare,
  X,
  type LucideIcon,
} from "lucide-react";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import { takeCreated } from "@/lib/brief";
import {
  assetGroups,
  comments,
  currentMilestone,
  DEMO_LANG,
  demoProject,
  initialShots,
  scenes,
  variants,
} from "@/lib/demo-data";
import { useT } from "@/lib/i18n/client";
import { projectSlot, shotSlot, type MediaSlot } from "@/lib/media";

const BASE = `/studio/projects/${demoProject.id}`;
const STEP_ICONS = { done: CircleCheck, current: CircleDot, next: Circle };
// Review note states in lib/demo-data.ts (keys of activity.decided); any other state shows
// as a neutral note.
const NOTE_STATES: Record<string, { tone: string; Icon: LucideIcon }> = {
  changes: { tone: "ui-badge--warn", Icon: CircleAlert },
  approved: { tone: "ui-badge--ok", Icon: CircleCheck },
};
const NEUTRAL_NOTE = { tone: "", Icon: MessageSquare };

// The film's home page: its still and logline, where it stands, and a way into each part.
export function Overview() {
  const all = useT();
  const t = all.overview;
  // Set by Create project in the wizard: say once that the brief did not plan this film.
  const [created, setCreated] = useState(false);
  useEffect(() => {
    // takeCreated() clears the flag, and StrictMode runs this twice: set state only on a hit.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (takeCreated()) setCreated(true);
  }, []);

  // The note goes away with its button: focus moves on to the next step, or, when no shot is
  // flagged, to the heading of the card that would hold it, which is always there.
  function dismiss() {
    setCreated(false);
    (
      document.getElementById("ov-next-link") ??
      document.getElementById("ov-flow-title")
    )?.focus();
  }

  const approved = initialShots.filter(
    (shot) => shot.status === "Approved",
  ).length;
  const seconds = initialShots.reduce((sum, shot) => sum + shot.duration, 0);
  const beats = scenes.reduce((sum, scene) => sum + scene.beats, 0);
  const flagged = initialShots.find((shot) => shot.status === "Needs changes");
  const note = comments[0];
  const noteState = (note && NOTE_STATES[note.state]) ?? NEUTRAL_NOTE;
  const cards: {
    title: string;
    meta: string;
    slot: MediaSlot;
    href: string;
  }[] = [
    {
      title: t.cards.story,
      meta: t.cards.storyMeta(scenes.length, beats),
      slot: shotSlot("shot_1"),
      href: `${BASE}/story`,
    },
    {
      title: t.cards.assets,
      meta: t.cards.assetsMeta(
        assetGroups.Characters.length,
        assetGroups.Locations.length,
        assetGroups.Props.length,
      ),
      slot: "char-elif",
      href: `${BASE}/assets`,
    },
    {
      title: t.cards.storyboard,
      meta: t.cards.storyboardMeta(initialShots.length, approved),
      slot: shotSlot("shot_5"),
      href: `${BASE}/storyboard`,
    },
    {
      title: t.cards.production,
      meta: t.cards.productionMeta(variants.length),
      slot: shotSlot("shot_4"),
      href: `${BASE}/production`,
    },
  ];

  return (
    <div className="ov ui-container">
      {/* The live region is in the page from the first render, so the note is announced when
          it is put in; empty, it takes no room under the title. It holds the words only: the
          Dismiss button sits beside it, out of the announcement. */}
      <div className="ov-head">
        <PageTitle title={t.title} />
        <div className={created ? "ov-ack" : undefined}>
          {created && <Info className="ov-ack__icon" aria-hidden="true" />}
          <p className="ov-ack__text" role="status">
            {created && t.createdNote}
          </p>
          {created && (
            <button
              type="button"
              className="ui-button ui-button--ghost ui-button--icon ui-button--sm"
              aria-label={t.dismiss}
              onClick={dismiss}
            >
              <X aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <div className="ov-top">
        <MediaFrame
          slot={projectSlot(demoProject.id)}
          scrim
          priority
          sizes="(max-width: 64rem) 100vw, 60vw"
          className="ov-hero"
        >
          <span className="ov-hero__label">{t.loglineLabel}</span>
          <span className="ov-hero__logline" lang={DEMO_LANG}>
            {demoProject.logline}
          </span>
          <span className="ov-hero__facts">
            {t.facts(
              scenes.length,
              initialShots.length,
              seconds,
              demoProject.durationTarget,
            )}
          </span>
        </MediaFrame>
        <section className="ov-flow ui-card" aria-labelledby="ov-flow-title">
          <h3 id="ov-flow-title" className="ov-flow__title" tabIndex={-1}>
            {t.workflowTitle}
          </h3>
          <p className="ov-flow__score">
            <span className="ov-flow__percent">
              {t.percent(demoProject.progress)}
            </span>
            <span>{t.approved(approved, initialShots.length)}</span>
          </p>
          <progress
            className="ui-progress"
            value={demoProject.progress}
            max={100}
            aria-label={t.progressLabel}
          />
          <ol className="ov-steps">
            {t.milestones.map((label, index) => {
              const state =
                index < currentMilestone
                  ? "done"
                  : index === currentMilestone
                    ? "current"
                    : "next";
              const Icon = STEP_ICONS[state];
              return (
                <li key={index} className={`ov-step ov-step--${state}`}>
                  <Icon className="ov-step__icon" aria-hidden="true" />
                  <span className="ov-step__label">{label}</span>
                  <span className="ov-step__state">
                    {t.milestoneState[state]}
                  </span>
                </li>
              );
            })}
          </ol>
          {flagged && (
            <div className="ov-next">
              <p className="ov-next__body">
                {t.nextBody(flagged.code, flagged.title)}
              </p>
              <Link
                id="ov-next-link"
                className="ui-button ui-button--primary"
                href={`${BASE}/production?shot=${flagged.id}`}
              >
                {t.next(flagged.code)}
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>
      </div>
      <section className="ov-section" aria-labelledby="ov-cards-title">
        <h3 id="ov-cards-title" className="ov-section__title">
          {t.sectionsTitle}
        </h3>
        <ul className="ov-cards">
          {cards.map((card) => (
            <li key={card.href}>
              <Link className="ov-card" href={card.href}>
                <MediaFrame
                  slot={card.slot}
                  scrim
                  decorative
                  sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 25vw"
                >
                  <span className="ov-card__title">
                    {card.title}
                    <ArrowRight className="ov-card__arrow" aria-hidden="true" />
                  </span>
                  <span className="ov-card__meta">{card.meta}</span>
                </MediaFrame>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {note && (
        <section className="ov-note ui-card" aria-labelledby="ov-note-title">
          <MessageSquare className="ov-note__icon" aria-hidden="true" />
          <div className="ov-note__text">
            <h3 id="ov-note-title" className="ov-note__title">
              {t.noteTitle(
                (
                  initialShots.find((shot) => shot.id === note.shotId) ??
                  flagged ??
                  initialShots[0]!
                ).code,
              )}
            </h3>
            <blockquote className="ov-note__quote" lang={DEMO_LANG}>
              {note.body}
            </blockquote>
            <p className="ov-note__by">
              {t.noteBy(
                note.author,
                all.shell.roles[note.role],
                all.common.today(note.time),
              )}
            </p>
          </div>
          <div className="ov-note__side">
            <span className={`ui-badge ${noteState.tone}`}>
              <noteState.Icon aria-hidden="true" />
              {all.activity.decided[note.state]}
            </span>
            <Link
              className="ui-button ui-button--secondary"
              href={`${BASE}/activity`}
            >
              {t.openActivity}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
