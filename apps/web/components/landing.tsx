import Link from "next/link";
import { ArrowRight, CircleHelp } from "lucide-react";
import { DemoVideo } from "@/components/landing/demo-video";
import { FeaturedRow } from "@/components/landing/featured-row";
import { MediaCredits } from "@/components/landing/media-credits";
import { SampleGallery } from "@/components/landing/sample-gallery";
import { sampleGallery } from "@/components/landing/samples";
import { Brand } from "@/components/ui/brand";
import { FormatTiles } from "@/components/ui/format-tiles";
import { LocaleSwitch } from "@/components/ui/locale-switch";
import { MediaFrame } from "@/components/ui/media-frame";
import { PromptBox } from "@/components/ui/prompt-box";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import { demoProject, initialShots, scenes } from "@/lib/demo-data";
import { getT } from "@/lib/i18n/server";
import { media, shotSlot, type MediaSlot } from "@/lib/media";

// The red lighthouse stands right of centre, so the headline and the prompt box sit on the
// dark half of the picture and the subject stays in view.
const HERO: MediaSlot = "variant-b";
const PROVENANCE_STILL: MediaSlot = "hero-wide";
// One shot and the alternate stills the manifest holds for it.
const TAKES_SHOT = "shot_3";
const TAKE_ALTERNATES: MediaSlot[] = ["variant-b", "variant-d"];
// The workflow steps in order. Each key names both the copy and the picture of a step.
const STEPS = ["story", "variants", "assembly"] as const;

