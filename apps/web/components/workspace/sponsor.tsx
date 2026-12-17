"use client";

import { CircleCheck, CircleSlash, ShieldCheck } from "lucide-react";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import {
  assetGroups,
  DEMO_LANG,
  sponsorDuration,
  sponsorFrame,
  sponsorPlacements,
  sponsorSafeArea,
} from "@/lib/demo-data";
import type { WorkspaceData } from "@/lib/demo-server";
import { formatNumber } from "@/lib/i18n";
import { useLocale, useT } from "@/lib/i18n/client";
import { media } from "@/lib/media";

// The drawing, the JSON and the numbers all read the same inputs from lib/demo-data.ts, and
// the geometry is computed from them on the server (lib/demo-server.ts), so they agree.
const FRAME = sponsorFrame;
const SAFE_AREA = sponsorSafeArea;
const PLACEMENTS = sponsorPlacements;
const DURATION = sponsorDuration;
const BOX = PLACEMENTS[0]!;
const brand = assetGroups["Brand Kit"][0]!;

const pct = (value: number, of: number) => `${(value / of) * 100}%`;
// 75 -> "01:15"
const clock = (seconds: number) =>
  [Math.floor(seconds / 60), seconds % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");

export function Sponsor({
  geometry: g,
}: {
  geometry: WorkspaceData["sponsorGeometry"];
}) {
  const t = useT();
  const m = t.sponsor;
  const { locale } = useLocale();
  const num = (value: number, digits: number) =>
    formatNumber(locale, value, digits);
  const metrics = [
    { ...m.metrics.exposure, value: m.seconds(num(g.exposureSeconds, 1)) },
    { ...m.metrics.share, value: m.percent(num(g.exposurePercentage, 1)) },
    {
      ...m.metrics.area,
      value: m.percent(num(g.averageLogoAreaPercentage, 2)),
    },
    {
      ...m.metrics.distance,
      value: num(g.averageNormalizedCenterDistance, 3),
    },
    { ...m.metrics.appearances, value: String(g.appearances) },
    { ...m.metrics.violations, value: String(g.safeAreaViolations) },
  ];

  return (
    <div className="sp-page ui-container">
      <PageTitle eyebrow={m.eyebrow} title={m.title} body={m.body} />

      <div className="sp-layout">
        <figure className="sp-figure">
          <div className="sp-stage">
            <MediaFrame
              slot="shot-03b"
              priority
              badge={false}
              sizes="(max-width: 64rem) 100vw, 60vw"
              className="sp-stage__frame"
            />
            <svg
              className="sp-overlay"
              viewBox={`0 0 ${FRAME.width} ${FRAME.height}`}
              aria-hidden="true"
            >
              <rect
                className="sp-overlay__safe"
                x={SAFE_AREA.x}
                y={SAFE_AREA.y}
                width={SAFE_AREA.width}
                height={SAFE_AREA.height}
              />
              <line
                className="sp-overlay__distance"
                x1={FRAME.width / 2}
                y1={FRAME.height / 2}
                x2={BOX.x + BOX.width / 2}
                y2={BOX.y + BOX.height / 2}
              />
              <path
                className="sp-overlay__centre"
                d={`M${FRAME.width / 2 - 28} ${FRAME.height / 2}h56M${FRAME.width / 2} ${FRAME.height / 2 - 28}v56`}
              />
              <rect
                className="sp-overlay__logo"
                x={BOX.x}
                y={BOX.y}
                width={BOX.width}
                height={BOX.height}
                rx={12}
              />
            </svg>
            <span
              className="sp-tag sp-tag--safe"
              style={{
                right: pct(
                  FRAME.width - SAFE_AREA.x - SAFE_AREA.width,
                  FRAME.width,
                ),
              }}
            >
              {m.safeTag}
            </span>
            <span
              className="sp-tag sp-tag--logo"
              style={{
                right: pct(FRAME.width - BOX.x - BOX.width, FRAME.width),
                bottom: pct(FRAME.height - BOX.y, FRAME.height),
              }}
            >
              {m.logoTag(BOX.width, BOX.height)}
            </span>
          </div>
          {/* The provenance label sits beside the still so the overlay drawing stays clear. */}
          <figcaption className="sp-figure__caption">
            <ProvenanceBadge kind={media["shot-03b"].provenance} />
            {m.figureCaption(FRAME.width, FRAME.height, DURATION)}
          </figcaption>
          <div className="sp-exposure">
            <p className="sp-exposure__label">
              {m.onScreen}
              {PLACEMENTS.map((item) => (
                <span key={item.startSeconds} className="sp-exposure__interval">
                  {m.interval(clock(item.startSeconds), clock(item.endSeconds))}
                </span>
              ))}
            </p>
            <div className="sp-exposure__bar" aria-hidden="true">
              {PLACEMENTS.map((item) => (
                <span
                  key={item.startSeconds}
                  className="sp-exposure__span"
                  style={{
                    left: pct(item.startSeconds, DURATION),
                    width: pct(item.endSeconds - item.startSeconds, DURATION),
                  }}
                />
              ))}
            </div>
          </div>
        </figure>

        <section
          className="sp-measured ui-card"
          aria-labelledby="sp-measured-title"
        >
          <div className="sp-measured__head">
            <h3 id="sp-measured-title">{m.measuredTitle}</h3>
            <span className="ui-badge ui-badge--ok">
              <CircleCheck aria-hidden="true" />
              {m.reproducible(g.version)}
            </span>
          </div>
          <dl className="sp-metrics">
            {metrics.map((metric, index) => (
              <div key={index} className="sp-metric">
                <dt className="sp-metric__label">{metric.label}</dt>
                <dd className="sp-metric__value">{metric.value}</dd>
                <dd className="sp-metric__detail">{metric.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className="sp-lower">
        <section className="sp-brand ui-card" aria-labelledby="sp-brand-title">
          <p className="ui-eyebrow">{m.brandTitle}</p>
          <h3 id="sp-brand-title">{brand.name}</h3>
          <p className="sp-brand__meta">
            <span lang={DEMO_LANG}>{brand.meta}</span> {m.brandMeta(brand.version)}
          </p>
          <p className="sp-brand__detail" lang={DEMO_LANG}>
            {brand.detail}
          </p>
          <span className="ui-badge ui-badge--ok" lang={DEMO_LANG}>
            <ShieldCheck aria-hidden="true" />
            {brand.rights}
          </span>
        </section>

        <section
          className="sp-unmeasured ui-card"
          aria-labelledby="sp-unmeasured-title"
        >
          <h3 id="sp-unmeasured-title">{m.notMeasuredTitle}</h3>
          <p className="sp-unmeasured__body">{m.notMeasuredBody}</p>
          <ul className="sp-unmeasured__list">
            {m.research.map((label, index) => (
              <li key={index} className="sp-unmeasured__item">
                <span>{label}</span>
                <span className="ui-badge">
                  <CircleSlash aria-hidden="true" />
                  {m.notMeasured}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <details className="sp-inputs">
        <summary className="sp-inputs__summary">{m.inputs}</summary>
        <pre className="sp-inputs__code">
          {JSON.stringify(
            {
              formula: g.version,
              frame: FRAME,
              safeArea: SAFE_AREA,
              durationSeconds: DURATION,
              placements: PLACEMENTS,
              result: g,
            },
            null,
            2,
          )}
        </pre>
      </details>
    </div>
  );
}
