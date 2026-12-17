import {
  CircleAlert,
  CircleCheck,
  CircleSlash,
  Database,
  FlaskConical,
  HardDrive,
  Info,
  Plug,
  Server,
  type LucideIcon,
} from "lucide-react";
import { databaseHealth } from "@synemaze/db";
import {
  DeterministicImageProvider,
  DeterministicSpeechProvider,
  DeterministicTextPlanner,
  DeterministicVideoProvider,
} from "@synemaze/providers";
import { PageTitle } from "@/components/ui/page-title";
import { demoProject, initialShots, jobs, projectList } from "@/lib/demo-data";
import { getT } from "@/lib/i18n/server";

type Tone = "ok" | "err" | "info" | "neutral";

const TONES: Record<Tone, { badge: string; icon: LucideIcon }> = {
  ok: { badge: "ui-badge ui-badge--ok", icon: CircleCheck },
  err: { badge: "ui-badge ui-badge--err", icon: CircleAlert },
  info: { badge: "ui-badge ui-badge--info", icon: FlaskConical },
  neutral: { badge: "ui-badge", icon: CircleSlash },
};

// The adapters the worker runs (apps/worker/src/index.ts). Name, model and kind are read from
// them, not typed in here.
const ADAPTERS = [
  new DeterministicTextPlanner(),
  new DeterministicImageProvider(),
  new DeterministicVideoProvider(),
  new DeterministicSpeechProvider(),
];
// The optional external adapter keys of .env.example. Only their presence is read.
const EXTERNAL_KEYS = [
  "VIDEO_PROVIDER_API_KEY",
  "IMAGE_PROVIDER_API_KEY",
  "SPEECH_PROVIDER_API_KEY",
];

export async function AdminHealth() {
  const [db, messages] = await Promise.all([databaseHealth(), getT()]);
  const t = messages.admin;
  const dbState = db.reachable
    ? "healthy"
    : db.configured
      ? "unavailable"
      : "fixture";
  const services: {
    icon: LucideIcon;
    label: string;
    value: string;
    note: string;
    tone: Tone;
  }[] = [
    {
      icon: Database,
      label: t.db.label,
      value: t.db[dbState],
      // Why, in the words of the health check's safe message (db.safeMessage), translated.
      note: t.db.notes[dbState],
      tone: db.reachable ? "ok" : db.configured ? "err" : "info",
    },
    {
      icon: Server,
      label: t.queue.label,
      value: process.env.REDIS_URL ? t.queue.configured : t.queue.local,
      note: t.detail(t.queue.depth, t.notMeasured),
      tone: process.env.REDIS_URL ? "ok" : "info",
    },
    {
      icon: HardDrive,
      label: t.storage.label,
      value: process.env.S3_ENDPOINT ? t.storage.configured : t.storage.fixture,
      note: t.detail(t.storage.size, t.notMeasured),
      tone: process.env.S3_ENDPOINT ? "ok" : "info",
    },
    {
      icon: Plug,
      label: t.external.label,
      value: t.external.value,
      note: EXTERNAL_KEYS.some((key) => process.env[key])
        ? t.external.unused
        : t.external.none,
      tone: "neutral",
    },
  ];
  // Counted from lib/demo-data. null is a figure nothing here reads: it shows as Not measured.
  const usage: { label: string; value: string | null }[] = [
    { label: t.usage.projects, value: String(projectList.length) },
    {
      label: t.usage.shots(demoProject.title),
      value: String(initialShots.length),
    },
    { label: t.usage.jobs(demoProject.title), value: String(jobs.length) },
    {
      label: t.usage.failedJobs(demoProject.title),
      value: String(jobs.filter((job) => job.state === "Failed").length),
    },
    { label: t.usage.exports, value: null },
    { label: t.usage.cost, value: null },
  ];

  return (
    <div className="ui-container ad-page">
      <PageTitle as="h1" eyebrow={t.eyebrow} title={t.title} body={t.body} />

      <ul className="ad-services">
        {services.map((service, index) => {
          const tone = TONES[service.tone];
          return (
            <li key={index} className="ui-card ad-service">
              <p className="ad-service__label">
                <service.icon className="ad-service__icon" aria-hidden="true" />
                {service.label}
              </p>
              <p className={tone.badge}>
                <tone.icon aria-hidden="true" />
                {service.value}
              </p>
              <p className="ad-service__note">{service.note}</p>
            </li>
          );
        })}
      </ul>

      <div className="ad-columns">
        <section className="ui-card ui-stack">
          <header className="ad-head">
            <h2 className="ad-head__title">{t.providers.title}</h2>
            <p className="ad-head__body">{t.providers.body}</p>
          </header>
          <ul className="ad-providers">
            {ADAPTERS.map((adapter) => (
              <li key={adapter.id} className="ad-provider">
                <p className="ad-provider__name">
                  {messages.common.adapters[adapter.id]}
                </p>
                <p className="ui-badge ui-badge--ok">
                  <CircleCheck aria-hidden="true" />
                  {t.providers.ready}
                </p>
                <p className="ad-provider__meta">
                  {t.providers.kinds[adapter.capabilities().kind]}
                  <code className="ad-provider__model">{adapter.model}</code>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="ui-card ui-stack">
          <h2 className="ad-head__title">{t.usage.title}</h2>
          <dl className="ad-usage">
            {usage.map((item, index) => (
              <div key={index} className="ad-usage__item">
                <dt className="ad-usage__label">{item.label}</dt>
                <dd
                  className={
                    item.value === null
                      ? "ad-usage__value ad-usage__value--none"
                      : "ad-usage__value"
                  }
                >
                  {item.value ?? t.notMeasured}
                </dd>
              </div>
            ))}
          </dl>
          <p className="ad-usage__note">
            <Info className="ad-usage__note-icon" aria-hidden="true" />
            {t.usage.note}
          </p>
        </section>
      </div>
    </div>
  );
}
