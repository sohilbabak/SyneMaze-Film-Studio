"use client";

import Image from "next/image";
import { useState } from "react";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import { useT } from "@/lib/i18n/client";
import {
  media,
  missingSlots,
  takeTransform,
  type MediaSlot,
  type Take,
} from "@/lib/media";

// Daylight stills keep their own colour: the shared grade is tuned for the night set.
const UNGRADED = new Set<MediaSlot>([
  "project-salt-air",
  "loc-coast",
  "char-elif",
]);

// Every still in the product goes through here: fixed ratio, cover crop, provenance badge,
// and a quiet gradient instead of a broken image when the file is missing or fails to load.
export function MediaFrame(props: {
  slot: MediaSlot;
  ratio?: "16/9" | "9/16" | "1/1" | "4/5" | "21/9";
  take?: Take;
  badge?: boolean;
  scrim?: boolean;
  // Fills its positioned parent (position: absolute, inset 0) with no corners and no line.
  bleed?: boolean;
  // The one still on screen when the page opens: loaded eagerly and preloaded.
  priority?: boolean;
  sizes?: string;
  className?: string;
  // True when a visible title beside or on the still already names it: the picture is then
  // skipped by screen readers (alt=""), so a link's name starts with that title.
  decorative?: boolean;
  children?: React.ReactNode;
}): React.JSX.Element {
  const alt = useT().common.mediaAlt[props.slot];
  const decorative = props.decorative ?? false;
  const item = media[props.slot];
  // Keyed by src, so a frame that switches slots does not carry an old failure over.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const fallback = failedSrc === item.src || missingSlots.includes(props.slot);
  const className = [
    "ui-media",
    item.provenance !== "legacy" &&
      !UNGRADED.has(props.slot) &&
      "ui-media--graded",
    props.bleed && "ui-media--bleed",
    props.take && props.take !== "a" && `ui-media--take-${props.take}`,
    fallback && "ui-media--fallback",
    props.className,
  ]
    .filter(Boolean)
    .join(" ");

  // Spans throughout, so the frame is valid inside a button as well as a link.
  return (
    <span
      className={className}
      style={
        {
          "--ui-media-ratio": props.ratio ?? "16/9",
          "--ui-media-slot-focus": item.focus ?? "50% 50%",
          "--ui-media-take": takeTransform(props.slot, props.take ?? "a"),
          "--ui-media-exposure": item.exposure,
        } as React.CSSProperties
      }
    >
      {fallback ? (
        <span
          className="ui-media__img"
          {...(decorative
            ? { "aria-hidden": true }
            : { role: "img", "aria-label": alt })}
        />
      ) : (
        <Image
          className="ui-media__img"
          src={item.src}
          alt={decorative ? "" : alt}
          fill
          sizes={props.sizes ?? "100vw"}
          preload={props.priority ?? false}
          loading={props.priority ? "eager" : "lazy"}
          onError={() => setFailedSrc(item.src)}
        />
      )}
      {props.scrim && <span className="ui-media__scrim" aria-hidden="true" />}
      {props.children && (
        <span className="ui-media__body">{props.children}</span>
      )}
      {props.badge !== false && (
        <span className="ui-media__badge">
          <ProvenanceBadge kind={item.provenance} />
        </span>
      )}
    </span>
  );
}
