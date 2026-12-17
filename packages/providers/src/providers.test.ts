import { describe, expect, it } from "vitest";
import { DeterministicVideoProvider, normalizeProviderState } from "./index";

describe("provider normalization", () => {
  it("normalizes external states", () => { expect(normalizeProviderState("IN_PROGRESS")).toBe("running"); expect(normalizeProviderState("completed")).toBe("succeeded"); });
  it("exposes capabilities and deterministic cost", async () => {
    const provider = new DeterministicVideoProvider();
    expect(provider.capabilities().canExtend).toBe(false);
    expect((await provider.estimate({ durationSeconds: 6 })).amount).toBe(0);
  });
});