export async function Landing(props: {
  start: string;
}): Promise<React.JSX.Element> {
  const t = await getT();
  const l = t.landing;
  const sections = [
    ["#workflow", l.nav.workflow],
    ["#samples", l.nav.samples],
    ["#provenance", l.nav.provenance],
  ] as const;
  const shots = initialShots.map((shot) => ({
    id: shot.id,
    code: shot.code,
    title: shot.title,
    sceneNumber: shot.scene,
    sceneTitle:
      scenes.find((scene) => scene.number === shot.scene)?.title ?? "",
  }));
  const takesShot = initialShots.find((shot) => shot.id === TAKES_SHOT);
  const takeSlots = [shotSlot(TAKES_SHOT), ...TAKE_ALTERNATES];
  // An asset reference, one shot with its alternate stills, the shots in timeline order.
  const stepMedia: Record<(typeof STEPS)[number], React.ReactNode> = {
    story: (
      <MediaFrame slot="prop-recorder" sizes="(max-width: 64rem) 100vw, 58vw" />
    ),
    variants: (
      <figure className="lp-step__figure">
        <ul className="lp-step__grid lp-step__grid--takes">
          {takeSlots.map((slot, index) => (
            <li
              key={slot}
              className={index === 0 ? "lp-step__take--main" : undefined}
            >
              <MediaFrame
                slot={slot}
                badge={false}
                decorative
                className={index === 0 ? "lp-step__fill" : ""}
                sizes={
                  index === 0
                    ? "(max-width: 64rem) 67vw, 38vw"
                    : "(max-width: 64rem) 33vw, 19vw"
                }
              />
            </li>
          ))}
        </ul>
        <figcaption className="lp-step__caption">
          <ProvenanceBadge kind={media[shotSlot(TAKES_SHOT)].provenance} />
          {l.workflow.takesLabel(takesShot?.code ?? "", TAKE_ALTERNATES.length)}
        </figcaption>
      </figure>
    ),
    assembly: (
      <figure className="lp-step__figure">
        <ul className="lp-step__grid lp-step__grid--timeline">
          {initialShots.map((shot) => (
            <li key={shot.id}>
              <MediaFrame
                slot={shotSlot(shot.id)}
                badge={false}
                decorative
                sizes="(max-width: 64rem) 34vw, 20vw"
              />
            </li>
          ))}
        </ul>
        <figcaption className="lp-step__caption">
          <ProvenanceBadge kind={media[shotSlot("shot_1")].provenance} />
          {l.workflow.timelineLabel(initialShots.length)}
        </figcaption>
      </figure>
    ),
  };

  return (
    <div className="lp-page">
      <header className="lp-nav">
        <div className="ui-container lp-nav__inner">
          <Brand href="/" />
          <nav className="lp-nav__links" aria-label={l.nav.label}>
            {sections.map(([href, label]) => (
              <a key={href} className="lp-nav__link" href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="lp-nav__actions">
            <LocaleSwitch />
            <Link
              className="ui-button ui-button--secondary ui-button--sm"
              href="/sign-in"
            >
              {l.nav.signIn}
            </Link>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="lp-hero">
          <div className="lp-hero__media">
            <MediaFrame
              slot={HERO}
              badge={false}
              priority
              bleed
              className="lp-hero__still"
              // On a phone the still is a band cropped from a wider picture.
              sizes="(max-width: 40rem) 140vw, 100vw"
            />
          </div>
          <div className="lp-hero__shade" aria-hidden="true" />
          <div className="ui-container lp-hero__inner">
            <h1 className="lp-hero__title">{l.hero.title}</h1>
            <p className="lp-hero__body">{l.hero.body}</p>
            <DemoVideo href={props.start} />
            <div className="lp-hero__prompt">
              <PromptBox variant="landing" href={props.start} />
            </div>
          </div>
          <div className="ui-container lp-hero__foot">
            <p className="lp-hero__credit">
              <ProvenanceBadge kind={media[HERO].provenance} />
              {l.hero.caption(demoProject.title)}
            </p>
          </div>
        </section>

        <FeaturedRow
          film={demoProject.title}
          sceneCount={scenes.length}
          shots={shots}
        />

        <section className="ui-container lp-section lp-formats">
          <div className="lp-heading lp-heading--center">
            <h2 className="lp-heading__title">{l.formats.title}</h2>
            <p className="lp-heading__body">{l.formats.body}</p>
          </div>
          <FormatTiles variant="landing" href={props.start} />
        </section>

        <section id="samples" className="ui-container lp-section lp-samples">
          <div className="lp-heading">
            <h2 className="lp-heading__title">{l.samples.title}</h2>
            <p className="lp-heading__body">{l.samples.body}</p>
          </div>
          <SampleGallery
            {...sampleGallery(l.samples, t.common.projectTypes)}
          />
        </section>

        <section id="workflow" className="ui-container lp-section lp-workflow">
          <div className="lp-heading lp-heading--wide">
            <p className="ui-eyebrow">{l.workflow.eyebrow}</p>
            <h2 className="lp-heading__title">{l.workflow.title}</h2>
            <p className="lp-heading__body">{l.workflow.body}</p>
          </div>
          <ol className="lp-steps">
            {STEPS.map((key, index) => (
              <li key={key} className="lp-step">
                <div className="lp-step__media">{stepMedia[key]}</div>
                <div className="lp-step__text">
                  <span className="lp-step__number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="lp-step__title">
                    {l.workflow.steps[key].title}
                  </h3>
                  <p className="lp-step__body">{l.workflow.steps[key].body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="provenance" className="ui-container lp-section">
          <div className="lp-provenance__panel">
            <MediaFrame
              slot={PROVENANCE_STILL}
              badge={false}
              className="lp-provenance__still"
            />
            <div className="lp-provenance__shade" aria-hidden="true" />
            <div className="lp-provenance__inner">
              <div className="lp-heading">
                <p className="ui-eyebrow">{l.provenance.eyebrow}</p>
                <h2 className="lp-heading__title">{l.provenance.title}</h2>
                <p className="lp-heading__body">{l.provenance.body}</p>
                <Link
                  className="ui-button ui-button--secondary lp-provenance__cta"
                  href="/sign-in"
                >
                  {l.provenance.cta}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <dl className="lp-legend" aria-label={l.provenance.legendLabel}>
                {(["mock", "legacy", "sample"] as const).map((kind) => (
                  <div key={kind} className="lp-legend__row">
                    <dt>
                      <ProvenanceBadge kind={kind} />
                    </dt>
                    <dd>{l.provenance.labels[kind]}</dd>
                  </div>
                ))}
                <div className="lp-legend__row">
                  <dt>
                    <span className="ui-badge">
                      <CircleHelp aria-hidden="true" />
                      {l.provenance.notMeasured.label}
                    </span>
                  </dt>
                  <dd>{l.provenance.notMeasured.body}</dd>
                </div>
              </dl>
            </div>
            <p className="lp-provenance__credit">
              <ProvenanceBadge kind={media[PROVENANCE_STILL].provenance} />
              {l.provenance.caption}
            </p>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="ui-container lp-footer__inner">
          <div className="lp-footer__brand">
            <Brand href="/" />
            <p className="lp-footer__line">{l.footer.line}</p>
            <p className="lp-footer__line">{l.footer.languages}</p>
          </div>
          <nav className="lp-footer__nav" aria-label={l.footer.navLabel}>
            {sections.map(([href, label]) => (
              <a key={href} className="lp-footer__link" href={href}>
                {label}
              </a>
            ))}
            <MediaCredits />
            <Link className="lp-footer__link" href="/sign-in">
              {l.nav.signIn}
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
