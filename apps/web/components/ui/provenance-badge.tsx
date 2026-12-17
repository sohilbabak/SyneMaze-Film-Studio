"use client";

import { Film, FlaskConical, ImageIcon, type LucideIcon } from "lucide-react";
import { useT } from "@/lib/i18n/client";
import type { Provenance } from "@/lib/media";

const ICONS: Record<Provenance, LucideIcon> = {
  mock: FlaskConical,
  legacy: Film,
  sample: ImageIcon,
};

// Says where a still comes from. Dark and blurred so it reads over any picture and on any surface.
export function ProvenanceBadge(props: {
  kind: Provenance;
  className?: string;
}): React.JSX.Element {
  const label = useT().common.provenance[props.kind];
  const Icon = ICONS[props.kind];
  return (
    <span className={`ui-badge ui-provenance ${props.className ?? ""}`.trim()}>
      <Icon aria-hidden="true" />
      {label}
    </span>
  );
}
