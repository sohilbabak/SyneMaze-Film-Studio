"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  CircleDot,
  Download,
  FolderOpen,
  LayoutGrid,
  MessageSquare,
  PenLine,
  Users,
  type LucideIcon,
} from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { MediaFrame } from "@/components/ui/media-frame";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import { demoProject, type projectList } from "@/lib/demo-data";
import type { WorkspaceData } from "@/lib/demo-server";
import { useT } from "@/lib/i18n/client";
import { media, projectSlot } from "@/lib/media";
import { Overview } from "./overview";
import { Story } from "./story";
import { Assets } from "./assets";
import { Storyboard } from "./storyboard";
import { Production } from "./production";
import { Timeline } from "./timeline";
import { Sponsor } from "./sponsor";
import { Exports } from "./exports";
import { ActivitySurface } from "./activity";
import { ProjectSettings } from "./settings";

const TABS = [
  "overview",
  "story",
  "assets",
  "storyboard",
  "production",
  "timeline",
  "sponsor",
  "exports",
  "activity",
  "settings",
] as const;
type Tab = (typeof TABS)[number];

// The poster keeps the project's own format, so the header shows its shape at a glance.
const RATIOS: Record<string, "16/9" | "9/16" | "1/1"> = {
  "16:9": "16/9",
  "9:16": "9/16",
  "1:1": "1/1",
};

const STATUS_ICONS: Record<string, LucideIcon> = {
  editing: PenLine,
  storyboard: LayoutGrid,
  review: MessageSquare,
};

export function Workspace({
  project,
  section = "overview",
  role,
  data,
}: {
  project: (typeof projectList)[number];
  section?: string;
  role: string;
  // Computed on the server (lib/demo-server.ts) and handed to the sections that show it.
  data: WorkspaceData;
}) {
  const { workspace: t, common, wizard } = useT();
  // A reviewer comments and approves: the editing actions of Story, Storyboard, Production,
  // Timeline, Exports and Settings show disabled, with the reason on screen (UI only).
  const readOnly = role === "reviewer";
  const active: Tab = TABS.find((id) => id === section) ?? "overview";
  const base = `/studio/projects/${project.id}`;
  const slot = projectSlot(project.id);
  const StatusIcon = STATUS_ICONS[project.status] ?? CircleDot;
  const tabsRef = useRef<HTMLElement>(null);

  // A section opens as a new page, so the strip starts scrolled to its first tab. On a phone
  // that can hide the open one: bring it to the middle, without animation.
  useEffect(() => {
    const strip = tabsRef.current;
    const tab = strip?.querySelector<HTMLElement>('[aria-current="page"]');
    if (strip && tab)
      strip.scrollLeft =
        tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
  }, [active]);

  return (
    <div className="ws">
      <header className="ws-head ui-container">
        <div className="ws-head__row">
          <MediaFrame
            slot={slot}
            ratio={RATIOS[project.aspectRatio] ?? "16/9"}
            badge={false}
            decorative
            sizes="10rem"
            className="ws-poster"
          />
          <div className="ws-head__text">
            <h1 className="ws-head__title">{project.title}</h1>
            <p className="ws-head__meta">
              <span className="ws-head__type">
                {common.projectTypes[project.typeKey].label}
              </span>
              <span>
                {t.format(
                  project.aspectRatio,
                  project.fps,
                  wizard.settings.ratings[project.ratingKey],
                )}
              </span>
            </p>
            <p className="ws-head__badges">
              <span className="ui-badge">
                <StatusIcon aria-hidden="true" />
                <span className="ui-visually-hidden">{t.statusLabel}</span>
                {t.status[project.status] ?? project.status}
              </span>
              <ProvenanceBadge kind={media[slot].provenance} />
            </p>
          </div>
          <div
            className={
              readOnly
                ? "ws-head__actions ws-head__actions--locked"
                : "ws-head__actions"
            }
          >
            <Link
              className="ui-button ui-button--secondary"
              href={`${base}/activity`}
            >
              <Users aria-hidden="true" />
              {t.openReview}
            </Link>
            {readOnly ? (
              <>
                <button
                  type="button"
                  className="ui-button ui-button--secondary"
                  disabled
                  title={common.reviewerLocked}
                >
                  <Download aria-hidden="true" />
                  {t.export}
                </button>
                {/* A title alone reaches neither touch nor keyboard users. */}
                <p className="ws-head__locked">{common.reviewerLocked}</p>
              </>
            ) : (
              <Link
                className="ui-button ui-button--secondary"
                href={`${base}/exports`}
              >
                <Download aria-hidden="true" />
                {t.export}
              </Link>
            )}
          </div>
        </div>
        <nav ref={tabsRef} className="ui-tabs ws-tabs" aria-label={t.tabsLabel}>
          {TABS.map((id) => (
            <Link
              key={id}
              className="ui-tab ws-tab"
              href={`${base}/${id}`}
              aria-current={id === active ? "page" : undefined}
            >
              {t.tabs[id]}
            </Link>
          ))}
        </nav>
      </header>
      <div className="ws-body">
        {project.id !== demoProject.id ? (
          <div className="ws-empty ui-container">
            <MediaFrame
              slot={slot}
              ratio={RATIOS[project.aspectRatio] ?? "16/9"}
              decorative
              sizes="24rem"
              className="ws-empty__poster"
            />
            <EmptyState
              as="h2"
              icon={<FolderOpen />}
              title={t.emptyTitle}
              body={t.emptyBody(project.title)}
              action={
                <Link
                  className="ui-button ui-button--primary"
                  href={`/studio/projects/${demoProject.id}/${active}`}
                >
                  {t.openSample}
                </Link>
              }
            />
          </div>
        ) : (
          <>
            {active === "overview" && <Overview />}
            {active === "story" && <Story readOnly={readOnly} />}
            {active === "assets" && <Assets />}
            {active === "storyboard" && <Storyboard readOnly={readOnly} />}
            {active === "production" && (
              <Production
                readOnly={readOnly}
                capabilities={data.videoCapabilities}
              />
            )}
            {active === "timeline" && <Timeline readOnly={readOnly} />}
            {active === "sponsor" && (
              <Sponsor geometry={data.sponsorGeometry} />
            )}
            {active === "exports" && (
              <Exports
                readOnly={readOnly}
                manifest={data.manifest}
                sizes={data.exportSizes}
              />
            )}
            {active === "activity" && <ActivitySurface role={role} />}
            {active === "settings" && <ProjectSettings readOnly={readOnly} />}
          </>
        )}
      </div>
    </div>
  );
}
