import Link from "next/link";
import { Compass } from "lucide-react";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  return { title: (await getT()).states.notFound.pageTitle };
}

// Unknown URLs outside the studio: no shell here, so the block is the page.
export default async function NotFound() {
  const t = (await getT()).states.notFound;
  return (
    <main id="main" className="ui-container stt-screen stt-screen--page">
      <span className="stt-screen__mark" aria-hidden="true">
        <Compass className="stt-screen__icon" />
      </span>
      <h1 className="stt-screen__title">{t.title}</h1>
      <p className="stt-screen__body">{t.body}</p>
      <div className="stt-screen__actions">
        <Link className="ui-button ui-button--primary" href="/">
          {t.start}
        </Link>
      </div>
    </main>
  );
}
