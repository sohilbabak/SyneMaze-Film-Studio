import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { contrastRatio, designTokens } from "@synemaze/ui";

const css = readFileSync(
  fileURLToPath(new URL("./tokens.css", import.meta.url)),
  "utf8",
);
// The first :root block holds the tokens; the reduced-motion block after it only zeroes durations.
const root =
  css.replace(/\/\*[\s\S]*?\*\//g, "").match(/:root\s*\{([^}]*)\}/)?.[1] ?? "";
const tokens = Object.fromEntries(
  [...root.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((match) => [
    match[1],
    match[2]?.trim(),
  ]),
);

describe("design tokens", () => {
  it("keeps the packages/ui mirror equal to tokens.css", () => {
    expect(tokens).toEqual(designTokens);
  });

  it("keeps every text token at 4.5:1 or better on the lightest surface", () => {
    for (const name of ["--text", "--text-2", "--text-3"] as const) {
      expect(
        contrastRatio(designTokens[name], designTokens["--surface-3"]),
        name,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps the ink readable on the accent", () => {
    expect(
      contrastRatio(designTokens["--accent-ink"], designTokens["--accent"]),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(
        designTokens["--accent-ink"],
        designTokens["--accent-strong"],
      ),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("zeroes the durations under reduced motion", () => {
    expect(css).toMatch(
      /prefers-reduced-motion: reduce[\s\S]*--dur-1: 0ms;[\s\S]*--dur-2: 0ms;/,
    );
  });
});
