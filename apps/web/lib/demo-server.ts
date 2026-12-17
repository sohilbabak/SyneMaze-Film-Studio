import "server-only";
import { calculateSponsorGeometry } from "@synemaze/core";
import { createProductionManifest, exportPreset } from "@synemaze/media";
import { DeterministicVideoProvider } from "@synemaze/providers";
import {
  demoProject,
  initialShots,
  sponsorDuration,
  sponsorFrame,
  sponsorPlacements,
  sponsorSafeArea,
  timelineRevision,
} from "./demo-data";

// Values computed from the demo records with @synemaze/core, media and providers, which use
// node:crypto. Server only: the project page passes them to its sections as props, so the
// browser never loads those packages.

const manifest = createProductionManifest({
  projectId: demoProject.id, timelineRevision, generatedAt: "2026-08-18T14:30:00.000Z",
  clips: initialShots.map((shot, index) => ({ id: shot.id, objectKey: `mock/${shot.id}.mp4`, startSeconds: initialShots.slice(0, index).reduce((sum, item) => sum + item.duration, 0), endSeconds: initialShots.slice(0, index + 1).reduce((sum, item) => sum + item.duration, 0), trimIn: 0, trimOut: 0, provider: "mock-video", model: "synemaze-motion-fixture-v1", prompt: shot.prompt })),
  transformations: ["ordered-cut", "caption-burn-in:off", "logo-overlay:geometry-v1", "audio-normalize:-16LUFS"],
  provenance: initialShots.map((shot) => ({ assetId: shot.id, source: "mock" as const, note: "Deterministic local fixture; not externally AI-generated motion" })),
});

export const workspaceData = {
  manifest,
  // The frame size of each export preset.
  exportSizes: {
    "16:9": exportPreset("16:9"),
    "9:16": exportPreset("9:16"),
    "1:1": exportPreset("1:1"),
  },
  sponsorGeometry: calculateSponsorGeometry(sponsorPlacements, sponsorFrame, sponsorDuration, sponsorSafeArea),
  // What the local mock video adapter declares: Production offers exactly these choices.
  videoCapabilities: new DeterministicVideoProvider().capabilities(),
};
export type WorkspaceData = typeof workspaceData;
