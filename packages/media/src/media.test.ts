import { describe, expect, it } from "vitest";
import { createProductionManifest, exportPreset } from "./index";

describe("production manifests", () => {
  it("binds a stable checksum to the timeline revision", () => {
    const base = { projectId: "project-demo", timelineRevision: 3, generatedAt: "2026-08-18T00:00:00.000Z", clips: [], transformations: ["cut"], provenance: [] } as const;
    expect(createProductionManifest(base).checksum.value).toBe(createProductionManifest(base).checksum.value);
    expect(createProductionManifest({ ...base, timelineRevision: 4 }).checksum.value).not.toBe(createProductionManifest(base).checksum.value);
  });
  it("defines the three delivery geometries", () => { expect(exportPreset("16:9")).toEqual({ width: 1920, height: 1080 }); expect(exportPreset("9:16").height).toBe(1920); expect(exportPreset("1:1").width).toBe(exportPreset("1:1").height); });
});
