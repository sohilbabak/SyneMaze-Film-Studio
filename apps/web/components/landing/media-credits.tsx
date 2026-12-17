"use client";

import { ExternalLink } from "lucide-react";
import { useRef } from "react";
import { Dialog, type DialogHandle } from "@/components/landing/dialog";
import { useT } from "@/lib/i18n/client";
import { media, missingSlots, type MediaSlot } from "@/lib/media";

// A still that ships and has a credit gets a line. The legacy keyframes have none.
const CREDITED = (Object.keys(media) as MediaSlot[]).flatMap((slot) => {
  const { credit } = media[slot];
  return credit && !missingSlots.includes(slot) ? [{ slot, credit }] : [];
});

export function MediaCredits(): React.JSX.Element {
  const t = useT();
  const dialog = useRef<DialogHandle>(null);
  return (
    <>
      <button
        type="button"
        className="lp-footer__link"
        onClick={(event) => dialog.current?.open(event.currentTarget)}
      >
        {t.landing.credits.open}
      </button>
      <Dialog
        ref={dialog}
        title={t.landing.credits.title}
        lead={
          <p className="lp-dialog__note">
            {t.landing.credits.body(t.landing.samples.thresholdTitle)}
          </p>
        }
        closeLabel={t.landing.credits.close}
      >
        <ul className="lp-credits">
          {CREDITED.map(({ slot, credit }) => (
            <li key={slot} className="lp-credits__item">
              <span className="lp-credits__what">
                {t.common.mediaAlt[slot]}
              </span>
              <a
                className="lp-credits__link"
                href={credit.url}
                target="_blank"
                rel="noreferrer"
              >
                {t.landing.credits.by(credit.author, credit.source)}
                <ExternalLink className="lp-credits__icon" aria-hidden="true" />
                <span className="ui-visually-hidden">
                  {t.landing.credits.newTab}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Dialog>
    </>
  );
}
