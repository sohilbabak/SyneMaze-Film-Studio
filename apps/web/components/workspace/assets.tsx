"use client";

import { useEffect, useRef, useState } from "react";
import { ImageIcon, ShieldCheck, X } from "lucide-react";
import { BrandLockup } from "@/components/ui/brand";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import { assetGroups, DEMO_LANG } from "@/lib/demo-data";
import { useT } from "@/lib/i18n/client";
import { assetSlot } from "@/lib/media";

type Group = keyof typeof assetGroups;
type Asset = (typeof assetGroups)[Group][number] & { group: Group };

const GROUPS = Object.keys(assetGroups) as Group[];
const ASSETS: Asset[] = GROUPS.flatMap((group) =>
  assetGroups[group].map((item) => ({ ...item, group })),
);
const cardId = (index: number) => `as-card-${index}`;

// The Brand Kit has no photo: its tile is the kit itself. The lockup and the gold swatch sit
// inside the 5% safe margin it sets, drawn as a dashed frame.
function BrandTile(props: { children?: React.ReactNode }) {
  return (
    <span className="as-brand">
      <span className="as-brand__safe" aria-hidden="true" />
      <span className="as-brand__art" aria-hidden="true">
        <BrandLockup />
        <span className="as-brand__swatch" />
      </span>
      {props.children && (
        <span className="as-brand__body">{props.children}</span>
      )}
    </span>
  );
}

// One gallery of every reference, each card saying what kind it is; choosing one shows it in
// the inspector beside (or below) the gallery.
export function Assets() {
  const t = useT().assets;
  const [selected, setSelected] = useState<string | null>(
    ASSETS[0]?.name ?? null,
  );
  const inspectorRef = useRef<HTMLElement>(null);
  const revealInspector = useRef(false);
  const asset = ASSETS.find((item) => item.name === selected);
  const slot = asset ? assetSlot(asset.name) : null;

  // Under 64rem the inspector sits below the cards, out of sight: bring it into view.
  useEffect(() => {
    if (!revealInspector.current) return;
    revealInspector.current = false;
    if (window.matchMedia("(max-width: 64rem)").matches)
      inspectorRef.current?.scrollIntoView({ block: "start" });
  }, [selected]);

  function choose(name: string) {
    revealInspector.current = true;
    setSelected(name);
  }

  function close() {
    const index = ASSETS.findIndex((item) => item.name === selected);
    setSelected(null);
    // The close button goes away with the inspector: return focus to the card it showed.
    document.getElementById(cardId(index))?.focus();
  }

  return (
    <div className="as ui-container">
      <PageTitle title={t.title} body={t.body} />
      <p className="as-note">
        <ImageIcon className="as-note__icon" aria-hidden="true" />
        {t.stillsNote}
      </p>
      <div className="as-layout">
        <ul className="as-grid" aria-label={t.listLabel}>
          {ASSETS.map((item, index) => {
            const itemSlot = assetSlot(item.name);
            const body = (
              <>
                <span className="as-card__name">{item.name}</span>
                <span className="as-card__kind">{t.kinds[item.group]}</span>
                <span className="as-card__meta" lang={DEMO_LANG}>
                  {item.meta}
                </span>
              </>
            );
            return (
              <li key={item.name}>
                <button
                  type="button"
                  id={cardId(index)}
                  className="as-card"
                  aria-pressed={item.name === selected}
                  aria-controls={asset ? "as-inspector" : undefined}
                  onClick={() => choose(item.name)}
                >
                  {itemSlot ? (
                    <MediaFrame
                      slot={itemSlot}
                      ratio="4/5"
                      scrim
                      decorative
                      sizes="(max-width: 40rem) 50vw, (max-width: 64rem) 33vw, 16vw"
                    >
                      {body}
                    </MediaFrame>
                  ) : (
                    <BrandTile>{body}</BrandTile>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        {asset && (
          <aside
            id="as-inspector"
            ref={inspectorRef}
            className="as-inspector ui-card"
            aria-label={t.inspectorLabel}
          >
            <div className="as-inspector__head">
              <h3 className="as-inspector__title">{asset.name}</h3>
              <button
                type="button"
                className="ui-button ui-button--ghost ui-button--icon ui-button--sm"
                aria-label={t.close}
                onClick={close}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            {slot ? (
              <MediaFrame slot={slot} sizes="(max-width: 64rem) 100vw, 24rem" />
            ) : (
              <BrandTile />
            )}
            <p className="as-inspector__meta" lang={DEMO_LANG}>
              {asset.meta}
            </p>
            <dl className="as-facts">
              <div className="as-facts__item">
                <dt className="as-facts__term">{t.description}</dt>
                <dd className="as-facts__value" lang={DEMO_LANG}>
                  {asset.detail}
                </dd>
              </div>
              <div className="as-facts__item">
                <dt className="as-facts__term">{t.rights}</dt>
                <dd
                  className="as-facts__value as-facts__value--rights"
                  lang={DEMO_LANG}
                >
                  <ShieldCheck className="as-facts__icon" aria-hidden="true" />
                  {asset.rights}
                </dd>
              </div>
              <div className="as-facts__item">
                <dt className="as-facts__term">{t.version}</dt>
                <dd className="as-facts__value">
                  {t.versionValue(asset.version)}
                </dd>
              </div>
            </dl>
          </aside>
        )}
      </div>
    </div>
  );
}
