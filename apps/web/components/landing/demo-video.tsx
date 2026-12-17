"use client";

import Link from "next/link";
import { ArrowRight, CirclePlay } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Dialog, type DialogHandle } from "@/components/landing/dialog";
import { useLocale, useT } from "@/lib/i18n/client";

// The "Watch the demo" button and its dialog: a silent screen recording of the demo path in
// the interface language, with its steps as text. scripts/record-demo.ts makes the files.
export function DemoVideo(props: {
  // Where "Try it yourself" goes: the hero's sign-in path (app/page.tsx).
  href: string;
}): React.JSX.Element {
  const t = useT().landing.demo;
  const { locale } = useLocale();
  const id = useId();
  const dialog = useRef<DialogHandle>(null);
  const video = useRef<HTMLVideoElement>(null);
  // The video and its poster load only once the dialog has been opened.
  const [opened, setOpened] = useState(false);
  const file = `/media/demo/walkthrough-${locale}`;
  return (
    <>
      <button
        type="button"
        className="ui-button ui-button--secondary lp-hero__demo"
        onClick={(event) => {
          setOpened(true);
          dialog.current?.open(event.currentTarget);
        }}
      >
        <CirclePlay aria-hidden="true" />
        {t.open}
      </button>
      <Dialog
        ref={dialog}
        title={t.title}
        lead={<p className="lp-dialog__note">{t.note}</p>}
        closeLabel={t.close}
        onClose={() => video.current?.pause()}
      >
        <div className="lp-demo">
          {opened && (
            <video
              ref={video}
              className="lp-demo__video"
              src={`${file}.mp4`}
              poster={`${file}.jpg`}
              // The recorded page (1280×720) and the caption band under it.
              width={1280}
              height={776}
              controls
              playsInline
              preload="metadata"
              aria-label={t.video}
              aria-describedby={`${id}-steps`}
            />
          )}
          <h3 className="lp-demo__title">{t.stepsTitle}</h3>
          {/* The text alternative of the video, which has no sound. */}
          <ol id={`${id}-steps`} className="lp-demo__steps">
            {t.steps.map((step, index) => (
              <li key={step.title} className="lp-demo__step">
                <span className="lp-demo__number" aria-hidden="true">
                  {index + 1}
                </span>
                <strong className="lp-demo__step-title">{step.title}</strong>
                <span className="lp-demo__step-body">{step.body}</span>
              </li>
            ))}
          </ol>
          <Link className="ui-button ui-button--primary" href={props.href}>
            {t.try}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </Dialog>
    </>
  );
}
