// Mirror of apps/web/app/styles/tokens.css, for code that needs a token value outside CSS.
// apps/web/app/styles/tokens.test.ts fails when the two disagree.
export const designTokens = {
  "--bg": "#0a0a09",
  "--surface-1": "#151514",
  "--surface-2": "#1f1f1d",
  "--surface-3": "#2b2b28",
  "--line": "rgb(245 243 238 / 0.12)",
  "--line-strong": "rgb(245 243 238 / 0.24)",
  "--text": "#f5f3ee",
  "--text-2": "#bcb9b2",
  "--text-3": "#a09d95",
  "--accent": "#efb93f",
  "--accent-strong": "#ffd166",
  "--accent-ink": "#1a1203",
  "--accent-soft": "rgb(239 185 63 / 0.14)",
  "--ok": "#5fcf9a",
  "--warn": "#f59a5a",
  "--err": "#f6898b",
  "--info": "#7db7f7",
  "--radius-s": "8px",
  "--radius-m": "12px",
  "--radius-l": "16px",
  "--radius-xl": "24px",
  "--radius-pill": "999px",
  "--space-1": "4px",
  "--space-2": "8px",
  "--space-3": "12px",
  "--space-4": "16px",
  "--space-5": "20px",
  "--space-6": "24px",
  "--space-7": "32px",
  "--space-8": "40px",
  "--space-9": "56px",
  "--space-10": "80px",
  "--text-xs": "0.8125rem",
  "--text-sm": "0.875rem",
  "--text-md": "1rem",
  "--text-lg": "1.125rem",
  "--text-xl": "1.375rem",
  "--text-2xl": "1.75rem",
  "--text-3xl": "2.25rem",
  "--text-4xl": "3rem",
  "--text-5xl": "clamp(2.5rem, 1.6rem + 3.7vw, 4rem)",
  "--font-mono":
    'ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, monospace',
  "--shadow-1": "0 1px 2px rgb(0 0 0 / 0.4), 0 6px 16px rgb(0 0 0 / 0.28)",
  "--shadow-2": "0 2px 6px rgb(0 0 0 / 0.4), 0 24px 64px rgb(0 0 0 / 0.5)",
  "--ease": "cubic-bezier(0.2, 0.7, 0.2, 1)",
  "--dur-1": "150ms",
  "--dur-2": "250ms",
  "--page-max": "1440px",
  "--gutter": "clamp(16px, 4vw, 56px)",
} as const;

export type DesignToken = keyof typeof designTokens;

// WCAG 2 contrast ratio between two #rrggbb colours.
export function contrastRatio(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r = 0, g = 0, bl = 0] = [1, 3, 5].map((i) => {
      const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort(
    (x, y) => y - x,
  );
  return (light + 0.05) / (dark + 0.05);
}
