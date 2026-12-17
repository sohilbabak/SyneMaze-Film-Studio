"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CircleAlert,
  CircleCheck,
  Clock3,
  LayoutGrid,
  List,
} from "lucide-react";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import {
  DEMO_LANG,
  demoProject,
  initialShots,
  scenes,
} from "@/lib/demo-data";
import { useT } from "@/lib/i18n/client";
import { media, shotSlot } from "@/lib/media";

const BASE = `/studio/projects/${demoProject.id}`;
const STATUS = {
  Approved: { tone: "ok", Icon: CircleCheck },
  Review: { tone: "warn", Icon: Clock3 },
  "Needs changes": { tone: "err", Icon: CircleAlert },
} as const;
// Every shot still carries the same label, so the list view shows it once above its rows.
const PROVENANCE = media[shotSlot(initialShots[0]?.id ?? "")].provenance;
const moveId = (shotId: string, direction: -1 | 1) =>
  `sb-move-${shotId}-${direction === -1 ? "earlier" : "later"}`;

// One still per shot, in story order. Each card opens its shot in Production; the arrows
// reorder the board on this page only. readOnly: a reviewer cannot reorder (UI only).
export function Storyboard({ readOnly }: { readOnly: boolean }) {
  const all = useT();
  const t = all.storyboard;
  const locked = readOnly ? all.common.reviewerLocked : undefined;
  const [shots, setShots] = useState(initialShots);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [announcement, setAnnouncement] = useState("");
  const refocus = useRef<{ id: string; direction: -1 | 1 } | null>(null);
  const seconds = shots.reduce((sum, shot) => sum + shot.duration, 0);
  const approved = shots.filter((shot) => shot.status === "Approved").length;

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    const shot = shots[index];
    if (!shot || target < 0 || target >= shots.length) return;
    const next = [...shots];
    [next[index], next[target]] = [next[target]!, shot];
    if (document.activeElement?.id === moveId(shot.id, direction))
      refocus.current = { id: shot.id, direction };
    setShots(next);
    setAnnouncement(t.moved(shot.code, target + 1, next.length));
  }

  // A swap moves one row in the DOM, and a browser may blur a focused node it moves. Keep focus
  // on the moved shot's arrow, or on its other arrow once the shot reaches an end of the list.
  useEffect(() => {
    const moved = refocus.current;
    if (!moved) return;
    refocus.current = null;
    const index = shots.findIndex((shot) => shot.id === moved.id);
    const atEnd =
      moved.direction === -1 ? index === 0 : index === shots.length - 1;
    const direction = (atEnd ? -moved.direction : moved.direction) as -1 | 1;
    document.getElementById(moveId(moved.id, direction))?.focus();
  }, [shots]);

  return (
    <div className="sb ui-container">
      <PageTitle
        title={t.title}
        body={t.body(shots.length, seconds, approved)}
        actions={
          <div className="ui-row" role="group" aria-label={t.layoutLabel}>
            <button
              type="button"
              className="ui-chip"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
            >
              <LayoutGrid aria-hidden="true" />
              {t.grid}
            </button>
            <button
              type="button"
              className="ui-chip"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
            >
              <List aria-hidden="true" />
              {t.list}
            </button>
          </div>
        }
      />
      <p className="ui-visually-hidden" role="status">
        {announcement}
      </p>
      <div className="sb-shots">
        {locked && <p className="sb-locked">{locked}</p>}
        {view === "list" && (
          <p className="sb-provenance">
            {t.listProvenance}
            <ProvenanceBadge kind={PROVENANCE} />
          </p>
        )}
        <ol className={`sb-board--${view}`} aria-label={t.listLabel}>
          {shots.map((shot, index) => {
            const status =
              STATUS[shot.status as keyof typeof STATUS] ?? STATUS.Review;
            const scene = scenes.find((item) => item.number === shot.scene);
            return (
              <li key={shot.id} className="sb-card">
                <MediaFrame
                  slot={shotSlot(shot.id)}
                  scrim
                  decorative
                  badge={view === "grid"}
                  sizes={
                    view === "grid"
                      ? "(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 33vw"
                      : "12rem"
                  }
                  className="sb-card__still"
                >
                  <span className="sb-card__frame-meta">
                    {t.frameMeta(shot.code, shot.duration)}
                  </span>
                </MediaFrame>
                <div className="sb-card__body">
                  <p className="sb-card__scene">
                    {t.scene(shot.scene)}{" "}
                    <span lang={DEMO_LANG}>{scene?.title}</span>
                  </p>
                  <h3 className="sb-card__title">
                    <Link
                      className="sb-card__link"
                      href={`${BASE}/production?shot=${shot.id}`}
                    >
                      {shot.title}
                    </Link>
                  </h3>
                  <p className="sb-card__action" lang={DEMO_LANG}>
                    {shot.action}
                  </p>
                  <p className="sb-card__details" lang={DEMO_LANG}>
                    {t.details(shot.size, shot.camera, shot.location)}
                  </p>
                </div>
                <div className="sb-card__foot">
                  <span
                    className={`ui-badge ui-badge--${status.tone} sb-card__status`}
                  >
                    <status.Icon aria-hidden="true" />
                    {t.status[shot.status] ?? shot.status}
                  </span>
                  <span className="sb-card__order">
                    {/* aria-disabled, not disabled, so focus stays on an arrow that reaches the end. */}
                    <button
                      type="button"
                      id={moveId(shot.id, -1)}
                      className="ui-button ui-button--ghost ui-button--icon ui-button--sm"
                      aria-label={t.moveEarlier(shot.code)}
                      aria-disabled={index === 0}
                      disabled={readOnly}
                      title={locked}
                      onClick={() => move(index, -1)}
                    >
                      <ArrowUp aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      id={moveId(shot.id, 1)}
                      className="ui-button ui-button--ghost ui-button--icon ui-button--sm"
                      aria-label={t.moveLater(shot.code)}
                      aria-disabled={index === shots.length - 1}
                      disabled={readOnly}
                      title={locked}
                      onClick={() => move(index, 1)}
                    >
                      <ArrowDown aria-hidden="true" />
                    </button>
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
