"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n/client";

function Lockup(): React.JSX.Element {
  const t = useT().common.brand;
  return (
    <>
      <span className="ui-brand__mark" aria-hidden="true">
        {t.mark}
      </span>
      <span className="ui-brand__word">
        <span className="ui-brand__name">{t.name}</span>
        <span className="ui-brand__product">{t.product}</span>
      </span>
    </>
  );
}

// The SyneMaze lockup, a link home: "/" on the front door, "/studio" in the studio.
export function Brand({
  href,
  ...rest
}: {
  href: string;
  onClick?: () => void;
}): React.JSX.Element {
  const t = useT().common.brand;
  return (
    <Link className="ui-brand" href={href} aria-label={t.home} {...rest}>
      <Lockup />
    </Link>
  );
}

// The same lockup as a picture, where the brand is shown rather than linked (the Brand kit
// asset). Hidden from screen readers: the card around it names it.
export function BrandLockup(props: { className?: string }): React.JSX.Element {
  return (
    <span
      className={props.className ? `ui-brand ${props.className}` : "ui-brand"}
      aria-hidden="true"
    >
      <Lockup />
    </span>
  );
}
