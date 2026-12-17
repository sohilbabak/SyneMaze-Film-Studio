"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Dialog, type DialogHandle } from "@/components/landing/dialog";
import type {
  SampleFilter,
  SampleGalleryData,
  SampleProduction,
} from "@/components/landing/samples";
import { MediaFrame } from "@/components/ui/media-frame";
import { useT } from "@/lib/i18n/client";
import { media, type MediaSlot } from "@/lib/media";

// The mosaic in reading order. With all six tiles it fills a four by three grid exactly.
// A slot that no production holds is left out. A `cover` tile stands for its whole production
// (the five Threshold keyframes): it shows the production's meta, and the viewer has the rest.
const TILES: {
  slot: MediaSlot;
  shape?: "big" | "tall" | "wide";
  cover?: boolean;
}[] = [
  { slot: "legacy-04", shape: "big", cover: true },
  { slot: "variant-d", shape: "tall" },
  { slot: "shot-03b", shape: "tall" },
  { slot: "shot-03a", shape: "wide" },
  { slot: "project-salt-air" },
  { slot: "project-echo-room" },
];
const SHAPES = {
  big: "lp-gallery__item lp-gallery__item--big",
  tall: "lp-gallery__item lp-gallery__item--tall",
  wide: "lp-gallery__item lp-gallery__item--wide",
};
// The width a still is drawn at: a wide still cropped to a tall or square cell is scaled by
// its height, so those ask for more than the tile's width.
const SIZES = {
  big: "(max-width: 64rem) 150vw, 60vw",
  tall: "(max-width: 64rem) 150vw, 60vw",
  wide: "(max-width: 64rem) 100vw, 50vw",
};

// Filter chips, the mosaic, and the viewer that shows every still of one production.
export function SampleGallery(props: SampleGalleryData): React.JSX.Element {
  const t = useT().landing.samples;
  const dialog = useRef<DialogHandle>(null);
  const [filter, setFilter] = useState<SampleFilter>("all");
  const [viewed, setViewed] = useState<SampleProduction | null>(null);
  const tiles = TILES.flatMap((tile) => {
    const production = props.productions.find(
      (item) =>
        (filter === "all" || item.filter === filter) &&
        item.stills.some((still) => still.slot === tile.slot),
    );
    const still = production?.stills.find((item) => item.slot === tile.slot);
    return production && still ? [{ ...tile, production, still }] : [];
  });

  return (
    <>
      <div
        className="lp-samples__filters"
        role="group"
        aria-label={t.filterLabel}
      >
        {props.filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className="ui-chip"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ul className="lp-gallery">
        {tiles.map((tile) => (
          <li
            key={tile.slot}
            className={tile.shape ? SHAPES[tile.shape] : "lp-gallery__item"}
          >
            <button
              type="button"
              className="lp-tile"
              onClick={(event) => {
                // Committed before the dialog opens, so it never opens on the title and
                // stills of the production that was viewed before.
                flushSync(() => setViewed(tile.production));
                dialog.current?.open(event.currentTarget);
              }}
            >
              <MediaFrame
                slot={tile.slot}
                scrim
                decorative
                className="lp-tile__frame"
                sizes={
                  tile.shape
                    ? SIZES[tile.shape]
                    : "(max-width: 64rem) 80vw, 33vw"
                }
              >
                <span className="lp-tile__title">{tile.production.title}</span>
                <span className="lp-tile__meta">
                  {tile.cover ? tile.production.meta : tile.still.caption}
                </span>
              </MediaFrame>
            </button>
          </li>
        ))}
      </ul>
      <Dialog
        ref={dialog}
        title={viewed?.title ?? ""}
        lead={
          viewed && (
            <>
              <p className="lp-dialog__meta">{viewed.meta}</p>
              <p className="lp-dialog__note">{viewed.note}</p>
            </>
          )
        }
        closeLabel={t.close}
      >
        {/* Rendered only once a tile was opened: a lazy still inside a closed dialog never loads. */}
        {viewed && (
          <ul className="lp-viewer">
            {viewed.stills.map((still, index) => (
              <li key={still.slot} className="lp-viewer__item">
                <figure className="lp-viewer__figure">
                  <MediaFrame
                    slot={still.slot}
                    ratio={
                      media[still.slot].height > media[still.slot].width
                        ? "4/5"
                        : "16/9"
                    }
                    // The first still spans the dialog, the others half of it.
                    sizes={
                      index === 0
                        ? "(max-width: 40rem) 100vw, 56rem"
                        : "(max-width: 40rem) 100vw, 28rem"
                    }
                  />
                  <figcaption className="lp-viewer__caption">
                    {still.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </Dialog>
    </>
  );
}
