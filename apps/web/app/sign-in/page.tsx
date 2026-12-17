import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/sign-in-form";
import { Brand } from "@/components/ui/brand";
import { LocaleSwitch } from "@/components/ui/locale-switch";
import { MediaFrame } from "@/components/ui/media-frame";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import { currentUser } from "@/lib/auth";
import { demoProject, initialShots } from "@/lib/demo-data";
import { getT } from "@/lib/i18n/server";
import { media, shotSlot } from "@/lib/media";

// Shot 03A, the lantern path: it is the picture of the headline beside it.
const SHOT_ID = "shot_5";
const STILL = shotSlot(SHOT_ID);

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT()).signIn.metaTitle };
}

export default async function SignInPage() {
  // Already signed in: the studio, whose home takes a waiting brief on to the wizard.
  if (await currentUser()) redirect("/studio");
  const t = (await getT()).signIn;
  const shot = initialShots.find((item) => item.id === SHOT_ID);
  return (
    <main id="main" className="si-page">
      <section className="si-art">
        <MediaFrame
          slot={STILL}
          badge={false}
          priority
          bleed
          className="si-art__still"
          // Beside the form the still fills the height, so a wide picture is scaled by its
          // height: about 1.54 times the viewport height in width.
          sizes="(max-width: 64rem) 100vw, 154vh"
        />
        <div className="si-art__shade" aria-hidden="true" />
        <Brand href="/" />
        <div className="si-art__copy">
          <p className="si-art__headline">{t.art.headline}</p>
          <p className="si-art__credit">
            <ProvenanceBadge kind={media[STILL].provenance} />
            {t.art.caption(
              demoProject.title,
              shot?.code ?? "",
              shot?.title ?? "",
            )}
          </p>
        </div>
      </section>
      <section className="si-panel">
        <div className="si-panel__bar">
          <LocaleSwitch />
        </div>
        <SignInForm />
      </section>
    </main>
  );
}
