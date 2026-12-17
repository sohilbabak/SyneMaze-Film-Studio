"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CircleDashed,
  FlaskConical,
  LayoutGrid,
  MessageSquareText,
  PenLine,
} from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { FormatTiles } from "@/components/ui/format-tiles";
import { MediaFrame } from "@/components/ui/media-frame";
import { PromptBox } from "@/components/ui/prompt-box";
import { hasBrief } from "@/lib/brief";
import {
  comments,
  DEMO_LANG,
  demoProject,
  initialShots,
  jobs,
  projectList,
} from "@/lib/demo-data";
import { formatDay } from "@/lib/i18n";
import { useLocale, useT } from "@/lib/i18n/client";
import { projectSlot } from "@/lib/media";

type Project = (typeof projectList)[number];

const STATUS_ICONS = {
  editing: PenLine,
  storyboard: LayoutGrid,
  review: MessageSquareText,
};

function isKnownStatus(status: string): status is keyof typeof STATUS_ICONS {
  return Object.hasOwn(STATUS_ICONS, status);
}

const subscribeNever = () => () => {};

// A workflow stage, always an icon and a word.
function StatusBadge({ status }: { status: string }) {
  const t = useT().home;
  const known = isKnownStatus(status);
  const Icon = known ? STATUS_ICONS[status] : CircleDashed;
  return (
    <span className="ui-badge">
      <Icon aria-hidden="true" />
      {known ? t.status[status] : status}
    </span>
  );
}

// The bar is a picture of the number next to it, so only the text is read out.
function Progress({ percent }: { percent: number }) {
  const t = useT().home;
  return (
    <>
      <progress
        className="ui-progress hm-progress"
        value={percent}
        max={100}
        aria-hidden="true"
      />
      <span className="hm-progress__text">{t.progress(percent)}</span>
    </>
  );
}

