"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef, useState } from "react";
import { MediaFrame } from "@/components/ui/media-frame";
import { DEMO_LANG } from "@/lib/demo-data";
import { useT } from "@/lib/i18n/client";
import { shotSlot } from "@/lib/media";

export type FeaturedShot = {
  id: string;
  code: string;
  title: string;
  sceneNumber: number;
  sceneTitle: string;
};

// The sample production as one row of wide cards. It scrolls by touch, trackpad, the two
// buttons, or the arrow keys once the row has focus.
export function FeaturedRow(props: {
  film: string;
  sceneCount: number;
  shots: FeaturedShot[];
}): React.JSX.Element {
  const t = useT().landing.featured;
  const titleId = useId();
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState<"start" | "end" | null>("start");

  function sync() {
    const row = track.current;
    if (!row) return;
    const left = Math.abs(row.scrollLeft);
    if (left < 8) setEdge("start");
    else if (left + row.clientWidth > row.scrollWidth - 8) setEdge("end");
    else setEdge(null);
  }

  // No behavior option: the row's CSS scroll-behavior decides, so reduced motion jumps.
  function step(direction: 1 | -1) {
    const row = track.current;
    if (row) row.scrollBy({ left: direction * row.clientWidth * 0.8 });
  }

  return (
    <section className="lp-section" aria-labelledby={titleId}>
      <div className="ui-container lp-featured__head">
        <div className="lp-heading">
          <p className="ui-eyebrow">{t.eyebrow}</p>
          <h2 id={titleId} className="lp-heading__title">
            {t.title(props.film)}
          </h2>
          <p className="lp-heading__body">
            {t.body(props.shots.length, props.sceneCount)}
          </p>
        </div>
        <div className="lp-featured__controls">
          {/* aria-disabled, not disabled: the button keeps focus when the row reaches its end. */}
          <button
            type="button"
            className="ui-button ui-button--secondary ui-button--icon"
            aria-label={t.previous}
            aria-disabled={edge === "start"}
            onClick={() => step(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="ui-button ui-button--secondary ui-button--icon"
            aria-label={t.next}
            aria-disabled={edge === "end"}
            onClick={() => step(1)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="lp-featured__track"
        role="region"
        aria-label={t.region(props.film)}
        tabIndex={0}
        onScroll={sync}
      >
        <ul className="lp-featured__list">
          {props.shots.map((shot) => (
            <li key={shot.id} className="lp-featured__item">
              <MediaFrame
                slot={shotSlot(shot.id)}
                scrim
                decorative
                sizes="(max-width: 40rem) 84vw, (max-width: 90rem) 46vw, 42rem"
              >
                <span className="lp-featured__code">{t.shot(shot.code)}</span>
                <span className="lp-featured__title">{shot.title}</span>
                <span className="lp-featured__scene">
                  {t.scene(shot.sceneNumber)}{" "}
                  <span lang={DEMO_LANG}>{shot.sceneTitle}</span>
                </span>
              </MediaFrame>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
