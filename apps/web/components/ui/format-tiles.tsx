"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MediaFrame } from "@/components/ui/media-frame";
import { PROJECT_TYPES, saveBrief } from "@/lib/brief";
import { useT } from "@/lib/i18n/client";
import { typeSlot } from "@/lib/media";

// The width the picture is drawn at, which is wider than the tile: a tall tile crops a wide
// file by its height (a 16:9 still in a 4:5 tile is 2.2 tiles wide, in a square one 1.8).
// Tile widths: four across a container over 64rem, 17rem up to 64rem, 78% of a phone.
const SIZES = {
  landing: "(max-width: 40rem) 160vw, (max-width: 64rem) 38rem, 49vw",
  studio: "(max-width: 40rem) 128vw, (max-width: 64rem) 31rem, 32vw",
};

// One tile per project type. Each is a single link: it stores the type as the brief
// (empty text is fine here) and opens sign-in or the wizard.
export function FormatTiles(props: {
  variant: "landing" | "studio";
  // Where a tile goes; by default sign-in (landing) or the wizard (studio).
  href?: string;
}): React.JSX.Element {
  const t = useT().common;
  const href =
    props.href ?? (props.variant === "landing" ? "/sign-in" : "/studio/new");
  return (
    <ul
      className={
        props.variant === "studio" ? "ui-formats ui-formats--studio" : "ui-formats"
      }
    >
      {PROJECT_TYPES.map((type) => (
        <li key={type} className="ui-formats__item">
          <Link
            className="ui-format"
            href={href}
            onClick={() => saveBrief({ text: "", type })}
          >
            <MediaFrame
              slot={typeSlot(type)}
              ratio={props.variant === "landing" ? "4/5" : "1/1"}
              sizes={SIZES[props.variant]}
              scrim
              decorative
            >
              <span className="ui-format__title">
                {t.projectTypes[type].label}
                <ArrowRight aria-hidden="true" />
              </span>
              <span className="ui-format__desc">
                {t.projectTypes[type].desc}
              </span>
            </MediaFrame>
          </Link>
        </li>
      ))}
    </ul>
  );
}
