import { createHash } from "node:crypto";

export type ManifestClip = { id: string; objectKey: string; startSeconds: number; endSeconds: number; trimIn: number; trimOut: number; provider: string; model: string; prompt?: string };
export type ProductionManifestInput = { projectId: string; timelineRevision: number; generatedAt: string; clips: readonly ManifestClip[]; transformations: readonly string[]; provenance: readonly { assetId: string; source: "mock" | "external" | "legacy" | "uploaded"; note: string }[] };

export function sha256(value: string | Uint8Array): string { return createHash("sha256").update(value).digest("hex"); }

export function createProductionManifest(input: ProductionManifestInput) {
  const canonical = JSON.stringify(input);
  return { schemaVersion: "synemaze-production-manifest/v1", ...input, checksum: { algorithm: "sha256", value: sha256(canonical) } };
}

export function exportPreset(ratio: "16:9" | "9:16" | "1:1") {
  return ratio === "16:9" ? { width: 1920, height: 1080 } : ratio === "9:16" ? { width: 1080, height: 1920 } : { width: 1080, height: 1080 };
}
