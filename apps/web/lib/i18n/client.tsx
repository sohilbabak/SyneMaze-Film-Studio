"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext } from "react";
import { LOCALE_COOKIE, messages, type Locale, type Messages } from "./index";

// Only the locale string crosses the server/client boundary. The messages are picked here,
// on the client, so a message may be a function.
const LocaleContext = createContext<Locale>("en");

export function I18nProvider(props: {
  locale: Locale;
  children: React.ReactNode;
}): React.JSX.Element {
  return <LocaleContext value={props.locale}>{props.children}</LocaleContext>;
}

export function useT(): Messages {
  return messages[useContext(LocaleContext)];
}

export function useLocale(): { locale: Locale; setLocale(next: Locale): void } {
  const locale = useContext(LocaleContext);
  const router = useRouter();
  return {
    locale,
    setLocale(next) {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      router.refresh();
    },
  };
}
