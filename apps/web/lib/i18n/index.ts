import { en } from "./messages/en";
import { tr } from "./messages/tr";

export type Locale = "en" | "tr";
export const LOCALE_COOKIE = "synemaze.locale";

export function parseLocale(value: string | undefined | null): Locale {
  return value === "tr" ? "tr" : "en";
}

// "Wednesday 18 November": day first, like the dates in the demo data.
const INTL_LOCALES: Record<Locale, string> = { en: "en-GB", tr: "tr-TR" };

export function formatDay(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

// A number shown on screen, with `digits` decimals: "12.4" in English, "12,4" in Turkish.
// No grouping, so a frame size stays "1920". The messages place units and the percent sign.
export function formatNumber(
  locale: Locale,
  value: number,
  digits = 0,
): string {
  return new Intl.NumberFormat(INTL_LOCALES[locale], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: false,
  }).format(value);
}

// The English messages define the shape. String leaves widen to `string` so a translation
// can differ; function leaves (interpolation) keep their signature.
type Widen<T> = T extends string
  ? string
  : T extends (...args: never[]) => unknown
    ? T
    : { readonly [K in keyof T]: Widen<T[K]> };

export type Messages = Widen<typeof en>;

export const messages: Record<Locale, Messages> = { en, tr };