// Project media cards: poster, format, status and progress. The home shows them wide; the
// projects page shows them as tall posters, which are that page's first stills (priority).
export function ProjectCards({
  projects,
  posters = false,
}: {
  projects: readonly Project[];
  posters?: boolean;
}) {
  const { home: t, common } = useT();
  return (
    <ul
      className={posters ? "hm-projects hm-projects--posters" : "hm-projects"}
      aria-label={t.projects.listLabel}
    >
      {projects.map((project) => (
        <li key={project.id} className="hm-projects__item">
          <Link
            className="hm-project"
            href={`/studio/projects/${project.id}/overview`}
          >
            <MediaFrame
              slot={projectSlot(project.id)}
              ratio={posters ? "4/5" : "16/9"}
              scrim
              decorative
              priority={posters}
              sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 33vw"
            >
              <span className="hm-project__title">{project.title}</span>
              <span className="hm-project__meta">
                {t.meta(
                  common.projectTypes[project.typeKey].label,
                  project.aspectRatio,
                )}
              </span>
            </MediaFrame>
            <span className="hm-project__foot">
              <StatusBadge status={project.status} />
              {project.progress !== null && (
                <Progress percent={project.progress} />
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Dashboard({
  role,
  name,
  projects,
  hour,
  today: serverToday,
}: {
  role: "creator" | "reviewer" | "admin";
  name: string;
  // Already filtered for the role by the page, on the server.
  projects: readonly Project[];
  // The hour on the server's clock (in the local demo, the visitor's machine). The greeting
  // keeps it after hydration, so the heading never changes its words once the page shows.
  hour: number;
  // The date on the server's clock; the visitor's own replaces it after hydration.
  today: string;
}) {
  const { home: t, common } = useT();
  const router = useRouter();
  const { locale } = useLocale();
  const today = useSyncExternalStore(
    subscribeNever,
    () => formatDay(locale, new Date()),
    () => serverToday,
  );

  const [featured, ...others] = projects;
  const review = role === "reviewer";

  // A brief typed on the landing page waits in sessionStorage; the wizard takes it. A reviewer
  // cannot start a project, so they stay here and the stored brief is left as it is.
  useEffect(() => {
    if (!review && hasBrief()) router.replace("/studio/new");
  }, [review, router]);

  const greeting =
    hour >= 5 && hour < 12
      ? t.greeting.morning
      : hour >= 12 && hour < 18
        ? t.greeting.afternoon
        : t.greeting.evening;
  const title = review
    ? t.reviewTitle
    : role === "creator"
      ? t.greetingFor(greeting, name.split(" ")[0] ?? name)
      : t.greetingPlain(greeting);
  // All three counts are those of the sample production; the strip's title names it.
  const stats = [
    [
      t.stats.approvedShots,
      t.stats.ratio(
        initialShots.filter((shot) => shot.status === "Approved").length,
        initialShots.length,
      ),
    ],
    [t.stats.openNotes, String(comments.length)],
    [
      t.stats.failedJobs,
      String(jobs.filter((job) => job.state === "Failed").length),
    ],
  ] as const;

  return (
    <div className="ui-container hm-home">
      <section className="hm-hero">
        <p className="hm-hero__date">{today}</p>
        <h1 className="hm-hero__title">{title}</h1>
        {review ? (
          featured && (
            <p className="hm-hero__lead">
              {t.reviewBody(featured.title, comments.length)}
            </p>
          )
        ) : (
          <>
            <p className="hm-hero__lead">{t.promptTitle}</p>
            <div className="hm-hero__prompt">
              <PromptBox variant="studio" />
            </div>
          </>
        )}
      </section>

      {featured && (
        <section className="hm-section">
          <h2 className="hm-section__title">
            {review ? t.sharedTitle : t.continueTitle}
          </h2>
          <Link
            className="hm-continue"
            href={`/studio/projects/${featured.id}/${review ? "activity" : "overview"}`}
          >
            <MediaFrame
              slot={projectSlot(featured.id)}
              ratio="21/9"
              className="hm-continue__frame"
              scrim
              decorative
              priority
              sizes="(max-width: 64rem) 100vw, 80vw"
            >
              <span className="hm-continue__row">
                <StatusBadge status={featured.status} />
                <span className="hm-continue__meta">
                  {t.meta(
                    common.projectTypes[featured.typeKey].label,
                    featured.aspectRatio,
                  )}
                </span>
              </span>
              <span className="hm-continue__title">{featured.title}</span>
              <span className="hm-continue__logline" lang={DEMO_LANG}>
                {featured.logline}
              </span>
              {featured.progress !== null && (
                <span className="hm-continue__row hm-continue__row--progress">
                  <Progress percent={featured.progress} />
                </span>
              )}
              <span className="ui-button ui-button--secondary hm-continue__action">
                {review ? t.reviewAction : t.continueAction}
                <ArrowRight aria-hidden="true" />
              </span>
            </MediaFrame>
          </Link>
        </section>
      )}

      {others.length > 0 && (
        <section className="hm-section">
          <div className="hm-section__head">
            <h2 className="hm-section__title">{t.moreTitle}</h2>
            <Link
              className="ui-button ui-button--ghost ui-button--sm"
              href="/studio/projects"
            >
              {t.allProjects}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <ProjectCards projects={others} />
        </section>
      )}

      {!review && (
        <section className="hm-section">
          <h2 className="hm-section__title">{t.formatsTitle}</h2>
          <FormatTiles variant="studio" />
        </section>
      )}

      <section className="hm-stats">
        <h2 className="hm-stats__title">
          <FlaskConical className="hm-stats__icon" aria-hidden="true" />
          {t.stats.title(demoProject.title)}
        </h2>
        <dl className="hm-stats__list">
          {stats.map(([label, value], index) => (
            <div key={index} className="hm-stat">
              <dt className="hm-stat__label">{label}</dt>
              <dd className="hm-stat__value">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="hm-stats__note">{t.stats.note}</p>
      </section>
    </div>
  );
}
