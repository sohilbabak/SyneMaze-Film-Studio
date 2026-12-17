import { stableId, type GenerationState } from "@synemaze/core";

export type ProviderKind = "text" | "image" | "video" | "speech";
export type ProviderCapabilities = {
  kind: ProviderKind;
  inputs: readonly ("text" | "image" | "video" | "audio")[];
  aspectRatios: readonly ("16:9" | "9:16" | "1:1")[];
  durationsSeconds?: readonly number[];
  resolutions: readonly string[];
  canCancel: boolean;
  canExtend: boolean;
};
export type ProviderEstimate = { currency: "USD" | "TRY"; amount: number | null; basis: string };
export type ProviderErrorCategory = "authentication" | "validation" | "policy" | "rate_limit" | "transient" | "insufficient_credit" | "unknown";
export type ProviderJob = { providerJobId: string; state: GenerationState; progress: number; resultObjectKey?: string; error?: { category: ProviderErrorCategory; safeMessage: string; providerCode?: string } };

export interface BaseProvider {
  readonly id: string;
  readonly displayName: string;
  readonly model: string;
  capabilities(): ProviderCapabilities;
  estimate(input: { durationSeconds?: number; resolution?: string }): Promise<ProviderEstimate>;
  status(providerJobId: string): Promise<ProviderJob>;
  cancel(providerJobId: string): Promise<ProviderJob>;
}
export interface TextPlannerProvider extends BaseProvider { plan(input: { projectId: string; brief: string; language: "en" | "tr" }): Promise<{ providerJobId: string; outline: readonly string[] }> }
export interface ImageProvider extends BaseProvider { submitImage(input: { projectId: string; shotId: string; prompt: string; aspectRatio: string }): Promise<ProviderJob> }
export interface VideoProvider extends BaseProvider { submitVideo(input: { projectId: string; shotId: string; prompt: string; durationSeconds: number; aspectRatio: string }): Promise<ProviderJob> }
export interface SpeechProvider extends BaseProvider { submitSpeech(input: { projectId: string; text: string; language: "en" | "tr" }): Promise<ProviderJob> }

const jobStore = new Map<string, ProviderJob>();

abstract class DeterministicMockBase implements BaseProvider {
  abstract readonly id: string;
  abstract readonly displayName: string;
  abstract readonly model: string;
  abstract capabilities(): ProviderCapabilities;
  async estimate(_input: { durationSeconds?: number; resolution?: string }): Promise<ProviderEstimate> { return { currency: "USD", amount: 0, basis: "Deterministic local fixture; no external usage" }; }
  async status(providerJobId: string): Promise<ProviderJob> { return jobStore.get(providerJobId) ?? { providerJobId, state: "failed", progress: 0, error: { category: "validation", safeMessage: "Unknown local job" } }; }
  async cancel(providerJobId: string): Promise<ProviderJob> { const next: ProviderJob = { providerJobId, state: "canceled", progress: 0 }; jobStore.set(providerJobId, next); return next; }
  protected complete(key: string, suffix: string): ProviderJob {
    const providerJobId = stableId("mockjob", key);
    const job: ProviderJob = { providerJobId, state: "succeeded", progress: 100, resultObjectKey: `mock/${stableId("asset", key)}.${suffix}` };
    jobStore.set(providerJobId, job);
    return job;
  }
}

export class DeterministicTextPlanner extends DeterministicMockBase implements TextPlannerProvider {
  readonly id = "mock-planner"; readonly displayName = "Local story planner"; readonly model = "synemaze-rules-v1";
  capabilities(): ProviderCapabilities { return { kind: "text", inputs: ["text"], aspectRatios: ["16:9", "9:16", "1:1"], resolutions: [], canCancel: false, canExtend: false }; }
  async plan(input: { projectId: string; brief: string; language: "en" | "tr" }) {
    return { providerJobId: stableId("plan", `${input.projectId}:${input.brief}`), outline: input.language === "tr" ? ["Dünyayı kur", "Kararı zorlaştır", "Görsel bir sonuçla tamamla"] : ["Establish the world", "Complicate the choice", "Resolve through a visual decision"] };
  }
}
export class DeterministicImageProvider extends DeterministicMockBase implements ImageProvider {
  readonly id = "mock-image"; readonly displayName = "Local storyboard fixtures"; readonly model = "synemaze-frame-v1";
  capabilities(): ProviderCapabilities { return { kind: "image", inputs: ["text", "image"], aspectRatios: ["16:9", "9:16", "1:1"], resolutions: ["1024x576", "576x1024", "1024x1024"], canCancel: true, canExtend: false }; }
  async submitImage(input: { projectId: string; shotId: string; prompt: string; aspectRatio: string }) { return this.complete(JSON.stringify(input), "png"); }
}
export class DeterministicVideoProvider extends DeterministicMockBase implements VideoProvider {
  readonly id = "mock-video"; readonly displayName = "Local motion fixture"; readonly model = "synemaze-motion-fixture-v1";
  capabilities(): ProviderCapabilities { return { kind: "video", inputs: ["text", "image"], aspectRatios: ["16:9", "9:16", "1:1"], durationsSeconds: [4, 6, 8], resolutions: ["1280x720", "720x1280", "720x720"], canCancel: true, canExtend: false }; }
  async submitVideo(input: { projectId: string; shotId: string; prompt: string; durationSeconds: number; aspectRatio: string }) { return this.complete(JSON.stringify(input), "mp4"); }
}
export class DeterministicSpeechProvider extends DeterministicMockBase implements SpeechProvider {
  readonly id = "mock-speech"; readonly displayName = "Local tone fixture"; readonly model = "synemaze-tone-v1";
  capabilities(): ProviderCapabilities { return { kind: "speech", inputs: ["text"], aspectRatios: ["16:9"], resolutions: [], canCancel: true, canExtend: false }; }
  async submitSpeech(input: { projectId: string; text: string; language: "en" | "tr" }) { return this.complete(JSON.stringify(input), "wav"); }
}

export function normalizeProviderState(state: string): GenerationState {
  const normalized = state.toLowerCase();
  if (["queued", "pending"].includes(normalized)) return "queued";
  if (["submitted", "accepted"].includes(normalized)) return "submitted";
  if (["running", "processing", "in_progress"].includes(normalized)) return "running";
  if (["succeeded", "complete", "completed"].includes(normalized)) return "succeeded";
  if (["failed", "error"].includes(normalized)) return "failed";
  if (["canceled", "cancelled"].includes(normalized)) return "canceled";
  return "draft";
}
