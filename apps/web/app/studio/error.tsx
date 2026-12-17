"use client";

import Link from "next/link";
import { CircleAlert, RotateCcw } from "lucide-react";
import { useT } from "@/lib/i18n/client";

export default function StudioError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  const t = useT().states.error;
  return (
    <div className="ui-container stt-screen" role="alert">
      <span className="stt-screen__mark" aria-hidden="true">
        <CircleAlert className="stt-screen__icon" />
      </span>
      <h1 className="stt-screen__title">{t.title}</h1>
      <p className="stt-screen__body">{t.body}</p>
      <div className="stt-screen__actions">
        <button
          type="button"
          className="ui-button ui-button--primary"
          onClick={() => unstable_retry()}
        >
          <RotateCcw aria-hidden="true" />
          {t.retry}
        </button>
        <Link className="ui-button ui-button--secondary" href="/studio">
          {t.studio}
        </Link>
      </div>
    </div>
  );
}
