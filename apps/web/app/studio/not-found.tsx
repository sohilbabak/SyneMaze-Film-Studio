import Link from "next/link";
import { Compass } from "lucide-react";
import { getT } from "@/lib/i18n/server";

// Rendered inside the studio shell for notFound() thrown anywhere under /studio. Next 16.2
// ignores metadata exported here, so every page that throws notFound() titles itself
// "Page not found" in its own generateMetadata, and this file adds no <title>.
export default async function StudioNotFound() {
  const t = (await getT()).states.notFound;
  return (
    <div className="ui-container stt-screen">
      <span className="stt-screen__mark" aria-hidden="true">
        <Compass className="stt-screen__icon" />
      </span>
      <h1 className="stt-screen__title">{t.title}</h1>
      <p className="stt-screen__body">{t.body}</p>
      <div className="stt-screen__actions">
        <Link className="ui-button ui-button--primary" href="/studio">
          {t.studio}
        </Link>
      </div>
    </div>
  );
}
