import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  assetSlot,
  media,
  missingSlots,
  shotSlot,
  takeTransform,
  takeWindow,
  typeSlot,
  variantMedia,
  type MediaSlot,
  type Take,
} from "./media";

const publicDir = fileURLToPath(new URL("../public", import.meta.url));
const slots = Object.keys(media) as MediaSlot[];

describe("media manifest", () => {
  it("has a file under public/ for every slot except the listed missing ones", () => {
    const withoutFile = slots.filter((slot) => !existsSync(publicDir + media[slot].src));
    expect(withoutFile.sort()).toEqual([...missingSlots].sort());
  });

  it("labels each slot by its prefix: shot and variant mock, legacy legacy, the rest sample", () => {
    for (const slot of slots) {
      const expected = /^(shot|variant)-/.test(slot)
        ? "mock"
        : slot.startsWith("legacy-")
          ? "legacy"
          : "sample";
      expect(media[slot].provenance, slot).toBe(expected);
    }
  });

  it("credits every non-legacy item with an https url and no legacy item", () => {
    for (const slot of slots) {
      if (slot.startsWith("legacy-")) expect(media[slot].credit, slot).toBeUndefined();
      else expect(media[slot].credit?.url, slot).toMatch(/^https:\/\//);
    }
  });

  it("gives every focal point as two percentages, 10 to 90 so a take never shows an edge", () => {
    for (const slot of slots) {
      const focus = media[slot].focus;
      if (focus === undefined) continue;
      expect(focus, slot).toMatch(/^\d{1,2}(\.\d+)?% \d{1,2}(\.\d+)?%$/);
      for (const value of focus.split(" ").map((part) => parseFloat(part))) {
        expect(value, slot).toBeGreaterThanOrEqual(10);
        expect(value, slot).toBeLessThanOrEqual(90);
      }
    }
    expect(media["shot-02b"].focus).toBeDefined();
  });

  it("maps shots and assets to slots", () => {
    expect(shotSlot("shot_4")).toBe("shot-02b");
    expect(shotSlot("nope")).toBe("shot-02a");
    expect(assetSlot("SyneMaze Studio")).toBeNull();
    expect(typeSlot("branded_content")).toBe("legacy-01");
  });

  it("gives Shot 02A's variants its three alternate stills and other shots their own still", () => {
    const takes: Take[] = ["a", "b", "c", "d"];
    expect(takes.map((take) => variantMedia("shot_3", take))).toEqual([
      { slot: "shot-02a", take: "a" },
      { slot: "variant-b", take: "a" },
      { slot: "variant-c", take: "a" },
      { slot: "variant-d", take: "a" },
    ]);
    expect(variantMedia("shot_4", "c")).toEqual({ slot: "shot-02b", take: "c" });
  });

  it("frames each take inside the still and leaves take a as shot", () => {
    for (const slot of slots) {
      for (const take of ["b", "c", "d"] as const) {
        const { scale, left, top } = takeWindow(slot, take);
        const size = 1 / scale;
        const where = `${slot} take ${take}`;
        expect(scale, where).toBeGreaterThan(1);
        expect(left, where).toBeGreaterThanOrEqual(0);
        expect(top, where).toBeGreaterThanOrEqual(0);
        expect(left + size, where).toBeLessThanOrEqual(1 + 1e-9);
        expect(top + size, where).toBeLessThanOrEqual(1 + 1e-9);
      }
      expect(takeTransform(slot, "a")).toBeUndefined();
    }
  });

  // Two takes read as different framings at filmstrip size (about 146 by 82 px) when their
  // windows' centres are at least a quarter of the frame apart (about 36 px across), or one
  // window is at least 1.6 times as wide as the other. The old b (2.2x on the subject) and c
  // (1.5x, the subject at the right third) of 02B were 0.08 apart at 1.47 times: alike.
  it("gives every reframed shot four clearly different takes", () => {
    const takes: Take[] = ["a", "b", "c", "d"];
    const reframed = ["shot_1", "shot_2", "shot_3", "shot_4", "shot_5", "shot_6"].filter(
      (shot) => variantMedia(shot, "b").take === "b",
    );
    expect(reframed).toHaveLength(5);
    for (const shot of reframed) {
      const slot = shotSlot(shot);
      const frames = takes.map((take) => {
        const { scale, left, top } = takeWindow(slot, take);
        const size = 1 / scale;
        return { take, size, x: left + size / 2, y: top + size / 2 };
      });
      for (const [i, one] of frames.entries())
        for (const other of frames.slice(i + 1)) {
          const apart = Math.hypot(one.x - other.x, one.y - other.y);
          const wider = Math.max(one.size, other.size) / Math.min(one.size, other.size);
          expect(
            apart >= 0.25 || wider >= 1.6,
            `${shot} ${one.take}/${other.take}: ${apart.toFixed(2)} apart, ${wider.toFixed(2)} times`,
          ).toBe(true);
        }
    }
  });
});
