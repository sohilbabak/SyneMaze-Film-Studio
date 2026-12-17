import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { HydrationMarker } from "@/components/hydration-marker";
import { messages } from "@/lib/i18n";
import { I18nProvider } from "@/lib/i18n/client";
import { getLocale } from "@/lib/i18n/server";

// Both faces carry Latin Extended, so Turkish (ş, ğ, ı, İ) renders in the real font.
// The opsz axis lets the display face tighten itself at headline sizes.
const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const body = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "SyneMaze Film Studio",
    template: "%s · SyneMaze Film Studio",
  },
  description:
    "An AI-assisted production workspace for structured stories, shot variants, timelines, sponsor evidence, and provenance-aware exports.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      className={`${display.variable} ${body.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="ui-skip-link" href="#main">
          {messages[locale].common.skipToContent}
        </a>
        <HydrationMarker />
        <I18nProvider locale={locale}>{children}</I18nProvider>
      </body>
    </html>
  );
}
