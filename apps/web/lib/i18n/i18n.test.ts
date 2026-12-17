import { describe, expect, it } from "vitest";
import { formatNumber, LOCALE_COOKIE, messages, parseLocale } from "./index";

function leaves(value: unknown, prefix = ""): [path: string, leaf: unknown][] {
  if (typeof value !== "object" || value === null) return [[prefix, value]];
  return Object.entries(value).flatMap(([key, child]) =>
    leaves(child, prefix ? `${prefix}.${key}` : key),
  );
}

function keyPaths(value: unknown): [path: string, type: string][] {
  return leaves(value).map(([path, leaf]) => [path, typeof leaf]);
}

// Turkish leaves that are rightly the same as the English: names, product terms Turkish crews
// use as they are, words spelled the same in both languages, and formats.
const SAME_IN_TURKISH = new Set([
  // The brand, the product and the legacy sample's bilingual title.
  "common.brand.mark",
  "common.brand.name",
  "common.brand.product",
  "shell.studio",
  "landing.samples.thresholdTitle",
  // Product and crew terms kept in English (glossary).
  "workspace.tabs.storyboard",
  "overview.cards.storyboard",
  "storyboard.title",
  "workspace.tabs.sponsor",
  "sponsor.title",
  "overview.loglineLabel",
  "story.logline",
  "settings.logline",
  "wizard.steps.0", // Format
  "production.prompt",
  "production.facts.model",
  "admin.db.label", // PostgreSQL
  "exports.presets.vertical.name", // Reels / Shorts
  // The same word in Turkish.
  "common.projectTypes.film.label", // Film
  "admin.providers.kinds.video",
  "production.inputs.video",
  "production.jobKinds.video",
  "timeline.trackNames.video",
  // Formats.
  "exports.frameRates.25",
  "exports.frameRates.30",
]);

describe("parseLocale", () => {
  it("accepts tr and falls back to en for anything else", () => {
    expect(parseLocale("tr")).toBe("tr");
    expect(parseLocale("xx")).toBe("en");
    expect(parseLocale("")).toBe("en");
    expect(parseLocale(undefined)).toBe("en");
    expect(parseLocale(null)).toBe("en");
  });

  it("exposes the locales and the cookie name", () => {
    expect(Object.keys(messages)).toEqual(["en", "tr"]);
    expect(LOCALE_COOKIE).toBe("synemaze.locale");
  });
});

describe("formatNumber", () => {
  it("writes decimals the way each language does, with no grouping", () => {
    expect(formatNumber("en", 12.4, 1)).toBe("12.4");
    expect(formatNumber("tr", 12.4, 1)).toBe("12,4");
    expect(formatNumber("tr", 0.123456, 3)).toBe("0,123");
    // Rounds like the toFixed it replaced, so English output is unchanged.
    expect(formatNumber("en", 18.25, 1)).toBe((18.25).toFixed(1));
    expect(formatNumber("en", 1920)).toBe("1920");
    expect(formatNumber("tr", 1920)).toBe("1920");
  });
});

describe("messages", () => {
  it("has every key path in both en and tr, with the same typeof", () => {
    const tr = new Map(keyPaths(messages.tr));
    const en = new Map(keyPaths(messages.en));
    expect(en.size).toBeGreaterThan(0);
    for (const [path, type] of en) expect(tr.get(path), path).toBe(type);
    for (const [path, type] of tr) expect(en.get(path), path).toBe(type);
  });

  it("has no empty Turkish string", () => {
    const empty = leaves(messages.tr)
      .filter(([, leaf]) => typeof leaf === "string" && !leaf.trim())
      .map(([path]) => path);
    expect(empty).toEqual([]);
  });

  it("translates every English string, apart from the allow-list", () => {
    const tr = new Map(leaves(messages.tr));
    const untranslated = leaves(messages.en)
      .filter(
        ([path, leaf]) =>
          typeof leaf === "string" &&
          tr.get(path) === leaf &&
          !SAME_IN_TURKISH.has(path),
      )
      .map(([path, leaf]) => `${path}: ${String(leaf)}`);
    expect(untranslated).toEqual([]);
  });

  it("uses Turkish film terms and the Turkish percent order", () => {
    const { tr } = messages;
    expect(tr.workspace.tabs.timeline).toBe("Kurgu");
    expect(tr.production.variantLabel("D")).toBe("Varyant D");
    expect(tr.production.jobLabel(tr.production.jobKinds.video, "02B")).toBe(
      "Video · Plan 02B",
    );
    expect(tr.sponsor.percent(formatNumber("tr", 12.4, 1))).toBe("%12,4");
  });

  it("carries the strings the front door and the provenance labels rely on", () => {
    const { common } = messages.en;
    expect(common.provenance).toEqual({
      mock: "Mock fixture",
      legacy: "Legacy animatic",
      sample: "Sample still",
    });
    expect(common.reviewerLocked).toBe("Reviewers can comment and approve.");
    expect(Object.keys(common.projectTypes)).toEqual([
      "film",
      "short_drama",
      "branded_content",
      "social_video",
    ]);
    expect(common.prompt.examples.length).toBeGreaterThan(0);
  });
});
