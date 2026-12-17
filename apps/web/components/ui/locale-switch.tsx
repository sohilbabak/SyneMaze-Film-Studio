"use client";

import { Languages } from "lucide-react";
import { useLocale, useT } from "@/lib/i18n/client";

// Shows the current language and switches to the other one. The accessible name is
// "Change language EN": it holds the visible code, as WCAG 2.5.3 (Label in Name) asks.
export function LocaleSwitch(): React.JSX.Element {
  const t = useT().common;
  const { locale, setLocale } = useLocale();
  return (
    <button
      type="button"
      className="ui-button ui-button--ghost ui-button--sm"
      onClick={() => setLocale(locale === "en" ? "tr" : "en")}
    >
      <Languages aria-hidden="true" />
      <span className="ui-visually-hidden">{t.changeLanguage}</span>{" "}
      {locale.toUpperCase()}
    </button>
  );
}
